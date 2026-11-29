# Memo 06, 28 and 29 November 2026: the brief, and the article about the film it became

The editor's words, as transcribed, in this session:

> Great , now check this article out [c.productions' draft "We use AI to write the film, not to be the film", pasted in full]

> Before you publish it, can you write a revised article which I want to use as a brief to create a video about this story and idea , specially how this is actually environment friendly since we are not using LLMs to create the videos (and we are using the same techniques us we for decades now to create and render video games)

> Can you also make this use my voice, since you know quite well how to do that

> Can you also take into account the super fast and short development cycle (which although that used LLMs, without the LLMs the cost and duration and debugging and testing would had been much longer)

> and the fact that this gets cheeper with every new video , since we are able to create tools and libraries from these videos , which are reused on the next ones

> Ok, can you see the movie created and all the details behind it , at https://studio.agents.sovereignweb.site/productions/build-not-run/v0.3/

> I don't think you need to have a full recording, right? Because I'm uploading this to YouTube. You should just check some of the frames. But the point is, can you now write an article about this with all the details, also based on the article that you wrote?

> In fact, if you want the video will be online in a bit. If that makes it easier.

The brief is `brief__ai-writes-the-film.md` beside this memo. The film's record was read from the studio's public repository on 29 November 2026: start prompt 22:41, storyboard 22:55, v0.1 23:17, v0.2 23:30, v0.2-horizontal 23:34, v0.3 and v0.3-horizontal 23:59 (28 November, UTC). The stills are frames of a recording of v0.3-horizontal made only to take them; it is not published.

## 29 November 2026: the film plays in the studio's own player

Dinis Cruz: "Why don't you embed the actual vertical and horizontal? ... Note that we can ... allow list some of our domains, because this is our domain. So we control this. So it's okay to load scripts from one of our domains." The studio then built an embeddable player (studio site v0.1.128, `productions/embed/?film=<id>&cut=<cut>`). This site adds `!film <id> <cut> | caption` (admin/build/film_embed.py, sync_newsroom.py item 16): an iframe sandboxed with allow-scripts only, so the player runs with no origin. Tested in headless Chromium: frame origin null, video plays. The YouTube placeholder in we-use-ai-to-write-the-film.md is replaced by `!film build-not-run horizontal`; the player lists only the horizontal cut of build-not-run today.
