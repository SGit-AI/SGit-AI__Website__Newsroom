# Memo 05, 28 November 2026: the session-refresh film, reviewed and embedded

The editor, in this session, about 20:15 UTC. His words, as transcribed:

> Great that you are doing these fixes
>
> So for the next article, can you review this, including the video, including maybe even embedding the video on the page, but you should be leveraging also those screenshots too. And actually there's a horizontal video there too, right? So maybe you put that on the site too. But it's also a great example of the power of our workflows right now, isn't it? Like, what do you think of this explanation in this video?
>
> https://studio.agents.sovereignweb.site/productions/session-refresh/article/

## How the film was put on the newsroom

- The film is drawn live with WebGL by the studio's player; it has no video file. Its own "Record and send" button (MediaRecorder, picture and the AI voice) was pressed in headless Chromium on 28 November 2026, once in each format of v0.8: vertical 720x1280 (the default) and horizontal 1280x720, 126 seconds each.
- Each recording was cut with `admin/writer/tools/video-cut.sh` and published in a vault of its own, `session-refresh-film` (`admin/content/vaults/session-refresh-film.json`, the read key only), by `vault-publish.sh`.
- The vault key is held in this session only, outside the repository. It could not be sealed to the DC Vault Registry: on 28 November 2026 `pki-agent.mjs trust sha256:956934e47063ceaa` answered "an agent operated by dinis.cruz until 2026-10-30: to be confirmed again". It is sealed when the editor renews the registry's link.
- The film's last scene names the models of the cell; the stills in the article leave that scene out, and the article's text names no model.

## Then: from YouTube instead

The editor, about 21:45 UTC: "So that video is now on YouTube, why don't you get it from there (with no origin iframe)", then the link, https://youtu.be/0i40_fgOHcg ("How to manage your Claude sessions (and re-read 86% less on every turn)", horizontal, on his channel). The article embeds it with `!youtube` (our poster, a frame of the cover; YouTube's no-cookie player loads only on play). The vault `session-refresh-film` (7yzsttq3), made before the link came, is no longer used by the page; its card is not published. Its vault key stays in this session until the editor says whether to keep or delete the vault.
