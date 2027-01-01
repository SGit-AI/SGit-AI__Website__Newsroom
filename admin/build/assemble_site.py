#!/usr/bin/env python3
"""Copy what the site publishes into a folder, for the Pages artifact.

    python3 admin/build/assemble_site.py /tmp/site

Left out, because no page loads it (1 January 2027: the site was 1,099 MB, and GitHub Pages allows 1 GB):
  - admin/content/articles/images/   the source of the article pictures; the pages load articles/images/
  - articles/banners/<slug>.jpg      the LinkedIn cover of an article; its box links to it in the repository
Both stay in the repository. The covers of the newsletter issues are on their pages, so they stay on the site.

It stops if a published page still points at something that was left out.
"""
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SOURCE_IMAGES = "admin/content/articles/images/"
NO_COPY = {".git", ".github", ".sg_vault"}            # at any depth, as before


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    site = Path(sys.argv[1])
    images = ROOT / SOURCE_IMAGES

    def skip(folder, names):
        here = Path(folder)
        return {n for n in names if n in NO_COPY or here / n in (images, ROOT / ".claude/worktrees")}
    shutil.copytree(ROOT, site, ignore=skip, symlinks=True, dirs_exist_ok=True)
    out = {f.name for f in (site / "articles/banners").glob("*.jpg") if (site / "articles" / f"{f.stem}.html").exists()}
    for name in out:
        (site / "articles/banners" / name).unlink()
    use = re.compile(r'(?:src|href|content|data-src)="(?:https://newsroom\.sgit\.ai/|[./]*)((?:admin/content/articles/images|(?:articles/)?banners)/[^"/]+)"')
    shot = re.compile(r'data-shot="([^"]+)" data-dir="[^"]*banners/"')
    broken = []
    for page in site.rglob("*.html"):
        text = page.read_text(encoding="utf-8", errors="replace")
        bad = [u for u in use.findall(text) if u.startswith("admin/") or u.rsplit("/", 1)[1] in out]
        bad += [n for n in shot.findall(text) if n in out]
        broken += [f"{page.relative_to(site)} -> {u}" for u in bad]
    if broken:
        sys.exit("assemble_site: pages point at files that are left out:\n  " + "\n  ".join(broken[:20]))
    size = sum(f.stat().st_size for f in site.rglob("*") if f.is_file())
    print(f"assemble_site: {size / 1e6:,.0f} MB; left out {len(out)} article covers and {SOURCE_IMAGES}")
    if size > 950e6:
        print("::warning::the published site is over 950 MB, and GitHub Pages allows 1 GB")


main()
