#!/usr/bin/env python3
"""Import the SGit Newsroom from a checkout of sgit.ai, at the same paths.

    python3 admin/build/sync_newsroom.py --from /path/to/SGit-AI__Website

Until cutover (brief Phase 5) sgit.ai is still the newsroom's publisher: articles keep
arriving there daily, and its generator is a 680 KB build_pages.py that also builds the
rest of sgit.ai. So this site does not re-generate the newsroom. It imports the BUILT
pages and re-points them, which makes "each article's text matches sgit.ai" true by
construction rather than by a check that could drift. Porting the generator is the
cutover step, when this site becomes the publisher.

The brief's own words for the rule this follows: "Before cutover, sync from sgit.ai as
needed. Do not edit moved content on the new side, or the two will drift." Nothing under
the moved paths is edited by hand here. If a page is wrong, it is fixed on sgit.ai and
re-imported.

What changes on the way in, and nothing else:

  1. Relative links resolve to one of three places. A path that moved stays relative. A
     path this site has its own version of (index.html, llms.txt) stays relative and now
     means this site's. Anything else is sgit.ai's, so it becomes https://sgit.ai/<path>:
     an article linking to the sgit docs must still reach the sgit docs.
  2. Absolute https://sgit.ai/<moved path> becomes https://newsroom.sgit.ai/<path>, which
     re-points canonical URLs, og:url, og:image, JSON-LD, the feed and the wire.
  3. sgit.ai's stylesheet arrives as assets/newsroom.css, because assets/site.css is
     already this site's own and 129 pages use it. The page loader is told the new name.
  4. The page loader stops loading assets/site-chat.js: it is sgit.ai's site chat, over
     sgit.ai's own content index, and here it would answer questions about the wrong site.
     Its freshness check is left as it is, naming sgit.ai, so it is inert on this host.
  5. The front page is also written to / (brief: "/articles/index.html becomes both / and
     /articles/index.html"), with its links re-based one level up, and both copies name /
     as their canonical URL.
  6. The site's name in the metadata (tab title, og:title, og:site_name, JSON-LD) becomes
     the SGit Newsroom, and the front page takes the newsroom's own title and description.
     The words of an article are never touched.
  7. Figures and card thumbnails are found by their data-dir, data-shot and data-trail-img, the
     way assets/shots.js finds them, and every image file they point at that is outside the
     moved tree is copied to the same path (the "dependencies" in the record, each with the
     pages that need it). Without this, 51 figures in 10 articles and the 66 thumbnails on the
     front page at / showed "screenshot unavailable" in v0.6.0 and v0.6.1.
  8. Two version labels are made unambiguous. The edition line's release number is this site's
     own, and an article byline's "site v0.7.36", which names the sgit.ai release the article was
     published in, says "sgit.ai v0.7.36".
  9. The reading meter's top-up link, if admin/build/newsroom-meter.json sets one, is written into
     the meter config of every imported page, on this side only. See that file for what the link is
     and how to switch it off.
  10. Wording this site changes on named pages (admin/build/newsroom-text.json), each a recorded
     rule that stops the import if sgit.ai's text under it moves. The record lists them.
  11. Every page loads this site's own build of the reading meter, v1.5.0
     (assets/components/sg-meter/v1/v1.5/v1.5.0/), instead of sgit.ai's v1.3.1 that the page names.
     v1.4.0 is v1.3.1 without "Pause the meter" and "Start again", and with the view that lets a
     link open the newsroom as a named persona. Only the dynamic import() of the component is
     re-pointed; code samples on the docs page are text and stay as they are. If sgit.ai moves to
     another version, the import stops: v1.4.0 has to be re-based on it deliberately. v1.4.1 is v1.4.0 with
     its last five literal colours read as the page's theme tokens (card 038); a component path is immutable,
     so the change is a new path. v1.5.0 (card 080) charges by the share READ, from the reading strip, not
     by scroll depth.
  12. Each article carries its number ("No. 65"), small, under "All articles / All graphs", with a link to make a
     reading list starting from it. The numbers are assigned once and never change (admin/build/ids.py,
     articles/ids.json); the import calls it before it writes a page. The line is added to the article's page
     and to its markdown twin, and the import stops if the place it goes is not there exactly once.
  13. Articles written here (admin/content/articles/, published by admin/build/publish.py) name
     this site's release in their byline, "newsroom v0.12.9", linked to this site's release history,
     because this site published them; sgit.ai's generator only rendered them.
  14. sgit.ai's "moved" banner is cut (from sgit.ai v0.7.87, phase one of retiring its copy). On a moved
     page, everything from <!--moved:start--> to <!--moved:end--> and the newline after it; in a markdown
     twin, the line that opens "> **The SGit Newsroom has moved to newsroom.sgit.ai.**" and the blank line
     after it. More than one block on a page stops the import. Remove this when the import stops reading
     sgit.ai.
  15. The end of every newsletter issue, which is selected and copied into LinkedIn with the body, names this
     site: "Every article it links to is on newsroom.sgit.ai ... subscribe at newsroom.sgit.ai/subscribe", both
     links absolute, because the paragraph is pasted. The "Posting this issue on LinkedIn?" box under it keeps
     the cover and one line, and loses its list of every image as an upload order: copy and paste of images
     into LinkedIn works now, so the cover is the only file to upload. The paragraph and the box must each be
     on an issue page exactly once, or the import stops. When the generator moves here, this goes into
     issue_body() and linkedin_kit() and the rule is retired.
  20. The old front page at articles/index.html, the page that listed every article until the archive by month
     (admin/build/article_archive.py, 13 December 2026), is titled for what it is now: "Every article: the front
     page as it stood on <its edition date>". archive.py puts a dated note on it.
  21. Retired on 14 December 2026 at the author's request: an article's page keeps its "Posting this article on
     LinkedIn?" box, with the cover and the LinkedIn title (items 17 and 19), at the foot of the page.
  22. The meter page (meter/index.html and its twin) says what this site counts: the sentence "Nothing listens to these
     on this site: there is no analytics" became untrue when page counting (assets/obs/sg-obs.js, chrome.py) went on,
     so it names what listens, and the section "What this site counts" (Site__Template__Observability's
     text/disclosure.md, with the Pause switch) goes before "What is stored".
  Items 20 to 22 are also applied to the pages on disk by `--reapply`, which records their new hashes, so a rule
  of this kind ships without a fresh import. A rule that `--reapply` runs must be idempotent on its own output.

Scripts, styles, components and /.well-known/sgit-subscribe.json are copied byte for byte.
The brief requires it twice: a published component path never changes, and the subscribe
lane keeps the same public key so subscriptions land in the same vault. The sync refuses
to run if any of them would change.

The record of what was imported (source commit, version, SHA-256 of every source file and
every written file) goes to admin/build/newsroom-sync.json, OUTSIDE the imported tree:
a record about an artefact does not live inside it.

The sync never overwrites a file this site wrote itself. It replaces only what the last
sync wrote, plus the pages named in REPLACES, each of which must already have a dated copy
in archive/ (archive.py makes it). Anything else in the way stops the run.
  14. An article's `!video <vault card> <folder> | <caption>` line, which sgit.ai's renderer leaves as a paragraph,
     becomes the player for a video streamed from a vault (admin/build/vault_video.py), in the page and every
     version of it, and a caption with a link in the markdown twins.
  15. An article's `!youtube <video id> <poster> | <caption>` line becomes a click-to-play figure
     (admin/build/youtube_embed.py): our own poster and a play button, and nothing fetched from YouTube until the
     reader presses play; in the markdown twins, a caption and a link.
  16. An article's `!film <film id> <horizontal|vertical> | <caption>` line becomes the studio's own player
     (admin/build/film_embed.py) in an iframe sandboxed with allow-scripts only, from studio.agents.sovereignweb.site
     and no other host; in the markdown twins, a caption and a link.
  17. The "Posting this article on LinkedIn?" box of an article links its cover in this repository, in the page and in
     its markdown twin: the covers are left out of the published site (assemble_site.py), which was at the size limit
     of GitHub Pages on 1 January 2027. Newsletter issues show their covers, and keep them.
  18. An article's `!films <film key> | <caption>` line becomes both cuts of one of our films, landscape and portrait,
     side by side as click-to-play players, with a line naming every channel the film is on, from the catalogue
     admin/content/videos/catalogue.json (admin/build/video_catalogue.py, which also writes videos/index.html); in the
     markdown twins, a caption and the links.
  19. The "Posting this article on LinkedIn?" box, in the page and its markdown twin, adds a line "LinkedIn title (N of
     150 characters)" with a title LinkedIn will take: the one written for the slug in admin/content/linkedin/titles.json,
     else the page title if it fits, else the title cut back at a clause. When the generator moves here, this goes into
     linkedin_kit().
"""
import argparse
import hashlib
import html as html_lib
import json
import posixpath
import re
import shutil
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

sys.path.insert(0, str(Path(__file__).parent))
import vault_video  # noqa: E402  item 14: !video lines become players
import youtube_embed  # noqa: E402  item 15: !youtube lines become click-to-play figures
import film_embed  # noqa: E402  item 16: !film lines become the studio's sandboxed player
import video_catalogue  # noqa: E402  item 18: !films lines become both cuts of a film, from the catalogue

sys.path.insert(0, str(Path(__file__).parent))
import ids  # noqa: E402

ROOT     = Path(__file__).resolve().parents[2]
HOST     = (ROOT / "CNAME").read_text().strip()               # newsroom.sgit.ai
THIS_VERSION = (ROOT / "admin/build/version.txt").read_text().strip()

# Settings this site applies to the meter's config on import (admin/build/newsroom-meter.json).
# A live Stripe Payment Link has no underscore in it; a test-mode link is buy.stripe.com/test_...
# and must never reach a public page, so anything else than that shape stops the import.
METER_FILE = ROOT / "admin/build/newsroom-meter.json"
LIVE_LINK  = re.compile(r"^https://buy\.stripe\.com/[A-Za-z0-9]+$")


# The reading meter this site runs (item 11 in the docstring). sgit.ai's pages name METER_BASED_ON; the pages
# written here name METER_OURS. A component path is published and immutable, so a change is a new path.
METER_PATH     = "assets/components/sg-meter/v1/"
METER_BASED_ON = "v1.3/v1.3.1"
METER_OURS     = "v1.5/v1.5.0"
METER_IMPORT   = re.compile(r"(import\(\s*['\"][^'\"]*?" + re.escape(METER_PATH) + r")(v\d+\.\d+/v\d+\.\d+\.\d+)(/sg-meter\.js)")

TEXT_FILE = ROOT / "admin/build/newsroom-text.json"
APPLIED = set()


def text_overrides():
    return json.loads(TEXT_FILE.read_text())["overrides"] if TEXT_FILE.exists() else []


def apply_text_overrides(text, dest_file, kind):
    for o in text_overrides():
        if dest_file not in o["files"]:
            continue
        find = o["find"][kind] if isinstance(o["find"], dict) else o["find"]
        n = text.count(find)
        if n != 1:
            sys.exit(f"sync: {dest_file}: the text this site overrides ({o['id']}) is in the page {n} times, "
                     f"not once. sgit.ai changed it, so this rule is stale: update or delete it in "
                     f"admin/build/newsroom-text.json")
        text = text.replace(find, o["with"][kind])
        APPLIED.add((o["id"], dest_file))
    return text


AUTHORED = set()      # slugs of the articles this site wrote itself (item 13), from --authored
NUMBERS = {}          # slug -> article number, filled by main() from admin/build/ids.py
NUMBER_HTML = '<p class="small dim"><a href="index.html">All articles</a> &middot; <a href="graphs.html">All graphs</a></p>'
NUMBER_MD   = "[All articles](index.md) \u00b7 [All graphs](graphs.md)"


def numbered(text, dest_file, kind):
    m = re.fullmatch(r"articles/([^/]+)\.(html|md)", dest_file)
    if not m or m.group(1) not in NUMBERS:
        return text
    n = NUMBERS[m.group(1)]
    anchor = NUMBER_HTML if kind == "html" else NUMBER_MD
    if text.count(anchor) != 1:
        sys.exit(f"sync: {dest_file}: the place an article's number goes is in the page {text.count(anchor)} times, not "
                 f"once. sgit.ai changed the foot of its articles, so this rule is stale (item 12 in the docstring)")
    if kind == "html":
        line = (f'\n <p class="small dim">Article No. {n} &middot; '
                f'<a href="../for/make.html#r={n}">start a reading list with it</a></p>')
    else:
        line = f"\n\nArticle No. {n} \u00b7 [start a reading list with it](https://{HOST}/for/make.html#r={n})"
    return text.replace(anchor, anchor + line)


def own_meter(text, dest_file):
    def swap(m):
        if m.group(2) != METER_BASED_ON:
            sys.exit(f"sync: {dest_file} loads the reading meter at {m.group(2)}, and this site's build "
                     f"({METER_OURS}) is based on {METER_BASED_ON}. sgit.ai moved the component, so re-base "
                     f"{METER_PATH}{METER_OURS}/ on it before importing")
        return m.group(1) + METER_OURS + m.group(3)
    out = METER_IMPORT.sub(swap, text)
    if out != text:
        assert (ROOT / (METER_PATH + METER_OURS + "/sg-meter.js")).exists(), f"{METER_OURS} is not on disk"
    return out


def topup_link():
    link = json.loads(METER_FILE.read_text()).get("topup_link", "") if METER_FILE.exists() else ""
    if link and not LIVE_LINK.match(link):
        sys.exit(f"sync: topup_link {link!r} is not a live Stripe Payment Link (https://buy.stripe.com/<id>); "
                 f"a test-mode link has test_ in it and is refused")
    return link
SRC_HOST = "sgit.ai"
RECORD   = ROOT / "admin/build/newsroom-sync.json"

# The moved tree, from the brief's "What moves" table.
MOVED_DIRS = ["articles", "newsroom", "account", "subscribe", "meter", "og", "assets/components",
              # Not in the brief's list: a vault page, which stays on sgit.ai as a rule. This one is
              # the study of this site by five synthetic readers, and Dinis asked for it here.
              "demos/vaults/newsroom-synthetic-users"]
# sgit.ai's page for publishers (11 October) was imported here from v0.12.52 to v0.12.112. Since v0.12.113 it is this
# site's own, built in every release by admin/build/publishers.py (card 085), so it is no longer imported; a link to it
# from an imported page means this site's copy, like the paths in LOCAL_EQUIVALENTS.
OWNED_HERE = ("publishers",)
# Single files: source path -> path here.
MOVED_FILES = {
    "assets/site.css": "assets/newsroom.css",
    "assets/site.js": "assets/site.js",
    "assets/shots.js": "assets/shots.js",
    "assets/subscribe.js": "assets/subscribe.js",
    # The live-vault embed on the synthetic-users study page: mounts the official vault viewer in an
    # iframe from dev.vault.sgraph.ai. Loaded by a script that builds the file name at run time,
    # so no static reader of the page finds it. Copied byte for byte like every script here.
    "assets/vault-ui-embed.js": "assets/vault-ui-embed.js",
    ".well-known/sgit-subscribe.json": ".well-known/sgit-subscribe.json",
}
# Paths that exist on both sites, where a link from an imported page means THIS site's copy.
LOCAL_EQUIVALENTS = {"index.html", "index.md", "llms.txt", "llms-full.txt"}
# Pages this site owned before the import and the import now owns. Each must already be
# held, dated, in archive/ (see archive.py SNAPSHOTS) before it may be replaced.
REPLACES = {"newsroom/index.html"}
# Copied byte for byte and never transformed (see the docstring).
VERBATIM = re.compile(r"\.(js|css|tpl|mjs)$|^\.well-known/")
TEXT     = re.compile(r"\.(html|md|xml|json|txt)$")
FRONT    = ("articles/index.html", "articles/index.md")    # was also written to the root until v0.12.60; now admin/build/front.py writes the root

# The "Every article" page lists every article with a thumbnail: 550 cards and about 14 MB of images when
# read to the end (measured 1 December 2026). At the editor's word that evening (admin/notes/2026-12-01__b.journalist/
# memo-09.md) it keeps thumbnails on the newest 12 cards only and shows the newest 48 until the reader searches,
# picks a topic or asks for all; every card stays in the page, so search and the topic chips still cover them all.
INDEX_THUMBS, INDEX_SHOWN = 12, 48

def lighten_index(text):
    n = [0]
    def fig(m):
        n[0] += 1
        return m.group(0) if n[0] <= INDEX_THUMBS else ""
    text = re.sub(r'<figure class="shot cardshot"[^>]*></figure>', fig, text)
    total = text.count('<a class="acard"')
    if total <= INDEX_SHOWN or 'id="agrid"' not in text:
        return text
    text = text.replace('<div class="agrid" id="agrid">', '<div class="agrid is-short" id="agrid">', 1)
    more = (f'<p class="amore-p"><button type="button" class="amore" id="amore">Show all {total} articles</button> '
            f'<span class="dim">The newest {INDEX_SHOWN} are shown; search and the topics cover every one.</span></p>'
            '<style>.agrid.is-short .acard:nth-child(n+' + str(INDEX_SHOWN + 1) + '){display:none}.amore-p{margin:1.2rem 0}</style>'
            '<script>(function(){var g=document.getElementById("agrid"),b=document.getElementById("amore");if(!g||!b)return;'
            'function all(){g.classList.remove("is-short");if(b.parentNode)b.parentNode.hidden=true}'
            'b.addEventListener("click",all);var q=document.querySelector(".asearch");if(q)q.addEventListener("input",all);'
            '[].forEach.call(document.querySelectorAll(".achip"),function(c){c.addEventListener("click",all)})}());</script>')
    i = text.find('<div class="agrid is-short" id="agrid">')
    depth, j = 0, i
    for m in re.finditer(r'<div\b|</div>', text[i:]):
        depth += 1 if m.group(0).startswith('<div') else -1
        if depth == 0:
            j = i + m.end(); break
    return text[:j] + more + text[j:]


REAL_TAG = re.compile(r"<[a-zA-Z][^<>]*>")
# data-dir and data-trail-img are read by assets/shots.js, which sets img.src from them at runtime
# (sgit.ai's authoring contract forbids a declarative <img src>). They are URLs as much as href is,
# and v0.6.0 and v0.6.1 did not treat them as such: 117 images were missing and nothing said so.
URL_ATTR = re.compile(r'\b(href|src|data-src|action|poster|data-dir|data-trail-img)="([^"]*)"')
FIGURE_TAG = re.compile(r'<figure\b[^>]*\bclass="[^"]*\bshot\b[^"]*"[^>]*>')
TRAIL_TAG  = re.compile(r'<[a-zA-Z][^<>]*\sdata-trail-img="([^"]+)"[^<>]*>')
MD_LINK  = re.compile(r'(\]\()([^)\s]+)((?:\s+"[^"]*")?\))')
ABS_SRC  = re.compile(r'https?://(?:www\.)?sgit\.ai/([^\s"\'<>)\]]*)')


def sha(data):
    return hashlib.sha256(data).hexdigest()


# chrome.py stamps this site's nav, footer and version onto every page after the import, so
# the bytes on disk are never the bytes the sync wrote. The record therefore hashes the
# CONTENT: the same file with those three blocks emptied. validate.js check 11 applies the
# identical normalisation and compares, which is what makes "do not edit moved content on
# the new side" a gate rather than a request. Keep the two in step.
NORMALISE = [
    (re.compile(r'<nav class="site">[\s\S]*?</nav>'), '<nav class="site"></nav>'),
    (re.compile(r'<footer class="site">[\s\S]*?</footer>'), '<footer class="site"></footer>'),
    (re.compile(r'<span class="llmschip-m">[^<]*</span>'), '<span class="llmschip-m"></span>'),
    (re.compile(r'\u00b7 site v\d+\.\d+\.\d+ \u00b7'), '\u00b7 site \u00b7'),
    (re.compile(r'<span>newsroom\.sgit\.ai &middot; v\d+\.\d+\.\d+</span>'),
     '<span>newsroom.sgit.ai &middot; </span>'),
    (re.compile(r'<section class="athreads areviews" id="reviews">[\s\S]*?</section>\n'), ''),  # stamped by reviews.py
    (re.compile(r'\n *<p class="rvstatus[^"]*">[\s\S]*?</p>'), ''),  # stamped by reviews.py
    (re.compile(r'\n <p class="rvcredit">[\s\S]*?</p>'), ''),  # stamped by reviews.py
    (re.compile(r'<br><span class="rvcredit">[\s\S]*?</span>'), '', 0),  # stamped by reviews.py, one per credited version
    (re.compile(r'\n\*\*Prompted by review\.\*\*[^\n]*\n'), ''),  # stamped by reviews.py
    (re.compile(r'<nav class="aseries"[^>]*>[\s\S]*?</nav>\n'), ''),  # stamped by series.py
    (re.compile(r'<section class="aseries-all"[^>]*>[\s\S]*?</section>\n'), ''),  # stamped by series.py
    (re.compile(r'<nav class="trail-end"[^>]*>[\s\S]*?</nav>\n'), ''),  # stamped by trail_end.py
    (re.compile(r'\n<!--archived-->[\s\S]*?<!--/archived-->'), ''),  # stamped by archive.py
    (re.compile(r'<nav class="asec"[^>]*>[\s\S]*?</nav>\n'), ''),  # stamped by article_nav.py
    (re.compile(r'<nav class="asec-more"[^>]*>[\s\S]*?</nav>\n'), ''),  # stamped by article_nav.py
    (re.compile(r'<a class="crumb-sec" href="[^"]*">[^<]*</a>'), '<a href="index.html">Articles</a>'),  # article_nav.py
    (re.compile(r'<a href="archive/index.html" class="to-archive">'), '<a href="index.html">', 0),  # article_nav.py
]


def content_sha(data, path):
    if not path.endswith((".html", ".md")):
        return sha(data)
    text = data.decode("utf-8")
    for pattern, repl, *n in NORMALISE:
        text = pattern.sub(repl, text, count=n[0] if n else 1)
    return sha(text.encode("utf-8"))


# Image files that pages in the moved tree point at but that live outside it, found by
# find_dependencies() before anything is transformed. They are copied to the same path, and a
# link to one stays relative, exactly as if its folder had been in the brief's list.
DEPENDENCY_FILES, DEPENDENCY_DIRS = set(), set()


def register_dependencies(deps):
    DEPENDENCY_FILES.clear(); DEPENDENCY_FILES.update(deps)
    DEPENDENCY_DIRS.clear(); DEPENDENCY_DIRS.update(posixpath.dirname(p) for p in deps)


def moved_target(path):
    """Where a source-site path lives here, or None when it did not move."""
    path = path.lstrip("/")
    if path in DEPENDENCY_FILES or path in DEPENDENCY_DIRS:
        return path
    if path in MOVED_FILES:
        return MOVED_FILES[path]
    for d in MOVED_DIRS:
        if path == d or path.startswith(d + "/"):
            return path
    return None


def resolve(src_file, url):
    """The site-root path a relative URL in src_file points at, or None if it is not a
    same-site relative reference (a scheme, protocol-relative, fragment-only, or empty)."""
    if not url or url.startswith(("#", "//")) or re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", url):
        return None
    parts = urlsplit(url)
    if not parts.path:
        return None
    base = "" if parts.path.startswith("/") else posixpath.dirname(src_file)
    joined = posixpath.normpath(posixpath.join(base, parts.path.lstrip("/")))
    if joined.startswith(".."):
        return None
    if parts.path.endswith("/") and not joined.endswith("/"):
        joined += "/"
    return joined, parts


def relative(from_file, to_path):
    rel = posixpath.relpath(to_path.rstrip("/") or ".", posixpath.dirname(from_file) or ".")
    return rel + ("/" if to_path.endswith("/") and rel != "." else "")


def rewrite_url(url, src_file, dest_file):
    # An attribute value with a quote, a plus or a brace in it is script building markup
    # ('<a href="' + url + '">'), not a URL. Rewriting it would rewrite the code.
    if re.search(r"['+{}<>$\\\s]", url):
        return url
    r = resolve(src_file, url)
    if r is None:
        return url
    path, parts = r
    bare = path.rstrip("/")
    target = moved_target(bare)
    if target is not None:
        new = relative(dest_file, target + ("/" if path.endswith("/") else ""))
    elif bare in LOCAL_EQUIVALENTS:
        new = relative(dest_file, bare)
    elif any(bare == d or bare.startswith(d + "/") for d in OWNED_HERE):
        new = relative(dest_file, bare + ("/" if path.endswith("/") else ""))
    else:
        return urlunsplit(("https", SRC_HOST, "/" + path, parts.query, parts.fragment))
    return urlunsplit(("", "", new, parts.query, parts.fragment))


def rewrite_abs(m):
    tail = m.group(1)
    path = urlsplit("/" + tail).path.lstrip("/")
    target = moved_target(path.rstrip("/"))
    if target is None:
        return m.group(0)
    rest = tail[len(path):]
    return f"https://{HOST}/{target}{'/' if path.endswith('/') and target else ''}{rest}"


# The site's NAME, as distinct from its address. An imported page names sgit.ai as its site in
# the tab title, og:title, og:site_name and JSON-LD, which is what a search result or a link
# preview shows. Here the site is the SGit Newsroom. Only these metadata slots change; the
# words of an article never do.
TITLE_SUFFIXES = [(", sgit.ai articles", ", SGit Newsroom"), (", sgit.ai desk", ", SGit Newsroom desk"),
                  (", sgit.ai", ", SGit Newsroom")]
FRONT_TITLE = "SGit Newsroom"
FRONT_DESCRIPTION = "One page, one argument, with the figures, the data and the links to check it."


def rename(title):
    for old, new in TITLE_SUFFIXES:
        if title.endswith(old):
            return title[:-len(old)] + new
    return title


def retitle(text, front):
    # Only the page's own title is replaced on the front page, and JSON-LD is only touched
    # inside its ld+json block. A first version replaced every "name" on the front page, which
    # renamed the reader personas in the meter's config and the author to "SGit Newsroom".
    m = re.search(r'<title>(.*?)</title>', text, re.S)
    own = m.group(1) if m else None

    def slot(m):
        value = m.group(2)
        return m.group(1) + (FRONT_TITLE if front and value == own else rename(value)) + m.group(3)

    def ld(block):
        b = re.sub(r'("(?:name|headline)": ")([^"]*)(")', slot, block.group(0))
        # The article says which site it is part of. It was sgit.ai, with the canonical address
        # already moved here, so a crawler read an article of newsroom.sgit.ai as part of sgit.ai.
        b = b.replace('"isPartOf": {"@type": "WebSite", "name": "sgit.ai", "url": "https://sgit.ai"}',
                      f'"isPartOf": {{"@type": "WebSite", "name": "SGit Newsroom", "url": "https://{HOST}"}}')
        if front:
            b = re.sub(r'("description": ")[^"]*(")', rf'\1{FRONT_DESCRIPTION}\2', b, count=1)
        return b

    text = re.sub(r'(<title>)(.*?)(</title>)', slot, text, count=1, flags=re.S)
    text = re.sub(r'(<meta (?:property="og:title"|name="twitter:title"|property="og:image:alt") content=")([^"]*)(")',
                  slot, text)
    text = re.sub(r'(<meta property="og:site_name" content=")sgit\.ai(")', r'\1SGit Newsroom\2', text)
    # The meter records the page's title in the reader's reading history, kept in their browser.
    text = re.sub(r'(<sg-meter\b[^>]*\btitle=")([^"]*)(")', slot, text)
    text = re.sub(r'<script type="application/ld\+json">.*?</script>', ld, text, flags=re.S)
    if front:
        text = re.sub(r'(<meta (?:name="description"|property="og:description") content=")[^"]*(")',
                      rf'\1{FRONT_DESCRIPTION}\2', text)
    return text


def attr(tag, name):
    m = re.search(rf'\s{name}="([^"]*)"', tag)
    return m.group(1) if m else None


def image_refs(src_file, text):
    """Source-site paths of every figure and card thumbnail on a page, resolved the way
    assets/shots.js resolves them: relative to the page, with data-dir defaulting to images/."""
    out = []
    for m in FIGURE_TAG.finditer(text):
        shot, base = attr(m.group(0), "data-shot"), attr(m.group(0), "data-dir")
        base = "images/" if base is None else base
        if not shot or re.match(r"^([a-z]+:)?//|^[a-z]+:", base + shot):
            continue
        out.append(posixpath.normpath(posixpath.join(posixpath.dirname(src_file), base, shot)))
    for m in TRAIL_TAG.finditer(text):
        if re.match(r"^([a-z]+:)?//|^data:|^https?:", m.group(1)):
            continue
        out.append(posixpath.normpath(posixpath.join(posixpath.dirname(src_file), m.group(1))))
    return [p for p in out if not p.startswith("..")]


def find_dependencies(src, pages):
    """Image files the moved pages point at that are not in the moved tree, and the references
    that resolve to nothing even on sgit.ai (a bug there, reported here and not hidden)."""
    deps, unresolved = {}, {}
    for s, d in pages:
        if not s.endswith(".html"):
            continue
        for target in image_refs(s, (src / s).read_text(encoding="utf-8")):
            if not (src / target).is_file():
                unresolved.setdefault(target, set()).add(d)
            elif moved_target(target) is None:
                deps.setdefault(target, set()).add(d)
    return deps, unresolved


MOVED_HTML = re.compile(r"<!--moved:start-->.*?<!--moved:end-->\n?", re.S)
MOVED_MD   = re.compile(r"^> \*\*The SGit Newsroom has moved to newsroom\.sgit\.ai\.\*\*[^\n]*\n\n?", re.M)


def unmoved(text, dest_file, kind):
    """Item 14: sgit.ai's banner pointing here, which has no place here."""
    pattern = MOVED_HTML if kind == "html" else MOVED_MD if kind == "md" else None
    if pattern is None:
        return text
    n = len(pattern.findall(text))
    if n > 1:
        sys.exit(f"sync: {dest_file} carries sgit.ai's moved banner {n} times, not once; "
                 f"stopping rather than guessing which to cut")
    return pattern.sub("", text, count=1)


# Item 15: the foot of a newsletter issue, and the LinkedIn box under it.
ISSUE_PAGE = re.compile(r"articles/newsletter/\d{4}/\d\d/\d\d/\d{3}-[^/]+\.(html|md)")
ISSUE_FOOT = {
    "html": re.compile(r'Every article it links to is on <a href="[^"]*">sgit\.ai</a>, with its sources and its data\. '
                       r'To get the next issue by email, <a href="[^"]*">subscribe at sgit\.ai/subscribe</a>\.'),
    "md":   re.compile(r'Every article it links to is on \[sgit\.ai\]\([^)]*\), with its sources and its data\. '
                       r'To get the next issue by email, \[subscribe at sgit\.ai/subscribe\]\([^)]*\)\.'),
}
ISSUE_KIT = {
    "html": re.compile(r'<aside class="lkit" aria-label="For LinkedIn">.*?</aside>', re.S),
    "md":   re.compile(r'^\*\*Posting this issue on LinkedIn\?\*\*[^\n]*\n(?:\n(?:\d+\. [^\n]*\n)+)?', re.M),
}
KIT_LIST = {
    "html": re.compile(r' LinkedIn drops images from a paste, so add these where they appear, in this order, with the '
                       r'caption under each:<ol class="lkit-imgs">.*?</ol>', re.S),
    "md":   re.compile(r' LinkedIn drops images from a paste, so add these where they appear, in this order, with the '
                       r'caption under each:\n(?:\n(?:\d+\. [^\n]*\n)+)?'),
}
KIT_LAST = "then select and copy the body from this page."


# Item 17: an article's LinkedIn cover is in the repository and not on the published site (assemble_site.py leaves
# it out), so the box links to it there. A newsletter issue shows its cover on the page, and keeps its own.
REPO_BANNERS = "https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/"
KIT_COVER = {
    "html": re.compile(r'(<aside class="lkit" aria-label="For LinkedIn">.*?<a href=")(?:\.\./)*banners/([^"/]+\.jpg)" download>', re.S),
    "md":   re.compile(r'(\*\*Posting this article on LinkedIn\?\*\* [^\n]*?\]\()(?:\.\./)*banners/([^)/]+\.jpg)\)'),
}


def cover_in_repo(text, dest_file, kind):
    if kind not in KIT_COVER or not re.fullmatch(r"articles/[^/]+\.(?:html|md)", dest_file):
        return text
    end = '">' if kind == "html" else ")"
    return KIT_COVER[kind].sub(lambda m: f"{m.group(1)}{REPO_BANNERS}{m.group(2)}{end}", text, count=1)


# Item 19: the LinkedIn box offers a title LinkedIn will take (it allows about 150 characters).
LI_MAX = 150
LI_TITLES = ROOT / "admin" / "content" / "linkedin" / "titles.json"
_li_titles = None


def li_title(slug, title):
    """The hand-written title for this slug, else the title if it fits, else the title cut back at a clause."""
    global _li_titles
    if _li_titles is None:
        _li_titles = json.loads(LI_TITLES.read_text(encoding="utf-8")) if LI_TITLES.exists() else {}
    own = _li_titles.get(slug)
    if own:
        if len(own) > LI_MAX:
            sys.exit(f"sync: {LI_TITLES.name}: the LinkedIn title for {slug} is {len(own)} characters, over {LI_MAX}")
        return own
    if len(title) <= LI_MAX:
        return title
    head = title[:LI_MAX + 1]
    cut = max(head.rfind(", "), head.rfind(": "), head.rfind("; "))
    if cut < 60:
        cut = head.rfind(" ")
    return title[:cut].rstrip(" ,:;")


KIT_TITLE_STYLE = "display:block;margin:.6rem 0 0"


def kit_title(text, dest_file, kind):
    m_slug = re.fullmatch(r"articles/([^/]+)\.(?:html|md)", dest_file)
    if not m_slug or "lkit-title" in text or "LinkedIn title" in text or KIT_LAST not in text:
        return text
    if kind == "html":
        h1 = re.search(r"<h1[^>]*>(.*?)</h1>", text, re.S)
        if not h1:
            return text
        title = html_lib.unescape(re.sub(r"<[^>]+>", "", h1.group(1))).strip()
        t = li_title(m_slug.group(1), " ".join(title.split()))
        add = (f'<span class="lkit-title" style="{KIT_TITLE_STYLE}"><b>LinkedIn title</b> ({len(t)} of {LI_MAX} '
               f'characters): <span style="user-select:all">{html_lib.escape(t, quote=False)}</span></span>')
        box = re.search(r'<aside class="lkit" aria-label="For LinkedIn">.*?</aside>', text, re.S)
        if not box or KIT_LAST not in box.group(0):
            return text
        new = box.group(0).replace(KIT_LAST, KIT_LAST + add, 1)
        return text[:box.start()] + new + text[box.end():]
    heads = re.findall(r"^# (.+)$", text, re.M)   # the first is the twin's title line, the second the article's
    if not heads:
        return text
    t = li_title(m_slug.group(1), heads[-1 if len(heads) > 1 else 0].strip())
    line = next((ln for ln in text.split("\n") if ln.startswith("**Posting this article on LinkedIn?**")), None)
    if not line or KIT_LAST not in line:
        return text
    return text.replace(line, line + f"\n\n**LinkedIn title** ({len(t)} of {LI_MAX} characters): {t}", 1)


def issue_foot(text, dest_file, kind):
    if kind not in ("html", "md") or not ISSUE_PAGE.fullmatch(dest_file):
        return text
    for what, pattern in (("subscribe paragraph", ISSUE_FOOT[kind]), ("LinkedIn box", ISSUE_KIT[kind])):
        n = len(pattern.findall(text))
        if n != 1:
            sys.exit(f"sync: {dest_file}: the issue's {what} is in the page {n} times, not once. sgit.ai changed "
                     f"the foot of its issues, so this rule is stale (item 15 in the docstring)")
    site, sub = f"https://{HOST}/articles/index.html", f"https://{HOST}/subscribe/"
    if kind == "html":
        foot = (f'Every article it links to is on <a href="{site}">{HOST}</a>, with its sources and its data. '
                f'To get the next issue by email, <a href="{sub}">subscribe at {HOST}/subscribe</a>.')
    else:
        foot = (f'Every article it links to is on [{HOST}]({site}), with its sources and its data. '
                f'To get the next issue by email, [subscribe at {HOST}/subscribe]({sub}).')
    text = ISSUE_FOOT[kind].sub(lambda m: foot, text, count=1)

    def kit(m):
        box = KIT_LIST[kind].sub("\n" if kind == "md" else "", m.group(0), count=1)
        if box.count(KIT_LAST) != 1:
            sys.exit(f"sync: {dest_file}: the LinkedIn box no longer says {KIT_LAST!r}; item 15 is stale")
        return box.replace(KIT_LAST, KIT_LAST + " Its images copy with it.")
    return ISSUE_KIT[kind].sub(kit, text, count=1)


# Item 20: a rule that --reapply can run again over the pages on disk (see the docstring).
OLD_FRONT = "articles/index.html"
OLD_FRONT_TITLE = "Every article: the front page as it stood on {}, SGit Newsroom"


def old_front_title(text):
    m = re.search(r"Edition of (\d{4}-\d\d-\d\d)", text)
    if not m:
        return text
    y, mo, d = (int(x) for x in m.group(1).split("-"))
    months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October",
              "November", "December"]
    title = OLD_FRONT_TITLE.format(f"{d} {months[mo - 1]} {y}")
    text = re.sub(r"(<title>).*?(</title>)", lambda m: m.group(1) + title + m.group(2), text, count=1, flags=re.S)
    return re.sub(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")',
                  lambda m: m.group(1) + html_lib.escape(title) + m.group(2), text)


# Item 22: what this site counts, on the meter page.
METER_PAGE = {"html": "meter/index.html", "md": "meter/index.md"}
NO_ANALYTICS = ("Nothing listens to these on this site: there is no analytics. They are there so a site that wants to count, "
                "for example, how many readers decline and why, can do it in its own code and say so.")
COUNTS_SENTENCE = {
    "html": 'On this site, the page counting described in <a href="#what-this-site-counts">What this site counts</a> listens '
            'to <code>sg:meter.rated</code> and <code>sg:meter.declined</code> only.',
    "md": "On this site, the page counting described in [What this site counts](#what-this-site-counts) listens to "
          "`sg:meter.rated` and `sg:meter.declined` only.",
}
COUNTS_P = [
    "This is the privacy notice for our page counting. This site does track visits, and it does so anonymously. We carry no "
    "adverts, and we do not follow you to other sites. The first time you open a page, your browser makes a random "
    "visitor ID and keeps it in this site's local storage. It is not a cookie, and it is not made from anything about you "
    "or your device. It lets us see that the same browser came back, so that we can understand how the newsroom is used, "
    "without knowing who you are. It lasts for up to 365 days, and then your browser makes a new one. Pause deletes it, "
    "and so does clearing the data of this site. We started this on 24 December 2026; before that, there was no visitor ID.",
    "Your browser also works out a two-letter country, such as PT or GB, from its own time zone setting. No address is used "
    "for it, and no other company is asked. It is a guess: a traveller, or a clock set to another place, gives another country. "
    "It goes in each note, next to the visitor ID, and it helps us to see where our readers are. We started this on "
    "26 December 2026.",
    "When you open a page, your browser sends one note; when you leave it, one more. The notes carry the visitor ID and the "
    "country, and they say which page, which site you came from (the site's name only, not the page), whether the screen is a phone, "
    "tablet or desktop, how many seconds the page was in front of you, how far down you scrolled, and, if you use the "
    "reading meter, the share you read, which sections you read, your usefulness rating and any reason you gave for not "
    "paying. If the link that you followed has a campaign tag in its address (via, utm_campaign or utm_source), the notes "
    "say which tag, and if your browser says that it is automated, or a search engine's robot, they say which kind. "
    "A random number, new each time a page opens, joins the notes of that visit; your browser does not keep it, and it is "
    "stored with the notes in our private vault. The notes never include your name, your e-mail, your balance, what you paid, your personas or the reading history "
    "kept in your browser.",
    "Each note is sealed in your browser to our key before it leaves, and dropped into a write-only box in an encrypted "
    "vault. Nobody but us can open it. The visitor ID links the notes from one browser, on this site only. Your "
    "IP address is not in the notes. The service that takes them, our own SG/Send at dev.send.sgraph.ai, sees it, as any "
    "server your browser talks to does. No analytics company is involved.",
]
# 27 December 2026: how long the notes are kept, said by Dinis Cruz; the drain (tools/obs_drain.py, --retain 400) drops older rows.
COUNTS_P_KEEP_27 = ("We keep the individual notes for up to 400 days, and then we delete them. The daily totals, which are counts and carry "
                 "no visitor ID, stay for as long as this site runs.")
# 28 December 2026: the history of the vault still holds what was deleted; clearing it is a separate process, later (Dinis Cruz).
COUNTS_P_KEEP_28 = ("We keep the individual notes for up to 400 days, and then we delete them from our records. The vault keeps a history, "
                 "so older versions of it still hold those notes, encrypted, and only we can open them. Clearing that history is work "
                 "that we have not done yet. The daily totals, which are counts and carry no visitor ID, stay for as long as this site runs.")
# 28 December 2026, later: the notes are kept while the site runs (Dinis Cruz); the drain no longer drops this site's rows. Shared identities: 400 days.
COUNTS_P_KEEP = ("We keep the notes and the daily totals for as long as this site runs. The notes have no name and no e-mail, so we can't "
                 "tell who a note is about. They do have the random visitor ID that your browser keeps, which links the notes from one "
                 "browser. An email, account ID or name that you choose to share is kept for 400 days.")
COUNTS_P_26B = COUNTS_P
COUNTS_P = COUNTS_P_26B + [COUNTS_P_KEEP]
# 26 December 2026, v0.14.399: without the campaign tag, the kind of robot and the number of each visit, which the notes did carry.
COUNTS_P_26 = [
    "This is the privacy notice for our page counting. This site does track visits, and it does so anonymously. We carry no "
    "adverts, and we do not follow you to other sites. The first time you open a page, your browser makes a random "
    "visitor ID and keeps it in this site's local storage. It is not a cookie, and it is not made from anything about you "
    "or your device. It lets us see that the same browser came back, so that we can understand how the newsroom is used, "
    "without knowing who you are. It lasts for up to 365 days, and then your browser makes a new one. Pause deletes it, "
    "and so does clearing the data of this site. We started this on 24 December 2026; before that, there was no visitor ID.",
    "Your browser also works out a two-letter country, such as PT or GB, from its own time zone setting. No address is used "
    "for it, and no other company is asked. It is a guess: a traveller, or a clock set to another place, gives another country. "
    "It goes in each note, next to the visitor ID, and it helps us to see where our readers are. We started this on "
    "26 December 2026.",
    "When you open a page, your browser sends one note; when you leave it, one more. The notes carry the visitor ID and the "
    "country, and they say which page, which site you came from (the site's name only, not the page), whether the screen is a phone, "
    "tablet or desktop, how many seconds the page was in front of you, how far down you scrolled, and, if you use the "
    "reading meter, the share you read, which sections you read, your usefulness rating and any reason you gave for not "
    "paying. They never include your name, your e-mail, your balance, what you paid, your personas or the reading history "
    "kept in your browser.",
    "Each note is sealed in your browser to our key before it leaves, and dropped into a write-only box in an encrypted "
    "vault. Nobody but us can open it. The visitor ID links the notes from one browser, on this site only. We never see "
    "your IP address (the vault host does, as any site your browser talks to does), and no other company is involved.",
]
# 24 to 26 December 2026: a visitor ID, and no country; a page that carries these paragraphs is brought up to date.
COUNTS_P_24 = [
    "This site does track visits, and it does so anonymously. The first time you open a page, your browser makes a random "
    "visitor ID and keeps it in this site's local storage. It is not a cookie, and it is not made from anything about you "
    "or your device. It lets us see that the same browser came back, so that we can understand how the newsroom is used, "
    "without knowing who you are. It lasts for up to 365 days, and then your browser makes a new one. Pause deletes it, "
    "and so does clearing the data of this site. We started this on 24 December 2026; before that, there was no visitor ID.",
    "When you open a page, your browser sends one note; when you leave it, one more. The notes carry the visitor ID, and "
    "they say which page, which site you came from (the site's name only, not the page), whether the screen is a phone, "
    "tablet or desktop, how many seconds the page was in front of you, how far down you scrolled, and, if you use the "
    "reading meter, the share you read, which sections you read, your usefulness rating and any reason you gave for not "
    "paying. They never include your name, your e-mail, your balance, what you paid, your personas or the reading history "
    "kept in your browser.",
    "Each note is sealed in your browser to our key before it leaves, and dropped into a write-only box in an encrypted "
    "vault. Nobody but us can open it. The visitor ID links the notes from one browser, on this site only. We never see "
    "your IP address (the vault host does, as any site your browser talks to does), and no other company is involved.",
]
# Before 24 December 2026 the site kept no visitor ID; a page that carries these paragraphs is brought up to date.
COUNTS_P_OLD = [
    "This site counts how its pages are read, without cookies and without knowing who you are. When you open a page, your "
    "browser sends one note; when you leave it, one more. The notes say which page, which site you came from (the site's "
    "name only, not the page), whether the screen is a phone, tablet or desktop, how many seconds the page was in front of "
    "you, how far down you scrolled, and, if you use the reading meter, the share you read, which sections you read, your "
    "usefulness rating and any reason you gave for not paying. They never include your balance, what you paid, your "
    "personas or your reading history.",
    "Each note is sealed in your browser to our key before it leaves, and dropped into a write-only box in an encrypted "
    "vault. Nobody but us can open it. A random number links the two notes of one page visit; it is never stored and is "
    "gone when you leave the page, so nothing links one visit to the next. We never see your IP address (the vault host "
    "does, as any site your browser talks to does), and no other company is involved.",
]
COUNTS_WHAT = ("What we do with it: a daily report, as counts, of page views, reading, new and returning visitors, countries, and the paths "
               "that people take from page to page. No visitor ID is in the report. It is a private vault; Dinis Cruz and the "
               "agents he names hold its key.")
COUNTS_WHAT_24 = ("What we do with it: a daily report, as counts, of page views, reading, new and returning visitors, and the paths "
               "that people take from page to page. No visitor ID is in the report. It is a private vault; Dinis Cruz and the "
               "agents he names hold its key.")
COUNTS_WHAT_OLD = ("What we do with it: a daily report of page views and reading, as counts, read by Dinis Cruz and the agents "
               "he names. The daily report is a private vault; Dinis Cruz and the agents he names hold its key.")
# The template's public repository (confirmed public by cl-1.observability, 14 December 2026).
OBS_TEMPLATE = "https://github.com/SovereignWebsite/Site__Template__Observability"
# Before that link, item 22 ended its section with the snippet's path alone; a page carrying that wording is brought up to date.
CODE_OPEN_OLD = {"html": '<a href="../assets/obs/sg-obs.js">assets/obs/sg-obs.js</a>.</p>',
                 "md": "[assets/obs/sg-obs.js](../assets/obs/sg-obs.js).\n"}
PAUSE_OLD = {
    "html": "  <p>If your browser sends Do Not Track or Global Privacy Control, nothing is sent. You can also pause it on "
            "this device: <span data-sg-obs-switch></span></p>\n",
    "md": "If your browser sends Do Not Track or Global Privacy Control, nothing is sent. You can also pause it on this "
          "device, with the switch in this section of [the meter page](https://newsroom.sgit.ai/meter/index.html#what-this-site-counts).\n\n",
}
PAUSE = {
    "html": "  <p>If your browser sends Do Not Track or Global Privacy Control, nothing is sent and no visitor ID is kept. "
            "You can also pause it on this device: <span data-sg-obs-switch></span></p>\n"
            "  <p>And you can see every note that this page has sent, as it was before it was sealed: "
            "<span data-sg-obs-panel></span></p>\n",
    "md": "If your browser sends Do Not Track or Global Privacy Control, nothing is sent and no visitor ID is kept. You can "
          "also pause it on this device, and see every note that the page has sent, in this section of [the meter "
          "page](https://newsroom.sgit.ai/meter/index.html#what-this-site-counts).\n\n",
}
COUNTS_SECTION = {
    "html": ('  <h2 id="what-this-site-counts">What this site counts</h2>\n'
             + "".join(f"  <p>{html_lib.escape(x, quote=False)}</p>\n" for x in COUNTS_P)
             + PAUSE["html"]
             + f"  <p>{COUNTS_WHAT} The code is open, on this site: "
               '<a href="../assets/obs/sg-obs.js">assets/obs/sg-obs.js</a>, and so is '
               f'<a href="{OBS_TEMPLATE}">the template it comes from</a>.</p>\n\n'),
    "md": ("## What this site counts\n\n" + "".join(f"{x}\n\n" for x in COUNTS_P)
           + PAUSE["md"]
           + f"{COUNTS_WHAT} The code is open, on this site: [assets/obs/sg-obs.js](../assets/obs/sg-obs.js), and so is "
             f"[the template it comes from]({OBS_TEMPLATE}).\n\n"),
}
STORED_HEAD = {"html": '  <h2 id="storage">What is stored</h2>', "md": "## What is stored"}


def what_this_site_counts(text, kind):
    if "What this site counts" in text and NO_ANALYTICS not in text:
        esc = (lambda x: html_lib.escape(x, quote=False)) if kind == "html" else (lambda x: x)
        wrap = (lambda xs: "".join(f"  <p>{esc(x)}</p>\n" for x in xs)) if kind == "html" else (lambda xs: "".join(f"{x}\n\n" for x in xs))
        if wrap(COUNTS_P_OLD) in text:                                                # applied before the visitor ID
            text = text.replace(wrap(COUNTS_P_OLD), wrap(COUNTS_P), 1)
            text = text.replace(PAUSE_OLD[kind], PAUSE[kind], 1)
        text = text.replace(wrap(COUNTS_P_24), wrap(COUNTS_P), 1)                     # applied before the country
        text = text.replace(wrap(COUNTS_P_26), wrap(COUNTS_P), 1)                     # applied before every field was listed
        text = text.replace(wrap([COUNTS_P_KEEP_27]), wrap([COUNTS_P_KEEP]), 1)       # applied before it named the vault's history
        text = text.replace(wrap([COUNTS_P_KEEP_28]), wrap([COUNTS_P_KEEP]), 1)       # applied before the notes were kept while the site runs
        if wrap(COUNTS_P) not in text:
            text = text.replace(wrap(COUNTS_P_26B), wrap(COUNTS_P), 1)                # applied before it said how long notes are kept
        text = text.replace(COUNTS_WHAT_24, COUNTS_WHAT, 1)
        text = text.replace(COUNTS_WHAT_OLD, COUNTS_WHAT, 1)                          # the report counts returning visitors too
        if OBS_TEMPLATE not in text and text.count(CODE_OPEN_OLD[kind]) == 1:      # applied before the template link existed
            new = {"html": f'<a href="../assets/obs/sg-obs.js">assets/obs/sg-obs.js</a>, and so is <a href="{OBS_TEMPLATE}">the template it comes from</a>.</p>',
                   "md": f"[assets/obs/sg-obs.js](../assets/obs/sg-obs.js), and so is [the template it comes from]({OBS_TEMPLATE}).\n"}[kind]
            text = text.replace(CODE_OPEN_OLD[kind], new, 1)
        return text                                       # already applied
    for what, n in (("the no-analytics sentence", text.count(NO_ANALYTICS)), ('"What is stored"', text.count(STORED_HEAD[kind]))):
        if n != 1:
            sys.exit(f"sync: {METER_PAGE[kind]}: {what} is in the page {n} times, not once; sgit.ai changed the meter page, "
                     f"so item 22 is stale")
    text = text.replace(NO_ANALYTICS, COUNTS_SENTENCE[kind], 1)
    return text.replace(STORED_HEAD[kind], COUNTS_SECTION[kind] + STORED_HEAD[kind], 1)


def local_rules(text, dest_file, kind):
    if dest_file == METER_PAGE.get(kind):
        return what_this_site_counts(text, kind)                                         # item 22
    if kind != "html":
        return text
    if dest_file == OLD_FRONT:
        return old_front_title(text)                                                     # item 20
    return text


def reapply():
    """Run local_rules over the imported pages on disk and record their new hashes; touches nothing else."""
    record = json.loads(RECORD.read_text())
    n = 0
    for d, f in record["files"].items():
        kind = d.rsplit(".", 1)[-1]
        if kind not in ("html", "md"):
            continue
        p = ROOT / d
        if not p.exists():
            continue
        before = p.read_text(encoding="utf-8")
        if content_sha(before.encode("utf-8"), d) != f["sha256"]:
            sys.exit(f"sync --reapply: {d} differs from what the last import wrote; run validate.js and fix that first")
        after = local_rules(before, d, kind)
        if after != before:
            p.write_text(after, encoding="utf-8")
            f["sha256"] = content_sha(after.encode("utf-8"), d)
            n += 1
    RECORD.write_text(json.dumps(record, indent=1, ensure_ascii=False) + "\n")
    print(f"sync --reapply: {n} imported page(s) rewritten by items 20 to 22, and their hashes recorded")


def transform(text, src_file, dest_file, kind):
    text = unmoved(text, dest_file, kind)
    text = ABS_SRC.sub(rewrite_abs, text)
    if kind == "html":
        # Attributes of real tags only. A code sample on a page is escaped (&lt;script src="/x"&gt;)
        # and is something a reader copies; rewriting the attribute-shaped text inside it changed
        # SG Meter's install instructions on the first run of this script.
        text = REAL_TAG.sub(
            lambda t: URL_ATTR.sub(lambda m: f'{m.group(1)}="{rewrite_url(m.group(2), src_file, dest_file)}"',
                                   t.group(0)), text)
        depth = dest_file.count("/")
        text = re.sub(r'(<html[^>]*\bdata-root=")[^"]*(")', lambda m: m.group(1) + "../" * depth + m.group(2), text, count=1)
        # The page loader: sgit.ai's stylesheet has a different name here and its site chat
        # does not come across. Its freshness check is deliberately left naming sgit.ai, so
        # it does nothing here: the page carries sgit.ai's release number, and comparing that
        # with this site's would reload every page against the wrong version.
        text = text.replace("'assets/site.css'", "'assets/newsroom.css'")
        text = text.replace("js(sg,'assets/site-chat.js');", "")
        # The edition line's last item named the sgit.ai release that built the page. Here it names
        # this site's own release, the one in the nav and the footer, restamped by chrome.py: five
        # readers counted three version numbers for one site, and "edition from sgit.ai v0.7.39"
        # was one of them, added by this script in v0.6.0.
        text = re.sub(r'<span>sgit\.ai &middot; v\d+\.\d+\.\d+</span>',
                      f'<span>{HOST} &middot; {THIS_VERSION}</span>', text)
        # A byline's "site v0.7.36" is the sgit.ai release the article was published in, and links
        # to sgit.ai's release history. On sgit.ai "site" meant the site you were reading; here it
        # means somebody else's, so the label says whose.
        m_own = re.fullmatch(r"articles/([^/]+)\.html", dest_file)
        if m_own and m_own.group(1) in AUTHORED:
            text = re.sub(r'<a href="https://sgit\.ai/admin/versions\.html" title="The site release'
                          r' it was published in">site (v\d+\.\d+\.\d+)</a>',
                          r'<a href="../admin/versions.html" title="The newsroom release it was published in">newsroom \1</a>',
                          text)
        text = re.sub(r'(<a href="https://sgit\.ai/admin/versions\.html" title=")The site release'
                      r'( it was published in">)site (v\d+\.\d+\.\d+</a>)',
                      r'\1The sgit.ai release\2sgit.ai \3', text)
        if dest_file != src_file:
            # Script-string paths (the dynamic imports and fetches), re-based to the new depth.
            # A re-based path that loses its ../ must gain ./ : import('assets/x.js') is a bare
            # module specifier and the browser refuses it, where import('./assets/x.js') loads.
            def script_path(m):
                p = rewrite_url(m.group(2) + m.group(3), src_file, dest_file)
                if not p.startswith(("../", "./", "/", "http")):
                    p = "./" + p
                return m.group(1) + p + m.group(1)
            text = re.sub(r"""(['"])((?:\.\./)+)((?:assets|articles|newsroom|account|subscribe|meter|og)/[^'"]*)\1""",
                          script_path, text)
        # The top-up link is this site's own: sgit.ai keeps the simulated cart, and a link that
        # returns to newsroom.sgit.ai must only be on pages served from newsroom.sgit.ai, because a
        # reader's credit lives in the browser storage of the origin they return to.
        text = own_meter(text, dest_file)
        link = topup_link()
        if link:
            text = re.sub(r'("topup": \{"amount": \d+, "link": )""', lambda m: m.group(1) + json.dumps(link), text)
        text = retitle(text, front=(src_file == "articles/index.html"))
        if src_file == "articles/index.html":
            text = lighten_index(text)
            # One front page at two addresses names one canonical address: the root.
            text = re.sub(r'(<link rel="canonical" href=")[^"]*(")', rf'\1https://{HOST}/\2', text, count=1)
            text = re.sub(r'(<meta property="og:url" content=")[^"]*(")', rf'\1https://{HOST}/\2', text, count=1)
        text = numbered(text, dest_file, "html")
        text = apply_text_overrides(text, dest_file, "html")
        text = issue_foot(text, dest_file, "html")
        text = cover_in_repo(text, dest_file, "html")            # item 17
        text = kit_title(text, dest_file, "html")                # item 19
        text = local_rules(text, dest_file, "html")              # items 20 to 22
        if dest_file.startswith("articles/"):
            text = vault_video.html_text(text, dest_file)        # item 14
            text = youtube_embed.html_text(text, dest_file)      # item 15
            text = film_embed.html_text(text, dest_file)         # item 16
            text = video_catalogue.html_text(text, dest_file)    # item 18
    elif kind == "md":
        text = MD_LINK.sub(lambda m: m.group(1) + rewrite_url(m.group(2), src_file, dest_file) + m.group(3), text)
        m_own = re.fullmatch(r"articles/([^/]+)\.md", dest_file)
        if m_own and m_own.group(1) in AUTHORED:
            text = re.sub(r'\[site (v\d+\.\d+\.\d+)\]\(https://sgit\.ai/admin/versions\.md\)',
                          rf'[newsroom \1](https://{HOST}/admin/versions.html)', text)
        text = re.sub(r'\[site (v\d+\.\d+\.\d+)\]\((https://sgit\.ai/admin/versions\.md)\)',
                      r'[sgit.ai \1](\2)', text)
        # The same ambiguity in the line every twin opens with: "site v0.7.40" is the sgit.ai release
        # that generated the file, not this site's. (index.md gets this site's own stamp appended.)
        text = re.sub(r'\u00b7 site (v\d+\.\d+\.\d+) \u00b7 this file is generated',
                      lambda m: f'\u00b7 sgit.ai {m.group(1)} \u00b7 this file is generated', text)
        text = numbered(text, dest_file, "md")
        text = apply_text_overrides(text, dest_file, "md")
        text = issue_foot(text, dest_file, "md")
        text = cover_in_repo(text, dest_file, "md")              # item 17
        text = kit_title(text, dest_file, "md")                  # item 19
        text = local_rules(text, dest_file, "md")                # item 22
        if dest_file.startswith("articles/"):
            text = vault_video.md_text(text)                       # item 14
            text = youtube_embed.md_text(text)                     # item 15
            text = film_embed.md_text(text)                        # item 16
            text = video_catalogue.md_text(text)                   # item 18
    return text


def source_meta(src):
    def git(*args):
        return subprocess.run(["git", "-C", str(src), *args], capture_output=True, text=True).stdout.strip()
    version = (src / "version.txt").read_text().strip() if (src / "version.txt").exists() else ""
    return {
        "repository": "https://github.com/SGit-AI/SGit-AI__Website",
        "commit": git("rev-parse", "HEAD"),
        "commit_date": git("log", "-1", "--format=%cs"),
        "subject": git("log", "-1", "--format=%s"),
        "version": version,
    }


def plan(src):
    """(source path, destination path) for every file that moves."""
    out = []
    for d in MOVED_DIRS:
        for p in sorted((src / d).rglob("*")):
            if p.is_file():
                rel = p.relative_to(src).as_posix()
                out.append((rel, rel))
    for s, d in MOVED_FILES.items():
        if (src / s).is_file():
            out.append((s, d))
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--from", dest="src", help="a checkout of SGit-AI/SGit-AI__Website")
    ap.add_argument("--reapply", action="store_true", help="re-run items 20 to 22 over the pages on disk; no import")
    ap.add_argument("--check", action="store_true", help="report what would change, write nothing")
    ap.add_argument("--authored", default="", help="comma-separated slugs of articles written here (publish.py)")
    ap.add_argument("--source-meta", help="a JSON file that replaces the record's source (publish.py)")
    args = ap.parse_args()
    if args.reapply:
        return reapply()
    if not args.src:
        ap.error("--from is required")
    AUTHORED.update(x for x in args.authored.split(",") if x)
    src = Path(args.src).resolve()
    if not (src / "articles/index.html").exists() or not (src / "admin/build/build_pages.py").exists():
        sys.exit(f"sync: {src} is not a checkout of the sgit.ai website")

    NUMBERS.update(ids.assign(src))
    previous = json.loads(RECORD.read_text())["files"] if RECORD.exists() else {}
    files, problems = {}, []
    moved = plan(src)
    # Before anything is transformed: which image files do the moved pages point at that are not
    # in the moved tree? They are copied, so a link to one can stay relative.
    deps, unresolved = find_dependencies(src, moved)
    register_dependencies(deps)
    for s, d in moved + [(t, t) for t in sorted(deps)]:
        raw = (src / s).read_bytes()
        kind = Path(s).suffix.lstrip(".")
        if VERBATIM.search(s) or not TEXT.search(s):
            out = raw
        else:
            out = transform(raw.decode("utf-8"), s, d, kind).encode("utf-8")
        if d == "index.md":
            version = (ROOT / "admin/build/version.txt").read_text().strip()
            out += (f"\n\n---\n\n*{HOST} \u00b7 site {version} \u00b7 the front page, imported from "
                    f"sgit.ai. This site's own index is [llms.txt](llms.txt).*\n").encode("utf-8")
        if VERBATIM.search(s) and out != raw:
            problems.append(f"{d}: a verbatim file would change")
        files[d] = {"from": s, "sha256_source": sha(raw), "sha256": content_sha(out, d),
                    "_out": out}
        if s in deps:
            files[d]["needed_by"] = sorted(deps[s])

    # Never overwrite or delete a file this site wrote itself.
    for d in files:
        p = ROOT / d
        if p.exists() and d not in previous:
            if d in REPLACES:
                snap = archive_holds(d)
                if not snap:
                    problems.append(f"{d}: this site's own page; archive it first (python3 admin/build/archive.py --snapshot)")
            else:
                problems.append(f"{d}: exists and was not written by a previous sync; refusing to overwrite")
    stale = [d for d in previous if d not in files]
    if problems:
        for p in problems:
            print("  ✗ " + p, file=sys.stderr)
        sys.exit(f"sync: {len(problems)} problem(s), nothing written")

    for o in text_overrides():
        missed = [f for f in o["files"] if (o["id"], f) not in APPLIED]
        if missed:
            sys.exit(f"sync: the text rule {o['id']} names files it did not reach: {missed}")
    for target, pages in sorted(unresolved.items()):
        print(f"  ! sgit.ai itself points at {target} and the file is not there ({len(pages)} page(s)); "
              f"it fails there too, and is not fixed here", file=sys.stderr)
    changed = [d for d, f in files.items()
               if not (ROOT / d).exists() or content_sha((ROOT / d).read_bytes(), d) != f["sha256"]]
    if args.check:
        print(f"sync --check: {len(changed)} file(s) would change, {len(stale)} would be removed")
        return

    for d in changed:
        p = ROOT / d
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(files[d]["_out"])
    for d in stale:
        (ROOT / d).unlink(missing_ok=True)

    meta = json.loads(Path(args.source_meta).read_text()) if args.source_meta else source_meta(src)
    record = {
        "what": "The SGit Newsroom, imported from sgit.ai's built pages at the same paths. "
                "Written by admin/build/sync_newsroom.py; do not edit the imported files by hand.",
        "sha256": "sha256_source is the file as sgit.ai serves it. sha256 is the file as imported, "
                  "with the site nav, the site footer, the agent-chip stamp and the index.md version "
                  "line emptied, because chrome.py restamps those on every release. validate.js "
                  "check 11 recomputes it for every file listed here.",
        "source": meta,
        "host": HOST,
        "text_overrides": [{"id": o["id"], "files": o["files"], "why": o["why"]} for o in text_overrides()],
        "counts": {
            "files": len(files),
            "pages": sum(1 for d in files if d.endswith(".html")),
            "articles": sum(1 for d in files if re.fullmatch(r"articles/[^/]+\.html", d)
                            and d not in ("articles/index.html", "articles/graphs.html")),
            "verbatim": sum(1 for f in files.values() if f["sha256"] == f["sha256_source"]),
            "dependencies": len(deps),
            "text_overrides": len(text_overrides()),
            "unresolved_on_sgit_ai": len(unresolved),
        },
        "files": {d: {k: v for k, v in f.items() if k != "_out"} for d, f in sorted(files.items())},
    }
    RECORD.write_text(json.dumps(record, indent=1, ensure_ascii=False) + "\n")
    c = record["counts"]
    print(f"sync: sgit.ai {meta['version']} ({meta['commit'][:7]}) -> {HOST}: "
          f"{c['files']} files, {c['pages']} pages, {c['articles']} articles; "
          f"{c['dependencies']} dependency images; "
          f"{len(changed)} written, {len(stale)} removed, {c['verbatim']} byte-identical to source")


def archive_holds(path):
    try:
        sys.path.insert(0, str(Path(__file__).parent))
        import archive
        return any(s["from"] == path and (ROOT / s["to"]).exists() for s in archive.SNAPSHOTS)
    except Exception:
        return False


if __name__ == "__main__":
    main()
