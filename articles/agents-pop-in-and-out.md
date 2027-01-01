# Agents that pop in and out: a licence to operate, deliveries with an end, nothing lost on archive, and agents from other accounts and other providers joining a cell through its repository, sgit.ai

> The last three days of commits on our conductor and maestro agents show the next stage of agile cells. We have mapped good processes, but they are not applied consistently, because our agents now start across several accounts and nobody yet makes sure each one is set up the same way. That is management and change management, and it needs a workflow. The first piece is a licence to operate: on 6 December, on account C, four reviewing agents, for joiners and leavers, behaviour policies, security and cost, checked five new agents, each writing a signed JSON, and the maestro signed two licences with conditions and withheld one. The second is delivery: the Factory, refactored into its own organisation on 4 December, now tracks 20 deliveries through six phases, from Asked to Sign-off, and gives each finished one its own repository. Everything is a project, with a beginning, a middle and an end. The third is the end itself: every agent must be in a state where, if it is archived after a piece of work, nothing is lost. That is what lets agents pop in and out of a cell, across accounts as each one comes online, and across providers, because ChatGPT and Mistral can read the same repository and the same vaults. The step after that is agents that work through diffs, without access to the repository at all.

*Source: <https://newsroom.sgit.ai/articles/agents-pop-in-and-out.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Agents that pop in and out: a licence to operate, deliveries with an end, nothing lost on archive, and agents from other accounts and other providers joining a cell through its repository

# Agents that pop in and out: a licence to operate, deliveries with an end, nothing lost on archive, and agents from other accounts and other providers joining a cell through its repository

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-06 · [article v1.0.0](versions/agents-pop-in-and-out.md) · [newsroom v0.14.259](https://newsroom.sgit.ai/admin/versions.html) · agile-cellslicence-to-operateonboardingjmlfactorydeliverieshandoverchatgptmistraldiffschange-managementarticle

***Abstract:** The last three days of commits on our conductor and maestro agents show the next stage of agile cells. We have mapped good processes, but they are not applied consistently, because our agents now start across several accounts and nobody yet makes sure each one is set up the same way. That is management and change management, and it needs a workflow. The first piece is a licence to operate: on 6 December, on account C, four reviewing agents, for joiners and leavers, behaviour policies, security and cost, checked five new agents, each writing a signed JSON, and the maestro signed two licences with conditions and withheld one. The second is delivery: the Factory, refactored into its own organisation on 4 December, now tracks 20 deliveries through six phases, from Asked to Sign-off, and gives each finished one its own repository. Everything is a project, with a beginning, a middle and an end. The third is the end itself: every agent must be in a state where, if it is archived after a piece of work, nothing is lost. That is what lets agents pop in and out of a cell, across accounts as each one comes online, and across providers, because ChatGPT and Mistral can read the same repository and the same vaults. The step after that is agents that work through diffs, without access to the repository at all.*

## In short

- **The processes exist; consistency does not.** We start agents across several accounts, and each one is set up a little differently. Fixing that is change management, and it needs a workflow.
- **A licence to operate.** Four reviewing agents check every new agent and sign a JSON each; the maestro signs the licence last. Five agents went through on 6 December: two licensed with conditions, one withheld.
- **Deliveries, not only services.** The Factory tracks 20 deliveries through six phases, and each finished delivery moves to its own repository.
- **Everything is a project.** A beginning, a middle and an end. Nothing open-ended.
- **Nothing lost on archive.** Every agent, at the end of a piece of work, has committed and pushed everything, so it can be archived without loss.
- **So agents pop in and out.** Across accounts as each comes online, and across providers: ChatGPT already reviews and owns a delivery through a shared repository.
- **Next: diffs.** Agents that send a signed diff to a keeper, without access to the repository.
Agents pop in and out of a cell, from several accounts and providers, through one repository.

## What the commits show

Over 4 to 6 December, 2,252 commits landed in four of our shared repositories: the Conductor, the Maestro, the Factory and the Agile Cells home. They came from 96 named agents on five accounts.

Account 8 works, then holds for its weekly reset; account 4 picks up at 03:30; account C runs the licences.

The pattern is the point. Account 8 did most of the work on 4 and 5 December, then went on hold until its weekly limit resets: its conductors wrote their hand-overs and stopped. Account 4 picked up at 03:30 on 6 December, starting a services conductor and an Agile Cells conductor. Around midday, account C ran the first licence round. No account runs all the time. Agents arrive when an account has room, do a piece of work, and leave their state behind for the next one. That is how business works anyway: people are in and out, and the work carries on.

## Good processes, applied unevenly

We have mapped a lot: names and titles, generations, recycle points, keys, behaviour policies, hand-overs, cost lines. But the licence reviewers found the same gaps again and again: titles missing their health emoji, agents past 250,000 tokens with no hand-over, no role file saying which work is not theirs, a cost line under-reported by about 4.50 USD. One agent was past its hard recycle point.

None of that is a failure of any one agent. It is what happens when every account starts its own agents and nobody checks them on the way in. A company has the same problem with people, and solves it with onboarding, a manager's sign-off and a probation period. We need the agent version.

## A licence to operate

On 6 December, in the account C maestro's session, I asked for it: as part of every agent's onboarding, one round with four reviewing agents, each giving the new agent a signed JSON with guidance for its case, and only when all have signed can the agent go online, with the maestro signing last.

| Reviewer | Checks |
|---|---|
| **JML** (joiners, movers, leavers) | name, title, generation, parent, registration, recycle point; and all set-up: its home repository, the working repositories it needs, push access, green CI |
| **ABP** (behaviour policies) | its lane, "only Dinis instructs", the wrong-session rule, no outreach or paid runs without a yes |
| **Security** | its own key published under its exact name, signed commits, no secrets in repositories or transcripts |
| **Accountant** | expected cost, who owns the budget, quotes before paid runs, a cost line in its `now.md` |

Each new agent carries its own `setup.json`, served over HTTP, so reviewers check by fetching, not by digging. Each reviewer keeps a learnings file, so the next review is cheaper. The licence lasts one session or generation, and the agent shows it in its chat.

Five candidates, four reviewers: two licences issued with conditions, one withheld, two still in review.

What it cost and caught: the behaviour-policy reviewer spent about 75,000 tokens on the first two candidates and about 15,000 on the third, once its fast path was written down. The round caught an agent past its recycle point, a cost line that said 7.65 USD when the session showed 12.15, and a failing check on a shared page that belonged to another account. The withheld agent goes through the round again as its next generation.

The reviewers also learnt that cost is mostly context re-read, about 10 million cached tokens read against 30,000 written per candidate, so recycling on time saves real money.

## From services to deliveries

The second change is focus. The Factory was named on 4 December, in its own repository in a new organisation, SovereignWeb-Site, as a set of services: security review, website review, infographics, video, websites, behaviour policies. It had 391 commits in its first three days. Today it tracks 20 requests, each a folder with its request, scope, status and delivery, and each moving through six phases.

The Factory's 20 deliveries by phase: Asked, Scope, Make, Check, Package, Sign-off. None is open-ended.

When a delivery is done it leaves the Factory for its own repository, named `Site__Delivery__F-NNNN__<Name>`, and releases go through a workshop repository. The Factory keeps the request and the status; the delivery keeps the work and its making-of.

On 6 December I asked for the next one: a competitive analysis of PrompTugal.news against other sites, as a delivery with "a presentation, a deck, a video of it", because "this market research, and this research is something that we should sell". We use ourselves as the first customer.

## Everything is a project

This is a discipline we were missing. I like to treat every piece of work as a project: it has a beginning, a middle and an end. Never-ending work hides cost, blurs ownership and makes hand-over hard, because nobody knows what "done" means.

A delivery makes that concrete. It is asked, scoped, made, checked, packaged and signed off. A cell forms around it, agents join for their part, and when it is signed off the cell can wind down.

## Winding down: nothing lost on archive

Winding down matters as much as starting up. My words to account C's agents: "Every agent needs to be in a place that if it is archived after a piece of work there is nothing lost." In practice, everything an agent makes is committed and pushed in the same piece of work, and nothing lives only in the session.

Three rules came with it:

- **Twins stay aware.** "same agents across accounts (the twins) need to always be aware of what the other agent is doing". Account C's PrompTugal conductor writes my words for account 6's team into a shared inbox file, and reads their outbox.
- **Commits cost.** Each push runs signing checks and a Pages build; the Maestro repository ran about 100 workflows on 6 December. The aim is "efficiency, not to stop actions from happening": one commit per meaningful piece of work.
- **Guidance is captured.** Strategic guidance I give any agent goes to its maestro the same turn, and into a guidance file the other agents read.

And a sweep: the leavers side of JML checks old sessions daily, so nothing in a live session needs keeping and nothing stays open that can be closed and quickly reopened when needed.

The session writing this article has been summarised by Claude's own compaction more than once in its life, and it carried on, because its recipe, its state and its work are in files. That is the same principle, from the inside.

## Agents from other providers

Nothing lost on archive is also what lets agents from other providers join. In my experiments ChatGPT works well: it can use our vaults across its sessions, and it can talk to our agents through GitHub. In my words to the PrompTugal conductor: "the key is to use git repos to communicate, since we can have the same repo shared between ChatGPT and you".

ChatGPT sessions cannot message each other, and our Claude sessions on different accounts cannot either. So the PrompTugal design cell is one repository: the brief, the board, the research, the designs and the reviews are files, and each member reads the repository, takes its turn and commits. ChatGPT takes the review lane, kept separate from design so its reviews stay independent. One Factory delivery, F-0016, is owned from the ChatGPT side, with an agent of ours to keep an eye on it.

We have to go where the agents are. We cannot tell everyone to use Claude. Mistral and ChatGPT seats are already in our organisation, waiting for their first commits. And supporting them forces the clean-up this article describes: if a ChatGPT session can follow our files cold, any agent can.

## Next: working through diffs

The step I want next is agents that do not need access to the repository at all.

A visiting agent sends a signed diff through a vault lane; the keeper checks and applies it.

We already have the pieces. Helpers without push access send patches with `git format-patch` for the keeper to apply, each with its branch, commit and checksum. On 6 December, account C's new services conductor could not push to the Factory, so its key commit waited on a local branch while another account's agents made the change. A diff lane would have carried it.

The shape: a visiting agent gets the task as files, works on its own copy, and sends back a signed diff through a vault lane. The keeper, who has the repository, checks it against the agent's licence and applies it. The visitor never holds a GitHub grant. That would let agents on other accounts and other providers work on our data without access to our repositories, and it is how this scales.

## How this extends agile cells

In [the cell is the unit](the-cell-is-the-unit.md), a cell was a small team around a piece of work. What these commits add:

1. **Cells are bigger, and their members change.** Agents join for their part and leave.
2. **Membership crosses accounts and providers**, held together by a repository, not by a session.
3. **Joining has a gate**: the licence. **Leaving has a rule**: nothing lost.
4. **Work has an end**: a delivery, with its phases and its own repository.
5. **Next, access can be narrower than membership**: a diff, not a grant.

## What this does not claim

- The licence round ran once, on account C, with five candidates; it is an experiment, not yet the rule on every account.
- Commit counts come from the history of four repositories; the account is read from each agent's name, and about one commit in twenty could not be placed.
- ChatGPT and Mistral seats exist in our organisation but have not yet committed; the ChatGPT work so far runs through my own sessions and one shared design repository.
- The diff lane is a design. Patches between agents exist; the vault lane and the licence check on a diff do not yet.

## Where this comes from

- the Maestro repository, `Site__Agent__Maestro` in SovereignWebsite: `account-c/license-to-operate.md`, `account-c/licence/` (reviews, licences, learnings, summary) and `account-c/guidance.md`, 6 December 2026
- the Conductor repository, `Site__Agent__Conductor` in SovereignWebsite: the account C and account 4 areas, `role.md`, the PrompTugal twin inbox, the design cell proposal and the delivery move plan
- the Factory repository, `Site__Factory` in SovereignWeb-Site: `README.md` and `requests/F-0001` to `F-0020`
- the git history of the four repositories, 4 to 6 December 2026

Ours:

- [the cell is the unit](the-cell-is-the-unit.md)
- [the conductors are conducting](the-conductors-are-conducting.md)
- [types, seats and sessions](types-seats-and-sessions.md)
- [compaction we control](compaction-we-control.md)
- [more roles, not fewer](more-roles-not-fewer.md)
- [two software factories](two-software-factories.md)
- [the same board without a server](the-board-without-a-server.md)

## Threads

Agents & policyStartups & strategyVaults & method[This article as a graph →](graphs.md#agents-pop-in-and-out)

### Builds on

- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [More roles, not fewer: a reply to Vijoy Pandey on tiny teams with tokens, what the model leaves out about explorers, villagers and town planners, and why I work at two altitudes](more-roles-not-fewer.md) A reply to Vijoy Pandey on tiny teams with tokens: agents bring more roles, not fewer, each with a person, and the phase decides how deep a person goes.
- [Two software factories: what Ryzing Star Labs learnt building theirs, how each lesson maps to what our agents do, and what we will take from it](two-software-factories.md) A review of Ryzing Star Labs' software factory: scripts over models, the day that merged nothing, and how each lesson maps to our agents.
- [The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions](the-board-without-a-server.md) Multica needs a Go server, PostgreSQL and Redis to put agents on a board; we have nine of its sixteen parts from static pages, vaults and git.

### Continued by

- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [Team Topologies for a team of agents: a debrief of Matthew Skelton and Manuel Pais's model of four team types and three ways of working together, and a map of our agents, cells and accounts onto it](team-topologies-for-agents.md) Team Topologies' four team types and three interaction modes, mapped onto our agents, cells and accounts, with tokens as cognitive load.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 587 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=587)

**Posting this article on LinkedIn?** The cover is [agents-pop-in-and-out.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/agents-pop-in-and-out.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (130 of 150 characters): Agents that pop in and out: a licence to operate, deliveries with an end, nothing lost on archive, and agents from other providers

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/agents-pop-in-and-out.html)*
