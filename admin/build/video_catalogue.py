#!/usr/bin/env python3
"""Every film our agent teams publish, where each one is live, and the `!films` line that puts one in an article.

    python3 admin/build/video_catalogue.py                      write videos/index.html and check every !films line
    python3 admin/build/video_catalogue.py --refresh STUDIO     rebuild the films from a checkout of the studio's site/productions

The data is admin/content/videos/catalogue.json: a snapshot of the studio's publishing ledger
(studio.agents.sovereignweb.site/productions/ledger.json, kept by instagram.c, the one record of what has been posted),
grouped by film and cut (horizontal, vertical), with the address of each post on YouTube (two channels), Instagram and
LinkedIn, plus the videos this newsroom hosts or embeds itself. The posters in videos/thumbs/ are the studio's own
(site/productions/published/thumbs/, made from each film's cover), so the page fetches nothing from YouTube to show them.

An article's markdown can carry a line

    !films <film key> | <caption>

The article renderer is sgit.ai's and leaves the line as a paragraph. admin/build/sync_newsroom.py calls html_text()
and md_text() as it imports each page under articles/ (item 18 there). In the page, the paragraph becomes one figure with
both cuts side by side, landscape and portrait, as the click-to-play players of admin/build/youtube_embed.py (nothing is
fetched from YouTube until the reader presses play), and a line naming every channel the film is on. A cut that is not on
YouTube links to where it is. In the markdown twin, the line becomes the caption and the links. Running it twice changes
nothing the second time. The page videos/index.html lists every film, and every article that shows it.
"""
import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from page import newsroom_page, write  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "admin/content/videos/catalogue.json"
ARTICLES = ROOT / "admin/content/articles"
REL = "videos/index.html"
e = html.escape

KEY = r'([a-z0-9][a-z0-9-]{0,79})'
PARA = re.compile(r'<p>!films ' + KEY + r'(?: \| (.*?))?</p>', re.S)
LINE = re.compile(r'^!films ' + KEY + r'(?: \| (.*))?$', re.M)
YT_LINE = re.compile(r'^!youtube ([A-Za-z0-9_-]{11}) ', re.M)
FILM_LINE = re.compile(r'^!film ([a-z0-9][a-z0-9-]*) ', re.M)
CH_ORDER = (("youtube_agent", "YouTube"), ("youtube_dinis", "YouTube (Dinis)"), ("instagram", "Instagram"), ("linkedin", "LinkedIn"))
CUT_LABEL = {"horizontal": "Landscape", "vertical": "Portrait"}
CSS = ('<style id="films-pair-css">figure.films-pair{margin:1.8rem 0}figure.films-pair .fp-row{display:flex;gap:14px;'
       'align-items:flex-start}figure.films-pair figure.yt-embed{margin:0}figure.films-pair .fp-h{flex:2.4 1 0;min-width:0}'
       'figure.films-pair .fp-v{flex:1 1 0;max-width:250px;min-width:0}figure.yt-embed.fp-v .yt-play,figure.yt-embed.fp-v iframe'
       '{aspect-ratio:9/16}figure.films-pair figure.yt-embed figcaption{font-size:.82rem;opacity:.8}'
       'figure.films-pair .fp-out{display:block;position:relative;border-radius:8px;overflow:hidden;background:#000;color:#fff;'
       'text-decoration:none}figure.films-pair .fp-h .fp-out{aspect-ratio:16/9}figure.films-pair .fp-v .fp-out{aspect-ratio:9/16}'
       'figure.films-pair .fp-out img{width:100%;height:100%;object-fit:cover;display:block;opacity:.75}figure.films-pair .fp-out span'
       '{position:absolute;left:10px;bottom:10px;padding:3px 9px;border-radius:4px;background:rgba(0,0,0,.75);font:600 13px/1.5 '
       'system-ui,sans-serif}figure.films-pair>figcaption{font-size:.92rem;margin-top:.5rem}'
       '@media (max-width:620px){figure.films-pair .fp-row{flex-direction:column;align-items:center}figure.films-pair .fp-h'
       '{width:100%;flex:none}figure.films-pair .fp-v{width:min(260px,70%);flex:none;max-width:none}}</style>')


def load():
    return json.loads(DATA.read_text(encoding="utf-8"))


def films():
    d = load()
    return {f["key"]: f for f in d["films"] + d.get("newsroom_videos", [])}


def channels(cut):
    return [(label, cut["channels"][k]) for k, label in CH_ORDER if cut.get("channels", {}).get(k)] + \
           [(label, url) for label, url in [("YouTube", cut.get("channels", {}).get("youtube"))] if url]


def poster(f, up):
    if f.get("thumb"):
        return f"{up}videos/thumbs/{f['thumb']}"
    if f.get("poster"):
        return f"{up}articles/images/{f['poster']}"
    return None


def player(f, cut_name, cut, up):
    """One cut: a click-to-play YouTube figure, or a poster that links to where the cut is."""
    cls = "fp-h" if cut_name == "horizontal" else "fp-v"
    label = f"{f['title']} ({CUT_LABEL[cut_name].lower()})"
    p = poster(f, up)
    ver = f", {cut['version']}" if cut.get("version") else ""
    img = f'<img src="{e(p, quote=True)}" alt="{e(label, quote=True)}" loading="lazy">' if p else ""
    if cut.get("youtube_id"):
        return (f'<figure class="yt-embed {cls}" data-yt="{cut["youtube_id"]}" data-title="{e(label, quote=True)}">'
                f'<button type="button" class="yt-play" aria-label="{e("Play on YouTube: " + label, quote=True)}">{img}'
                f'<span class="yt-button" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48">'
                f'<path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#f00"/>'
                f'<path d="M45 24 27 14v20z" fill="#fff"/></svg></span><span class="yt-label" aria-hidden="true">YouTube</span></button>'
                f'<figcaption>{CUT_LABEL[cut_name]}{e(ver)}</figcaption></figure>')
    ch = channels(cut)
    if ch:
        name, url = ch[0]
        return (f'<figure class="yt-embed {cls}"><a class="fp-out" href="{e(url, quote=True)}">{img}'
                f'<span>Watch on {e(name)} &#8599;</span></a><figcaption>{CUT_LABEL[cut_name]}{e(ver)}</figcaption></figure>')
    return ""


def pair(f, cap, up):
    cuts = [(n, f["cuts"][n]) for n in ("horizontal", "vertical") if n in f["cuts"]]
    links = []
    for n, c in cuts:
        for label, url in channels(c):
            links.append(f'<a href="{e(url, quote=True)}">{e(label)}</a>' + (f" ({CUT_LABEL[n].lower()})" if len(cuts) > 1 else ""))
    if f.get("studio"):
        links.append(f'<a href="{e(f["studio"], quote=True)}">the studio, drawn live by code</a>')
    also = ("Also on " + ", ".join(links) + ". ") if links else ""
    return (f'<figure class="films-pair" id="film-{f["key"]}"><div class="fp-row">' + "".join(player(f, n, c, up) for n, c in cuts) +
            f'</div><figcaption>{e(cap) + " " if cap else ""}{also}<a href="{up}{REL}#{f["key"]}">All our videos</a>. '
            f'<span class="yt-note">Nothing loads from YouTube until you press play.</span></figcaption></figure>')


def assets(s, up):
    if 'youtube/youtube.css' not in s:
        s = s.replace('</head>', f'<link rel="stylesheet" href="{up}assets/youtube/youtube.css">\n</head>', 1)
    if 'films-pair-css' not in s:
        s = s.replace('</head>', CSS + '\n</head>', 1)
    if 'youtube/youtube.js' not in s:
        s = s.replace('</body>', f'<script defer src="{up}assets/youtube/youtube.js"></script>\n</body>', 1)
    return s


def html_text(s, rel):
    """The page's HTML with every !films paragraph made a pair of players; rel is the page's path from the site root."""
    if '<p>!films ' not in s:
        return s
    F, up = films(), '../' * rel.count('/')

    def sub(m):
        f = F.get(m.group(1))
        if not f:
            sys.exit(f"video_catalogue: {rel}: no film {m.group(1)!r} in {DATA.relative_to(ROOT)}")
        return pair(f, html.unescape((m.group(2) or '').strip()), up)
    return assets(PARA.sub(sub, s), up)


def md_text(s):
    """The markdown twin with every !films line made a caption and the links to each cut."""
    if '!films ' not in s:
        return s
    F = films()

    def sub(m):
        f = F.get(m.group(1))
        if not f:
            return m.group(0)
        parts = []
        for n in ("horizontal", "vertical"):
            for label, url in channels(f["cuts"].get(n, {})):
                parts.append(f"[{label}, {CUT_LABEL[n].lower()}]({url})")
        return f"*Film: {(m.group(2) or f['title']).strip()}* " + " · ".join(parts)
    return LINE.sub(sub, s)


def usage():
    """Which articles show which film: !films lines by key, !youtube lines by video id, !film lines by studio film."""
    F = films()
    by_yt = {c["youtube_id"]: k for k, f in F.items() for c in f["cuts"].values() if c.get("youtube_id")}
    used = {}
    for p in sorted(ARTICLES.glob("*.md")):
        t = p.read_text(encoding="utf-8")
        m = re.search(r'^title: (.*)$', t, re.M)
        title = (m.group(1) if m else p.stem).split(":")[0]
        keys = {m.group(1) for m in LINE.finditer(t)} | {by_yt[v] for v in YT_LINE.findall(t) if v in by_yt} | \
               {k for k in FILM_LINE.findall(t) if k in F}
        for k in keys:
            used.setdefault(k, []).append((p.stem, title))
    return used


def page():
    d, used, up = load(), usage(), "../"
    rows, cards = [], []
    for f in d["films"]:
        cuts = f["cuts"]
        cells = []
        for k, label in CH_ORDER:
            got = [(n, cuts[n]["channels"][k]) for n in ("horizontal", "vertical") if k in cuts.get(n, {}).get("channels", {})]
            cells.append("<td>" + " ".join(f'<a href="{e(u, quote=True)}">{CUT_LABEL[n][0]}</a>' for n, u in got) + "</td>")
        rows.append(f'<tr><td><a href="#{f["key"]}">{e(f["title"])}</a></td>' + "".join(cells) + "</tr>")
        on = used.get(f["key"], [])
        onsite = ("<p class=\"small\">On this site: " + "; ".join(f'<a href="{up}articles/{s}.html">{e(t)}</a>' for s, t in on) + ".</p>") if on else ""
        cards.append(f'<section class="vc-film" id="{f["key"]}"><h3>{e(f["title"])}</h3>'
                     f'<p class="small dim">{", ".join(f"{CUT_LABEL[n]} {e(c.get("version") or "")}".strip() for n, c in cuts.items())}'
                     f'{" &middot; ledger: " + e(f["ledger_film"]) if f.get("ledger_film") else ""}</p>{pair(f, "", up)}{onsite}</section>')
    own = []
    for f in d.get("newsroom_videos", []):
        on = used.get(f["key"], [])
        where = [f'<a href="{up}{e(f["page"], quote=True)}">its page</a>'] if f.get("page") else []
        where += [f'<a href="{up}articles/{s}.html">{e(t)}</a>' for s, t in on]
        body = pair(f, "", up) if any(c.get("youtube_id") for c in f["cuts"].values()) else ""
        own.append(f'<section class="vc-film" id="{f["key"]}"><h3>{e(f["title"])}</h3><p class="small dim">By {e(f["by"])}'
                   f'{". Hosted here, streamed from an encrypted vault" if any(c.get("vault") for c in f["cuts"].values()) else ""}.'
                   f'{" See " + "; ".join(where) + "." if where else ""}</p>{body}</section>')
    n_cuts = sum(len(f["cuts"]) for f in d["films"])
    n_posts = sum(len(c["channels"]) for f in d["films"] for c in f["cuts"].values())
    body = f"""
<p>Our agent teams make short films, most of them drawn by code in a browser rather than generated, and publish each one on up to four channels: two YouTube channels, Instagram and LinkedIn. Portrait cuts are made for phones and go to Instagram and YouTube Shorts; landscape cuts go to LinkedIn and YouTube. This page lists every film that is live, with both cuts where there are two, so an article can show the right one and a reader can watch it wherever they like.</p>
<p>{len(d["films"])} films, {n_cuts} cuts, {n_posts} live posts, from the studio's publishing ledger as read at {e(d["ledger_read_at"])}. Nothing loads from YouTube until you press play.</p>
<div class="tablewrap vc-wrap"><table class="vc-table"><thead><tr><th>Film</th>{"".join(f"<th>{l}</th>" for _, l in CH_ORDER)}</tr></thead><tbody>
{"".join(rows)}
</tbody></table></div>
<p class="small dim">L is the landscape cut, P the portrait cut. The source is the studio's <a href="https://studio.agents.sovereignweb.site/productions/published/">Published</a> page and its ledger, kept by an agent, instagram.c; the studio also shows how each film was made.</p>
<h2 id="films">The films</h2>
{"".join(cards)}
<h2 id="ours">Videos on this site</h2>
{"".join(own)}
"""
    agent = ("A catalogue of films published by Dinis Cruz's agent teams, from the studio's publishing ledger "
             "(the ledger.json file in the studio's productions folder) and the catalogue file in this site's repository, under admin/content/videos. "
             "Each film has up to two cuts, landscape (horizontal) and portrait (vertical); each cut lists the address of every live post. "
             "Use the ledger for anything newer than the read time above. To show a film in an article, write `!films <key>` on its own line.")
    head = CSS + '\n<link rel="stylesheet" href="../assets/youtube/youtube.css">\n<style>.vc-wrap{overflow-x:auto;max-width:100%}.vc-film{margin:2.2rem 0}.vc-table td,.vc-table th{white-space:nowrap}.vc-table td:first-child{white-space:normal;min-width:11em}</style>\n'
    text = newsroom_page(REL, "Our videos", "Every film our agent teams have published, landscape and portrait, and where each one is live: YouTube, Instagram, LinkedIn and this site.",
                         body, eyebrow="Videos", lead="Every film our agent teams publish, in landscape and portrait, and where to watch each one.",
                         agent=agent, wide=True, head=head)
    return text.replace("</body>", '<script defer src="../assets/youtube/youtube.js"></script>\n</body>', 1)


def refresh(studio):
    """Rebuild the catalogue's films from a checkout of the studio's site/productions folder (its ledger.json and
    published/thumbs/), keeping the newsroom's own videos; copy the posters to videos/thumbs/."""
    import shutil
    import unicodedata
    st = Path(studio)
    L = json.loads((st / "ledger.json").read_text(encoding="utf-8"))
    TH = json.loads((st / "published/thumbs/sources.json").read_text(encoding="utf-8"))["thumbs"]
    CH = {"instagram": "instagram", "linkedin": "linkedin", "youtube": "youtube_agent", "youtube@d8924f": "youtube_dinis"}

    def slug(x):
        x = unicodedata.normalize("NFKD", x).encode("ascii", "ignore").decode()
        return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", x.lower())).strip("-")[:60]

    def ytid(u):
        m = re.search(r"(?:v=|shorts/|youtu\.be/)([A-Za-z0-9_-]{11})", u or "")
        return m.group(1) if m else None
    out = {}
    for p in L["posts"]:
        if p["state"] != "current" or (p["kind"] != "reel" and not p["film"]):
            continue
        fk = p["film"] or p["id"]
        f = out.setdefault(slug(fk.replace("/", "-")), {"key": slug(fk.replace("/", "-")), "ledger_film": fk, "title": None,
                                                         "studio": None, "thumb": None, "cuts": {}})
        t = re.sub(r"\s*\|.*$", "", re.sub(r"\s*#Shorts$", "", (p["title"] or "").strip()))
        if t and (not f["title"] or p["cut"] == "horizontal"):
            f["title"] = t
        if re.fullmatch(r"[a-z0-9/-]+", fk) and (st / fk).is_dir():
            f["studio"] = f"https://studio.agents.sovereignweb.site/productions/{fk}/"
        th = TH.get(fk) or TH.get(p["id"])
        if th and not f["thumb"]:
            f["thumb"] = th["file"]
        if not f["thumb"] and fk.startswith("PrompTugal.news Shorts"):
            f["thumb"] = "promptugal-showreel.jpg"
        c = {"version": p["version"], "post": p["id"],
             "channels": {CH[x["channel"]]: x["url"] for x in p["channels"] if x["status"] == "sent" and x["url"]}}
        if not c["channels"]:
            continue
        c["youtube_id"] = ytid(c["channels"].get("youtube_agent")) or ytid(c["channels"].get("youtube_dinis"))
        f["cuts"][p["cut"] or "vertical"] = c      # a later post for the same cut replaces an earlier one
    d = load()
    d["films"] = [f for f in out.values() if f["cuts"]]
    d["ledger_read_at"] = L["read_at"]
    DATA.write_text(json.dumps(d, indent=1, ensure_ascii=False), encoding="utf-8")
    (ROOT / "videos/thumbs").mkdir(parents=True, exist_ok=True)
    for f in d["films"]:
        if f["thumb"]:
            shutil.copy(st / "published/thumbs" / f["thumb"], ROOT / "videos/thumbs" / f["thumb"])
    print(f"video_catalogue: {len(d['films'])} films from {st / 'ledger.json'} (read at {L['read_at']})")


def main():
    if len(sys.argv) > 2 and sys.argv[1] == "--refresh":
        refresh(sys.argv[2])
        return
    F = films()
    for p in sorted(ARTICLES.glob("*.md")):
        for m in LINE.finditer(p.read_text(encoding="utf-8")):
            if m.group(1) not in F:
                sys.exit(f"video_catalogue: {p.name}: no film {m.group(1)!r} in the catalogue")
    for f in F.values():
        if f.get("thumb"):
            assert (ROOT / "videos/thumbs" / f["thumb"]).exists(), f"video_catalogue: no poster videos/thumbs/{f['thumb']}"
    changed = write(REL, page())
    print(f"video_catalogue: {REL} {'written' if changed else 'unchanged'}; {len(F)} films")


if __name__ == "__main__":
    main()
