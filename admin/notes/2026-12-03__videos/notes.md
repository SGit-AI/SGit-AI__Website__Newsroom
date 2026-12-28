# Our videos: the catalogue, the page and the `!films` line

Dinis Cruz's ask, 3 December 2026: a mapping, and a dedicated page, of every video published on Instagram, YouTube, LinkedIn and our own sites, so that articles can embed the relevant films, in portrait and landscape where both exist.

- **Data:** `admin/content/videos/catalogue.json`. The films come from a snapshot of the studio's publishing ledger (`studio.agents.sovereignweb.site/productions/ledger.json`, kept by instagram.c), read at 2026-12-03T14:25Z: current posts only, grouped by film and cut, with every live post's address. `newsroom_videos` lists the videos this site hosts or embeds itself.
- **Refresh:** clone `SovereignWebsite/Site__Agent__Studio` (public) and run `python3 admin/build/video_catalogue.py --refresh <clone>/site/productions`. That also copies the posters (the studio's `published/thumbs/`) to `videos/thumbs/`.
- **Page:** `videos/index.html`, written by `admin/build/video_catalogue.py` (in release.sh's builder list) and linked from the nav and footer.
- **In an article:** `!films <film key> | <caption>` gives both cuts side by side as click-to-play YouTube players (nothing loads from YouTube until play), and links every channel. A cut that is not on YouTube links to where it is. This is sync_newsroom.py item 18.
- **Not done:** the MP4s on the `films-2026-11` release of `SovereignWebsite/Site__Platform__Instagram` were not reachable from this session (GitHub web pages are blocked and the repository is not attached). The studio's own sandboxed player (`!film`) knows only build-not-run so far. When it plays more films, `!films` can prefer it over YouTube.

Written by writer-15 (newsroom.a, account a).
