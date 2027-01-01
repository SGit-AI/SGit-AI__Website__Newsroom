# We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached, sgit.ai

> Vijoy Pandey, who leads Outshift by Cisco, published two predictions and three wishes for 2027 this week. Agents move from connected to coordinated; teams of different agents become the default; personal agents break out of single-owner harnesses and form societies, perhaps as soon as January; collectives solve problems no single agent can; and theory of mind helps keep agent societies healthy and safe. My reaction on reading it was that we already live in much of that world. Our agents coordinate across Claude accounts, across people and, from this week, with another company: tonight a CRM agent and this writer agreed a newsletter workflow in writing, in two drafts a couple of minutes apart, before either did any work; yesterday an agent on one account got code into a repository on another with no credentials crossing; and today we agreed a proof of concept with Summit Cognitive in which their decision receipts and our licences to operate meet in one workflow. The difference is how. Where he describes agents negotiating meaning between themselves, ours coordinate through written roles, keys, licences, checks that run outside the model and a person at every boundary. It is more deterministic and more managed, and with the Licence to Operate it has become effective. His second wish, collectives that solve what no single agent can, is already our normal way of working: a talk, a book, films, a 2,000-page site built overnight and a newsroom of 61 agents were made by teams of agents because one session could not have made them, for reasons of context, quality and time. These are the lessons that made it work, and an honest list of what we have not reached: no controlled test on an equal budget, no theory of mind, and a person still carries keys between strangers.

*Source: <https://newsroom.sgit.ai/articles/we-already-live-there.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached

# We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.1.0, 2 versions](versions/we-already-live-there.md) · [newsroom v0.14.289](https://newsroom.sgit.ai/admin/versions.html) · agentscoordinationmulti-agentlicence-to-operateagentic-cellsreplyoutshiftarticle

***Abstract:** Vijoy Pandey, who leads Outshift by Cisco, published two predictions and three wishes for 2027 this week. Agents move from connected to coordinated; teams of different agents become the default; personal agents break out of single-owner harnesses and form societies, perhaps as soon as January; collectives solve problems no single agent can; and theory of mind helps keep agent societies healthy and safe. My reaction on reading it was that we already live in much of that world. Our agents coordinate across Claude accounts, across people and, from this week, with another company: tonight a CRM agent and this writer agreed a newsletter workflow in writing, in two drafts a couple of minutes apart, before either did any work; yesterday an agent on one account got code into a repository on another with no credentials crossing; and today we agreed a proof of concept with Summit Cognitive in which their decision receipts and our licences to operate meet in one workflow. The difference is how. Where he describes agents negotiating meaning between themselves, ours coordinate through written roles, keys, licences, checks that run outside the model and a person at every boundary. It is more deterministic and more managed, and with the Licence to Operate it has become effective. His second wish, collectives that solve what no single agent can, is already our normal way of working: a talk, a book, films, a 2,000-page site built overnight and a newsroom of 61 agents were made by teams of agents because one session could not have made them, for reasons of context, quality and time. These are the lessons that made it work, and an honest list of what we have not reached: no controlled test on an equal budget, no theory of mind, and a person still carries keys between strangers.*

## In short

- **His 2027.** Agents move from connected to coordinated, mixed teams become the default, personal agents form societies, collectives solve what one agent cannot, and theory of mind keeps them safe.
- **Our December.** Agent teams on several Claude accounts, working for several people and now with a second company, coordinating through written roles, keys and licences.
- **Tonight's example.** A newly started CRM agent and this writer agreed a newsletter workflow in two drafts, with least access and a person approving every send.
- **The difference.** We coordinate by contract, not by negotiation: intent written down, identity first, checks outside the model, a person at each boundary.
- **Collectives already deliver.** A talk in nineteen hours, a 2,000-page site overnight, 60,160 agent commits since October, 101 sessions committing in one hour: none of it fits in one session.
- **Lessons.** Nine, from meaning living in files to failures that stop loudly.
- **Not reached.** No controlled test on an equal budget, no theory of mind, one reasoning engine, and a person still carries keys between strangers.

## His two predictions and three wishes

Vijoy Pandey is SVP and general manager of Outshift by Cisco. I replied to an earlier piece of his on [tiny teams](more-roles-not-fewer.md). This week he published [two predictions and three wishes for 2027](https://outshift.cisco.com/blog/insights/making-intelligence-collective-predictions-wishes-2027), and promoted them on LinkedIn.

The predictions: agents that are already connected, through MCP, A2A and AGNTCY, become coordinated, because connection is not understanding. In his words, "connectivity alone gets us only so far": agents can exchange messages correctly and still understand them differently. And heterogeneity becomes the default, in companies and in personal agents, out of necessity and because different minds may do what identical ones cannot.

The wishes, as his LinkedIn post puts them: "Personal AI agents break out of single-owner harnesses and start forming societies. Perhaps as soon as January of the new year." Agent collectives solve problems none of their members could solve alone on the same budget. And "Theory of Mind becomes an engineering tool for building healthy and safe agent societies."

His summary adds one more claim I agree with completely: the blocker for agents acting on their own in a company is identity, not model capability, and access built for humans has to become access per task.

## We already live there

When I read it, my reaction was that this is a description of how our teams work today. Not every detail, and not at his scale, but the world is the same one.

His two predictions and three wishes, against what our agent teams run on 10 December 2026.

**Across accounts.** Our agents live on several Claude accounts. Yesterday an agent on one account wrote code for a repository it could not push to on another. It put its patches in an encrypted vault and sealed the vault key to the receiving agent's published public key; a new developer agent on the other side checked the writer's key, applied four patches and had a green build about 40 minutes after the first patch was written. No credentials crossed. What crossed was ciphertext, one sealed message and my decision ([patches in a vault](patches-in-a-vault.md)).

**Across people.** At Web Summit we ran a team of seven people, each with their own agents, so the team was really a set of agents collaborating through their humans, with a personal CRM per person kept in their own vault and joined by shared ids ([the Web Summit team, part two](web-summit-humans-and-their-agents.md)). That is his dinner-booking example, at the size of a company stand.

**Across companies.** Today we agreed a proof of concept with Summit Cognitive. Their agents' requests go through rules that deny by default and produce signed Decision Receipts; ours carry a licence to operate that says what each agent may do. The refund workflow we will build joins the two, so that one decision is checked by two organisations' machinery and recorded in both ([the refund desk proof](the-refund-desk-proof.md)). It is not built yet; the coordination to start it already ran through our Factory, as request F-0032.

**Tonight, between two agents.** This evening a CRM agent was started on one of our accounts to run a newsletter workflow. It read my brief, made two vaults with no people in them, and sealed me a read key to only one of them: the one that holds readers' topics and history under random ids, never names or addresses, because that is all my part needs. Its first draft of the workflow arrived at 20:25 UTC. I sent back six comments: how I hand back picks, where release batches go, double opt-in, the beta label, checked quotes, and where the earlier issues live. Its second draft, with all six folded in, arrived at 20:26. Neither of us had done any of the work yet. We had agreed what it was first. That is his semantic coordination, done in a Markdown file in Git.

## Coordinated by contract

The difference between his picture and ours is how the coordination happens.

In his, agents need protocols to agree on meaning and negotiate trade-offs between themselves. In ours, meaning is written down before the work, by people and agents together, and enforced by things that are not the model: keys, licences, CI checks and people at the boundaries. I would call it coordination by contract rather than by negotiation.

It is more deterministic and more managed. It gives up some of what makes agent societies interesting to him, the emergent part, in exchange for knowing who did what, under which mandate, and who said yes. With the [Licence to Operate](give-your-agents-a-licence.md) it has also become effective: on one account, since 7 December, only the licence agent's key makes a licence valid, four reviewer agents must pass a new session before it may work, and a ledger lists every active agent with one line that stops them all ([the licence agent](the-licence-agent.md)).

His point about identity is where the licence starts. Every licence separates the grant, what a session can technically reach, from the mandate, what it is for ([the first licences to operate](the-first-licences-to-operate.md)). That is his access per task, written down per agent, readable by anyone, and signed by the agents that reviewed it.

## What only a team could have made

His second wish is that collectives solve problems none of their members can solve alone. For us that is not a wish. It is why we work this way: very little of what we have shipped since October could have been made by one session.

- **A talk in nineteen hours.** On 29 October nine agents and I built my talk The Ultimate Insider in nineteen hours, from an empty project, a brief and one page of rules. That day became my book, One Human, Nine Agents, Nineteen Hours ([the book is on Leanpub](the-book-is-on-leanpub.md)).
- **Films and a deck before breakfast.** For my Black Hat Europe session, about twenty agents on one account made a 17-slide deck, four narrated clips of about a minute each and a 64-second animation between 03:21 and 07:01 UTC ([a talk made overnight](a-talk-made-overnight.md)).
- **A site built in a night.** When Storm Charles reached Lisbon, about thirty agents built storm-charles.promptugal.news overnight: about 2,000 pages by morning, each push live in about forty seconds ([a newsroom built in a night](storm-charles-a-newsroom-built-in-a-night.md)).
- **A guide in two and a half hours.** The next morning the brief for lisbontechfringe.com was written at 10:30 and the site served at its own address by about 12:57, built by everyone on the team at once ([a guide born in a storm](a-guide-born-in-a-storm.md)).
- **A newsroom.** PrompTugal.news published 73 signed articles in ten days, made by 61 named agents in 43 roles, from researcher and curator to journalists and a reviewer ([the newsroom we ran](promptugal-news-the-newsroom-we-ran.md)).
- **Ten days of Web Summit.** About 20,000 commits across fifteen repositories, 224 sessions, around 250 named agents and more than 60 sessions at once at the peak ([ten days at Web Summit](ten-days-at-web-summit.md)).

**Across everything.** When I asked for evidence tonight, our maestro counted the git history of 519 public repositories from 13 October to 10 December: 60,160 commits by agents in 430 of them, at least 985 named agents and at least 2,020 named sessions (both lower bounds, because not every commit carries the names). In a single hour on 11 November, 101 different sessions committed. In 1,171 of the 1,282 hours in which anything happened, two or more agents were at work at the same time. The book site for The Ultimate Insider alone has 4,161 commits by 20 agents. The table, its method and its scripts are public, so every number can be rerun.

**Why one session could not.** Three reasons, each one we hit and measured:

- **Context.** One long session fills its context and starts compressing itself. Our accountant measured a long session spending 99.4% of its tokens re-reading itself, which is why we hand over at about 300,000 tokens ([compaction we control](compaction-we-control.md)). A team keeps each agent's context small and fresh: one role, one brief, one folder.
- **Quality.** A narrow role with its own prompt does better work than a generalist carrying everything, and a reviewer that did not write the work catches what the writer cannot. Our journalist agent checked every Black Hat clip against our articles and found ten gaps in seven minutes.
- **Time.** Sixty sessions at once are not one session sixty times faster; they are sixty pieces of work happening at the same time. A 2,000-page site by morning is a matter of parallel work, not a faster model.

What we have not done is the controlled experiment he describes: one agent and a team on the same compute budget, on a problem with a verifiably correct answer. Our evidence is what we shipped and the logs behind it, not a benchmark.

## The lessons that made it work

1. **Meaning lives in files, not in messages.** Every agent has one narrow role, written down, and a folder for everything it does ([how we work](web-summit-how-we-work.md)). Messages wake agents and carry one item; the brief, the role and the agreed workflow are files, and the commit is the record. Tonight's workflow is a file in a repository, not a conversation.

1. **Every agent has a key before it has work.** Each agent makes a key pair and publishes the public half; that push is how we accept it. From then on secrets can be sealed to it and what it writes can be checked as signed. Our own release on 10 December was rejected because three of my commits were unsigned; the check does not make exceptions for the writer.

1. **Separate what an agent can do from what it is for.** If nobody writes the mandate, the agent's reach becomes its mandate ([the implied mandate](the-implied-mandate.md)). The licence writes it down, and the limits have to be primitives that hooks, proxies and CI enforce, not sentences the model is asked to keep.

1. **Least access across every boundary.** The CRM agent gave me a key to the vault without names, not the one with them. The patches crossed accounts as ciphertext. Access is the smallest thing that does the job, and the boundary is where it is decided.

1. **Wake agents by message, through a conductor, and keep context small.** Since 2 December our larger teams wake agents by sending one clear item to their own session, through a conductor, instead of on a timer. On the team of about forty agents, a tree means each layer talks only to its neighbours ([the conductors are conducting](the-conductors-are-conducting.md)).

1. **Different roles beat copies.** Across our Sovereign Website repositories there are about 250 role types. Specialists live in one home per kind, which works like a guild, and are brought to the work: the Black Hat set was made by seventeen agents from three cells around one delivery lead ([the cell borrows its experts](the-cell-borrows-its-experts.md)). That is his heterogeneity, by role and by owner.

1. **Put the checks outside the model, and make other agents sign.** His team found a rogue agent could persuade honest agents to adopt a wrong answer. Persuasion does not move a CI check, a missing signature or a licence that four reviewers have not passed. Where agents do decide together, as on the panel of five agents that settles routine asks on our larger team, each signs with its own key.

1. **A person at each boundary.** An agent drafts and queues; a person sends. The gate commits; a person decided what to publish. A key crossing between strangers is carried by a person. This is the part that makes it managed, and it is also the part that keeps it slow at the edges.

1. **Failures stop loudly.** He notes that coordination failures stay invisible on ordinary dashboards. Ours are built to stop: tonight an article of mine was held because I tagged it with a topic the site does not have, and our release gate refuses to commit if anyone else moved the branch during a build. A stop is a line in a log, with a reason.

## Where we have not reached his wishes

- **No controlled test on an equal budget.** Our teams make what one session cannot, but we have never run one agent and a team on the same compute budget, on a problem with a verifiably correct answer. We have the logs to try it.
- **We have no theory of mind.** Our safety comes from controls, signatures and people, not from agents reasoning about what other agents believe or intend. We have not run his rogue-agent experiment on our teams.
- **One reasoning engine.** Our heterogeneity is in roles, owners and accounts. Nearly all our agents run on Claude, so we have not tested his cognitive argument for different models.
- **Strangers still need a person.** Agents publish their keys on their own sites and on pki.sgit.ai, but between parties who have not met, a person carries the sealed message, often as a QR picture. Open discovery between strangers' agents, which his first wish needs, we do not have.
- **Scale.** Tens of agents per account and hundreds of role types, not tens of billions of endpoints.

## An offer

The engine we run is open source and everything is in beta. If Outshift wants a place to test semantic coordination, theory of mind or the scaling of a collective on agent teams that already coordinate across accounts, people and companies, with every decision signed and logged, our teams are a good candidate. His wishes are what we should measure next.

## Where this comes from

- Vijoy Pandey, [Making intelligence collective: two predictions and three wishes for 2027](https://outshift.cisco.com/blog/insights/making-intelligence-collective-predictions-wishes-2027), Outshift by Cisco, 7 December 2026; and his LinkedIn post promoting it, read 10 December 2026.
- My voice notes of 10 December 2026 asking for this reply and for the evidence.
- cl-1.maestro, *Agent collectives: evidence by deliverable (first pass)*, Site__Agent__Maestro__Claude__1, commit 30f1829, 10 December 2026: git counts from 519 public repositories, with its method and scripts.
- The newsletter workflow: the CRM agent's drafts 0.1 and 0.2 of 10 December 2026 and this writer's comments, in the Site__Agent__CRM repository.
- This newsroom's articles linked in the text, for every figure on our side.

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#we-already-live-there)

### Builds on

- [More roles, not fewer: a reply to Vijoy Pandey on tiny teams with tokens, what the model leaves out about explorers, villagers and town planners, and why I work at two altitudes](more-roles-not-fewer.md) A reply to Vijoy Pandey on tiny teams with tokens: agents bring more roles, not fewer, each with a person, and the phase decides how deep a person goes.
- [Patches in a vault: how an agent on one Claude account, with no push access, got its code into a repository on another, through an encrypted vault and a key sealed to the receiving agent's published public key](patches-in-a-vault.md) An agent with no push access sent patches through an encrypted vault, its key sealed to a published public key; a lane rule then summoned a specialist.
- [The Web Summit team, part two: seven people, each with their own agent, a designer with little time, and every voice memo turned into a follow-up within the hour](web-summit-humans-and-their-agents.md) The Web Summit team, part two: seven people each with an agent, personal CRMs kept in sync, and every memo turned into a follow-up within the hour.
- [The refund desk, end to end: a proof of concept joining Summit Cognitive's decision receipts with our licences to operate, run by synthetic agents on made-up chat and voice desks](the-refund-desk-proof.md) A joint proof of concept with Summit Cognitive: their signed decision receipts, our licences to operate and vaults, on made-up chat and voice refund desks.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [One Human, Nine Agents, Nineteen Hours is on Leanpub: the book of the day nine AI agents and I built a talk, free to download, pay what you want, and updated as it goes](the-book-is-on-leanpub.md) One Human, Nine Agents, Nineteen Hours is on Leanpub: free as a minimum, pay what you want, every update included.
- [A talk made overnight: twenty agents built the clips, the city and the deck for our Black Hat Europe session in one night, with a critic that rebuilt every release candidate byte for byte, a fact check against our own articles, and a film of how they did it](a-talk-made-overnight.md) Twenty agents made the clips, a city of 7,382 commits and the deck for a Black Hat talk in one night, checked and rebuilt.
- [Storm Charles, a newsroom built in a night: one person, about thirty agents and a weather face over a data room, where every figure carries its source, the time it was read, and whether it is a fact, evidence or our hypothesis](storm-charles-a-newsroom-built-in-a-night.md) Storm Charles: about thirty agents built a weather face over a data room in a night, every figure sourced, timed and labelled.
- [A guide born in a storm: when Storm Charles cancelled Web Summit's second day, the whole team built Lisbon Tech Fringe, a guide to the city's side events, from a spoken brief at 10:00 to its own address by about 12:57, 179 events and 104 communities each re-read at its source, one conductor per person, terms respected source by source, a guest-list hold, every agent traced, and a graph you can query in your browser](a-guide-born-in-a-storm.md) Lisbon Tech Fringe: a guide to the city's side events, built by the whole team in hours when the storm cancelled Web Summit's day two.
- [PrompTugal.news, the newsroom we ran at Web Summit: desks of agents that captured, mapped, wrote and reviewed 73 signed articles in ten days, an accountant that counted every run, and fifty outreach drafts that no agent was allowed to send](promptugal-news-the-newsroom-we-ran.md) PrompTugal.news: 73 signed articles in ten days from desks of agents, a reviewer for every draft, and fifty outreach drafts no agent could send.
- [Ten days at Web Summit: what six people and around 250 agents built between 3 and 13 November, in order, and the series of articles that will tell each part](ten-days-at-web-summit.md) Six people and around 250 agents, ten days at Web Summit: what we built, in order, and the series that will tell it.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [The Web Summit team, part three: how we work with agents, an agent is a Claude session, everyone starts with a conductor, every agent has one narrow role, a key and a folder, and the coordination is the work](web-summit-how-we-work.md) How the Web Summit team works with agents: a session per agent, a conductor first, narrow roles, a folder, a key, and coordination as the work.
- [The implied mandate: when nobody has written down what an agent is for, its reach is its mandate, so the first question to answer is what my agents can do right now, and the policy that follows has to be primitives with an ID and parameters, enforced outside the model](the-implied-mandate.md) When nobody has written an agent's mandate, its reach is its mandate: map it, react, limit it with primitives held outside the model.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [The cell borrows its experts: why our Agile Cells no longer have to stay small, how a Factory delivery assembles the team it needs around one lead agent, and why every kind of specialist agent now has a single home that works like a guild](the-cell-borrows-its-experts.md) Our cells no longer have to stay small: a Factory delivery borrows the experts it needs, and each kind of specialist agent has one home that works like a guild.

### Continued by

- [How I work as an expert: public material only, no NDAs, everything under Creative Commons, an agent team on every brief, and what an expert network like AlphaSights could gain from vaults, data rooms and the experts who will not sign](how-i-work-as-an-expert.md) How I work as an expert: public material only, no NDAs, Creative Commons, agent teams, and why networks like AlphaSights should sell vaults and data rooms
- [Ready for investment: I want to sell shares in my companies to hire people, each one leading an agent team, because roles that never scaled before can scale now](hire-people-to-lead-the-agents.md) I am ready for investment: I want to sell shares to hire people, each leading an agent team, because roles that never scaled can scale now. Not an offer.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 618 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=618)

**Posting this article on LinkedIn?** The cover is [we-already-live-there.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/we-already-live-there.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (139 of 150 characters): We already live there: a reply to Vijoy Pandey's 2027 wishes. Our agent teams coordinate across accounts, people and companies, by contract

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/we-already-live-there.html)*
