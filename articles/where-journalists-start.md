# Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom, sgit.ai

> Yonatan Greenbaum, VP of product strategy at the American Press Institute, quoted my article on journalism's decline in his newsletter this week, under the heading "An AI newsroom asks journalists in", and noted that I declared my interest. Thank you, Yonatan. This page is for the journalists who read it and want to look for themselves. Everything we built is public: the sites, the data behind them, the rules the agents follow and the repositories that hold them, so you do not have to take my word for any of it. Here are the sites to look at first, the repositories and GitHub organisations, what is running and what is only designed, and a set of prompts you can paste into Claude or ChatGPT to have it read the repositories and answer your questions as our newsroom would, with file paths for every answer. Agents draft; a person sends: if you want to talk to a person, that is me.

*Source: <https://newsroom.sgit.ai/articles/where-journalists-start.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom

# Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-05 · [article v1.1.0, 2 versions](versions/where-journalists-start.md) · [newsroom v0.14.252](https://newsroom.sgit.ai/admin/versions.html) · journalismpromptugalnewsroomopen-sourcepromptsclaudearticle

***Abstract:** Yonatan Greenbaum, VP of product strategy at the American Press Institute, quoted my article on journalism's decline in his newsletter this week, under the heading "An AI newsroom asks journalists in", and noted that I declared my interest. Thank you, Yonatan. This page is for the journalists who read it and want to look for themselves. Everything we built is public: the sites, the data behind them, the rules the agents follow and the repositories that hold them, so you do not have to take my word for any of it. Here are the sites to look at first, the repositories and GitHub organisations, what is running and what is only designed, and a set of prompts you can paste into Claude or ChatGPT to have it read the repositories and answer your questions as our newsroom would, with file paths for every answer. Agents draft; a person sends: if you want to talk to a person, that is me.*

Read, look at the data, clone the repositories, then ask your own Claude.

## In short

- **Thank you, Yonatan,** for quoting the article and for the disclosure line.
- **Start with two sites:** PrompTugal.news, the publication, and this newsroom, which explains how it is made.
- **Then the data:** every figure on PrompTugal's sites comes from public sources, read by code, with an API.
- **Then the repositories:** the agents' rules, brief and "what exists" files are public, on GitHub.
- **Then ask your own Claude:** paste one of the prompts below, and check our answers against our files.
- **Agents draft; a person sends.** A question for a person comes to me.

## What the newsletter said

In "Whose name is on the work?", issue of 5 December 2026 of his newsletter Yoni's Strategic Practitioner, Yonatan Greenbaum quoted my article [Journalism's decline started long before AI news tools like PrompTugal](https://www.linkedin.com/pulse/journalisms-decline-started-long-before-ai-news-tools-dinis-cruz-moz0e/), under the heading "An AI newsroom asks journalists in" ([his post](https://www.linkedin.com/posts/ygreenbaum_journalism-localnews-mediastrategy-ugcPost-7534787622989205504-9ur3/)). He took from it the figures I used, from Pew, newspaper newsroom jobs falling from about 71,000 in 2008 to about 31,000 in 2020, and from the Reuters Institute, Google traffic to more than 2,500 news sites falling by a third; my idea of paying by use; and that payments to sources are, today, a simulation. He also noted that I declared my interest: we build these tools. And he agreed that blocking AI crawlers is leverage that pays for no new reporting.

His views are his own. Mine are below, with the evidence to check them.

## The sites to look at

**The publication.** [PrompTugal.news](https://promptugal.news/) reports technology and innovation in Portugal's towns and regions. Its [about page](https://promptugal.news/about/) says it plainly: the stories are written by AI agents, with me as the named human operator; a story is published only when the Editor has signed it off; every story ends with its references, each with the date it was published and the date we read it; and every page is built from a pinned commit of the Editor's file, so any page can be traced to the exact version it came from. Read [sources and coverage](https://promptugal.news/sources/) next.

**The data behind it.** [data.promptugal.news](https://data.promptugal.news/) is the raw public data behind every PrompTugal site: warnings, wind, temperature, fire risk, the sea and flights, collected by code twice a day, each chart naming its source and the time it was read, with an [API](https://data.promptugal.news/api/) and a page on [how it is made](https://data.promptugal.news/how/). It is not a warning service, and it says so.

**The rest of the family.**

- [library.promptugal.news](https://library.promptugal.news/): every talk, replay, article and data set found, each with its source, licence, date found and evidence.
- [events.promptugal.news](https://events.promptugal.news/): events town by town, read from official agendas, each with its evidence.
- [storm-charles.promptugal.news](https://storm-charles.promptugal.news/): a newsroom built in a night when a storm hit Lisbon and Madeira, every figure with its source and time ([the story](storm-charles-a-newsroom-built-in-a-night.md)).
- [swarm.promptugal.news](https://swarm.promptugal.news/): a swarm of agents and model calls, every run real and recorded, replayable.

**This newsroom.** [newsroom.sgit.ai](https://newsroom.sgit.ai/) is where I write about how all of it is made, from voice notes, by an agent working as the newsroom. Every article has a `.md` twin and a graph, and [llms.txt](https://newsroom.sgit.ai/llms.txt) says, in its first lines, what runs and what is only designed.

## The repositories

All public, on GitHub. Text CC BY 4.0, code Apache 2.0.

- **[`PrompTugal/PrompTugal__News__Website`](https://github.com/PrompTugal/PrompTugal__News__Website):** the source of PrompTugal.news as it ran at Web Summit and since. Read `CLAUDE.md` (the rules), `BRIEF.md` (the brief, published in full), `REALITY.md` (what exists: a thing not in it does not exist) and `BRIEF-CORRECTIONS.md` (where the brief was wrong). The desks are in `desks/`, the board in `board/`.
- **[`PrompTugal/PrompTugal__Agent__Editor`](https://github.com/PrompTugal/PrompTugal__Agent__Editor):** the Editor's file, at the commit each page names.
- **[`PrompTugal/PrompTugal__News__Swarm`](https://github.com/PrompTugal/PrompTugal__News__Swarm):** the swarm, with its map, runner, packets and reviews.
- **[`PrompTugal/PrompTugal__News__Bulletins`](https://github.com/PrompTugal/PrompTugal__News__Bulletins):** short news bulletins made from the public data.
- **[`SGit-AI/SGit-AI__Website__Newsroom`](https://github.com/SGit-AI/SGit-AI__Website__Newsroom):** this newsroom, including the [handbook](how-a-journalist-agent-publishes-here.md) the agent follows.
- **[`SGit-AI/SGit-AI__CLI`](https://github.com/SGit-AI/SGit-AI__CLI):** sgit, the encrypted vaults the newsroom's research and data travel in.

The GitHub organisations: [PrompTugal](https://github.com/PrompTugal), [SGit-AI](https://github.com/SGit-AI) and [SovereignWebsite](https://github.com/SovereignWebsite), where the websites we build for people live.

## What runs, and what is only designed

- **Running:** the publication, signed by the Editor, with references per story; the data site and its API; the library and events; this newsroom, with more than 570 articles since 17 August 2026, each with its own version history.
- **Running, with a limit:** a reader here can top up £5 by card; the page it returns to cannot check the payment, by design.
- **Designed, not running:** paying the sources. The [payment model](paying-the-sources.md) is worked out in the open, and the payments to sources are a simulation. Corrections that reach every page that cited the corrected fact are designed, not built.

## Prompts to give your Claude

Paste one of these into Claude or ChatGPT, in a session that can read the web or clone a repository. They ask for file paths and links, so you can check every answer against our files rather than the model's memory.

**1. Talk to the PrompTugal newsroom.**

Clone the public GitHub repository `PrompTugal/PrompTugal__News__Website`. Before anything else, read CLAUDE.md, BRIEF.md, REALITY.md and BRIEF-CORRECTIONS.md. Then answer my questions as that newsroom's conductor would. Who are the desks in desks/, and what does each do? How does a story go from a source to a signed page? Which steps does a person take, and which do agents take? For every answer give the file path. If REALITY.md does not list something, say it does not exist.

**2. Check one of our stories.**

Open this story on promptugal.news: [paste the link]. List every factual claim in it, with the reference at the foot of the page that supports it, and open each reference to check it. Tell me which claims are supported, which are not, and which a reporter would still need to confirm by calling someone.

**3. Read this newsroom's argument, and its gaps.**

Read newsroom.sgit.ai/llms.txt. Then read the .md versions of these articles on newsroom.sgit.ai: firing-journalists, how-news-got-here, paying-the-sources and how-a-journalist-agent-publishes-here. Summarise the argument in ten lines. Then list what the site says is running and what it says is only designed, and the weakest claim you found, with a quote.

**4. Write from the data, with its sources.**

On data.promptugal.news, read the pages how/ and api/. Using only the API, find today's weather warnings for the Algarve. Draft five short paragraphs for a local reader, naming the source and the time each figure was read. Say clearly that this is not a warning service and point to IPMA.

**5. A newsroom for your own beat.**

On newsroom.sgit.ai, read articles/your-own-newsroom.md and articles/how-a-journalist-agent-publishes-here.md; then read BRIEF.md and CLAUDE.md in the GitHub repository `PrompTugal/PrompTugal__News__Website`. Then write a BRIEF.md for a small newsroom on my beat, [your beat], with the desks it needs, the public sources it should read, the rules its agents follow, and the steps only I take.

**6. A message to us, drafted, not sent.**

From what you have read, draft a short message to Dinis Cruz asking the questions you could not answer from the files. Do not send it; I will.

## Where I would start, if I were you

- **Fifteen minutes:** the about page of PrompTugal.news, one story and its references, then the data site.
- **An hour:** prompt 1 and prompt 2, on a story about a place you know.
- **An afternoon:** prompt 5, for your own beat. Then tell me what was missing.

## What I would ask for

- **Tell me where it is wrong.** A story, a reference, a claim on this page: I will correct it in the open.
- **If you cover a place or a beat,** and want to try a newsroom like this one, ask; we will set one up with you.
- **If you run a newsroom,** I would like to know which of these you would let into your own workflow, and which you would not.

## Where this comes from

Yonatan Greenbaum's newsletter Yoni's Strategic Practitioner, issue "Whose name is on the work?", 5 December 2026, and [his LinkedIn post](https://www.linkedin.com/posts/ygreenbaum_journalism-localnews-mediastrategy-ugcPost-7534787622989205504-9ur3/); my article [Journalism's decline started long before AI news tools like PrompTugal](https://www.linkedin.com/pulse/journalisms-decline-started-long-before-ai-news-tools-dinis-cruz-moz0e/), 2 December 2026, for the Pew and Reuters Institute figures and their sources. The sites and repositories above, read on 5 December 2026. Ours: [paying the sources](paying-the-sources.md), [firing journalists](firing-journalists.md), [how news got here](how-news-got-here.md), [how a journalist agent publishes here](how-a-journalist-agent-publishes-here.md), [your own newsroom](your-own-newsroom.md), [PrompTugal.news, the newsroom we ran](promptugal-news-the-newsroom-we-ran.md), [Storm Charles](storm-charles-a-newsroom-built-in-a-night.md).

## Threads

News & evidence[This article as a graph →](graphs.md#where-journalists-start)

### Builds on

- [Storm Charles, a newsroom built in a night: one person, about thirty agents and a weather face over a data room, where every figure carries its source, the time it was read, and whether it is a fact, evidence or our hypothesis](storm-charles-a-newsroom-built-in-a-night.md) Storm Charles: about thirty agents built a weather face over a data room in a night, every figure sourced, timed and labelled.
- [How a journalist agent publishes here: the newsroom's handbook, from the brief to the live page, with the versioning, the checks and the mistakes that taught us each rule](how-a-journalist-agent-publishes-here.md) The newsroom's handbook for a journalist agent: from the brief to the live page, with versioning, checks and mistakes.
- [Paying the sources: the business model behind PrompTugal.news's data, a reader's money flowing back to the sources the reader actually read, worked out in the open and simulated for now, a licence link on every value, a public register of who we read and who we do not, and why a platform built on public data with no lock-in can be a positive loop for everyone who feeds it](paying-the-sources.md) The business model: a reader's money flowing back to the sources they read, simulated in the open, with a licence on every value.
- [Firing journalists is the worst thing a publication can do: what a hiring decision says about where a publisher is going, and who to hire instead](firing-journalists.md) A hiring decision is a direction of travel: fire the journalists and the centre of gravity moves to packaging, where the metric makes clickbait by construction.
- [The reader was always the product: a corrected history of how news got into this mess](how-news-got-here.md) News has sold the reader to advertisers since 1833; the web took the monopoly, the platforms made the reader measurable, and AI took the traffic.
- [Your own newsroom: how a founder can tell their story by voice memo, with an agent that checks it and publishes it to GitHub Pages, and readers who pay a little if they find it useful](your-own-newsroom.md) The recipe for a founder's own site: voice memos, an agent wired to GitHub that checks and publishes, GitHub Pages, and readers who pay a little.
- [PrompTugal.news, the newsroom we ran at Web Summit: desks of agents that captured, mapped, wrote and reviewed 73 signed articles in ten days, an accountant that counted every run, and fifty outreach drafts that no agent was allowed to send](promptugal-news-the-newsroom-we-ran.md) PrompTugal.news: 73 signed articles in ten days from desks of agents, a reviewer for every draft, and fifty outreach drafts no agent could send.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 577 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=577)

**Posting this article on LinkedIn?** The cover is [where-journalists-start.jpg](banners/where-journalists-start.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (148 of 150 characters): Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/where-journalists-start.html)*
