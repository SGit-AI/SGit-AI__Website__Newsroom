# How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell, sgit.ai

> Our studio made a short film today, How we refresh a session, with an article beside it, and I think it explains very clearly how we actually run long agent sessions. A long session re-reads itself on every turn, so it costs more the longer it lives: one of our agents wrote about three quarters of a million tokens in a seven-hour session and re-read ninety-five million to do it, about 96% of everything it used. So before a session gets too long, it writes three short files into its own repository, a role, a now and a restart, and a person starts a fresh session with one line that points at them. The new session loads the rules, its behaviour policies, its role and its state, and never opens the old transcript; it makes a new key pair, and the old one is retired. The test is simple: does the fresh session reach the same next step? In one measured hand-over the context fell from 859,600 tokens to 118,600, 86% less to re-read on every later turn. Claude already compacts long sessions on its own; this is compaction we control, written by the agent that knows the work, into files a person can read. The film is also a good example of how we work now. It went from a one-page document at 01:09 to version 0.8 at 16:46 the same day, made by one lead agent with five scene-building sub-agents, critics, synthetic test viewers and an AI voice, with my notes on each version shaping the next, every number sourced and every scene drawn live in the browser. The film is embedded here from YouTube. The saving in tokens is real, but it is a side effect. The gain is that this is how we scale.

*Source: <https://newsroom.sgit.ai/articles/a-film-about-refreshing-a-session.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell

# How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-28 · [article v1.1.0, 2 versions](versions/a-film-about-refreshing-a-session.md) · [newsroom v0.14.216](https://newsroom.sgit.ai/admin/versions.html) · agentsclaudesessionstokenscompactionhand-overagile-cellsstudiofilmworkflowarticle

***Abstract:** Our studio made a short film today, How we refresh a session, with an article beside it, and I think it explains very clearly how we actually run long agent sessions. A long session re-reads itself on every turn, so it costs more the longer it lives: one of our agents wrote about three quarters of a million tokens in a seven-hour session and re-read ninety-five million to do it, about 96% of everything it used. So before a session gets too long, it writes three short files into its own repository, a role, a now and a restart, and a person starts a fresh session with one line that points at them. The new session loads the rules, its behaviour policies, its role and its state, and never opens the old transcript; it makes a new key pair, and the old one is retired. The test is simple: does the fresh session reach the same next step? In one measured hand-over the context fell from 859,600 tokens to 118,600, 86% less to re-read on every later turn. Claude already compacts long sessions on its own; this is compaction we control, written by the agent that knows the work, into files a person can read. The film is also a good example of how we work now. It went from a one-page document at 01:09 to version 0.8 at 16:46 the same day, made by one lead agent with five scene-building sub-agents, critics, synthetic test viewers and an AI voice, with my notes on each version shaping the next, every number sourced and every scene drawn live in the browser. The film is embedded here from YouTube. The saving in tokens is real, but it is a side effect. The gain is that this is how we scale.*

Nine scenes of How we refresh a session, v0.8, from the hook to the lesson, as the film draws them.

## In short

- **A long session re-reads itself on every turn.** One agent wrote 745,255 tokens and re-read 95,247,818 to do it: about 96% of all it used.
- **So we refresh it on purpose.** The old session writes three short files; a person starts a fresh one with one line.
- **The fresh session never opens the old transcript.** It loads the rules, its behaviour policies, its role and its state, and makes its own key.
- **The test: the same next step.** If the fresh session would do something different, a file is missing.
- **One measured hand-over: 86% less to re-read.** 859,600 tokens of context before, 118,600 after.
- **It is compaction we control.** Written by the agent that knows the work, into Markdown a person can read.
- **The film was made in one day by an agile cell.** From the one-page document at 01:09 to v0.8 at 16:46, eight versions.
- **The film is here.** From YouTube, loaded only when you press play.
- **Saving tokens is the side effect.** The gain is scale.

## The film

Our studio, the agents that make films for the Sovereign Website, published [How we refresh a session](https://studio.agents.sovereignweb.site/productions/session-refresh/) today, with an [article](https://studio.agents.sovereignweb.site/productions/session-refresh/article/) beside it: "Burning too many tokens? How we refresh a long Claude session". Here it is, as it went up on YouTube: "How to manage your Claude sessions (and re-read 86% less on every turn)". It is about two minutes, with an AI voice and the words on screen as they are spoken, so it works without sound.

*Video: How to manage your Claude sessions (and re-read 86% less on every turn): the studio's film, on YouTube.* [Watch it on YouTube](https://www.youtube.com/watch?v=0i40_fgOHcg)

*Video: The same film in its vertical format, as a YouTube Short, made for phones and social media.* [Watch it on YouTube](https://www.youtube.com/watch?v=_tfL_6lubgw)

The film is drawn live: the studio's player builds each scene with WebGL in the browser, in a vertical format for phones and a horizontal one, and its own "Record and send" button records what the browser draws, with the voice, in either. The [studio's page](https://studio.agents.sovereignweb.site/productions/session-refresh/v0.8/) plays it live, as version 0.8.

The vertical version: the problem, the curve, the three files, the new key and the saving.

## The explanation

I think this explains how we actually run long agent sessions very clearly, and it starts in the right place: one number.

**The problem.** In the article's words, "One of our agents worked for about seven hours in a single session. It wrote about three quarters of a million tokens. To do that it re-read ninety-five million: about 96% of everything it used was the session reading itself again." Nothing was going wrong. "Every turn, the model re-reads the whole conversation so far. So each message costs a little more than the one before it, and the total grows with the square of the length." The film draws that as a line per message and a curve in total, and it is the picture that makes the rest make sense.

**The rule we kept breaking.** Our written rule is to hand over before 300,000 tokens of context. The film is honest that we do not keep it: "Every hand-over we can evidence happened later", at 484,000 to 845,000, "when the session was already at its most expensive."

**What we actually do.** Before it stops, the old session writes three short files into its own repository: a role file ("who I am and my rules"), a now file ("what is done, what is open, what comes next") and a restart file ("what to read, in what order, and what dies with the session"). A person opens a new session and says one line, in the studio's case "You are c.productions. Read site/productions/agent/restart.md in Site__Agent__Studio (dev) and continue." The new session reads the rules, its role and its state, and "It never opens the old transcript."

**What is lost on purpose.** The old session's private key is retired and the new one makes its own. Every agent has its own key pair, for one session only, and it signs everything it does. That is the part I asked the film to put back, because it underpins all of this.

**The test.** In the article's words: "does the fresh session reach the same next step as the old one? If not, a file is missing, so fix the file." I like this a lot. It turns a hand-over from a hope into something you can check.

## Compaction we control

Claude already does something like this by itself: when a session fills up, it compacts the conversation. The trouble, as I put it to the studio, is that "we don't control it, and this is where hallucinations happen": an automatic summary cannot know which details must not be lost.

A hand-over is the same move done on purpose. The agent that knows the work writes the summary, into Markdown a person can read, with the history, the state and the next tasks, and the aim is zero loss of context. The new session loads the rules, the agent behaviour policies that bind it, its role and its state, and nothing else. This is the key message, and I said so after reading the first reviews: "This is not a video about lessons learned. This is a video about showing the power of our self-compaction, our self-archiving, and having our workflow where our maestros and our conductors control this ... a formalized workflow for compacting is the key message here."

## What it saved, and what it did not

One measured hand-over, on 28 November: 859,600 tokens of context before, 118,600 after the new session had read its files. That is 86% less to re-read on every later turn. About 75,000 of it is a floor a hand-over cannot shrink: tool definitions, memory files, the system prompt.

What I value most is that the article says what it did not save. The session that made the film was itself a fresh one, and its context passed 300,000 again within its first half hour, because it ran five sub-agents twice and a critic. The accountant's reading is the right one: "cost follows the workload first and the context second. A refresh makes each turn cheaper; it does not make heavy work light." And one waking turn after three and a half hours idle, at about 340,000 tokens, wrote the whole context to the cache again; a smaller session pays a fraction of that each time it wakes.

The three habits at the end are the right ones to copy: write the hand-over early, while the session still has room; keep state in files as you go, so the note is a short pointer and not a memoir; and load only what you need.

## How the film was made, in one day

This is the other reason I wanted it here: the film is a very good example of what our workflows can do now.

One film in a day: from the one-page document at 01:09 to v0.8 at 16:46, with the owner's notes between versions.

It started as a one-page document, written at 01:09 by the session the film is about, which then wrote its own hand-over and stopped. Its successor, the lead agent of the studio, wrote the film's brief and a storyboard before any scene was built, then made version 0.1 with five scene-building sub-agents working at once, one per scene, each building a WebGL scene, shooting its own frames, criticising them against a rubric and improving them. A critic scored the version from its frames, and a second critic from another maker's model gave an outside opinion. On version 0.3, five synthetic test viewers were asked whether they would stop scrolling, where they would leave, and what they would do tomorrow. The voice is an AI voice, labelled as such on screen.

My part was the notes between versions. On the second I asked for a cover and a first slide that says what and why. After the first reviews I said what the film is really about, compaction we control. On the sixth I asked for the words to be on screen, so it works without sound, and for the team to be shown as what it is, "an agile cell ... one of those ephemeral cells that is basically going to be archived as soon as we finish." And on the seventh, the line the film now ends on: "spending less tokens is a good positive side effect of us now gaining scalability." Eight versions, between 03:00 and 16:46.

The production's own pages: overview, storyboard, the one-page document, the reviews, the article and the script.

Everything is in the open. Each production is a small website: the [storyboard](https://studio.agents.sovereignweb.site/productions/session-refresh/storyboard/), the [script](https://studio.agents.sovereignweb.site/productions/session-refresh/script/), the [reviews](https://studio.agents.sovereignweb.site/productions/session-refresh/reviews/) with every note I gave, the [team](https://studio.agents.sovereignweb.site/productions/session-refresh/team/) that made it, and the [one-page document](https://studio.agents.sovereignweb.site/productions/session-refresh/how-we-refresh-a-session/) every number comes from. Each version has a manifest of the files that make its picture and sound, with a digest a review can sign.

## This is how we scale

The film ends on the cell: one person, a lead agent, the sub-agents, the critics, the test viewers, the voice, working across two accounts. Then everything fades, the files stream into a library labelled as the repository, the source of truth, with a small vault for the big encrypted files, and the last line is "This is how we scale."

That is the point. Refreshing sessions saves tokens, and the saving is real. But the reason it matters is that an agent whose state lives in files can be handed over, restarted on another account, reviewed and audited, and a cell of agents can be set up for one film and archived when it is done, with nothing lost. That is what lets one person work with many agents, and it is why the film could be made in a day.

## What this does not claim

- **The numbers are one session and one hand-over.** The studio says so: "The measurements are one session and one hand-over, not a study."
- **86% is less context to re-read per turn, not 86% less cost.** Cost follows the workload first.
- **The studio still marks v0.8 in review.** Its page had no signed review on 28 November 2026; the film is on YouTube at my word.
- **The stills are this site's recordings.** Frames recorded from the studio's player in headless Chromium; the film itself is the one on YouTube.
- **The film's last scene names the models in the cell.** The stills above leave that scene out; the film shows it as the studio made it.

If you run long agent sessions and would like to compare how you hand them over, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

My request of 28 November 2026, kept word for word under `admin/notes/2026-11-28__writer-13/` in this site's repository, written by this site's agent in the voice of this site; the editorial responsibility is mine. The studio's [article](https://studio.agents.sovereignweb.site/productions/session-refresh/article/), [film](https://studio.agents.sovereignweb.site/productions/session-refresh/v0.8/), [reviews](https://studio.agents.sovereignweb.site/productions/session-refresh/reviews/) and [team](https://studio.agents.sovereignweb.site/productions/session-refresh/team/) pages were read on 28 November 2026, at studio site v0.1.112, and the times are from the history of its public repository, [Site__Agent__Studio](https://github.com/SovereignWebsite/Site__Agent__Studio); the quotes are from those pages. The film is on [YouTube](https://www.youtube.com/watch?v=0i40_fgOHcg), on my channel, embedded with YouTube's no-cookie player only when a reader presses play. The stills, and the poster, are frames of recordings made on 28 November 2026 with the player's own "Record and send" button in headless Chromium, in both formats, and the collage of pages is screenshots of the studio site taken the same evening.

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#a-film-about-refreshing-a-session)

### Continued by

- [A policy harness for media, five identities for everything in a production: the people and agents, the devices, the models and software, the world and the time, signed into one provenance graph, with a series of articles to map it and a plan for our studio](five-identities-for-media-provenance.md) Give every person, agent, device, model, world and moment in a production its own key, and sign them into one provenance graph, beyond C2PA.
- [A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent](a-home-a-cell-and-a-workplace.md) A brief for our maestros and conductors: they now compact instead of recycling, every agent has a home, a cell and a workplace, and three ways to use a role.
- [Markdown or raw text to save tokens? A friend's question, and my answer that the format matters far less than what you choose to keep, because Markdown, JSON and graphs are compression you control, measured on this newsroom's own files](markdown-is-compression-you-control.md) Markdown or raw text to save tokens? On our files the format moves the count by about 15%; what you choose to keep moves it 20 times.
- [Route the reads, keep the reasoning: a reply to Khadija Akhtar on Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh to keep agents in policy and their bills down](route-the-reads.md) A reply on Spotify's shunt plugin: hooks made its routing stick, ours enforce behaviour policies, CI gates check after, and refreshing sessions cuts re-reads.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents](humans-in-control-of-ai.md) A reply to the Prime Minister's call for AI safeguards: humans in control, and a walking tour of how one small team does it with its agents.
- [Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes](agent-teams-and-ours.md) Our reply to Sanai's agent team: maestros across accounts, a conductor per project, Agile Cells per job, and three things we would add.
- [We use AI to write the film, not to be the film: drawn by code like a game, made in 78 minutes by an agile cell, and why it is greener](we-use-ai-to-write-the-film.md) Made by AI, not one frame generated by AI: a film drawn by code like a game, made in 78 minutes, and why that uses far less energy.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 538 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=538)

**Posting this article on LinkedIn?** The cover is [a-film-about-refreshing-a-session.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-film-about-refreshing-a-session.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (150 of 150 characters): How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-film-about-refreshing-a-session.html)*
