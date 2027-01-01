# Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one, sgit.ai

> In "More roles, not fewer" I said that PrompTugal.news's policy file grew from 19 agent roles to 77 in two weeks. That mixed two things. Of the 77 entries, 23 are one place agent, split by town and region because each place now has its own repository; counted once each, the file holds 49 kinds of agent, up from 19. The growth is real, but the richer picture is elsewhere, in the SovereignWebsite organisation on GitHub, where every agent has a repository and a published key. So I had an agent read all of it. Across 124 public repositories it found 798 agent entries, about 390 distinct seats once account letters and session numbers are stripped, and about 250 role types; 14 sub-agents started by other agents for one job each; 58 cells, 36 of them with their own repository; and 17 agents that sit in more than one cell. To count agents honestly you have to count three things separately: the type of role, the seat that holds it, and the session that fills the seat today, because we now recycle sessions before they reach 300,000 tokens, and one seat on our core account is on its eleventh session. Here is the org chart, a word map of every role type, the CRM and AWS teams with more than 20 specialities each, the cells that assemble a team for a film or a brief and end when it lands, and why an agent that serves several cells does better work without losing its focus. It holds because the repositories are at the centre: the role, the policy, the hand-over and the key all live in git, so a fresh session, or a different account, can pick up the seat.

*Source: <https://newsroom.sgit.ai/articles/types-seats-and-sessions.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one

# Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-05 · [article v1.2.0, 3 versions](versions/types-seats-and-sessions.md) · [newsroom v0.14.256](https://newsroom.sgit.ai/admin/versions.html) · agentsrolesagile-cellsorg-chartsub-agentssession-refreshsovereign-websitemaestrocrmawscorrectionarticle

***Abstract:** In "More roles, not fewer" I said that PrompTugal.news's policy file grew from 19 agent roles to 77 in two weeks. That mixed two things. Of the 77 entries, 23 are one place agent, split by town and region because each place now has its own repository; counted once each, the file holds 49 kinds of agent, up from 19. The growth is real, but the richer picture is elsewhere, in the SovereignWebsite organisation on GitHub, where every agent has a repository and a published key. So I had an agent read all of it. Across 124 public repositories it found 798 agent entries, about 390 distinct seats once account letters and session numbers are stripped, and about 250 role types; 14 sub-agents started by other agents for one job each; 58 cells, 36 of them with their own repository; and 17 agents that sit in more than one cell. To count agents honestly you have to count three things separately: the type of role, the seat that holds it, and the session that fills the seat today, because we now recycle sessions before they reach 300,000 tokens, and one seat on our core account is on its eleventh session. Here is the org chart, a word map of every role type, the CRM and AWS teams with more than 20 specialities each, the cells that assemble a team for a film or a brief and end when it lands, and why an agent that serves several cells does better work without losing its focus. It holds because the repositories are at the centre: the role, the policy, the hand-over and the key all live in git, so a fresh session, or a different account, can pick up the seat.*

## In short

- **A correction first.** PrompTugal.news's policy file grew from 19 entries to 77, but 23 of those entries are one place agent split by town and region. Counted once each, there are 49 kinds of agent, up from 19. I have corrected [more roles, not fewer](more-roles-not-fewer.md#roles).
- **Count three things.** The type of role (designer, keeper, conductor), the seat that holds it (`cl-8.crm.keeper`), and the session that fills the seat today (`keeper-4`, its fourth). Mixing them is how 77 became a misleading number.
- **The SovereignWebsite census.** 124 public repositories read on 5 December 2026: 798 agent entries, about 390 seats, about 250 role types, 14 sub-agents, 58 cells, and 17 agents in more than one cell.
- **An org chart.** People own accounts; each account has a maestro; maestros start conductors; conductors run teams and cells; some agents start sub-agents for one job.
- **Deep teams.** The CRM team has 21 specialities across its two repositories, from keeper and historian to ontologist and vault-share. AWS has more than 20, from IAM and Lambda to CloudTrail and billing.
- **Agile cells.** "A small team of people and agents, formed for a piece of work and ended after it." Our finished film cells lasted one or two days.
- **Agents in several cells.** The studio's productions lead sits in eight cells, and so does one maestro. They carry context between cells and keep their own focus.
- **Why it holds.** Sessions are recycled before 300,000 tokens, and everything a seat needs lives in its repository, so a new session, or another account, can take the seat over.
The estate in numbers: eight counts from the public SovereignWebsite repositories, 5 December 2026.

*Added on 6 December 2026: twelve more charts and diagrams, from the same census and two more public files.*

## A correction

In [more roles, not fewer](more-roles-not-fewer.md), my reply to Vijoy Pandey, I wrote that the agents' policy file on PrompTugal.news grew "from 19 roles on 6 November to 77". The numbers are right, but they count entries, not kinds of agent. Of the 77, 23 are `place.*` entries: `place.faro`, `place.loule`, `place.tavira` and twenty more. They are the same agent, split because we now give every town, district and region its own repository, and every repository its own entry. The same goes for `conductor.b` beside `conductor`, or `maestro.b` and `maestro.e`.

Counted once each, the file grew from 19 kinds of agent to 49 between 6 and 23 November. That is still growth, about two and a half times in 17 days, but not the fourfold the first number suggested.

PrompTugal.news: entries count every copy, types count each kind of agent once; 19 became 49.

## Types, seats and sessions

The mistake points at something useful. When you run agents the way we now do, there are three different things to count, and each answers a different question:

One role type, keeper, held in three seats on three accounts; the seat on cl-8 is on its fourth session.

| What you count | Example | What it answers |
|---|---|---|
| A role type | keeper, designer, conductor | What kinds of work do we have agents for? |
| A seat | `cl-8.crm.keeper` | Who holds this job, on which account, in which team? |
| A session | `cl-8.crm.keeper-4` | Which conversation is filling the seat today? |

Our names carry all three. The naming model in Maestro's repository spells it out: "`<account id>.<role>[.<speciality>]@[<project>.]<owner>`", with the Claude accounts named "`cl-1` (account A), `cl-2` (B), ... `cl-8` (the 8th account)", and outside platforms as `mi-N`, `gpt-N` and `gem-N`. A number at the end, `-2`, `-3`, `-4`, is a later session in the same seat. Our core account's decisions seat has 11 published keys, 10 of them retired. That is one seat that has had eleven sessions.

## The census

PrompTugal shows one newsroom. The SovereignWebsite organisation on GitHub shows the whole estate, because every agent there has its own repository, a site and a published key, and the directory at [agents.sovereignweb.site](https://agents.sovereignweb.site/) points to them. So I asked an agent to read every public repository it could reach and count, citing a file for every number.

- **Repositories: 124** read, including 36 agile cell repositories and 20 agent homes such as `Site__Agent__Maestro__Claude__8`; 51 more could not be read anonymously.
- **Entries: 798**, from `agents.json` files, published keys (251 agents are known only from their key), session lists, cells and team files.
- **Seats: about 390**, once account letters, old names and session numbers are stripped. An estimate: a renamed agent may count twice.
- **Role types: about 250**, from the role part of each name, so rough too: `padel` or `place` reads as a role.
- **Sub-agents: 14; cells: 58; agents in more than one cell: 17.**

Every name, one square each:

819 names: 690 agents, 83 conductors, 20 maestros, 5 panel members, 14 sub-agents and 7 outside models.

The shape of the role types is a long tail. A few roles repeat in every team, and most are held by one agent:

252 role types: the top 10 hold 32% of agents, and 155 role types (62%) are held by exactly one agent.

That tail is the point of the correction. Counting entries rewards copies of the same agent; counting role types shows specialisation, and 155 of our role types exist exactly once. Grouped by family, content and studio work has 90 kinds of agent, more than any other family, while orchestration has 134 agents in only 33 kinds:

Role types by family: content and studio has 90 kinds of agent; orchestration has 134 agents in 33 kinds.

Each word in the map below is a role type, sized by how many named agents hold it:

Every agent role type across the Sovereign Website repositories, sized by how many agents hold it.

The large words are the ones that repeat in every team: conductor, CRM, maestro, dev, design, security. The small ones carry the richness: story editor, scene-smith, critic, ontologist, cartographer, cyber-essentials, audience-panel, head-of-production, questions-linker. Each is a narrow job that one agent does well.

## The org chart

Read top to bottom, the estate is an organisation:

People own accounts, maestros start conductors, conductors run teams and cells, some agents start sub-agents.

- **People.** I own six Claude accounts and Angelo Leggio one. One more account belongs to a team member and is "not in the swarm". Mistral and ChatGPT are reached as outside agents through a router.
- **Maestros.** Each account has a maestro, "the conductor of the conductors". The accounts file records what each one is for: `cl-8` is the "core account", `cl-4` runs the "CRM, AWS and Gmail cells", and `cl-1` does video production. It also records how much of the week's limit each account has used.
- **Conductors.** On the core account, the maestro starts conductors for the account, AWS, CRM, Gmail, observability, padel, Send and tools.
- **Teams and cells.** Each conductor runs a team. The CRM team spans 21 specialities across its two repositories:

- keeper - pm - email - vault-share - historian - librarian - ontologist - qa - sherpa - onboarding - design-agencies - flows - fractal - and more

AWS has more than 20, from IAM, Lambda and security to S3, CloudFormation, CloudTrail, billing, an architect and a UX agent.

- **Sub-agents.** For each film, the studio's productions lead starts a researcher, a story editor, a storyboard artist, scene-smiths, a critic, sound, generated footage and render. "A sub-agent lives only for its job and reports back; it cannot push or publish." The decisions agent starts four reviewers, for counsel, maestro, security and strategy, for each decision.

Work also moves between accounts: the accounts file notes the "padel cell moved to cl-8" and the "CRM team moved to cl-4 on 2 Dec". The seat moves with its repository.

## Agile cells

This is the part I left out of the first article, and it is the one I find the richest. In their own words, from the storyboard of the film about them: "An agile cell is a small team of people and agents, formed for a piece of work and ended after it. Its roles, its rules and its work are written down as files anyone can read."

An agile cell is formed, works, delivers and ends; its agents go back to their own seats.

Cells come in several sizes:

- **Work cells.** "A work cell is a cell that exists for one brief and ends when its diff lands", in the words of the proposal that started them. Four were opened on 27 and 28 November, for a briefing page, poet research, a PrompTugal status page and data source pages.
- **Film cells.** "One person, one lead agent, and a small cell of sub-agents and outside models set up for this one film and taken down when it is done." Four finished film cells, Agile history, Build not run, Agile Cells and How we refresh a session, lasted one or two days each by the dates in their own files.
- **Standing cells.** Not every cell is short. The audio cell is marked "long-lived", and in the Production Office "Each seat has its own repository, so it survives any one session or account."
- **Cells still forming.** 14 cells have a repository and no start date yet: SGit on iOS, a design agencies CRM cell, Black Hat Europe 2026, three Lambda cells and more.

Every cell with a start date in its own file, on one timeline:

22 cells with a start date: five have an end date too, and four film cells finished in one or two days.

And they are small. Leaving out the 15 cells that name one member, 13 of them still forming, the median cell has 7 members, and two have 13:

Members named in each cell file: 15 cells name one member; 34 of the other 39 hold 3 to 9 people and agents.

Each cell has a template, with a lead, members, a status, a start and an end, and "Each cell is one repository, one website and one team." That is how a team can be assembled for a day, a week or a month, with the skills the job needs and no more.

## Agents in more than one cell

Seventeen agents sit in more than one cell. The studio's productions lead is in eight, and so is one maestro; a conductor is in six, a designer in five, and an Instagram agent and the AWS Lambda agent in four each.

Seventeen agents and the 22 cells they share: the productions lead and one maestro sit in eight each.

This is what I see working: an agent that serves several cells does better work, because it carries what it learned in one cell into the next. A designer who worked on the Agile Cells film already knows the house style when the ABP film starts. The risk is that it loses its own identity, its focus, as questions arrive from every cell. What keeps it focused is that the agent's role, its behaviour policy and its hand-over live in its own repository. The cell asks; the agent answers from its own seat.

## Why it holds: sessions and repositories

Two things make this scale.

**We recycle sessions aggressively.** Four days before the rule, one account took a census of its own sessions. Of 193, 116 were past 300,000 tokens of context, and 39 were past 600,000:

193 sessions on one account, 30 November: 116 were past 300k tokens of context and 39 past 600k.

The rule recorded on our core account since then: "At 250k used tokens: the title gets ♻️ and the agent writes its handover (restart.md, now.md) and tells cl-8.maestro. 3. By 300k: the agent is recycled (successor session started from restart.md, key swap committed". The reason is cost as much as quality: the accountant's hand-over notes "about 19 USD an hour at 726k context; about 1.41 USD a short round in a fresh session at 240k to 290k. Hand over before 300k." Who starts each replacement is written down too: the core account's maestro starts conductors, the account conductor starts account-wide agents, and "a cell conductor starts its own cell's agents". I wrote about the cost side in [compaction we control](compaction-we-control.md).

The loop: hand over at 250k, recycle by 300k, start from restart.md, swap the key and keep the old one.

On the core account the sessions file shows what that does to a seat. The decisions seat is on its eleventh session and the maestro on its tenth, in 41 seats and 93 sessions:

Sessions per seat on the core account: decisions has had 11 and the maestro 10; grey retired, orange live.

**The repositories are at the centre.** Because the role, the policy, the hand-over and the key all live in git, recycling loses very little. A new session starts from `restart.md`, takes a new key, and the old key is kept, "status retired, never deleted". The same is true across accounts: when one account hits its weekly limit, as one did on 5 December ("only the maestro works until the reset"), its work can move to another, because the seat is a repository and not a conversation.

That is the evolution I wanted to show in the first article. It is not only that we have more agents. We have more kinds of agent, organised into teams, assembled into cells for a piece of work, and kept stable across sessions and accounts by putting everything they need in git.

## What this does not claim

- The census reads public repositories only: 124 of them. 51 names could not be read anonymously, so the real numbers are higher.
- The seat count (about 390) and the role type count (about 250) are estimates from agent names. One agent under two names counts twice, and an area word can read as a role.
- Sub-agents are counted only where a file names them. Agents that start helpers without writing them down are not counted.
- Cell lifetimes come from the start and end dates in each cell's own file. 14 cells have no start date yet.
- The role families are grouped by keyword from the role part of each name, so they are rough; 15 agents, mostly named seats, fit no family.
- The 30 November session census is one account's snapshot, taken by its maestro from each session's own record; it shows context in use, not why each session ran long.
- The four diagrams (the estate in numbers, one role and its seats, a cell's life, the recycle loop) were drawn by an image model from those facts and checked against them; the charts were drawn by code from the files.
- The PrompTugal figures are from `board/abp/policies.json`, the last commit each day, from version 1.7.0 on 6 November to 1.20.0 on 23 November.

## Where this comes from

The census, made by an agent on 5 December 2026 from anonymous, read-only, shallow clones of the public repositories in the SovereignWebsite organisation on GitHub, with every number traced to a file:

- `site/data/agents.json`, `site/keys/*.json` and `site/accounts/accounts.json` in [Site__Agents__Maestro](https://github.com/SovereignWebsite/Site__Agents__Maestro), including the naming model at `site/factory/dinis-cruz/account-a/notes/2026-11-25-naming-model.md` and `site/factory/dinis-cruz/cl-8/sessions.json`
- the directory at [agents.sovereignweb.site](https://agents.sovereignweb.site/), from [Site__agents](https://github.com/SovereignWebsite/Site__agents)
- `cell.json`, `team.json` and `org.json` in the `AgileCell__*` repositories, including `AgileCell__Video__Agile-Cells`, `AgileCell__Studio__Production-Office` and `AgileCell__Video__PrompTugal-Showreel`
- `site/productions/cell.json` in [Site__Agent__Studio](https://github.com/SovereignWebsite/site__agent__studio)
- the records `2026-12-04__no-auto-compaction.json` and `2026-12-04__recycle-starters-final.json`, and `site/records/2026-11-24__panel-of-five.json`, in Site__Agent__Decisions
- `decisions/2026-11-27-work-cells.md` in Site__Agent__Maestro__Claude__6
- `board/accountant.b/handover-2026-11-24/START.md` in SovereignWebsite__IaC
- the session census `site/factory/dinis-cruz/account-b/census/2026-11-30T0043Z.json` in Site__Agents__Maestro
- the CRM teams in Site__Tool__CRM and Site__Agent__CRM, and the AWS teams in Site__Platform__AWS and Site__Agent__AWS

PrompTugal: `board/abp/policies.json` in [PrompTugal__News__Website__WebSumit-Edition](https://github.com/PrompTugal/PrompTugal__News__Website__WebSumit-Edition), versions 1.7.0 to 1.20.1.

Ours:

- [more roles, not fewer](more-roles-not-fewer.md)
- [the cell is the unit](the-cell-is-the-unit.md)
- [the conductors are conducting](the-conductors-are-conducting.md)
- [compaction we control](compaction-we-control.md)
- [a crm to run agile cells](a-crm-to-run-agile-cells.md)
- [one person, many accounts](one-person-many-accounts.md)

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#types-seats-and-sessions)

### Builds on

- [More roles, not fewer: a reply to Vijoy Pandey on tiny teams with tokens, what the model leaves out about explorers, villagers and town planners, and why I work at two altitudes](more-roles-not-fewer.md) A reply to Vijoy Pandey on tiny teams with tokens: agents bring more roles, not fewer, each with a person, and the phase decides how deep a person goes.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them](a-crm-to-run-agile-cells.md) Six pieces, in use or designed, CRM, email, twins, vaults, git and policies, and the Agile Cell management we can build above them, with workflows in code.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.

### Continued by

- [You asked for an AI gateway. Start with the return on your tokens, and the gateway will have less to do](you-asked-for-an-ai-gateway.md) A gateway sees the call when the tokens are already in it. Start with what each agent is for, and use what Claude already has
- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [Hierarchy is not power: the Peter principle, servant leadership, and an org chart of agents where the ones at the top are told not to do the work](hierarchy-is-not-power.md) Promotion takes people out of what they do well, and our agent org chart shows the top coordinating while the executors hold the power.
- [Gemini on a Workspace account: a map of the ways a team on Google Workspace Business Starter can use Gemini 4 Neon and Antigravity in the cloud, with seats, agent accounts and repositories, what is true in my assumptions, what is not, and where I would start](gemini-on-a-workspace-account.md) Our accounts are on Workspace Business Starter. Google's agent seats live elsewhere. Six cloud routes to Neon, the dead ends, and where I would start.
- [A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent](a-home-a-cell-and-a-workplace.md) A brief for our maestros and conductors: they now compact instead of recycling, every agent has a home, a cell and a workplace, and three ways to use a role.
- [Ready for investment: I want to sell shares in my companies to hire people, each one leading an agent team, because roles that never scaled before can scale now](hire-people-to-lead-the-agents.md) I am ready for investment: I want to sell shares to hire people, each leading an agent team, because roles that never scaled can scale now. Not an offer.
- [Team Topologies for a team of agents: a debrief of Matthew Skelton and Manuel Pais's model of four team types and three ways of working together, and a map of our agents, cells and accounts onto it](team-topologies-for-agents.md) Team Topologies' four team types and three interaction modes, mapped onto our agents, cells and accounts, with tokens as cognitive load.
- [Agents that pop in and out: a licence to operate, deliveries with an end, nothing lost on archive, and agents from other accounts and other providers joining a cell through its repository](agents-pop-in-and-out.md) A licence to join, deliveries that end, nothing lost on leaving: agents now pop in and out of cells across accounts and providers.
- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.
- [Four principles in one file: a debrief of the Karpathy-inspired CLAUDE.md with about 239,000 stars, and what it adds to our behaviour policies](four-principles-in-one-file.md) A 65-line CLAUDE.md with about 239,000 stars asks agents to think, simplify, change surgically and verify; our policies enforce what they may do.
- [More roles, not fewer: a reply to Vijoy Pandey on tiny teams with tokens, what the model leaves out about explorers, villagers and town planners, and why I work at two altitudes](more-roles-not-fewer.md) A reply to Vijoy Pandey on tiny teams with tokens: agents bring more roles, not fewer, each with a person, and the phase decides how deep a person goes.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 582 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=582)

**Posting this article on LinkedIn?** The cover is [types-seats-and-sessions.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/types-seats-and-sessions.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (143 of 150 characters): Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/types-seats-and-sessions.html)*
