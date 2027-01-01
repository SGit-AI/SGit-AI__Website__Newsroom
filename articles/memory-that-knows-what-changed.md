# Memory that knows what changed: past.dev debriefed, an agent memory that returns what is true now, what it replaced and where it came from, how it maps onto our vaults, learnings files and graphs, the benchmark we have not run yet, and a services delivery built around it, sgit.ai

> past.dev got in touch after a comment I made on agent memory, asking whether I had ever benchmarked the accuracy of my agents' long-term memory. The honest answer is no. Their example is a good one: a budget moves from 60 to 40, and an agent that relies on search alone still quotes 60. past.dev is a hosted memory API for agents: you send it what happened, with the time it happened, and when a newer record changes a fact it closes the old fact's validity window, keeps it readable, and returns the current value with its dated sources; a query with a past date returns memory as it stood then. It has an MCP server and a Claude Code plugin, scores it reports itself on the BEAM long-term memory benchmark of 92% at 100,000 tokens and 85% at 10 million (runs it says were set up differently from its competitors'), SOC 2 Type II, and a free tier. Our own memory is files: role and now files, learnings files, JSON graphs, all in versioned, encrypted vaults. That gives us the history past.dev keeps, but our agents mostly read the latest file and search, so they have the 60 and 40 problem too. The fit I see is the vault as the record and past.dev as an index built from it, which can be thrown away and rebuilt. Our whole article history would cost about 51,000 credits to ingest, inside the free credits with a work email. So the plan is a benchmark on our own data, built from facts that really changed, and then a delivery for clients: try it on public data, benchmark it on theirs, connect their agents, run it in their cloud. All of it in beta, and nothing agreed with past.dev.

*Source: <https://newsroom.sgit.ai/articles/memory-that-knows-what-changed.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Memory that knows what changed: past.dev debriefed, an agent memory that returns what is true now, what it replaced and where it came from, how it maps onto our vaults, learnings files and graphs, the benchmark we have not run yet, and a services delivery built around it

# Memory that knows what changed: past.dev debriefed, an agent memory that returns what is true now, what it replaced and where it came from, how it maps onto our vaults, learnings files and graphs, the benchmark we have not run yet, and a services delivery built around it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-06 · [article v1.0.0](versions/memory-that-knows-what-changed.md) · [newsroom v0.14.261](https://newsroom.sgit.ai/admin/versions.html) · memoryagentspast-devdebriefbenchmarksvaultsmcpservicesfactoryarticle

***Abstract:** past.dev got in touch after a comment I made on agent memory, asking whether I had ever benchmarked the accuracy of my agents' long-term memory. The honest answer is no. Their example is a good one: a budget moves from 60 to 40, and an agent that relies on search alone still quotes 60. past.dev is a hosted memory API for agents: you send it what happened, with the time it happened, and when a newer record changes a fact it closes the old fact's validity window, keeps it readable, and returns the current value with its dated sources; a query with a past date returns memory as it stood then. It has an MCP server and a Claude Code plugin, scores it reports itself on the BEAM long-term memory benchmark of 92% at 100,000 tokens and 85% at 10 million (runs it says were set up differently from its competitors'), SOC 2 Type II, and a free tier. Our own memory is files: role and now files, learnings files, JSON graphs, all in versioned, encrypted vaults. That gives us the history past.dev keeps, but our agents mostly read the latest file and search, so they have the 60 and 40 problem too. The fit I see is the vault as the record and past.dev as an index built from it, which can be thrown away and rebuilt. Our whole article history would cost about 51,000 credits to ingest, inside the free credits with a work email. So the plan is a benchmark on our own data, built from facts that really changed, and then a delivery for clients: try it on public data, benchmark it on theirs, connect their agents, run it in their cloud. All of it in beta, and nothing agreed with past.dev.*

## In short

- **A good question.** Have we ever benchmarked the accuracy of our agents' long-term memory? No.
- **A good example.** A budget moves from 60 to 40, and an agent that relies on search still quotes 60.
- **What past.dev does.** It keeps what is true now, what it replaced and the dated source, and can answer as of any date.
- **We have the history, not the recall.** Our vaults keep every version; our agents mostly read the latest file and search.
- **The fit.** The vault is the record; past.dev is an index built from it, which can be rebuilt at any time.
- **Next.** A benchmark on our own data, then a services delivery: try it, benchmark it, connect it, run it in your cloud.
The vault holds the record and every version; the memory index answers what is true now and what it replaced.

## The question, and an honest answer

past.dev got in touch after I commented on a post about an architecture guide for always-on agents with memory across sessions. The question was a fair one: had I ever benchmarked the accuracy of my agents' long-term memory? They said they had found large token savings and accuracy gains by upgrading an agent memory system.

The honest answer is no. We measure tokens closely, every session, through [the tokens hook](the-tokens-hook.md). We have numbers for what a good memory file saves: on 6 December a behaviour-policy reviewer spent about 75,000 tokens on its first two candidates and about 15,000 on the third, once its fast path was in its learnings file, as I wrote in [Team Topologies for a team of agents](team-topologies-for-agents.md). But we have never measured whether what our agents remember is right.

Their example made the gap concrete. A budget moves from 60 to 40, and an agent that relies on search alone still quotes 60. Both values are in the record; search finds both; nothing tells the agent which one replaced the other.

## What past.dev is

past.dev describes itself as "a memory layer for AI agents", and "Long-term, multiplayer memory for agents". From its blog, home page and docs:

- **Send what happened.** An application sends text, such as emails, tickets and transcripts, with the time it happened and who may see it, to an ingest endpoint. past.dev derives the facts, names, rules and dated events in it.
- **Ask as one reader.** A recall is made as one identity, and returns only what that reader is allowed to see, with ranked results, each with its dated sources and excerpts.
- **Supersession, not overwrite.** When a newer record changes a fact, the old one is kept. In its glossary's words: "The previous fact's validity window closes, the new fact receives its own window and a link records the replacement."
- **Time travel.** "Add queryTimestamp to read memory as it stood on a past date."
- **Deletion that follows the evidence.** Deleting an ingestion removes its data points "and every memory that rests only on them".
- **Where it plugs in.** An MCP server that Claude, Cursor and VS Code connect to with OAuth, a Claude Code plugin under the MIT licence, and 22 framework integrations, from LangGraph to the OpenAI Agents SDK.

Its own public example is the same shape as the one I was sent: a call note on 3 February puts a budget at $32k; an email on 28 July moves it to $40k; recall returns $40k and shows what it replaced.

## The claims, and how to read them

- **BEAM.** A long-term memory benchmark published at ICLR 2026, 2,000 questions over 100 conversations from 100,000 to 10 million tokens. past.dev reports 92.08% at 100,000 tokens, 89.63% at 500,000, 90.65% at 1 million and 85.03% at 10 million. It also lists competitors' scores, and says itself that these are "separately published runs", where "models, judges and configurations differ between systems". Its harness, with per-question answers, is public under MIT.
- **Its weak spots, by its own tables.** Multi-session reasoning at 10 million tokens, at 28.17%, and contradiction resolution, between 73% and 79% at every size. Contradiction resolution is the 60 and 40 problem.
- **Cost.** One credit per 350 bytes ingested; 50,000 credits free once, 200,000 with a work email; then 100,000 credits for $30, or a $99 a month plan. Its pricing page claims 90% lower cost than Zep and 93% lower than Mem0, by its own calculation.
- **Security.** It says it is "SOC 2 Type II audited, ISO 27001 and ISO 27701 certified, and GDPR compliant", that it "does not use customer data to train models", and that it runs on AWS. I found no choice of region.

I have not checked any of these numbers myself. The point of the next sections is to check the ones that matter to us, on our own data.

## Our memory today

We do not have a memory system as such. We have files, and a lifecycle around them:

- **Each seat's files.** A role file, a now file and a learnings file in each agent's repository, read at the start of every session.
- **Hand-overs on purpose.** We [hand over before about 300,000 tokens](compaction-we-control.md), into files, rather than let a session compact itself.
- **Sessions that pick up later.** Agent sessions have [resumed after 36 and 43 days](a-team-frozen-in-time.md) by reading what had changed.
- **Graphs in vaults.** JSON graphs in encrypted, versioned vaults, where, as I wrote in [memory is a lifecycle](memory-is-a-lifecycle.md), "Forgetting is a new version", not a delete.
- **A library.** [The librarian](the-librarian.md) keeps a card for every item read, with its source, licence and evidence.

So we have what past.dev keeps: every version, dated and signed, in the vault's history. What we lack is what it does with it. Our agents read the latest file, and search across everything. If an old article says 60 and a newer one says 40, a search returns both, and the agent has to work out which is current from the dates, if it thinks to look. It is the problem of corrections that do not propagate, inside an agent's memory, at the speed of a prompt.

## How it fits: the record and the index

The fit I see does not replace anything we have. It adds an index.

1. **The vault stays the record.** Every file, every version, signed, encrypted, and ours.
2. **past.dev becomes an index built from it.** Each vault commit becomes an ingest: the file path as the source, the commit time as the event time, the change as the text. A file's new revision is exactly what past.dev calls supersession.
3. **Agents ask the index, and check the record.** A recall returns the current value, what it replaced and its dated source; the source points back to a path and a commit in the vault.
4. **The index can be thrown away.** If we change provider, or past.dev changes, we rebuild it from the vault. That is the rule from memory is a lifecycle: "The engine can be thrown away after every question; the memory cannot."

There is a real cost to say plainly: ingesting means sending plain text to a hosted service on AWS, outside our zero-knowledge vaults. So the order matters. We start with what is already public, this newsroom's articles, and only then anything private, and for clients with sensitive data the answer is past.dev's bring-your-own-cloud option, which it offers on its Enterprise plan.

## What it would cost us to try

Every article in this newsroom costs about 18,700 credits to ingest; every revision since October, about 51,000.

I measured our own corpus. The 492 article files in this repository come to 18,664 credits at one credit per 350 bytes. Every revision of them since 13 October, 1,282 versions, comes to 50,828 credits: just over the 50,000 free credits, and well inside the 200,000 with a work email. Ingesting the whole history, so that supersession has something to work on, would cost us nothing to try.

## The benchmark we will run

The question deserves a real answer, so here is how we will get one:

1. **Questions from facts that really changed.** Our article history is full of them: counts that were updated, prices that moved, a claim that was corrected. Each one gives a question with a known answer now and a known answer then.
2. **Four ways to answer.** An agent reading only the latest files; an agent with search; an agent with search and the vault's history; and an agent with past.dev, ingested from the same history.
3. **Score what matters.** The right current value; the right value as of a date; whether it cites the source; the tokens and the time it took.
4. **Publish all of it.** Questions, answers and scores, in a vault, so anyone can rerun it, including past.dev.

If past.dev wins on current values and as-of questions, which is what it is built for, we will use it. If our own history plus a better prompt gets close, that is worth knowing too.

## A services delivery around it

The bigger opportunity is not us using it. It is building a delivery around it for others, as we do in [the Factory](ask-for-another-one.md).

A memory delivery in four steps: try it, benchmark it, connect it, run it in your cloud.

1. **Try it on public data.** A client's public material, their site, docs or reports, ingested in a day, with a small set of questions that show the current value and what it replaced.
2. **Benchmark it on their data.** The method above, run on facts that changed in their own records, against what their agents do today. The deliverable is a report with numbers.
3. **Connect their agents.** The MCP server or the SDK, one project per authorisation domain, one identity per reader, and audiences that match who may see what.
4. **Run it in their cloud.** For regulated clients, past.dev's bring-your-own-cloud on AWS, Google Cloud or Azure, with their vaults still the record.

And the vault-to-index connector from the section above is something we would build once and reuse for every client. Whether this becomes a partnership is for past.dev and me to talk about; I found no partner programme on their site, and nothing has been agreed.

## What we will ask past.dev

- **A region in the EU,** and whether the free tier can run there.
- **What the 365-day retention** on the free tier deletes, and when.
- **Self-hosting.** Their GitHub profile says "Managed or self-hosted"; the site says managed or in your cloud.
- **Partners.** Whether there is a way to deliver and support it for clients.

## What this does not claim

- We have not used past.dev yet; this is a debrief from its own pages and documentation, read on 6 December 2026.
- Every benchmark score, comparison and certification here is past.dev's own claim.
- The credit figures are our estimate from its published rate; real ingestion may split data differently.
- The fit and the services are ideas, with nothing agreed.

## Where this comes from

- past.dev: [introducing past.dev](https://past.dev/blog/introducing-past-dev), [home](https://past.dev/), [pricing](https://past.dev/pricing), [integrations](https://past.dev/integrations), [security](https://past.dev/security), [enterprise](https://past.dev/enterprise), [fact supersession](https://past.dev/glossary/fact-supersession), [benchmark methodology](https://past.dev/benchmarks/methodology)
- [past.dev on GitHub](https://github.com/pastdotdev), including the benchmark harness and the Claude Code plugin
- [BEAM, arXiv 2510.27246](https://arxiv.org/abs/2510.27246)
- [past.dev toolkit on Composio](https://docs.composio.dev/toolkits/past_dev.md)
- Our article history: this newsroom's repository, counted on 6 December 2026

Ours:

- [memory is a lifecycle](memory-is-a-lifecycle.md)
- [compaction we control](compaction-we-control.md)
- [a team frozen in time](a-team-frozen-in-time.md)
- [the tokens hook](the-tokens-hook.md)
- [the librarian](the-librarian.md)
- [Team Topologies for a team of agents](team-topologies-for-agents.md)
- [will they ask for another one?](ask-for-another-one.md)

## Threads

Agents & policyVaults & methodStartups & strategy[This article as a graph →](graphs.md#memory-that-knows-what-changed)

### Builds on

- [The tokens hook: a token behaviour policy that shows what every session reads, caches, writes and costs, why a prompt cannot do it, and a brief for tokens.hook.sgit.ai](the-tokens-hook.md) A token behaviour policy as a 132-line hook: the user sees what each session reads, caches and costs; a prompt cannot do it.
- [Team Topologies for a team of agents: a debrief of Matthew Skelton and Manuel Pais's model of four team types and three ways of working together, and a map of our agents, cells and accounts onto it](team-topologies-for-agents.md) Team Topologies' four team types and three interaction modes, mapped onto our agents, cells and accounts, with tokens as cognitive load.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [A team frozen in time: agent sessions with a mandate, a role and a repository, paused and picked up again, and why that changes what happens when the people who built a system move on](a-team-frozen-in-time.md) Agent sessions with a mandate, a role and a repository, paused and picked up again, so a team's knowledge outlives the team.
- [Memory is a lifecycle: a reply to Francois Vanderseypen on Neo4j's Relate, agreeing that a graph database is not agent memory, and showing how we answer his four questions, what gets written, trusted, merged and forgotten, with append lanes, signed commits, git-like graph merges and new versions instead of edits, all in encrypted vaults rather than a database](memory-is-a-lifecycle.md) A reply to Francois Vanderseypen: agent memory is a lifecycle, written, trusted, merged, forgotten, and how we answer each without a graph database.
- [The librarian: my favourite agent, and why a data platform needs a library at its heart, a catalogue of everything PrompTugal.news has read, each item with its source, licence, evidence and links, a graph of how it all connects, an invitation to real librarians, and the next shelves, official sources and the law](the-librarian.md) The librarian, my favourite agent: a library at the heart of the data platform, every item catalogued, sourced and linked.
- [Will they ask for another one? From more than a hundred sovereign websites to the Factory, where every request ends in something a customer can hold, a PDF, a review, a site or a film, delivered with the vault that made it](ask-for-another-one.md) From a hundred sovereign websites to the Factory: one request, one deliverable, delivered with its vault. The test is whether they ask for another.

### Continued by

- [Testing past.dev on our vaults: a proof of concept on its free tier, five test cases built from vault history, a benchmark and bug hunt against what it is built for, six ways we could go to market together, and what SGit, Agent Behaviour Policies, Licences to Operate and RiskMandate add to an agent memory](testing-past-dev-on-our-vaults.md) A plan to test past.dev's agent memory on our vaults: five test cases in the free tier, a benchmark and bug hunt, and six joint use cases.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 591 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=591)

**Posting this article on LinkedIn?** The cover is [memory-that-knows-what-changed.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/memory-that-knows-what-changed.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (129 of 150 characters): Memory that knows what changed: past.dev debriefed, mapped onto our vaults, a benchmark to run, and a services delivery around it

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/memory-that-knows-what-changed.html)*
