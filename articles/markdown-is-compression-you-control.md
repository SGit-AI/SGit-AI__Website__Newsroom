# Markdown or raw text to save tokens? A friend's question, and my answer that the format matters far less than what you choose to keep, because Markdown, JSON and graphs are compression you control, measured on this newsroom's own files, sgit.ai

> A good friend asked me today: to save tokens when you upload files to an AI agent, is it better to use Markdown or raw text? We measured it on this newsroom's own files. The format makes a small difference: the same article is 3,737 tokens as Markdown, 3,750 as compact JSON, and 3,190 as plain text only if you throw away its links. The page as HTML is 14,045. What makes the big difference is what you choose to keep. I think of Markdown and JSON files as a compression of the data in a way I control. Everything we do ends up in Markdown, even this conversation, and when I start a new agent I choose the reality it thinks on, loading only the files it needs. Our librarian keeps an index, so agents ask for the book on the shelf instead of reading the library. JSON separates content from layout, and semantic graphs keep only the concepts and their connections. Across the site: 7.0 million tokens of HTML, 1.6 million of Markdown, 431,000 of graphs, a 16,000-token index. And I never let an automatic compaction decide what my agents remember.

*Source: <https://newsroom.sgit.ai/articles/markdown-is-compression-you-control.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Markdown or raw text to save tokens? A friend's question, and my answer that the format matters far less than what you choose to keep, because Markdown, JSON and graphs are compression you control, measured on this newsroom's own files

# Markdown or raw text to save tokens? A friend's question, and my answer that the format matters far less than what you choose to keep, because Markdown, JSON and graphs are compression you control, measured on this newsroom's own files

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.1.0, 2 versions](versions/markdown-is-compression-you-control.md) · [newsroom v0.14.280](https://newsroom.sgit.ai/admin/versions.html) · tokensmarkdownjsonknowledge-graphscompressionlibrarianagentssessionsletsarticle

***Abstract:** A good friend asked me today: to save tokens when you upload files to an AI agent, is it better to use Markdown or raw text? We measured it on this newsroom's own files. The format makes a small difference: the same article is 3,737 tokens as Markdown, 3,750 as compact JSON, and 3,190 as plain text only if you throw away its links. The page as HTML is 14,045. What makes the big difference is what you choose to keep. I think of Markdown and JSON files as a compression of the data in a way I control. Everything we do ends up in Markdown, even this conversation, and when I start a new agent I choose the reality it thinks on, loading only the files it needs. Our librarian keeps an index, so agents ask for the book on the shelf instead of reading the library. JSON separates content from layout, and semantic graphs keep only the concepts and their connections. Across the site: 7.0 million tokens of HTML, 1.6 million of Markdown, 431,000 of graphs, a 16,000-token index. And I never let an automatic compaction decide what my agents remember.*

One article in five forms: the format moves tokens a little, what you keep moves them a lot.

**Step 8 of 10.** This article is part of [a guided tour of the olive oil idea](the-olive-oil-tour.md). Next: [Memory is a lifecycle](memory-is-a-lifecycle.md).

## In short

- **The question:** Markdown or raw text, which saves more tokens?
- **The format matters a little.** Markdown, compact JSON and plain text are within about 15% of each other.
- **What you keep matters a lot.** HTML to graph is 20 times fewer tokens for the same article.
- **Markdown is compression you control.** You decide what survives.
- **Choose the reality a new agent thinks on.** Load only the files it needs.
- **Ask the librarian.** An index, not the library.
- **Graphs keep the meaning.** Concepts and connections, not prose.
- **Never let compaction decide.** Capture first, then start a fresh session.

## The question

A good friend asked me a very good question today. To save tokens, when you upload files or chat with an AI agent, is it better to upload them as Markdown files, or as raw text? Which uses fewer tokens?

My answer was about how I think about Markdown files, and JSON files. I view them as a compression of the data you are looking at, in a way that you control. But first, the measurement.

## What we measured

We counted tokens on this newsroom's own files, using an open tokenizer (OpenAI's o200k_base) as a stand-in. Claude's tokenizer is different, so the absolute numbers will differ; the ratios are what matter.

Take one article, [the identity lost at the gate](the-identity-lost-at-the-gate.md), published this morning:

- **The HTML page:** 14,045 tokens. Navigation, markup and scripts.
- **The text of that page, tags stripped:** 4,931.
- **The Markdown it was written in:** 4,143, of which the body is 3,737.
- **The same body as JSON:** 3,750 compact, 3,956 indented.
- **The same body as plain text:** 3,190, but only because its links, its sources, are gone.
- **Its section summaries, as JSON:** 777.
- **Its graph, as JSON:** 691.

So, to the question: Markdown and raw text are close. Markdown costs a little for its headings and links, and gives you structure an agent can navigate. JSON costs about the same if you write it compactly. HTML costs three to four times as much. But the real jump is not between formats. It is between keeping everything and keeping what matters: 14,045 to 691 is twenty times.

## Compression you control

Everything we do here ends up in Markdown files. Even the conversation with my friend became a raw Markdown file, my memo, which was processed, analysed and turned into this article, and now it is history.

One of the powers of having all these Markdown files is that when you start a new agent, you get to choose the reality that agent is thinking on. You might have 50 Markdown files that came out of 100 or 200 source files, and that is already a compression. What is even more interesting is that, because of reality, those Markdown files will contradict each other. That is okay, because they address different things from different angles. So you load, into a new session with a specific focus, only the ones you need. And then you rinse and repeat.

It is also why the end of every session here has one job: make sure all the ideas and everything we learned are captured in a Markdown file. That is compression, chosen by the person and the agent who did the work.

## Ask the librarian

The librarian has always been [my favourite agent](the-librarian.md). One of its jobs is to create index files, so that an agent looking for something does not load the whole data set. It goes to the librarian and asks: have you got this? It is the book on the shelf.

The numbers on this site show the layers. The 511 Markdown articles in this repository, as HTML pages, are about 7.0 million tokens. As Markdown, 1.6 million. Their section summaries, 506,000; their graphs, 431,000. The search index for the whole site is 163,000, and the `llms.txt` file that tells an agent where everything is comes to under 16,000 tokens: one file, and an agent knows where to look.

The same 511 articles at each layer, from HTML to a one-file index, in tokens.

## Graphs keep the meaning

It gets more powerful when you convert Markdown into JSON. JSON separates the layout from the content. And when you get to semantic knowledge graphs, you extract the concepts and their relationships, the ontology, and that is more efficient still.

A semantic knowledge graph is nodes and edges, like a web. You represent the concepts you are talking about and the relationships between them. You take a piece of text and ask: what are the ideas here, what are we saying? The idea underneath is [meaning through connectivity](the-graphs-books.md). "Cup" is three letters, and on its own it means nothing. A cup connected to a drink means something. Connected to hot, to its physical properties, to how it is used, it means more. The richer the graph, the more meaning. In security it is the same: context is everything.

And all of it is files: files of files of files. As long as there is a graph connection, you can find them. I can say to an agent "I think I talked about this somewhere", and it finds it.

## Smaller agents, fewer tokens

When you start a new agent, you control its memory, and that makes it both more effective and more token efficient, because it does not have to crunch so much data. It goes straight to the point.

That is also why the more granular you split the agents, the more token efficient you become. An agent that does one thing knows what to load. When it needs research, it fires up a researcher, which is what Claude does behind the scenes when it starts sub-agents, often on a smaller and cheaper model: they research, and only their findings come back.

## Never let compaction decide

If you let Claude compress a conversation, you do not control what it keeps. It is whatever the agent at that moment thought mattered, and it only takes into account what was said in that session, not the bigger picture.

So the instruction to the agents here is never to let compaction happen before they have done their mappings. When a session gets long, stop, make sure everything is captured, and start a new session: generations of sessions. We measured why. One long session spent 99.4% of its tokens re-reading itself ([compaction we control](compaction-we-control.md)); handing over to a fresh session with three short files meant 86% less to re-read ([the film](a-film-about-refreshing-a-session.md)). A Markdown file with 10,000 words that you chose is far more effective than loading 100,000. And you can still ask: do I need all of those 10,000?

## Load, extract, transform, save

The pattern behind all of this is what I call LETs: load, extract, transform and save ([any data with any data](any-data-with-any-data.md)). Every time I process something, I take it, transform it, and save the result, in loops. So each phase is there, and you grab the one that is relevant: a little, from the index; more, from the summaries; more, from the Markdown; and, when you need it, all the way back to the raw.

And reality helps. When something goes wrong, you ask why, and follow the rabbit hole, and find that a mapping was lost, or something was not propagated. Fix the rule, try again, and eventually it maps out.

## What this does not claim

- **The counts use an open tokenizer,** not Claude's; absolute numbers differ, ratios are similar.
- **One article and one site.** Other content, such as code or tables, will compress differently.
- **Plain text "wins" only by losing links.** Keep the sources and it is no longer cheaper.
- **Summaries and graphs are lossy on purpose.** You go back to the Markdown, or the raw, when you need detail.
- **The session figures are from our own sessions,** measured by our own agents.

## Where this comes from

- My memo of 10 December 2026 (`admin/notes/2026-12-08__licences-v2/memo-16.md`); the friend is not named.
- Token counts made on 10 December 2026 with the open `tiktoken` library (o200k_base), on this repository's articles, HTML pages, summaries, graphs, `articles/find.json` and `llms.txt`.
- Related: [the librarian](the-librarian.md), [compaction we control](compaction-we-control.md), [how we refresh a session, the film](a-film-about-refreshing-a-session.md), [any data with any data](any-data-with-any-data.md), [the graphs books](the-graphs-books.md).
- The diagrams are mine.

## Threads

Vaults & methodSite & engineering[This article as a graph →](graphs.md#markdown-is-compression-you-control)

### Builds on

- [The olive oil tour: ten articles in reading order, how they connect, where they pull against each other, and a prompt to paste into ChatGPT or Claude so your conversation starts from where we are](the-olive-oil-tour.md) Ten articles in reading order, from one can of olive oil to a factory for makers, and a prompt to debate it with ChatGPT or Claude.
- [Memory is a lifecycle: a reply to Francois Vanderseypen on Neo4j's Relate, agreeing that a graph database is not agent memory, and showing how we answer his four questions, what gets written, trusted, merged and forgotten, with append lanes, signed commits, git-like graph merges and new versions instead of edits, all in encrypted vaults rather than a database](memory-is-a-lifecycle.md) A reply to Francois Vanderseypen: agent memory is a lifecycle, written, trusted, merged, forgotten, and how we answer each without a graph database.
- [The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told](the-identity-lost-at-the-gate.md) One git push gave code execution on GitHub's storage servers. GitHub responded well; the harder questions are about identity, detection and who was told.
- [The librarian: my favourite agent, and why a data platform needs a library at its heart, a catalogue of everything PrompTugal.news has read, each item with its source, licence, evidence and links, a graph of how it all connects, an invitation to real librarians, and the next shelves, official sources and the law](the-librarian.md) The librarian, my favourite agent: a library at the heart of the data platform, every item catalogued, sourced and linked.
- [The graphs books: three books written by agents in a day, the altitudes, the board and the book as a graph, what they got right, and why they stopped under review](the-graphs-books.md) Three books on graphs.sgit.ai, written by agents in a day: the altitudes, the board, the book as a graph, and why they stopped under review.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell](a-film-about-refreshing-a-session.md) How we refresh a long agent session: three files, one line, 86% less to re-read; and the film about it, made in one day by an agile cell, embedded.
- [Any data, with any data: why I am now comfortable saying we can connect any data source with any other, the nine steps from access to a vault, a key and a map on the other side, how each owner keeps control, where the person stays in charge, and why connecting two, five, fifty or a hundred datasets should be something an agentic cell sells](any-data-with-any-data.md) Why we can now connect any data source with any other: nine steps, owners keep control, a person approves every key, sold as cells.

### Continued by

- [The olive oil tour: ten articles in reading order, how they connect, where they pull against each other, and a prompt to paste into ChatGPT or Claude so your conversation starts from where we are](the-olive-oil-tour.md) Ten articles in reading order, from one can of olive oil to a factory for makers, and a prompt to debate it with ChatGPT or Claude.
- [One chat is one desk: explaining sessions, roles and agents to someone who has just started with ChatGPT or Claude, why a fresh conversation gives better answers, and how a team of agents for selling olive oil is just a map of the work, with code taking over as the process matures](one-chat-is-one-desk.md) For people new to ChatGPT and Claude: a chat is a desk of fixed size, an agent is a model with a role, and an olive oil team is a map of the work.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 610 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=610)

**Posting this article on LinkedIn?** The cover is [markdown-is-compression-you-control.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/markdown-is-compression-you-control.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (133 of 150 characters): Markdown or raw text to save tokens? On our own files the format moves the count about 15%; what you choose to keep moves it 20 times

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/markdown-is-compression-you-control.html)*
