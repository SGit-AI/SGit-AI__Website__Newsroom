# The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less, sgit.ai

> Until today most of our agents woke on a timer, whether or not there was work. On 2 December two teams changed that. First the CRM team on account 1, at about 12:25 UTC, then PrompTugal.news's team of about forty agents on account 6, forty minutes later. In real-time mode a small set still runs on a schedule, a heartbeat and some safety nets, and every other agent is woken by a message sent to its own session, by a conductor, with one clear item. When I talk to an agent directly, it tells its conductor at once, with my words and the time. This uses something Claude sessions can now do, send messages to each other, and it means that the conductors are finally conducting: they route, order and record, and the work happens in the agents' own sessions. The bigger team needed more structure, so account 6 has a tree in which each layer talks only to its neighbours, and a decision panel of five real agents, each signing with its own key, for the routine asks that used to wait for me. This is the model, the trees, one worked example and what is not running yet.

*Source: <https://newsroom.sgit.ai/articles/the-conductors-are-conducting.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less

# The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-02 · [article v1.0.0](versions/the-conductors-are-conducting.md) · [newsroom v0.14.236](https://newsroom.sgit.ai/admin/versions.html) · agentsreal-timeconductormaestrodecisionsabppromptugalcrmclaudearticle

***Abstract:** Until today most of our agents woke on a timer, whether or not there was work. On 2 December two teams changed that. First the CRM team on account 1, at about 12:25 UTC, then PrompTugal.news's team of about forty agents on account 6, forty minutes later. In real-time mode a small set still runs on a schedule, a heartbeat and some safety nets, and every other agent is woken by a message sent to its own session, by a conductor, with one clear item. When I talk to an agent directly, it tells its conductor at once, with my words and the time. This uses something Claude sessions can now do, send messages to each other, and it means that the conductors are finally conducting: they route, order and record, and the work happens in the agents' own sessions. The bigger team needed more structure, so account 6 has a tree in which each layer talks only to its neighbours, and a decision panel of five real agents, each signing with its own key, for the routine asks that used to wait for me. This is the model, the trees, one worked example and what is not running yet.*

Account 6 in real-time mode: a maestro, three conductors, governance peers and watchers.

## In short

- **From timers to messages:** a few agents still run on a schedule; every other agent is woken by a message to its own session.
- **The CRM team went first,** on account 1 at about 12:25 UTC; account 6 followed at about 13:05 UTC.
- **The conductors are conducting:** they route, order and record, and delegate to existing sessions, not to sub-agents.
- **A tree protects context:** each layer talks only to the layer next to it.
- **A panel of five agents** will decide routine asks; new roles and one-way doors stay with me.

## Why change

Until today, most of our agents woke on a schedule. On account 6, the account that runs PrompTugal.news, about forty agents woke twice a day whether or not there was work. A wake with nothing to do still costs: it spends the account's limit and fills the agent's context. And a fix could wait hours to be seen, because the agent that had to act on it was asleep until its next slot. On the CRM team, on account 1, 16 scheduled wakes and a conductor that woke every hour meant a fix could wait up to an hour.

Starting, stopping and slowing agents down is a skill we have been learning all month ([start, stop, slow down](start-stop-slow-down.md)). This is the next step: an agent wakes when there is work for it, not when a timer fires.

## The CRM team went first

From timers to messages: the CRM team's model, and what account 6 adds for a bigger team.

The model came from the CRM team on account 1 ([a CRM for us and our agents](a-crm-for-us-and-our-agents.md)). I asked its conductor a simple question: "why don't you wake the required agent on demand?" and then "in principle all agents can be woken up, by you". The part that matters most is the workflow I asked for: "we should have a workflow where I can be talking with any agent, which should have instructions to keep you aware of what we are talking about and keep waking you up", and "basically you become the center of all conversations and actions."

At 12:40 UTC I added the rule that makes it work: "in this 'real-time' mode it is CRITICAL that you do the least amount of work possible (since we need to keep your context low) ... you are now becoming a real conductor where delegate just about everything (to existing sessions, not sub-agents, unless ...)".

That is the change I have been waiting for. Until now our conductors were often doing the work themselves, because it was quicker than waiting for the right agent's next wake. Now the conductor's loop is short. For each event: read all notifications, sort them, land each patch after its checks, wake the next agent with one item, and tell me only what changed, with decisions recommended first. When its context gets heavy, it writes its state, starts a new session from its restart file, sends every live agent its new session id, and stops ([how we refresh a session](a-film-about-refreshing-a-session.md)).

## Sessions that talk to each other

What makes this possible is simple to say: a Claude session can now send a message to another session, and that message wakes it. So a conductor does not need a timer to reach an agent, and an agent does not need to wait for the conductor's next wake to report. Each agent keeps its own context, its own repository and its own key, and the conductor carries only the routing and the order. Nothing is woken "just in case".

The agents' rule is short, in account 6's version: when I talk to an agent directly, it messages its conductor "at once with his words quoted and the time, what it will do, and anything that needs another agent or a decision"; it messages again when it is done or blocked; "otherwise stays quiet." Agents also message each other directly for work already agreed, such as briefs and reviews.

## A bigger team needs a tree

The CRM team is small. Account 6 has about forty agents, so one conductor at the centre of everything would fill its context in hours. I asked for real-time mode "in both you and one (or more conductors) since we have quite a lot of agents here and we need to protect yours and the conductors context".

The answer is the tree at the top of this page. In the maestro's own words, "each layer talks only to the layer next to it":

- **The maestro** has a heartbeat every four hours and talks only to me, the three conductors and governance, never to individual workers.
- **Three conductors,** one for what readers see (the site), one for what we publish and from where (content, run by the Editor), one for feeds and London (data). Regions have their own leads, which act as sub-conductors: the Algarve over Loulé and Faro, Lisbon and the Tagus valley over Lisbon.
- **Governance** sits beside the tree as peers that anyone may ask directly: behaviour policies (abp), rights, two security agents, decisions and infrastructure.
- **Watchers** report to the maestro only: two observability agents and telemetry, for what the agents cost.

The small scheduled set is the maestro's heartbeat, the observability agents once a day, security reviewing every push twice a day as a safety net, the data collectors, and the two London agents, which I kept on for my meetings. Each conductor knows only its own branch, and refreshes itself into a new session when its context gets heavy.

## One fix, end to end

One fix: the agent tells its conductor, the conductor wakes dev, security passes it, I see only what changed.

Say I tell the home page agent "fix the header". It tells its conductor at once: my words, the time and its plan. The conductor wakes the developer, the only agent that writes to the website, with one clear item. The developer builds, security reviews and passes it, and the change is pushed to dev, signed. Done or blocked goes back up the branch as one message, and I see only what changed, with a link. The maestro hears one line, and only if another branch or I am needed.

This is the shape I wanted from the start: I can talk to any agent, at any time, and the structure keeps itself informed without me having to brief everyone ([the agent team as it runs](the-agent-team-as-it-runs.md)).

## A panel that decides, so that I decide less

The decision panel's nine steps: five signed voices, abp applies, and new roles or one-way doors go to me.

The second change is about who decides. Until 30 November, account 6's decisions agent could decide routine matters under an endorsement from account B's decisions agent; that endorsement expired, and since then every grant, start and wake has waited for me. Account B solved this on 24 November, when I said: "I should be approving less, right? And I think a lot of this stuff, like, look, even if you make a little mistake, we'll catch it, right?" ([lawyers in the loop](lawyers-in-the-loop.md)).

Today I asked for the same on account 6: "we need a decision agent here that has the delegated power ... there is good data to make a decision, we just need to make sure there are no blind spots and the decision is made with the right context and in the right place". It works like this:

- **Five voices on every decision:** security for the website, keys and pages; security for infrastructure; rights, for terms and licences; the maestro, for the account's view and blind spots; telemetry, for what the decision will cost. The Editor, a conductor or observability join when a decision touches them.
- **Real agents, real keys.** Each member signs its opinion with its own key, in its own repository: agree, agree with conditions, or disagree, with reasons. A sub-agent inside another session holds no key and does not count.
- **All agree, or me.** When all agree, the decisions agent signs a record with its scope, commit and expiry, and the abp agent, which keeps the agents' grants, checks the chain and applies it. Any disagreement comes to me with each opinion and a recommendation. abp drafts grants but never votes on its own drafts.
- **Caught afterwards.** Every record and opinion is public, so a mistake is found and reversed, and the lesson goes into the rules ([the primitives of trust](the-primitives-of-trust.md)).

The panel may decide grants to read a named source or to narrow access, starting, refreshing and waking agents in roles that already exist, home repositories for roles I have named, and attaching an agent's own repository. What stays with me is new roles and the one-way doors: trust in keys, cloud and GitHub privileges, money, legal commitments, private people's details, deleting things, connectors, and the rules themselves.

## Finally, conducting

We have called these agents conductors for weeks, and a lot of the time they were really doing the work, or waiting on a timer to find out what had happened. Today they started to conduct: they hear from the agents as things happen, wake the right one with one item, keep the order and the record, and come to me only with what changed and what needs my word. The team around them is now closer to an orchestra than a queue, and it is the same structure an agent checked against Holacracy a few weeks ago, roles and circles with their own authority ([a holacracy of agents](a-holacracy-of-agents.md)).

## What is not running yet

- **Two of the three conductors are proposed,** for the site and for data; on 2 December only the Editor conducts its branch.
- **The panel's delegation is not yet in force.** It takes force when I give it in the decisions agent's own session, because widening that agent's powers is one of my one-way doors.
- **Two agents still wake on a timer,** the home page and abp, because turning their wakes off was refused by the maestro session's permission check at 13:02 UTC.
- **Permission prompts are still mine:** a prompt inside an agent's own session is answered by me in that session; no record can answer it for me.
- **It is one day old.** There are no measurements yet of what it saves.

## Where this comes from

The maestro's note [Real-time mode and the decision panel](https://github.com/PrompTugal/PrompTugal__News__Website/blob/da18af56c5f60b72421ca6e225b9ceb0086d0ee9/content/newsroom/notes/2026-12-02-real-time-mode-and-the-decision-panel.md) in PrompTugal__News__Website (da18af56c); the CRM conductor's [modes page](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/conductor.crm/modes.md); Site__Agent__Maestro__Claude__6's `site/factory/dinis-cruz/account-f/modes.md` (ca8d5ad) and `now.md`, read on 2 December 2026; account B's decisions records `2026-11-24__panel-real-agents` and `2026-11-24__offboarding-approved`. Related: [start, stop, slow down](start-stop-slow-down.md), [a CRM for us and our agents](a-crm-for-us-and-our-agents.md), [the agent team as it runs](the-agent-team-as-it-runs.md), [lawyers in the loop](lawyers-in-the-loop.md), [a holacracy of agents](a-holacracy-of-agents.md), [how we refresh a session](a-film-about-refreshing-a-session.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#the-conductors-are-conducting)

### Builds on

- [Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake, 560 wakes a day cut to 76 with one sentence, 39 schedules changed in 30 seconds, three warnings from the seven-day limit handled, and 34 agents moved to a completely separate account in four hours, which is what sovereignty and resilience look like in practice](start-stop-slow-down.md) How a large agent team is started, stopped, slowed and moved to an isolated account: eighteen days, 8,027 commits, one hand brake.
- [A CRM for us and for our agents: why the next stage is a CRM of our own, built on vaults with an iOS app, why we will build it by using it first for our own team and our own fleet of agents, how the open-source and agentic CRMs compare, and the two teams it needs, one that builds it and one that uses it](a-crm-for-us-and-our-agents.md) Our next stage is a CRM of our own, on vaults with an iOS app, for us and our agents. Twenty leads the field; agents propose, people send.
- [How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell](a-film-about-refreshing-a-session.md) How we refresh a long agent session: three files, one line, 86% less to re-read; and the film about it, made in one day by an agile cell, embedded.
- [The agent team as it runs: one person, twelve agents, encrypted vaults, and a mailbox nobody sends from](the-agent-team-as-it-runs.md) Twelve agents on dedicated accounts, encrypted vaults as the only memory, messages as files, a folder per person, and a mailbox nobody sends from.
- [Lawyers in the loop: a decisions agent that acts under a limited power of attorney signed with my key, a counsel agent that drafts and tests it, and a way to buy a named person's signature when it matters](lawyers-in-the-loop.md) A decisions agent under a limited power of attorney signed with my key, a counsel agent, and a paid loop to a named lawyer who answers for it.
- [The primitives of trust: why a web of trust between people works now when my earlier attempts at a key store did not, a site per person, keys made in browsers and in agent sessions, signing and following links done by an engine the user never sees, links that only count from the other side, kinds and provenance that can be confirmed, schemas each owner defines, and why it is easy to game one node and hard to game them all](the-primitives-of-trust.md) Why a web of trust between people works now: commodity primitives, an agent engine users never see, and links that count only both ways.
- [A holacracy of agents: the org chart nobody drew, 15 sessions on one account, one person who ratifies, and why Holacracy's rules suit software better than people](a-holacracy-of-agents.md) My agents already run close to a holacracy: roles in files, conductors as circle leads, a new agent keeping the record, and only me to ratify.

### Continued by

- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today](rattle-debriefed.md) What Anthropic's Rattle proves and what it only trusts, ten ideas for code, graphs and decisions, and two of them tried on our own.
- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [Hierarchy is not power: the Peter principle, servant leadership, and an org chart of agents where the ones at the top are told not to do the work](hierarchy-is-not-power.md) Promotion takes people out of what they do well, and our agent org chart shows the top coordinating while the executors hold the power.
- [A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent](a-home-a-cell-and-a-workplace.md) A brief for our maestros and conductors: they now compact instead of recycling, every agent has a home, a cell and a workplace, and three ways to use a role.
- [We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached](we-already-live-there.md) A reply to Vijoy Pandey's 2027 wishes: our agent teams already coordinate across accounts, people and companies, by contract, not negotiation.
- [Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem](five-questions-the-evening-before.md) Cristian Tracci's five questions for our Black Hat session: delegation, OSCAL and OpenSCAP, policy, liability, the right problem.
- [Team Topologies for a team of agents: a debrief of Matthew Skelton and Manuel Pais's model of four team types and three ways of working together, and a map of our agents, cells and accounts onto it](team-topologies-for-agents.md) Team Topologies' four team types and three interaction modes, mapped onto our agents, cells and accounts, with tokens as cognitive load.
- [The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions](the-board-without-a-server.md) Multica needs a Go server, PostgreSQL and Redis to put agents on a board; we have nine of its sixteen parts from static pages, vaults and git.
- [Agents that pop in and out: a licence to operate, deliveries with an end, nothing lost on archive, and agents from other accounts and other providers joining a cell through its repository](agents-pop-in-and-out.md) A licence to join, deliveries that end, nothing lost on leaving: agents now pop in and out of cells across accounts and providers.
- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.
- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.
- [More roles, not fewer: a reply to Vijoy Pandey on tiny teams with tokens, what the model leaves out about explorers, villagers and town planners, and why I work at two altitudes](more-roles-not-fewer.md) A reply to Vijoy Pandey on tiny teams with tokens: agents bring more roles, not fewer, each with a person, and the phase decides how deep a person goes.
- [Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for](sane-small-and-controlled.md) A reply to Aditya K: his three rules for personal agents describe how our cells already work, and a written behaviour policy per agent makes them stick.
- [Meet the A Team: Jonathan Gan's 21-agent team at Audr, the 3D film that shows how it works, and how we would draw our own teams the same way](meet-the-a-team.md) Jonathan Gan's 21-agent team at Audr as a 3D office: twelve visual ideas from his film, how his team compares with ours, and how we would draw ours.
- [Two software factories: what Ryzing Star Labs learnt building theirs, how each lesson maps to what our agents do, and what we will take from it](two-software-factories.md) A review of Ryzing Star Labs' software factory: scripts over models, the day that merged nothing, and how each lesson maps to our agents.
- [Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens](classifying-our-own-control-incidents.md) OpenAI and MITRE's draft framework for classifying AI control incidents, tested on four of our own public cases, and why scope should be written first.
- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 556 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=556)

**Posting this article on LinkedIn?** The cover is [the-conductors-are-conducting.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-conductors-are-conducting.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (140 of 150 characters): The conductors are conducting: how two of our agent teams moved from timers to messages, and a panel of five agents that decides the routine

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-conductors-are-conducting.html)*
