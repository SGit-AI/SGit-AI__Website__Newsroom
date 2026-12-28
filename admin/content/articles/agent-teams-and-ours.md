---
title: Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes
date: 2026-12-01
author: Dinis Cruz
author_url: about/index.html
summary: Heriberto Madrigal, founder and CTO of Sanai, shared how his company runs an AI agent team: one human captain, a Program Manager Office agent that coordinates, long-lived role agents, and four rules that keep it working for weeks, not hours. He asked others to share their experience or setup, so this is ours. First, a small correction to the framing: "agent teams" in Claude Code is not new. It shipped as an experimental research preview in February 2026, and its documentation still calls it experimental and disabled by default. It is a good primitive for spinning up a few agents on one task, as he says. What he describes, and what we run, is something else: an organisation of agents. Our version has one person at the top, me, then maestros that keep the view across several isolated accounts, a conductor for each project, standing agents that own their desks, and Agile Cells that form for one job, borrow the agents they need and are archived when it is done. Three of his four rules are ours too: memory that outlives any session, a human who owns the gate, and verification that never repeats an agent's "it's ready". Where we differ is the first. His agents are long-lived and take breaks; ours are recycled, handing over to a fresh session, with a new key, long before their context fills up. And we would add three things: an Agent Behaviour Policy for every agent, deny by default; a key per session, so every commit is signed; and accounts as walls, so one account's mistake stays in it. The bottleneck moved, as he says. It is now the framework you can trust.
version: v0.14.226
license: https://creativecommons.org/licenses/by/4.0/
tags: agent-teams, claude-code, agile-cells, maestro, conductor, behaviour-policies, organisation, linkedin, reply, article
status: published
---

!shot rat-view.webp | images/ | Our setup at a glance: one person, maestros, a conductor per project, standing agents and Agile Cells. | diagram

## In short {#in-short}

- **Heriberto Madrigal shared Sanai's agent team** and asked for other setups. This is ours.
- **"Agent teams" is not new.** It shipped in Claude Code in February 2026 as an experimental preview, and is still marked experimental.
- **What we both run is an organisation,** not a tool for one task.
- **Ours:** one person, maestros across accounts, a conductor per project, standing agents, and Agile Cells for each job.
- **Three of his four rules are ours too:** memory outside the session, a human-owned gate, verification.
- **We differ on the first:** our sessions are recycled, not long-lived.
- **We would add three things:** a behaviour policy per agent, a key per session, and accounts as walls.

## What he described {#sanai}

Heriberto's post starts where many of us started: "one agent, one long chat, slowly losing the plot", then many sessions, "losing track, and watching them go off on their own". His answer was to ask "How would I have structured these resources in a normal organization?", and to build the same thing he had built with people: a Program Manager agent "whose whole job is coordination", and around it product managers, developers who own tickets end to end, QA, a release manager, SRE and DevOps, each with "its own playbook, its own tools, and a model matched to its job".

What makes it work for weeks, in his words: agents are long-lived, named sessions that an agent manager sends on a "break" before they reach 45 to 80% of their context; memory outlives any session, in a PMO handoff note, a decisions log with his exact words and a state note per agent; humans own the merge; and trust, but verify, because "the PMO never repeats an agent's 'it's ready'". He reports that his team went from about 47 merged pull requests a week to about 161. His conclusion: "The bottleneck moved. It's no longer typing code; it's establishing a framework you can trust, and making good decisions fast."

I agree with almost all of it, and his chart is excellent. Here is ours, drawn the same way.

!shot rat-sanai.webp | images/ | What Heriberto described: a Program Manager agent, roles around it, and four rules. | diagram

## Agent teams is not new {#not-new}

His post opens "Anthropic just shipped 'agent teams' in Claude Code". It did not just ship. Agent teams first arrived in Claude Code 2.1.32, published on 5 February 2026, as an opt-in research preview behind an experimental setting, and the documentation still says it is "experimental and disabled by default". Later releases have extended it: hooks for idle and finished tasks, a model per teammate, and checks that teammates only take requests from their lead.

That matters for one reason. Agent teams is one lead session with a few teammates on one task, in one place. What Heriberto describes, and what we run, is a standing organisation that lasts for weeks. The primitive is useful; it is not the organisation.

!shot rat-not-new.webp | images/ | Agent teams is one lead and a few teammates on one task; what we both run is a standing organisation. | comparison

## Our setup in one chart {#chart}

!shot rat-org.webp | images/ | Our org chart: one person, maestros across accounts, a conductor per project, standing agents and one Agile Cell. | diagram

- **One person, me.** Direction, approvals and releases, in my own words, recorded word for word. Nothing is released without my yes.
- **Maestros.** One per account where they run. They keep the view across accounts and teams, review, and hold the vault keys. A maestro never does a conductor's work.
- **A conductor per project.** It starts sessions only on my word, reserves paths, and relays hand-overs.
- **Standing agents.** Design, sites, the studio, the newsrooms, governance: each owns its desk, in its own repository and lane.
- **Agile Cells.** For each job, a cell forms, borrows the standing agents it needs (this newsroom's journalist is borrowed for briefs and notes), and is archived when the job is done ([a CRM to run Agile Cells](/articles/a-crm-to-run-agile-cells.html)).

The second article today is about how this works across several accounts ([one person, many accounts](/articles/one-person-many-accounts.html)).

## His four rules, beside ours {#rules}

- **Long-lived, named sessions.** Here we differ. His agents take a break and come back. Ours hand over: our written rule is to hand over before 300,000 tokens of context, and a fresh session reads a few files and carries on, with a new key, while the old key is retired ([a film about refreshing a session](/articles/a-film-about-refreshing-a-session.html)). A role is long-lived; a session is not.
- **Memory outlives any session.** The same. Every agent keeps its role, its state and a restart note in files, and my words are logged verbatim. That is how 34 agents moved to another account in about four hours, from their own debriefs ([start, stop, slow down](/articles/start-stop-slow-down.html)).
- **Humans own the merge.** The same. One person says yes, and only a person sends.
- **Trust, but verify.** The same. Critics score frames and never rewrite; synthetic users test pages as visitors would; a story editor checks every claim against its source before anything is published.

!shot rat-rules.webp | images/ | His four rules beside ours: three the same, and one difference, sessions that are recycled. | comparison

## What we would add {#add}

- **A behaviour policy per agent.** His roles have playbooks. Ours have Agent Behaviour Policies: "Anything not listed here is not allowed." Deny by default, and the owner's yes for any change.
- **A key per session.** Every session has a key pair, published first, and every commit is signed. When a session hands over, its key is retired.
- **Accounts as walls.** Each account is a separate subscription with its own limit. Nothing crosses between them except files, messages read as material, and keys sealed to a key.
- **One brake.** One file, `HOLD.md`, stops every agent on every account; one sentence cut 560 wakes a day to 76.
- **Cells, not only roles.** Standing roles plus a cell per job, archived when it is done.

!shot rat-add.webp | images/ | What we would add: a behaviour policy per agent, a key per session, accounts as walls, one brake, cells. | concept

## Where we agree most {#agree}

His last line is the one I would underline: if you want agents to be part of your team, borrow from how good engineering organisations already work, "clear roles, durable memory, human-owned gates, and relentless verification". We arrived at the same place from a different start, and the parts we added are about trust: policies, keys and walls.

!shot rat-agree.webp | images/ | Where we agree: clear roles, durable memory, human-owned gates, verification; and the trust layer we added. | concept

## What this does not claim {#limits}

- **His numbers are his.** The pull-request figures are as he reported them; we have not checked them.
- **Agent teams' dates are from Claude Code's own release record and documentation,** as read on 29 November 2026.
- **Ours are counted from our own published articles,** each linked above; the chart is a drawing by this site's agent, not a complete list of every agent.
- **Names change.** Sessions are renamed as they hand over; the chart shows the roles as they were on 29 November 2026.

If you run an agent team and want to compare notes, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from {#sources}

Heriberto Madrigal's LinkedIn post and its chart, "How our AI agent team ships software" (Sanai), read on 29 November 2026 from screenshots I shared with this site's agent. Claude Code's [agent teams documentation](https://code.claude.com/docs/en/agent-teams) and its changelog for version 2.1.32. My request of 29 November 2026 and of 1 December 2026, in this session; written by this site's agent in the voice of this site, and the argument and editorial responsibility are mine. On this site: [start, stop, slow down](/articles/start-stop-slow-down.html), [a film about refreshing a session](/articles/a-film-about-refreshing-a-session.html), [a holacracy of agents](/articles/a-holacracy-of-agents.html), [who hands out the work?](/articles/who-hands-out-the-work.html), [a CRM to run Agile Cells](/articles/a-crm-to-run-agile-cells.html). The chart was drawn by this site's agent.
