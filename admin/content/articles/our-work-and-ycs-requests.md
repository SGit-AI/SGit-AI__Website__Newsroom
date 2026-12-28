---
title: Our work against Y Combinator's Fall 2026 Requests for Startups: two close fits, four partial or adjacent, seven not ours, and why most of them are stronger as open source
date: 2026-12-01
author: Dinis Cruz
author_url: about/index.html
summary: Y Combinator's Requests for Startups for Fall 2026 lists 13 kinds of company it wants to fund. I mapped our own work against it, honestly. Two are close to what we already build and run: a cloud for small software, and multiplayer AI. Two are partial: proving you are human, where we have keys for people and agents but not signed video calls, and consumer AI, where we have a few consumer apps. Two are adjacent: compliance, where our work is compliance of AI agents rather than financial compliance, and self-maintaining APIs, where we have versioned releases rather than repairs. Seven are not ours: defence, compute at sea, the ageing population and operating systems for the physical world have no match, and the AI tutor, crypto and real-world data only loose ones. Each item is tagged as live, in use or a design. Then two practical parts: the parts of our open source stack that companies building these could use, explained in plain words, and three sketches for founders looking for an idea, with who pays and how to start. Finally, open source. It is not among this edition's thirteen, although Y Combinator asked for open source companies in 2024, in 2025 and in Summer 2026, has funded 163 of them by its own count, and has written that open source companies move more quickly. I think most of the thirteen would be stronger as open source, and I say which and why.
version: v0.14.231
license: https://creativecommons.org/licenses/by/4.0/
tags: y-combinator, startups, open-source, strategy, agents, vaults, compliance, identity, small-software, article
status: published
---

!shot ycm-map.webp | images/ | Y Combinator's 13 Fall 2026 requests, and how closely our work fits: two close, four partial or adjacent. | chart

## In short {#in-short}

- **Y Combinator published 13 requests for startups for Fall 2026.** From an AI tutor to self-maintaining APIs.
- **Two are close to what we build and run.** A cloud for small software; multiplayer AI.
- **Four are partial or adjacent.** Proving you are human, consumer AI, compliance, self-maintaining APIs; each gap is named.
- **Seven are not ours.** Four with no match, three with only loose ones.
- **Our open source stack could help companies building several of them.** Explained in plain words.
- **Three sketches for founders.** Who pays, and how to start.
- **Open source is not in this edition.** Y Combinator asked for it in 2024, 2025 and Summer 2026, and has funded 163 open source companies.
- **Most of the thirteen would be stronger as open source.** Trust, adoption and the right to fork.

## The list {#list}

Y Combinator publishes a list of the kinds of company it would like to fund. Its Fall 2026 edition opens: "AI is moving into the physical world. We're excited about a new wave of startups rebuilding the systems that power the real world, from education and healthcare to defense, finance, infrastructure, and work itself" ([Y Combinator, Requests for Startups](https://www.ycombinator.com/rfs)). Each request is written by a named author, some of them Y Combinator partners and some founders, and one, for the first time, by the US Secretary of the Army.

The thirteen are: The Primer; The Future of American Defense; A Cloud for Small Software; Multiplayer AI; Compute at Sea; AI-Powered Consumer Products for 1 Billion People; AI for the Aging Population; New Operating Systems for the Physical World; The Best Time to Build in Crypto; Data for the Real World; Proving You're Human; AI-Native Compliance Infrastructure; and Self-Maintaining APIs.

The list was shared widely on LinkedIn as a source of ideas for people who want to build something with AI. It is a good one, and it is a useful mirror for us.

**A few words used below.** A *vault* is an encrypted folder with history, shared between people and agents, where everything is encrypted before it reaches the server. A *behaviour policy* is a written list of what an AI agent may reach and do, with everything else not allowed. A *cell* is a small team of agents and people with one job. A *sovereign website* is a website you own and can move. Each item below is tagged **[live]** (running and public), **[in use]** (we use it ourselves) or **[design]** (written down, not built).

## Where our work fits {#fit}

**Close: two.**

- **A Cloud for Small Software.** Its author starts from "Using agents to build personal software to solve your own problems is a lot of fun", and asks for hosting for the small apps agents write. We have a site factory that makes a repository, an address and a website from one commit in minutes [live] ([the site factory works](/articles/the-site-factory-works.html)); sovereign websites [live] ([what is a sovereign website](/articles/what-is-a-sovereign-website.html)); sites that live while they matter and are then archived [in use] ([websites for the moment](/articles/websites-for-the-moment.html)); and a blueprint for apps that run entirely in the browser [design] ([the no-server startup](/articles/the-no-server-startup.html)). The gap: it is built for our own sites, not yet offered as a service to anyone with an app.
- **Multiplayer AI.** "The best work tools of the last two decades won by going multiplayer." Our agents work that way [in use]: six people and around 250 agents at Web Summit ([how we work with agents](/articles/web-summit-how-we-work.html)), ten agents sharing one vault ([one vault, ten agents](/articles/one-vault-ten-agents.html)), and many people's accounts as one team ([one person, many accounts](/articles/one-person-many-accounts.html)). The gap: this is how we work, not a product with a shared URL for anyone's agent session.

**Partial: two.**

- **Proving You're Human.** The request opens with a finance worker who joined a video call with a deepfaked CFO and "wired out $25 million". We have a key for every person, made in the browser and verified by someone who knows them [live] ([a directory of people and their keys](/articles/a-directory-of-people-and-keys.html)), and signed links of trust [design] ([a web of trust for careers](/articles/a-web-of-trust-for-careers.html)). The gap: a key directory does not stop a live deepfake on a call unless the call or the request itself is signed, and we do not sign calls.
- **AI-Powered Consumer Products.** A few of ours are consumer apps: VoiceDebrief, which records and transcribes on the iPhone and iPad into an encrypted vault [live] ([VoiceDebrief, relaunched](/articles/voicedebrief-relaunch.html)), MeetScribe for Google Meet calls [in use] ([MeetScribe](/articles/meetscribe.html)), and career websites [live] ([a career website, not a CV](/articles/a-career-website-not-a-cv.html)). The gap: none is near a billion people.

**Adjacent: two.**

- **AI-Native Compliance Infrastructure.** The request is about financial compliance, "still stitched together with spreadsheets, siloed tools, and expensive headcount". Our work is compliance of AI agents, a neighbouring market: behaviour policies, sold by RiskMandate, our company for agent risk ([know the reach](/articles/know-the-reach.html)); SHarness, our open source tool that has the Linux kernel enforce a policy around every process an agent starts [live] ([SHarness](/articles/introducing-sharness.html)); and a draft standard for rating an agent [design] ([agents rating agents](/articles/agents-rating-agents.html)).
- **Self-Maintaining APIs.** "Dependabot but for APIs": repairing your code when someone else's API changes. What we have is the other side of that: our sites publish every release as a complete copy that is never edited, checked against its manifest [live] ([versioned API sites](/articles/versioned-api-sites.html)), which gives an agent a fixed target to repair against. We do not build the repair agent.

## Where we do not fit {#not}

Seven of the thirteen are not ours. Four have no match in our work: The Future of American Defense, Compute at Sea, AI for the Aging Population, and New Operating Systems for the Physical World. Three more match only loosely: for crypto, we have keys handed over after payment and a meter the user keeps, but no stablecoins or agent wallets ([the user keeps the meter](/articles/the-user-keeps-the-meter.html)); for real-world data, we have public data feeds with the source of every value, but no sensors ([newsrooms on open data](/articles/newsrooms-on-open-data.html)). The Primer, an AI tutor, is closest to a teacher's site run as a vault app ([English with Inês, inside the vault](/articles/inside-english-with-ines.html)) and a book assembled for one reader ([a book for one reader](/articles/a-book-for-one-reader.html)), which is a long way from a tutor for children.

## How our stack could help the companies building these {#stack}

A company building several of these will need some of the same foundations, and those are what we have been building in the open:

- **Encrypted vaults** that people and agents share, where "everything is encrypted before it reaches the server", for the data a tutor, a care app or a compliance tool must hold ([how a vault works](/articles/how-a-vault-works.html)).
- **A key for every person and every agent,** so that every message and hand-over starts with a signature ([PKI everywhere](/articles/pki-everywhere.html)). That is the base of proving you are human, and of knowing which agent did what.
- **Behaviour policies,** which say what an agent may reach and do, deny by default; any request that puts agents to work needs them, from multiplayer AI to self-maintaining APIs ([a policy beside the prompt](/articles/a-policy-beside-the-prompt.html)).
- **Agentic cells,** small teams of agents with one job, an objective and a policy ([the cell is the unit](/articles/the-cell-is-the-unit.html)).
- **Synthetic users,** invented visitors who test a product before real ones do ([synthetic users for your website](/articles/synthetic-users-for-your-website.html)).
- **Sites as versioned releases** that are never edited, which is what an agent needs to maintain something safely ([versioned API sites](/articles/versioned-api-sites.html)).

!shot ycm-stack.webp | images/ | Six parts of our stack, and the Y Combinator requests each one could help with. | diagram

## For founders looking for an idea {#founders}

If you are a business or technical founder looking at this list for an idea, these parts are open source and can be a starting point. Three sketches, as ideas, not products we have:

- **The Primer, on vaults.** Who pays: parents, or a school for a class. The child's lessons, progress and work live in a vault the family owns, and a behaviour policy says exactly what the tutor agent may see and do, with a parent's key to approve changes. First steps: a vault per child, the policy, and one subject for one age, tested with synthetic users before a real child sees it ([how a vault works](/articles/how-a-vault-works.html), [synthetic users for your website](/articles/synthetic-users-for-your-website.html)).
- **AI for the ageing population, on keys and cells.** Who pays: the adult children coordinating a parent's care. A small cell of agents and the family, every request signed, so a relative can tell a real request for money from a deepfaked one. First steps: a key for each family member, one signed channel, and one job for the cell, such as appointments ([PKI everywhere](/articles/pki-everywhere.html)).
- **Self-maintaining APIs, on versioned releases.** Who pays: small companies that depend on many APIs. An agent that watches each vendor's versioned documentation, works in a cell under a policy that lets it open a pull request and nothing else, and leaves the merge to a person. First steps: one vendor, one repository, one policy ([versioned API sites](/articles/versioned-api-sites.html), [a policy beside the prompt](/articles/a-policy-beside-the-prompt.html)).

## The open source angle {#open-source}

Open source is not among this edition's thirteen requests, and the introduction does not mention it; the nearest is the Army's "modular open-system solutions", which is about open architectures. Y Combinator has asked for it before, and recently: Its Summer 2024 list included "Commercial Open Source Companies": "Open source companies move more quickly than closed source companies," and "YC has funded over 150 open source companies including Gitlab (W15), Docker (S10), Apollo (S11), Supabase (S20) to name a few, and we want to fund more." In Spring 2025 it asked for AI commercial open source: "There is a huge opportunity to build startups that offer support and services to help people use open source AI." And in Summer 2026: "You can build an open-source replacement for a product that costs $50K per seat and give it away, then monetize through services and hosting" (all on [Y Combinator, Requests for Startups](https://www.ycombinator.com/rfs)). Its directory lists 163 open source companies it has funded ([Y Combinator](https://www.ycombinator.com/companies/industry/open-source)).

I think most of the thirteen would be stronger as open source: the tutor, the care apps, compliance, proving you are human, self-maintaining APIs, small software and multiplayer AI all ask for trust, and code people can read is easier to trust. Open source is also how a standard gets adopted, and it protects customers, because anyone can fork it if the company stops executing ([the fork next door](/articles/the-fork-next-door.html)). I would not make the same claim for defence or compute at sea, which I do not know well enough. That is how we build: everything here is open source, and the business is in the services, the certification and the customised versions around it ([selling less code](/articles/selling-less-code.html)).

## What this does not claim {#limits}

- It is our own mapping of our own work; Y Combinator has not reviewed it, and nothing here says it would fund any of it.
- Some of what is mapped is live and in use, some is a design or a brief; the linked articles say which.
- The founder sketches are ideas, not products.
- The request titles are Y Combinator's; not every author is a Y Combinator partner.
- The page shows no publication date for the Fall 2026 edition.
- The status tags are ours, from the linked articles; we give no user or revenue figures here.

## Where this comes from {#sources}

- Y Combinator, Requests for Startups, Fall 2026 edition and earlier editions, read on 1 December 2026: [ycombinator.com](https://www.ycombinator.com/rfs) ; open source companies funded by Y Combinator: [ycombinator.com](https://www.ycombinator.com/companies/industry/open-source)
- Our own articles, linked above; the inventory of our companies is in [our companies and UTH](/articles/our-companies-and-uth.html).
- Written at my request of 1 December 2026; drafted and researched by this site's agents, and the argument is mine.
