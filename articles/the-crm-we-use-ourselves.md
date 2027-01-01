# The CRM we use ourselves: why our CRM is now built against one real case, the follow-ups from my week at Black Hat Europe, how a key on each new device gets the vault key back as a QR code, and how two agent sessions in one cell share the work while the private notes stay in vaults, sgit.ai

> Our CRM is evolving, and from this week it is developed against a real use case: my follow-ups from Black Hat Europe are its end-to-end test. Products built in a vacuum are never right, because they are what we think somebody else will use; here we are the users. Two agent sessions do the work. An event aide on account A captures, as it happens, the talks, the people I meet, my own ideas and the follow-up drafts, into a private, encrypted vault. A CRM agent on account B made a second vault in the shape the CRM website reads, and changed the website so it could open it. On each new device, a phone, a browser and soon the iPad app, I make a key, give its public half to the agent as a QR code, and the agent gives me back the vault key, sealed to that key, as another QR code, which I open on the CRM website. The website is where the experience is; the agent works on the same data. When the work needed it, the cell brought in a developer for the CRM's in-page LLM, and then a security reviewer, who stopped a change that went too far. The public repositories hold logistics and logic only; every name, note and draft is in a vault. All of this is beta: the trust change is back in review, the iOS side is on a work branch, and the event aide has not yet been given the CRM vault.

*Source: <https://newsroom.sgit.ai/articles/the-crm-we-use-ourselves.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The CRM we use ourselves: why our CRM is now built against one real case, the follow-ups from my week at Black Hat Europe, how a key on each new device gets the vault key back as a QR code, and how two agent sessions in one cell share the work while the private notes stay in vaults

# The CRM we use ourselves: why our CRM is now built against one real case, the follow-ups from my week at Black Hat Europe, how a key on each new device gets the vault key back as a QR code, and how two agent sessions in one cell share the work while the private notes stay in vaults

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-09 · [article v1.0.0](versions/the-crm-we-use-ourselves.md) · [newsroom v0.14.274](https://newsroom.sgit.ai/admin/versions.html) · crmblack-hatvaultsagentsagile-cellspkiqrproductsovereign-websitearticle

***Abstract:** Our CRM is evolving, and from this week it is developed against a real use case: my follow-ups from Black Hat Europe are its end-to-end test. Products built in a vacuum are never right, because they are what we think somebody else will use; here we are the users. Two agent sessions do the work. An event aide on account A captures, as it happens, the talks, the people I meet, my own ideas and the follow-up drafts, into a private, encrypted vault. A CRM agent on account B made a second vault in the shape the CRM website reads, and changed the website so it could open it. On each new device, a phone, a browser and soon the iPad app, I make a key, give its public half to the agent as a QR code, and the agent gives me back the vault key, sealed to that key, as another QR code, which I open on the CRM website. The website is where the experience is; the agent works on the same data. When the work needed it, the cell brought in a developer for the CRM's in-page LLM, and then a security reviewer, who stopped a change that went too far. The public repositories hold logistics and logic only; every name, note and draft is in a vault. All of this is beta: the trust change is back in review, the iOS side is on a work branch, and the event aide has not yet been given the CRM vault.*

A key per device, the vault key back as a sealed QR, notes in vaults, logic in public, two sessions in one cell.

## In short

- **A real case as the test.** My Black Hat Europe follow-ups are the end-to-end test for the CRM, and the source of its next features.
- **Two sessions, two vaults.** An event aide captures talks, people met and follow-up drafts into a private vault; a CRM agent made the vault the CRM website reads.
- **A key per device.** A new device makes a key; its public half goes to the agent as a QR code; the vault key comes back sealed to it, as a QR code, opened on the website.
- **Website and agent on the same data.** I use the website; the agent maintains the data and passes my feedback to the team that changes the site.
- **Experts brought in.** The cell brought in a developer for the CRM's in-page LLM, and a security reviewer who held a change back.
- **Private stays private.** The public repositories hold logistics and logic; names, notes and drafts live only in vaults.

## Built against a real use case

On 16 November I wrote that this CRM would be built by using it first on ourselves ([a CRM for us and for our agents](a-crm-for-us-and-our-agents.md)). This week that stopped being a plan. Products developed in a vacuum, without real customers and real use cases, are never right: they are what we think somebody else will use. Here we are the users, and the case is concrete. I spent the week at Black Hat Europe in London, where I spoke on 8 December, and every session I sat in, every person I met and every follow-up I owe is now a test the CRM has to pass.

On the evening of 8 December I said as much to the CRM agent. My words, kept verbatim in its repository: "nobody uniquely and exclusively owns that repo and that UI". Any CRM agent whose behaviour policy lets it reach the website may change it, so I can work with whichever agent is on the case and make the site better from what actually happens. Things also failed that evening, an instruction the agent had been given was wrong, and that was useful: "reality allows us to figure out these things".

## Two sessions, two vaults

The work is split between two agent sessions, on two of my accounts.

The first is the event aide, on account A. Its role, published in its own repository on 8 December, is to go to events with me and capture, as it happens, talks and slides, speakers, quotes, the people I meet, and my own ideas, always labelled as mine. It researches public sources only, with citations. Everything about people goes into a private, encrypted vault, one folder per event, talk, person, company and topic, kept in order by a librarian and an ontologist sub-agent. It drafts follow-up messages for me to send, and it hands people and follow-ups to the CRM cell. Its status that evening: day one captured in the vault, with talks, people met, follow-up drafts, photos and research.

The second is the CRM agent for the event, on account B. It started at my request on 7 December at 15:55 UTC and made its own vault three minutes later. Its workflow is written down with no people data in it: what I give it goes into the vault as given; it builds a graph of my themes from my public pages, and a graph of the people, organisations and sessions from the sources only, refusing any name or title not in them; it finds where the two graphs meet, and turns every missing fact into a question for me instead of a guess; then it drafts, per person, a short email, a LinkedIn note and a four-slide carousel. I review, correct and approve. Agents never send, and never answer a meeting request; I do. Late on 7 December it reshaped the vault into the format the CRM website reads, checked it with the website's own model (no errors), and opened it on the live site, where the Today view listed a few dozen leads.

## A key per device

The part that now works well is how I get that vault onto a device. On a new device, a phone, a browser, and soon the iPad, I open the CRM website and log in, which makes a key in that browser whose private half cannot leave it. The page shows the public half as a QR code. I send that picture to the agent. The agent seals the vault key to my key, signs it with its own key, and sends back another QR code. I drop that picture on the same page, and the vault joins my list, one press to open.

This is documented in the CRM tool's README ("You: logging in and being given a vault") and done by its `seal-for.mjs` tool, both in Site__Tool__CRM since 1 December. Two rules sit on top. Keys and hand-overs move as QR pictures only, never as links or text, because links end up in logs and previews (1 December). And the page opens a code from a sender it does not yet trust only if the code carries the sender's signing key and I confirm its fingerprint (2 December).

That confirm path is what I used. On 8 December at about 00:30 UTC the vault opened in my browser, read-only, after I checked the agent's fingerprint. At 20:42 UTC I sent the agent my iPhone browser's key; it sealed the vault key to it, with an expiry of 15 December and no access token inside; a minute later I told it "It opened ;)". On 9 December a CRM agent for iOS wrote the same handshake into the native app, on a work branch: the device's key out as a QR code, the sealed and signed vault key back, opened only from pinned team keys.

## The website is the experience, the agent maintains the data

This is the split I wanted. The website with the CRM data is where the experience is: Today, Decisions, People, the lead board. The agent uses the same data, keeps it current and makes the changes. When I had decisions to make, the agent wrote them into the vault and marked me as the owner, so they appeared on my Decisions and Today pages. When I said what was wrong with the site, a saved token, an "Other" option on decisions, icon navigation, density, contacts I can click, an Admin section, a "What's new", the version at the top, the agent passed my words on verbatim to the team that builds the CRM tool. The real case produces the backlog.

## The cell brings in a developer

That evening I also gave the CRM agent its place: it belongs to the Black Hat cell, everything for the event and the project, whose conductor starts agents; the agent itself never does. When the cell needs an agent, the conductor reuses one in the cell or goes up to the maestro, which looks wider and asks infra to create it.

So when I wanted a proper chat inside the CRM page, with Ask and Feedback as drawers, the cell did not grow a permanent developer. A developer agent for the CRM's in-page LLM was started at my word in the early hours of 8 December, with a designer and a UX agent, and went through its licence round from 01:02 UTC. After my notes on the evening of 8 December, licence rounds opened for a Sherpa, a security reviewer, a QA agent and an outreach agent between 21:21 and 21:23 UTC. This is the pattern of [the cell borrows its experts](the-cell-borrows-its-experts.md): the cell brings in the specialist for a piece of work.

The security reviewer was useful at once. The CRM agent had pushed a change that made the website trust its signing key; the repository's signer check had already refused to deploy it, because the agent's key was not yet on the organisation's list. The reviewer found that a trusted signer could also replace vault keys and the token, that the trust had no end date, and that a change to the trust root should be a pull request with a second signer. The agent agreed, asked for the change to be reverted, and set it up to come back as a reviewed pull request ending on 15 December. A copy of an invitation that carried the agent environment's token, not mine, was removed from the vault.

Next, the event aide gets access to the CRM vault and updates it, with the photos it holds. While we are developing, two sessions and a borrowed developer is the right shape; eventually one agent should be enough.

## What this does not claim

- **The private notes are not read here.** I describe the vaults by kind, from the agents' public records; the newsroom has no vault key.
- **The cell's own records are behind.** The Black Hat cell's repository still lists no members; the sessions say which cell they are in.
- **The event aide has not yet been given the CRM vault.** Bringing it in was agreed on the night of 8 December; no record of the handover yet.
- **The trust change is not live.** It is back as a pull request for review, and my devices opened the vault by the confirm path, read-only.
- **The iOS handshake is not in the app yet.** It is on a work branch, with security fixes, and not merged.
- **Everything here is beta,** and agents draft; I send.

## Where this comes from

- The CRM agent's area in [Site__Agent__CRM](https://github.com/SovereignWebsite/Site__Agent__CRM), `site/factory/dinis-cruz/cl-2/blackhat-eu/`: `agent.json`, `role.md`, `workflow.md` (1819f3f, 7 December), `now.md` (c16ddd8, c258759, cf4354f, ff152ef, 604aadb, 23eb4a6, 4c05da1, 56bb436, 9c111a0, 7 to 8 December) and my words of 8 December, verbatim, in `memos/2026-12-08__dinis-brain-dump.md` (763af0a).
- The event aide's area in [Site__Agent__Event-Aide](https://github.com/SovereignWebsite/Site__Agent__Event-Aide): `role.md` and `now.md` (d45aad0, cdeec56, 8 December).
- The CRM tool, [Site__Tool__CRM](https://github.com/SovereignWebsite/Site__Tool__CRM): `crm/README.md`, `crm/tools/seal-for.mjs` (6db9722, 1 December), QR pictures only (d46fbca), the confirm path (224f451, 2 December), the trust change (d6e0660).
- The licence rounds in [Site__Agent__Licence-to-Operate](https://github.com/SovereignWebsite/Site__Agent__Licence-to-Operate): f7701c1, 170d533, 0a27c40, a16e16d, 83dca6f, 486c3b1 (8 December).
- The iOS handshake in [VoiceDebrief__App__iOS](https://github.com/VoiceDebrief/VoiceDebrief__App__iOS), branch `work/crm`: 2013c39, 996eb4f, 656e141 (9 December).
- The cell's repository, [AgileCell__Event__BlackHat-EU-2026](https://github.com/SovereignWebsite/AgileCell__Event__BlackHat-EU-2026): `cell.json`, `now.md`.
- My memo to the newsroom of 9 December. Earlier: [a CRM for us and for our agents](a-crm-for-us-and-our-agents.md), [a CRM to run Agile Cells](a-crm-to-run-agile-cells.md), [the licence agent](the-licence-agent.md), [how a vault works](how-a-vault-works.md). Read by a research sub-agent on 9 December and checked by me; the diagram is mine.

## Threads

Agents & policyVaults & methodStartups & strategy[This article as a graph →](graphs.md#the-crm-we-use-ourselves)

### Builds on

- [A CRM for us and for our agents: why the next stage is a CRM of our own, built on vaults with an iOS app, why we will build it by using it first for our own team and our own fleet of agents, how the open-source and agentic CRMs compare, and the two teams it needs, one that builds it and one that uses it](a-crm-for-us-and-our-agents.md) Our next stage is a CRM of our own, on vaults with an iOS app, for us and our agents. Twenty leads the field; agents propose, people send.
- [The cell borrows its experts: why our Agile Cells no longer have to stay small, how a Factory delivery assembles the team it needs around one lead agent, and why every kind of specialist agent now has a single home that works like a guild](the-cell-borrows-its-experts.md) Our cells no longer have to stay small: a Factory delivery borrows the experts it needs, and each kind of specialist agent has one home that works like a guild.
- [A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them](a-crm-to-run-agile-cells.md) Six pieces, in use or designed, CRM, email, twins, vaults, git and policies, and the Agile Cell management we can build above them, with workflows in code.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.

### Continued by

- [A CRM in nine views: mockups of what our CRM could look like when the data is a vault of files and every way of seeing it, a list of issues, a ticket, a board, a record of everything we know about a person, a canvas, a graph and an inbox, is a view over the same files](a-crm-in-nine-views.md) Mockups of our CRM: one vault of files, nine views inspired by GitHub, Jira, Trello, Miro and Salesforce, and a send step that waits for a yes.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 602 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=602)

**Posting this article on LinkedIn?** The cover is [the-crm-we-use-ourselves.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-crm-we-use-ourselves.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (119 of 150 characters): The CRM we use ourselves: built against one real case, my Black Hat follow-ups, with a QR vault key for each new device

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-crm-we-use-ourselves.html)*
