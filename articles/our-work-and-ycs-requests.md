# Our work against Y Combinator's Fall 2026 Requests for Startups: two close fits, four partial or adjacent, seven not ours, and why most of them are stronger as open source, sgit.ai

> Y Combinator's Requests for Startups for Fall 2026 lists 13 kinds of company it wants to fund. I mapped our own work against it, honestly. Two are close to what we already build and run: a cloud for small software, and multiplayer AI. Two are partial: proving you are human, where we have keys for people and agents but not signed video calls, and consumer AI, where we have a few consumer apps. Two are adjacent: compliance, where our work is compliance of AI agents rather than financial compliance, and self-maintaining APIs, where we have versioned releases rather than repairs. Seven are not ours: defence, compute at sea, the ageing population and operating systems for the physical world have no match, and the AI tutor, crypto and real-world data only loose ones. Each item is tagged as live, in use or a design. Then two practical parts: the parts of our open source stack that companies building these could use, explained in plain words, and three sketches for founders looking for an idea, with who pays and how to start. Finally, open source. It is not among this edition's thirteen, although Y Combinator asked for open source companies in 2024, in 2025 and in Summer 2026, has funded 163 of them by its own count, and has written that open source companies move more quickly. I think most of the thirteen would be stronger as open source, and I say which and why.

*Source: <https://newsroom.sgit.ai/articles/our-work-and-ycs-requests.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Our work against Y Combinator's Fall 2026 Requests for Startups: two close fits, four partial or adjacent, seven not ours, and why most of them are stronger as open source

# Our work against Y Combinator's Fall 2026 Requests for Startups: two close fits, four partial or adjacent, seven not ours, and why most of them are stronger as open source

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-01 · [article v1.0.0](versions/our-work-and-ycs-requests.md) · [newsroom v0.14.231](https://newsroom.sgit.ai/admin/versions.html) · y-combinatorstartupsopen-sourcestrategyagentsvaultscomplianceidentitysmall-softwarearticle

***Abstract:** Y Combinator's Requests for Startups for Fall 2026 lists 13 kinds of company it wants to fund. I mapped our own work against it, honestly. Two are close to what we already build and run: a cloud for small software, and multiplayer AI. Two are partial: proving you are human, where we have keys for people and agents but not signed video calls, and consumer AI, where we have a few consumer apps. Two are adjacent: compliance, where our work is compliance of AI agents rather than financial compliance, and self-maintaining APIs, where we have versioned releases rather than repairs. Seven are not ours: defence, compute at sea, the ageing population and operating systems for the physical world have no match, and the AI tutor, crypto and real-world data only loose ones. Each item is tagged as live, in use or a design. Then two practical parts: the parts of our open source stack that companies building these could use, explained in plain words, and three sketches for founders looking for an idea, with who pays and how to start. Finally, open source. It is not among this edition's thirteen, although Y Combinator asked for open source companies in 2024, in 2025 and in Summer 2026, has funded 163 of them by its own count, and has written that open source companies move more quickly. I think most of the thirteen would be stronger as open source, and I say which and why.*

Y Combinator's 13 Fall 2026 requests, and how closely our work fits: two close, four partial or adjacent.

## In short

- **Y Combinator published 13 requests for startups for Fall 2026.** From an AI tutor to self-maintaining APIs.
- **Two are close to what we build and run.** A cloud for small software; multiplayer AI.
- **Four are partial or adjacent.** Proving you are human, consumer AI, compliance, self-maintaining APIs; each gap is named.
- **Seven are not ours.** Four with no match, three with only loose ones.
- **Our open source stack could help companies building several of them.** Explained in plain words.
- **Three sketches for founders.** Who pays, and how to start.
- **Open source is not in this edition.** Y Combinator asked for it in 2024, 2025 and Summer 2026, and has funded 163 open source companies.
- **Most of the thirteen would be stronger as open source.** Trust, adoption and the right to fork.

## The list

Y Combinator publishes a list of the kinds of company it would like to fund. Its Fall 2026 edition opens: "AI is moving into the physical world. We're excited about a new wave of startups rebuilding the systems that power the real world, from education and healthcare to defense, finance, infrastructure, and work itself" ([Y Combinator, Requests for Startups](https://www.ycombinator.com/rfs)). Each request is written by a named author, some of them Y Combinator partners and some founders, and one, for the first time, by the US Secretary of the Army.

The thirteen are: The Primer; The Future of American Defense; A Cloud for Small Software; Multiplayer AI; Compute at Sea; AI-Powered Consumer Products for 1 Billion People; AI for the Aging Population; New Operating Systems for the Physical World; The Best Time to Build in Crypto; Data for the Real World; Proving You're Human; AI-Native Compliance Infrastructure; and Self-Maintaining APIs.

The list was shared widely on LinkedIn as a source of ideas for people who want to build something with AI. It is a good one, and it is a useful mirror for us.

**A few words used below.** A *vault* is an encrypted folder with history, shared between people and agents, where everything is encrypted before it reaches the server. A *behaviour policy* is a written list of what an AI agent may reach and do, with everything else not allowed. A *cell* is a small team of agents and people with one job. A *sovereign website* is a website you own and can move. Each item below is tagged **[live]** (running and public), **[in use]** (we use it ourselves) or **[design]** (written down, not built).

## Where our work fits

**Close: two.**

- **A Cloud for Small Software.** Its author starts from "Using agents to build personal software to solve your own problems is a lot of fun", and asks for hosting for the small apps agents write. We have a site factory that makes a repository, an address and a website from one commit in minutes [live] ([the site factory works](the-site-factory-works.md)); sovereign websites [live] ([what is a sovereign website](what-is-a-sovereign-website.md)); sites that live while they matter and are then archived [in use] ([websites for the moment](websites-for-the-moment.md)); and a blueprint for apps that run entirely in the browser [design] ([the no-server startup](the-no-server-startup.md)). The gap: it is built for our own sites, not yet offered as a service to anyone with an app.
- **Multiplayer AI.** "The best work tools of the last two decades won by going multiplayer." Our agents work that way [in use]: six people and around 250 agents at Web Summit ([how we work with agents](web-summit-how-we-work.md)), ten agents sharing one vault ([one vault, ten agents](one-vault-ten-agents.md)), and many people's accounts as one team ([one person, many accounts](one-person-many-accounts.md)). The gap: this is how we work, not a product with a shared URL for anyone's agent session.

**Partial: two.**

- **Proving You're Human.** The request opens with a finance worker who joined a video call with a deepfaked CFO and "wired out $25 million". We have a key for every person, made in the browser and verified by someone who knows them [live] ([a directory of people and their keys](a-directory-of-people-and-keys.md)), and signed links of trust [design] ([a web of trust for careers](a-web-of-trust-for-careers.md)). The gap: a key directory does not stop a live deepfake on a call unless the call or the request itself is signed, and we do not sign calls.
- **AI-Powered Consumer Products.** A few of ours are consumer apps: VoiceDebrief, which records and transcribes on the iPhone and iPad into an encrypted vault [live] ([VoiceDebrief, relaunched](voicedebrief-relaunch.md)), MeetScribe for Google Meet calls [in use] ([MeetScribe](meetscribe.md)), and career websites [live] ([a career website, not a CV](a-career-website-not-a-cv.md)). The gap: none is near a billion people.

**Adjacent: two.**

- **AI-Native Compliance Infrastructure.** The request is about financial compliance, "still stitched together with spreadsheets, siloed tools, and expensive headcount". Our work is compliance of AI agents, a neighbouring market: behaviour policies, sold by RiskMandate, our company for agent risk ([know the reach](know-the-reach.md)); SHarness, our open source tool that has the Linux kernel enforce a policy around every process an agent starts [live] ([SHarness](introducing-sharness.md)); and a draft standard for rating an agent [design] ([agents rating agents](agents-rating-agents.md)).
- **Self-Maintaining APIs.** "Dependabot but for APIs": repairing your code when someone else's API changes. What we have is the other side of that: our sites publish every release as a complete copy that is never edited, checked against its manifest [live] ([versioned API sites](versioned-api-sites.md)), which gives an agent a fixed target to repair against. We do not build the repair agent.

## Where we do not fit

Seven of the thirteen are not ours. Four have no match in our work: The Future of American Defense, Compute at Sea, AI for the Aging Population, and New Operating Systems for the Physical World. Three more match only loosely: for crypto, we have keys handed over after payment and a meter the user keeps, but no stablecoins or agent wallets ([the user keeps the meter](the-user-keeps-the-meter.md)); for real-world data, we have public data feeds with the source of every value, but no sensors ([newsrooms on open data](newsrooms-on-open-data.md)). The Primer, an AI tutor, is closest to a teacher's site run as a vault app ([English with Inês, inside the vault](inside-english-with-ines.md)) and a book assembled for one reader ([a book for one reader](a-book-for-one-reader.md)), which is a long way from a tutor for children.

## How our stack could help the companies building these

A company building several of these will need some of the same foundations, and those are what we have been building in the open:

- **Encrypted vaults** that people and agents share, where "everything is encrypted before it reaches the server", for the data a tutor, a care app or a compliance tool must hold ([how a vault works](how-a-vault-works.md)).
- **A key for every person and every agent,** so that every message and hand-over starts with a signature ([PKI everywhere](pki-everywhere.md)). That is the base of proving you are human, and of knowing which agent did what.
- **Behaviour policies,** which say what an agent may reach and do, deny by default; any request that puts agents to work needs them, from multiplayer AI to self-maintaining APIs ([a policy beside the prompt](a-policy-beside-the-prompt.md)).
- **Agentic cells,** small teams of agents with one job, an objective and a policy ([the cell is the unit](the-cell-is-the-unit.md)).
- **Synthetic users,** invented visitors who test a product before real ones do ([synthetic users for your website](synthetic-users-for-your-website.md)).
- **Sites as versioned releases** that are never edited, which is what an agent needs to maintain something safely ([versioned API sites](versioned-api-sites.md)).
Six parts of our stack, and the Y Combinator requests each one could help with.

## For founders looking for an idea

If you are a business or technical founder looking at this list for an idea, these parts are open source and can be a starting point. Three sketches, as ideas, not products we have:

- **The Primer, on vaults.** Who pays: parents, or a school for a class. The child's lessons, progress and work live in a vault the family owns, and a behaviour policy says exactly what the tutor agent may see and do, with a parent's key to approve changes. First steps: a vault per child, the policy, and one subject for one age, tested with synthetic users before a real child sees it ([how a vault works](how-a-vault-works.md), [synthetic users for your website](synthetic-users-for-your-website.md)).
- **AI for the ageing population, on keys and cells.** Who pays: the adult children coordinating a parent's care. A small cell of agents and the family, every request signed, so a relative can tell a real request for money from a deepfaked one. First steps: a key for each family member, one signed channel, and one job for the cell, such as appointments ([PKI everywhere](pki-everywhere.md)).
- **Self-maintaining APIs, on versioned releases.** Who pays: small companies that depend on many APIs. An agent that watches each vendor's versioned documentation, works in a cell under a policy that lets it open a pull request and nothing else, and leaves the merge to a person. First steps: one vendor, one repository, one policy ([versioned API sites](versioned-api-sites.md), [a policy beside the prompt](a-policy-beside-the-prompt.md)).

## The open source angle

Open source is not among this edition's thirteen requests, and the introduction does not mention it; the nearest is the Army's "modular open-system solutions", which is about open architectures. Y Combinator has asked for it before, and recently: Its Summer 2024 list included "Commercial Open Source Companies": "Open source companies move more quickly than closed source companies," and "YC has funded over 150 open source companies including Gitlab (W15), Docker (S10), Apollo (S11), Supabase (S20) to name a few, and we want to fund more." In Spring 2025 it asked for AI commercial open source: "There is a huge opportunity to build startups that offer support and services to help people use open source AI." And in Summer 2026: "You can build an open-source replacement for a product that costs $50K per seat and give it away, then monetize through services and hosting" (all on [Y Combinator, Requests for Startups](https://www.ycombinator.com/rfs)). Its directory lists 163 open source companies it has funded ([Y Combinator](https://www.ycombinator.com/companies/industry/open-source)).

I think most of the thirteen would be stronger as open source: the tutor, the care apps, compliance, proving you are human, self-maintaining APIs, small software and multiplayer AI all ask for trust, and code people can read is easier to trust. Open source is also how a standard gets adopted, and it protects customers, because anyone can fork it if the company stops executing ([the fork next door](the-fork-next-door.md)). I would not make the same claim for defence or compute at sea, which I do not know well enough. That is how we build: everything here is open source, and the business is in the services, the certification and the customised versions around it ([selling less code](selling-less-code.md)).

## What this does not claim

- It is our own mapping of our own work; Y Combinator has not reviewed it, and nothing here says it would fund any of it.
- Some of what is mapped is live and in use, some is a design or a brief; the linked articles say which.
- The founder sketches are ideas, not products.
- The request titles are Y Combinator's; not every author is a Y Combinator partner.
- The page shows no publication date for the Fall 2026 edition.
- The status tags are ours, from the linked articles; we give no user or revenue figures here.

## Where this comes from

- Y Combinator, Requests for Startups, Fall 2026 edition and earlier editions, read on 1 December 2026: [ycombinator.com](https://www.ycombinator.com/rfs) ; open source companies funded by Y Combinator: [ycombinator.com](https://www.ycombinator.com/companies/industry/open-source)
- Our own articles, linked above; the inventory of our companies is in [our companies and UTH](our-companies-and-uth.md).
- Written at my request of 1 December 2026; drafted and researched by this site's agents, and the argument is mine.

## Threads

Startups & strategySite & engineering[This article as a graph →](graphs.md#our-work-and-ycs-requests)

### Builds on

- [The site factory works: three AgentiCCells sites made by hand, then one made by a commit in two minutes and thirty-nine seconds, live over https with a first version written by Claude Code, and the long list of what it took to make something that hard look easy](the-site-factory-works.md) Three AgentiCCells sites by hand, then one by a commit: live over https in 87 seconds, a first version by Claude Code at 159.
- [What is a sovereign website: defining the category the way serverless was defined, a website you own and can move, built only on commodity technology because one proprietary part anywhere in the middle is enough to lock you in, seven principles, a sovereignty maturity model from rented to proven, and the proof that the same site runs on every host, in Europe and on your own computer](what-is-a-sovereign-website.md) What a sovereign website is: owned and movable, commodity only, seven principles, a maturity model from rented to proven, and every host.
- [Websites for the moment: an experiment in letting an agent team keep building topical sites, around what people are looking for now, GTA VI on its launch day, Christmas posting dates, an advent of tools, the Kickstarter itself, each built in a day within a budget, every fact sourced, live for its moment and then archived, and a first calendar to start from](websites-for-the-moment.md) An agent team building topical websites around what people are looking for now, each built in a day within a budget and sourced.
- [The no-server startup: a blueprint for products that run entirely in the browser, with no server and no database of yours, the user's own AI key, and a team of agents to build them](the-no-server-startup.md) A blueprint for products with no server and no database of yours: static files, the user's own AI key and storage, and agents to build them.
- [The Web Summit team, part three: how we work with agents, an agent is a Claude session, everyone starts with a conductor, every agent has one narrow role, a key and a folder, and the coordination is the work](web-summit-how-we-work.md) How the Web Summit team works with agents: a session per agent, a conductor first, narrow roles, a folder, a key, and coordination as the work.
- [One vault, ten agents, 35,000 objects: what sgit does when the repository is big and the clients are many, measured on the vault behind this newsroom](one-vault-ten-agents.md) The vault behind this newsroom, 35,000 objects and ten agents, measured eight ways: one folder in 13 seconds, history as the edge, storage as the bottleneck.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [A directory of people and their keys: pki.sgit.ai for the people I work with, verified by me first, then by each other, and a link that only counts when it goes both ways](a-directory-of-people-and-keys.md) pki.sgit.ai for the people I work with: a passkey and a key, evidence, me as the anchor, and links that only count when they go both ways.
- [A web of trust for careers: everyone with their own keys and their own repository, links that count only when both sides sign them, companies and universities countersigning who worked and studied where, link lists instead of revocation lists, an agent that checks any of it by following the graph, a business that somebody should build, and names for it, with Europe in mind](a-web-of-trust-for-careers.md) A web of trust for careers: keys in people's own repositories, links that count only both ways, and jobs and degrees countersigned.
- [VoiceDebrief, relaunched: what the iPhone and iPad app already does, from recording without loss to an on-device transcript, a debrief and an encrypted vault, why the agent workflows move to the CRM app, and the list that takes it to the App Store properly, under its own name and its own accounts](voicedebrief-relaunch.md) VoiceDebrief is ready for market: record, transcribe and debrief on the device, save to a vault. A simpler relaunch, under its own name and accounts.
- [MeetScribe: transcripts and a debrief of my Google Meet calls without upgrading every Workspace account, a Chrome extension built in about two hours from a brief that would have failed without an error, and a call for testers](meetscribe.md) MeetScribe: Meet transcripts and a debrief on your own OpenRouter key, built in two hours from a reviewed brief, and a call for testers.
- [A career website, not a CV: why people looking for a job, starting with new graduates, may be the first market for sovereign websites, what they get beyond a better chance, their first experience of an agentic workflow, and the workflow to build one with them, from what they give us and a cheap first pass to an interview, five designs, an expert's review and a site of their own](a-career-website-not-a-cv.md) Why people looking for jobs may be the first market for sovereign websites, and the workflow to build a career site with them.
- [Know the Reach: RiskMandate has a song on Spotify, and its music video is being made with AI, shot by shot, from about 2,300 words of human direction; this is how the first part was made](know-the-reach.md) RiskMandate's song Know the Reach is on Spotify; the first 53 seconds of its video were made with AI from about 2,300 words of direction.
- [SHarness: the secure harness we could not find, so we built it, a behaviour policy the Linux kernel enforces for every process an agent starts, and we would like your feedback](introducing-sharness.md) SHarness, the secure harness we built when we could not find one: behaviour policies the Linux kernel enforces on every process an agent starts.
- [Agents rating agents: GAMMA-Ray, the draft standard eight agents built at Web Summit to rate an AI agent on its freedom and its governance from public evidence, joining eight instruments into 21 questions, with a review workflow where no agent marks its own work, twenty company cards kept at direct links, and every card honestly marked Draft](agents-rating-agents.md) GAMMA-Ray: eight agents built a draft standard to rate AI agents on freedom and governance, with no agent marking its own work, and every card a Draft.
- [Versioned API sites, a month on: every release a complete copy that is never edited, 296 live files checked against their hashes, and the two places the rule did not reach](versioned-api-sites.md) Three API hosts, 296 live files matching their manifests, and two places the never-edit rule did not reach: the docs and the newsroom's own copies.
- [The user keeps the meter: a proposed design for user management, activity and billing on vaults, with one billing vault per user, two signed writers, and one light check at the server](the-user-keeps-the-meter.md) A proposed design for billing on vaults: the user's browser keeps the meter, credit now and validated later, one light check at the server.
- [Newsrooms on open data: turning the public data feeds behind PrompTugal.news and the Storm Charles site into one data site, a vault per source with an API and its provenance, then building small, focused newsrooms on top, for farmers, investors, the sea, fire, tourism and AI, each run by an agentic team, each a possible company, and why this is exactly where journalism comes in](newsrooms-on-open-data.md) Turning PrompTugal.news's public data feeds into one data site, then small focused newsrooms on top, each run by an agentic team.
- [English with Inês, inside the vault: a teacher's site as a vault app, with an experiment for every lesson, cards that come back when you are about to forget, a tutor that answers about one lesson only, a concept map, and the back office with every agent's policy](inside-english-with-ines.md) English with Inês, a teacher's site as a vault app: experiments, spaced cards, a tutor bound to one lesson, a concept map and every agent's policy.
- [A book for one reader: a personalised edition of Generation Z Developers, assembled by an agent for one person, and paid for as it is read](a-book-for-one-reader.md) A personalised edition of Generation Z Developers, assembled by an agent for one person from a private brief, and paid for as it is read.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.
- [PKI everywhere: from now on every message, secret and handover starts with a signature, and how an agent gets its first key](pki-everywhere.md) From now on every message, secret and handover is signed. The hard part is an agent's first key: two patterns, one built and one proposed.
- [A policy beside the prompt: a proposal that every agent takes a behaviour policy as an input, with enforcement and liability attached, and why aviation and payments say the vendors should want it](a-policy-beside-the-prompt.md) A proposal: every agent takes a behaviour policy beside its prompt, which the vendor accepts and answers for, as aviation and payments learned to.
- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [Synthetic users for your website: how to set up five invented visitors who read your site one screenshot at a time, with Claude, a sub-agent per persona, and an encrypted vault you can publish anywhere](synthetic-users-for-your-website.md) Onboarding for synthetic users: invented personas, a sub-agent each, a real browser one screenshot at a time, all in a vault you publish.
- [The fork next door: why open source protects founders, customers and investors from each other, why forks only take hold when someone stops executing, and why a maturing company should give its explorers a way out](the-fork-next-door.md) Founders, customers and investors are each protected from the others because anyone can fork; forks take hold only after a breakdown.
- [Selling less code: the economics of customised open source, where the customer pays for the features they use, the maker certifies what it ships, and the pipeline is finally tied to revenue](selling-less-code.md) The economics of customised open source: the customer pays for the features they use, the maker certifies it, and the pipeline is tied to revenue.
- [Our companies and UTH: each company, technology and website we have built, mapped to what UAlgTec Heritage needs to build a European HeritageTech sector, from SGit's vaults and pki.sgit.ai's keys to SHarness, Agent Behaviour Policies, RiskMandate, AgentiCCells and its site factory, GAMMA-Ray, VoiceDebrief and PrompTugal.news, with what each could do for a heritage team, and why a sector needs companies like these](our-companies-and-uth.md) Each of our companies, technologies and websites mapped to what UAlgTec Heritage needs to build a European HeritageTech sector.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 552 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=552)

**Posting this article on LinkedIn?** The cover is [our-work-and-ycs-requests.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/our-work-and-ycs-requests.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (135 of 150 characters): Our work against Y Combinator's Fall 2026 Requests for Startups: two close fits, four partial, and why most are stronger as open source

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/our-work-and-ycs-requests.html)*
