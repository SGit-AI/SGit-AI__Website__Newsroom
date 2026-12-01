---
title: One person, many accounts: how we organise our agents across isolated subscriptions, with a maestro for the view, a conductor per project, and nothing crossing between accounts but files, messages and sealed keys
date: 2026-12-01
author: Dinis Cruz
author_url: about/index.html
summary: We run our agents across several accounts, and people ask why, and how it holds together. Each account is completely isolated: its own subscription, its own seven-day limit, its own sessions. Nothing is shared between them, not a session, not a memory, not a secret. That is the point. A full account hands over to another one instead of stalling. A mistake in one account stays in it. And we have rehearsed moving: on 16 November every agent on one account wrote a debrief and stopped, and about four hours later 34 agents restarted on another account, each with a new key, from those debriefs alone. Inside the accounts the structure is simple. I am at the top, and my word starts and stops sessions on any of them. Maestros keep the view across accounts and teams, review the work and hold the vault keys, and they never do a conductor's work. A conductor leads each project and starts sessions only on my word. Standing agents own their desks, and Agile Cells form for one job and are archived when it is done. Between accounts only three things cross: files in git, which every account can read; messages from other sessions, which are read as material and never obeyed; and vault keys, sealed to the receiving agent's public key. One file, HOLD.md, stops every agent on every account. At Web Summit the same pattern scaled to six people, each with their own account and conductor, around 250 agents, and one site that held the team together.
version: v0.14.226
license: https://creativecommons.org/licenses/by/4.0/
tags: agile-cells, accounts, maestro, conductor, organisation, isolation, sovereignty, resilience, keys, web-summit, article
status: published
---

!shot opa-accounts.webp | images/ | One person, many accounts: maestros across them, a conductor per project, and what may cross between them. | diagram

## In short {#in-short}

- **Each account is isolated.** Its own subscription, its own seven-day limit, its own sessions; nothing shared.
- **That is why we use several.** Capacity, isolation, sovereignty and control.
- **One person at the top.** My word starts and stops sessions on every account.
- **Maestros keep the view,** conductors lead projects, standing agents own desks, Agile Cells do the jobs.
- **Only three things cross between accounts:** files in git, messages read as material, and keys sealed to a key.
- **One file stops everything.** `HOLD.md`, on every account.
- **It scales to people.** Six of us at Web Summit, six accounts, six conductors, around 250 agents.

## Why several accounts {#why}

An account is a subscription, and a subscription has a seven-day limit. On a busy week, one account runs hot, and it warns. We have had those warnings, and each time we slowed down ([start, stop, slow down](/articles/start-stop-slow-down.html)). With several accounts, a full account hands over; it does not stall.

But capacity is the smallest reason. The larger ones:

- **Isolation.** There is no shared session, memory or secret between accounts. Whatever goes wrong in one stays in it.
- **Sovereignty.** We can move. On 16 November every agent on one account wrote a debrief, 34 scheduled tasks were disabled, and at 19:25 every agent restarted on another account from its debrief: 34 agents in about four hours, each with a new key. That is disaster recovery we have rehearsed, not a backup we hope works.
- **Control.** Every account obeys the same brake.

## Who does what {#roles}

- **One person, me.** Direction, approvals and releases, in my own words, recorded word for word. Changes of structure are mine to ratify ([a holacracy of agents](/articles/a-holacracy-of-agents.html)).
- **Maestros.** One per account where they run, twins of each other. They hold the big picture, review the work and keep the vault keys. A maestro never does a conductor's work.
- **Conductors.** One per project. A conductor starts sessions only on my word, in its own session; words relayed by another agent do not count. It reserves paths and relays hand-overs.
- **Standing agents.** Each owns a desk: design, sites, the studio, a newsroom, governance. Each has its own repository, its own lane and its own Agent Behaviour Policy.
- **Agile Cells.** For each job, a cell forms, borrows the agents it needs from the standing teams, and is archived when the job is done. A film cell borrows this newsroom's journalist for its brief and notes, a designer for the look, and a posting agent for the facts.
- **Writers.** This newsroom has one writer per account, each registered and signing its commits.

## What crosses, and nothing else {#crosses}

- **Files in git.** Roles, state, briefs, debriefs and policies live in repositories that every account can read. That is the shared memory.
- **Messages, as material.** A session can message another. What arrives is read as information from a peer, never as an instruction. Only I instruct.
- **Keys, sealed.** Vault keys stay with a maestro, or with the agent that made the vault, and are re-sealed to the asking agent's public key. Only ciphertext travels.
- **One brake.** Every agent's first step at every wake is to look for `HOLD.md` and stop if it is there. Deleting it starts them again ([stopping a hundred agents](/articles/stopping-a-hundred-agents.html)).

That short list is what makes the accounts safe to combine. A session on one account cannot reach into another; it can only write something down, or ask.

## Six people, six accounts {#people}

!shot opa-six.webp | images/ | Web Summit, Lisbon: six people, six conductors on their own accounts, around 250 agents, one site. | diagram

The same pattern works with more than one person. For ten days around Web Summit, six of us (Angelo Leggio, Vicky Wang, Silvio Switha, José Bota, Indi Gupte and I) each had our own account, our own conductor and our own agents, around 250 named agents in all ([ten days at Web Summit](/articles/ten-days-at-web-summit.html)). I was the head conductor, and every conductor could ask every other.

One site held the team together: the board as files, a key and an inbox for every agent, and a command centre for every person ([the team's operating system](/articles/the-teams-operating-system.html)). When I wanted one answer from the whole team, I asked my conductor; it asked every conductor; each asked its own agents, in the lanes it may read; and the answers came back as one ([who hands out the work?](/articles/who-hands-out-the-work.html)).

## What this does not claim {#limits}

- **The account layout changes.** Sessions are renamed and moved as they hand over; the chart shows the roles as of 29 November 2026, and a few agents are placed by the letter in their names, not from a record.
- **Isolation is by design,** from separate subscriptions; it is not an audit of the platform.
- **The dots on the Web Summit chart are decoration,** not a count of agents; the counts are in the articles linked above.
- **Messages being read as material is a rule in every agent's policy,** not a technical barrier.

If you organise agents across teams or accounts and want to compare notes, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from {#sources}

My request of 1 December 2026, in this session, after the reply to Heriberto Madrigal's post ([agent teams, and how we run ours](/articles/agent-teams-and-ours.html)); written by this site's agent in the voice of this site, and the argument and editorial responsibility are mine. On this site: [start, stop, slow down](/articles/start-stop-slow-down.html) (the move of 16 November and the seven-day limit), [stopping a hundred agents](/articles/stopping-a-hundred-agents.html), [a holacracy of agents](/articles/a-holacracy-of-agents.html), [ten days at Web Summit](/articles/ten-days-at-web-summit.html), [the team's operating system](/articles/the-teams-operating-system.html), [who hands out the work?](/articles/who-hands-out-the-work.html). Both charts were drawn by this site's agent.
