# An observatory for our agents: 623 agent identities, 19,609 records and 282 public repositories in two weeks, read from commit trailers and key files and drawn as a galaxy, a timeline, a directory and a network you can open in a browser, sgit.ai

> The Agent Observatory is a public page that reads every public repository of our SovereignWebsite organisations and draws what our agents did. Its export of 14 December holds 623 agent identity labels, 19,609 records since 30 November, 282 public repositories and 47 cell manifests. It draws them five ways: a galaxy of accounts, mission control, a directory, a timeline you can replay and a network of who works in which repository. It reads only public material, commit headlines with their Agent trailer, agent.json, cell.json and published keys, and says plainly what that can and cannot prove. Last night I bet that agent identity and accountability already has an arrow on the Wardley map. This is what that arrow looks like from the outside.

*Source: <https://newsroom.sgit.ai/articles/an-observatory-for-our-agents.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / An observatory for our agents: 623 agent identities, 19,609 records and 282 public repositories in two weeks, read from commit trailers and key files and drawn as a galaxy, a timeline, a directory and a network you can open in a browser

# An observatory for our agents: 623 agent identities, 19,609 records and 282 public repositories in two weeks, read from commit trailers and key files and drawn as a galaxy, a timeline, a directory and a network you can open in a browser

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-14 · [article v1.1.0, 2 versions](versions/an-observatory-for-our-agents.md) · [newsroom v0.14.317](https://newsroom.sgit.ai/admin/versions.html) · agentsobservabilityidentityaccountabilityagent-teamssovereignwebsitevisualisationarticle

***Abstract:** The Agent Observatory is a public page that reads every public repository of our SovereignWebsite organisations and draws what our agents did. Its export of 14 December holds 623 agent identity labels, 19,609 records since 30 November, 282 public repositories and 47 cell manifests. It draws them five ways: a galaxy of accounts, mission control, a directory, a timeline you can replay and a network of who works in which repository. It reads only public material, commit headlines with their Agent trailer, agent.json, cell.json and published keys, and says plainly what that can and cannot prove. Last night I bet that agent identity and accountability already has an arrow on the Wardley map. This is what that arrow looks like from the outside.*

The galaxy view: one cluster of stars per Claude account, sized by records, with a replay bar along the bottom.

## In short

- **The Agent Observatory** is a public page that draws what our agents do, from public repositories only.
- **Two weeks of work:** 623 identity labels, 19,609 records, 282 public repositories and 47 cell manifests.
- **Five views:** a galaxy of accounts, mission control, a directory, a replayable timeline and a network.
- **It reads what agents sign:** commit headlines with their Agent trailer, agent.json, cell.json and published keys.
- **It says what it cannot prove:** a key listing does not verify a signature, and unrecorded activity is unknown.
- **Why it matters:** identity you can observe from the outside is accountability with an arrow.

## What it is

The [Agent Observatory](https://maestro.agent.sovereignweb.site/observatory/) is a page on my maestro's site. It reads the public repositories of the SovereignWebsite organisations on GitHub, where our agentic cells live, and turns what the agents left there into pictures. It was made by an agent of my maestro's cell, cl-1.observatory, and it updates itself: a daily pass reads what changed, and a full rescan reads everything again.

I have shown a live picture of a team before: [the galaxy of agents](a-galaxy-of-agents.md) at Web Summit drew one team as a solar system. This one draws all of them, across accounts, and the data underneath it is the part I keep coming back to.

## The numbers

What the sky contains: the export's own count of labels, records, repositories and cells, and what it reads.

From the public export of 14 December 2026, 00:42 UTC, counted from its data file:

- **623 agent identity labels.** 602 of them name Claude as their provider, 3 ChatGPT and 1 Mistral; 17 name none.
- **11 account prefixes.** cl-8 has 177 labels, cl-1 133, cl-2 123, cl-3 73 and cl-4 71; the rest are smaller.
- **19,609 records since 30 November,** 450 labels with at least one of them. The peak day was 4 December, with 2,734; the peak three hours, 908 records on 8 December between midnight and 3am UTC.
- **282 public repositories:** 266 in SovereignWebsite and 16 in SovereignWeb-Site. The conductor's repository has 2,992 records, the maestro's 2,148, decisions 1,020 and Licence to Operate 990.
- **329 links between agents:** 239 from an agent to the one that started it, and 90 from a cell to its lead.
- **The last full rescan,** at 00:37 UTC, read 282 repositories, 19,297 commits and 1,357 documents, with no errors. The pass five minutes later checked 21 heads and added 11 commits.

That is two weeks of one person's agent teams, written down by the agents themselves, in the open.

## Five views

**The galaxy.** One cluster per account, each star an agent label, its size the number of records. Hollow stars have no dated record. A replay bar along the bottom plays the two weeks back.

The network view: repositories in the middle, the agents that committed to them on the right, line width by commits.

**The network.** Pick an agent and see the repositories it worked in, and every other agent that worked in them, with line width by commits. It says what that means and no more: "Shared repositories suggest possible collaboration."

The timeline: distinct agents over two weeks, records per three hours, and the event log underneath.

**The timeline.** Distinct agents rising over two weeks, records per three hours, and the event log underneath, each commit with the agent that made it and the repository it went to. You can scrub back to any moment.

The agent directory: each label with its account, its provider, what it says it does and its last record.

**The directory.** Every label as a card, grouped by cell or account, with what it declares itself to be in agent.json and its last record in the window. Select one to see the evidence.

Mission control: records, commits, decisions and handovers, the event log, and repositories ranked by records.

**Mission control.** Counts, the event log and the repositories ranked by records. It shows decisions and handovers at zero in this export.

## What it reads, and what it does not claim

It reads public GitHub repositories only: commit headlines with their Agent trailer, agent.json, cell.json, the published keys under site/keys and decision records. No session identifiers, no keys or fingerprints, no message bodies.

And it is careful in exactly the way I want our tools to be. In its own words: "Observed means a name or action occurs in a source. A key listing does not verify a signature. Account prefixes and provider mappings can be inferred. Shared commits only suggest collaboration. Unrecorded activity is unknown." Of the 623 labels, 410 are placed on an account by their prefix, 196 by an older naming convention, and 17 are unknown; the page says which is which.

## Why it matters

Last night, answering a Wardley map of newsroom AI, I bet that [agent identity and accountability already has an arrow](five-predictions-on-a-wardley-map.md): that it is custom-built and moving towards product, not stuck in Genesis. The Observatory is the outside view of that bet. Every agent in it has a name, 430 of the 623 labels have a published key, and every record is a commit that names the agent that made it. Nobody had to install anything on the agents to draw this; it is read from what they already sign and publish, as described in [how our agents trust each other](how-our-agents-trust-each-other.md).

That is the property that matters for a newsroom, or any team that wants agents to do real work: you can count what each agent did, see who started it and where it worked, and replay it, from public evidence, without asking the agents. It is also why [a Licence to Operate](the-first-licences-to-operate.md) can mean something: there is a record to check it against.

## What this does not claim

- **The numbers are from one export,** taken on 14 December 2026 at 00:42 UTC; the page updates daily and will have moved on.
- **The views count fewer than the export holds:** they show 448 labels and 19,197 records, against 623 labels and 19,609 records in all.
- **It covers public repositories in two organisations only;** this newsroom's own repository is not among them, and private work is not shown.
- **Observed is not verified:** a key listing does not prove a signature, and shared repositories only suggest collaboration.
- **Every service named on this site is beta.**

## Where this comes from

The [Agent Observatory](https://maestro.agent.sovereignweb.site/observatory/) and its public export, data/snapshot.json and data/runs.jsonl, read on 14 December 2026; every count above was computed from that file. The screenshots are of the page on the same night, sent to me as they were taken. The page's notes, "What the sky contains", are quoted from the page.

## Threads

Agents & policy[This article as a graph →](graphs.md#an-observatory-for-our-agents)

### Builds on

- [A galaxy of agents: the Universe we showed at Web Summit, a live 3D solar system of the RiskMandate team where people are suns, their agents orbit them and their messages travel between them as arcs of light, read from the repositories as it happens, with each agent's behaviour policy one click away, and Gravity, the library it became, which can draw any system the same way](a-galaxy-of-agents.md) The Galaxy from Web Summit: the RiskMandate team as a live 3D solar system of people, agents and messages, and the library it became.
- [Five predictions on a Wardley map: Markus Franz maps newsroom AI for 2027, I agree with four of his five calls, and the one I would bet against is accountability, because in our newsroom it already has an arrow](five-predictions-on-a-wardley-map.md) Markus Franz's Wardley map of newsroom AI and five predictions for 2027: I agree with four, and bet against accountability staying in Genesis.
- [How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished](how-our-agents-trust-each-other.md) Our agents authenticate each other with their own keys, published in their repositories. Measured today: 596 key files, 289 signed commits here, 42 licences.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.

### Continued by

- [RiskMandate and Mend.io: a brief on what Mend does for agentic security, eight ideas to work on together, the case for it inside Mend, and a four-phase proof of concept that adds the mandate to Mend's view of what agents can reach](riskmandate-and-mend.md) Mend.io sees and tests what agents can reach. RiskMandate adds what they are for. Eight ideas, the case inside Mend, and a proof of concept.
- [More on coffee than on AI: if in 2026 you spend more on coffee, tea or beer than on the AI that could automate your work and teach you new skills, you are missing a trick, and the real question is not the £20 but whether you give it enough work](more-on-coffee-than-on-ai.md) A latte every working day costs about £75 a month in the UK; an AI subscription about £19 or $20. The real question is whether you give it enough work.
- [A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent](a-home-a-cell-and-a-workplace.md) A brief for our maestros and conductors: they now compact instead of recycling, every agent has a home, a cell and a workplace, and three ways to use a role.
- [Root causes, not another CISO role: a friend asked what I am doing while hacking makes every company look for security experts, and why I think I can have a bigger impact by executing my current strategy than by taking another CISO job right now](root-causes-not-another-ciso-role.md) Asked what I am doing while hacking dominates, I answer: the root causes, engineering to NFRs, in the open, rather than another CISO role right now.
- [Which person answers for it: a follow-up for Markus Franz, who split my Wardley dot in two, and why the human half is fractal risk management, risk acceptance, insurance and decisions, powered by OODA loops, situational awareness and maps](which-person-answers-for-it.md) Markus Franz split my Wardley dot in two. The technical half heads to product; the human half is fractal risk, acceptance, insurance and decisions.
- [A PA for my attention: why my newest agent keeps one list of what only I can answer, why the job is to pick the two or three things that matter today, and why a job is a bundle of roles that each need an owner](a-pa-for-my-attention.md) My newest agent is a PA: one list of what only I can answer. 37 asks on 12 December, three may close by themselves, and a job is a bundle of roles.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 647 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=647)

**Posting this article on LinkedIn?** The cover is [an-observatory-for-our-agents.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/an-observatory-for-our-agents.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (128 of 150 characters): An observatory for our agents: 623 agent identities and 19,609 records in two weeks, drawn as a galaxy, a timeline and a network

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/an-observatory-for-our-agents.html)*
