# Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes, sgit.ai

> Heriberto Madrigal, founder and CTO of Sanai, shared how his company runs an AI agent team: one human captain, a Program Manager Office agent that coordinates, long-lived role agents, and four rules that keep it working for weeks, not hours. He asked others to share their experience or setup, so this is ours. First, a small correction to the framing: "agent teams" in Claude Code is not new. It shipped as an experimental research preview in February 2026, and its documentation still calls it experimental and disabled by default. It is a good primitive for spinning up a few agents on one task, as he says. What he describes, and what we run, is something else: an organisation of agents. Our version has one person at the top, me, then maestros that keep the view across several isolated accounts, a conductor for each project, standing agents that own their desks, and Agile Cells that form for one job, borrow the agents they need and are archived when it is done. Three of his four rules are ours too: memory that outlives any session, a human who owns the gate, and verification that never repeats an agent's "it's ready". Where we differ is the first. His agents are long-lived and take breaks; ours are recycled, handing over to a fresh session, with a new key, long before their context fills up. And we would add three things: an Agent Behaviour Policy for every agent, deny by default; a key per session, so every commit is signed; and accounts as walls, so one account's mistake stays in it. The bottleneck moved, as he says. It is now the framework you can trust.

*Source: <https://newsroom.sgit.ai/articles/agent-teams-and-ours.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes

# Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-01 · [article v1.1.0, 2 versions](versions/agent-teams-and-ours.md) · [newsroom v0.14.226](https://newsroom.sgit.ai/admin/versions.html) · agent-teamsclaude-codeagile-cellsmaestroconductorbehaviour-policiesorganisationlinkedinreplyarticle

***Abstract:** Heriberto Madrigal, founder and CTO of Sanai, shared how his company runs an AI agent team: one human captain, a Program Manager Office agent that coordinates, long-lived role agents, and four rules that keep it working for weeks, not hours. He asked others to share their experience or setup, so this is ours. First, a small correction to the framing: "agent teams" in Claude Code is not new. It shipped as an experimental research preview in February 2026, and its documentation still calls it experimental and disabled by default. It is a good primitive for spinning up a few agents on one task, as he says. What he describes, and what we run, is something else: an organisation of agents. Our version has one person at the top, me, then maestros that keep the view across several isolated accounts, a conductor for each project, standing agents that own their desks, and Agile Cells that form for one job, borrow the agents they need and are archived when it is done. Three of his four rules are ours too: memory that outlives any session, a human who owns the gate, and verification that never repeats an agent's "it's ready". Where we differ is the first. His agents are long-lived and take breaks; ours are recycled, handing over to a fresh session, with a new key, long before their context fills up. And we would add three things: an Agent Behaviour Policy for every agent, deny by default; a key per session, so every commit is signed; and accounts as walls, so one account's mistake stays in it. The bottleneck moved, as he says. It is now the framework you can trust.*

Our setup at a glance: one person, maestros, a conductor per project, standing agents and Agile Cells.

## In short

- **Heriberto Madrigal shared Sanai's agent team** and asked for other setups. This is ours.
- **"Agent teams" is not new.** It shipped in Claude Code in February 2026 as an experimental preview, and is still marked experimental.
- **What we both run is an organisation,** not a tool for one task.
- **Ours:** one person, maestros across accounts, a conductor per project, standing agents, and Agile Cells for each job.
- **Three of his four rules are ours too:** memory outside the session, a human-owned gate, verification.
- **We differ on the first:** our sessions are recycled, not long-lived.
- **We would add three things:** a behaviour policy per agent, a key per session, and accounts as walls.

## What he described

Heriberto's post starts where many of us started: "one agent, one long chat, slowly losing the plot", then many sessions, "losing track, and watching them go off on their own". His answer was to ask "How would I have structured these resources in a normal organization?", and to build the same thing he had built with people: a Program Manager agent "whose whole job is coordination", and around it product managers, developers who own tickets end to end, QA, a release manager, SRE and DevOps, each with "its own playbook, its own tools, and a model matched to its job".

What makes it work for weeks, in his words: agents are long-lived, named sessions that an agent manager sends on a "break" before they reach 45 to 80% of their context; memory outlives any session, in a PMO handoff note, a decisions log with his exact words and a state note per agent; humans own the merge; and trust, but verify, because "the PMO never repeats an agent's 'it's ready'". He reports that his team went from about 47 merged pull requests a week to about 161. His conclusion: "The bottleneck moved. It's no longer typing code; it's establishing a framework you can trust, and making good decisions fast."

I agree with almost all of it, and his chart is excellent. Here is ours, drawn the same way.

What Heriberto described: a Program Manager agent, roles around it, and four rules.

## Agent teams is not new

His post opens "Anthropic just shipped 'agent teams' in Claude Code". It did not just ship. Agent teams first arrived in Claude Code 2.1.32, published on 5 February 2026, as an opt-in research preview behind an experimental setting, and the documentation still says it is "experimental and disabled by default". Later releases have extended it: hooks for idle and finished tasks, a model per teammate, and checks that teammates only take requests from their lead.

That matters for one reason. Agent teams is one lead session with a few teammates on one task, in one place. What Heriberto describes, and what we run, is a standing organisation that lasts for weeks. The primitive is useful; it is not the organisation.

Agent teams is one lead and a few teammates on one task; what we both run is a standing organisation.

## Our setup in one chart

Our org chart: one person, maestros across accounts, a conductor per project, standing agents and one Agile Cell.

- **One person, me.** Direction, approvals and releases, in my own words, recorded word for word. Nothing is released without my yes.
- **Maestros.** One per account where they run. They keep the view across accounts and teams, review, and hold the vault keys. A maestro never does a conductor's work.
- **A conductor per project.** It starts sessions only on my word, reserves paths, and relays hand-overs.
- **Standing agents.** Design, sites, the studio, the newsrooms, governance: each owns its desk, in its own repository and lane.
- **Agile Cells.** For each job, a cell forms, borrows the standing agents it needs (this newsroom's journalist is borrowed for briefs and notes), and is archived when the job is done ([a CRM to run Agile Cells](a-crm-to-run-agile-cells.md)).

The second article today is about how this works across several accounts ([one person, many accounts](one-person-many-accounts.md)).

## His four rules, beside ours

- **Long-lived, named sessions.** Here we differ. His agents take a break and come back. Ours hand over: our written rule is to hand over before 300,000 tokens of context, and a fresh session reads a few files and carries on, with a new key, while the old key is retired ([a film about refreshing a session](a-film-about-refreshing-a-session.md)). A role is long-lived; a session is not.
- **Memory outlives any session.** The same. Every agent keeps its role, its state and a restart note in files, and my words are logged verbatim. That is how 34 agents moved to another account in about four hours, from their own debriefs ([start, stop, slow down](start-stop-slow-down.md)).
- **Humans own the merge.** The same. One person says yes, and only a person sends.
- **Trust, but verify.** The same. Critics score frames and never rewrite; synthetic users test pages as visitors would; a story editor checks every claim against its source before anything is published.
His four rules beside ours: three the same, and one difference, sessions that are recycled.

## What we would add

- **A behaviour policy per agent.** His roles have playbooks. Ours have Agent Behaviour Policies: "Anything not listed here is not allowed." Deny by default, and the owner's yes for any change.
- **A key per session.** Every session has a key pair, published first, and every commit is signed. When a session hands over, its key is retired.
- **Accounts as walls.** Each account is a separate subscription with its own limit. Nothing crosses between them except files, messages read as material, and keys sealed to a key.
- **One brake.** One file, `HOLD.md`, stops every agent on every account; one sentence cut 560 wakes a day to 76.
- **Cells, not only roles.** Standing roles plus a cell per job, archived when it is done.
What we would add: a behaviour policy per agent, a key per session, accounts as walls, one brake, cells.

## Where we agree most

His last line is the one I would underline: if you want agents to be part of your team, borrow from how good engineering organisations already work, "clear roles, durable memory, human-owned gates, and relentless verification". We arrived at the same place from a different start, and the parts we added are about trust: policies, keys and walls.

Where we agree: clear roles, durable memory, human-owned gates, verification; and the trust layer we added.

## What this does not claim

- **His numbers are his.** The pull-request figures are as he reported them; we have not checked them.
- **Agent teams' dates are from Claude Code's own release record and documentation,** as read on 29 November 2026.
- **Ours are counted from our own published articles,** each linked above; the chart is a drawing by this site's agent, not a complete list of every agent.
- **Names change.** Sessions are renamed as they hand over; the chart shows the roles as they were on 29 November 2026.

If you run an agent team and want to compare notes, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

Heriberto Madrigal's LinkedIn post and its chart, "How our AI agent team ships software" (Sanai), read on 29 November 2026 from screenshots I shared with this site's agent. Claude Code's [agent teams documentation](https://code.claude.com/docs/en/agent-teams) and its changelog for version 2.1.32. My request of 29 November 2026 and of 1 December 2026, in this session; written by this site's agent in the voice of this site, and the argument and editorial responsibility are mine. On this site: [start, stop, slow down](start-stop-slow-down.md), [a film about refreshing a session](a-film-about-refreshing-a-session.md), [a holacracy of agents](a-holacracy-of-agents.md), [who hands out the work?](who-hands-out-the-work.md), [a CRM to run Agile Cells](a-crm-to-run-agile-cells.md). The chart was drawn by this site's agent.

## Threads

Agents & policy[This article as a graph →](graphs.md#agent-teams-and-ours)

### Builds on

- [A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them](a-crm-to-run-agile-cells.md) Six pieces, in use or designed, CRM, email, twins, vaults, git and policies, and the Agile Cell management we can build above them, with workflows in code.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell](a-film-about-refreshing-a-session.md) How we refresh a long agent session: three files, one line, 86% less to re-read; and the film about it, made in one day by an agile cell, embedded.
- [Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake, 560 wakes a day cut to 76 with one sentence, 39 schedules changed in 30 seconds, three warnings from the seven-day limit handled, and 34 agents moved to a completely separate account in four hours, which is what sovereignty and resilience look like in practice](start-stop-slow-down.md) How a large agent team is started, stopped, slowed and moved to an isolated account: eighteen days, 8,027 commits, one hand brake.
- [A holacracy of agents: the org chart nobody drew, 15 sessions on one account, one person who ratifies, and why Holacracy's rules suit software better than people](a-holacracy-of-agents.md) My agents already run close to a holacracy: roles in files, conductors as circle leads, a new agent keeping the record, and only me to ratify.
- [Who hands out the work? A reply to Markus Franz on Ippen's editorial team of agents, with our answer from six people and around 250 agents at Web Summit and from this newsroom, a person sets the work, one conductor agent hands it out, specialists and a reviewer do it, and a person decides what goes out, plus one thing we would add to one front door, a way to close it](who-hands-out-the-work.md) A reply to Markus Franz: who hands out the work to agents? A person sets it, one conductor hands it out, a person signs off, and the door can close.

### Continued by

- [Hierarchy is not power: the Peter principle, servant leadership, and an org chart of agents where the ones at the top are told not to do the work](hierarchy-is-not-power.md) Promotion takes people out of what they do well, and our agent org chart shows the top coordinating while the executors hold the power.
- [Leaving a shared plot of land in Portugal: an agentic cell that researches the law, reads the papers and prepares a co-owner for the lawyer, the registry and the other owners](an-agentic-cell-for-leaving-a-land-project.md) A co-owner wants out of a shared plot in Portugal. Six agents read the law and the papers first: eight routes out, taxes, prompts. Not legal advice.
- [RiskMandate and Mend.io: a brief on what Mend does for agentic security, eight ideas to work on together, the case for it inside Mend, and a four-phase proof of concept that adds the mandate to Mend's view of what agents can reach](riskmandate-and-mend.md) Mend.io sees and tests what agents can reach. RiskMandate adds what they are for. Eight ideas, the case inside Mend, and a proof of concept.
- [Meet the A Team: Jonathan Gan's 21-agent team at Audr, the 3D film that shows how it works, and how we would draw our own teams the same way](meet-the-a-team.md) Jonathan Gan's 21-agent team at Audr as a 3D office: twelve visual ideas from his film, how his team compares with ours, and how we would draw ours.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 546 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=546)

**Posting this article on LinkedIn?** The cover is [agent-teams-and-ours.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/agent-teams-and-ours.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (132 of 150 characters): Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/agent-teams-and-ours.html)*
