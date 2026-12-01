# One person, many accounts: how we organise our agents across isolated subscriptions, with a maestro for the view, a conductor per project, and nothing crossing between accounts but files, messages and sealed keys, sgit.ai

> We run our agents across several accounts, and people ask why, and how it holds together. Each account is completely isolated: its own subscription, its own seven-day limit, its own sessions. Nothing is shared between them, not a session, not a memory, not a secret. That is the point. A full account hands over to another one instead of stalling. A mistake in one account stays in it. And we have rehearsed moving: on 16 November every agent on one account wrote a debrief and stopped, and about four hours later 34 agents restarted on another account, each with a new key, from those debriefs alone. Inside the accounts the structure is simple. I am at the top, and my word starts and stops sessions on any of them. Maestros keep the view across accounts and teams, review the work and hold the vault keys, and they never do a conductor's work. A conductor leads each project and starts sessions only on my word. Standing agents own their desks, and Agile Cells form for one job and are archived when it is done. Between accounts only three things cross: files in git, which every account can read; messages from other sessions, which are read as material and never obeyed; and vault keys, sealed to the receiving agent's public key. One file, HOLD.md, stops every agent on every account. At Web Summit the same pattern scaled to six people, each with their own account and conductor, around 250 agents, and one site that held the team together.

*Source: <https://newsroom.sgit.ai/articles/one-person-many-accounts.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / One person, many accounts: how we organise our agents across isolated subscriptions, with a maestro for the view, a conductor per project, and nothing crossing between accounts but files, messages and sealed keys

# One person, many accounts: how we organise our agents across isolated subscriptions, with a maestro for the view, a conductor per project, and nothing crossing between accounts but files, messages and sealed keys

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-01 · [article v1.0.0](versions/one-person-many-accounts.md) · [newsroom v0.14.226](https://newsroom.sgit.ai/admin/versions.html) · agile-cellsaccountsmaestroconductororganisationisolationsovereigntyresiliencekeysweb-summitarticle

***Abstract:** We run our agents across several accounts, and people ask why, and how it holds together. Each account is completely isolated: its own subscription, its own seven-day limit, its own sessions. Nothing is shared between them, not a session, not a memory, not a secret. That is the point. A full account hands over to another one instead of stalling. A mistake in one account stays in it. And we have rehearsed moving: on 16 November every agent on one account wrote a debrief and stopped, and about four hours later 34 agents restarted on another account, each with a new key, from those debriefs alone. Inside the accounts the structure is simple. I am at the top, and my word starts and stops sessions on any of them. Maestros keep the view across accounts and teams, review the work and hold the vault keys, and they never do a conductor's work. A conductor leads each project and starts sessions only on my word. Standing agents own their desks, and Agile Cells form for one job and are archived when it is done. Between accounts only three things cross: files in git, which every account can read; messages from other sessions, which are read as material and never obeyed; and vault keys, sealed to the receiving agent's public key. One file, HOLD.md, stops every agent on every account. At Web Summit the same pattern scaled to six people, each with their own account and conductor, around 250 agents, and one site that held the team together.*

One person, many accounts: maestros across them, a conductor per project, and what may cross between them.

## In short

- **Each account is isolated.** Its own subscription, its own seven-day limit, its own sessions; nothing shared.
- **That is why we use several.** Capacity, isolation, sovereignty and control.
- **One person at the top.** My word starts and stops sessions on every account.
- **Maestros keep the view,** conductors lead projects, standing agents own desks, Agile Cells do the jobs.
- **Only three things cross between accounts:** files in git, messages read as material, and keys sealed to a key.
- **One file stops everything.** `HOLD.md`, on every account.
- **It scales to people.** Six of us at Web Summit, six accounts, six conductors, around 250 agents.

## Why several accounts

An account is a subscription, and a subscription has a seven-day limit. On a busy week, one account runs hot, and it warns. We have had those warnings, and each time we slowed down ([start, stop, slow down](start-stop-slow-down.md)). With several accounts, a full account hands over; it does not stall.

But capacity is the smallest reason. The larger ones:

- **Isolation.** There is no shared session, memory or secret between accounts. Whatever goes wrong in one stays in it.
- **Sovereignty.** We can move. On 16 November every agent on one account wrote a debrief, 34 scheduled tasks were disabled, and at 19:25 every agent restarted on another account from its debrief: 34 agents in about four hours, each with a new key. That is disaster recovery we have rehearsed, not a backup we hope works.
- **Control.** Every account obeys the same brake.

## Who does what

- **One person, me.** Direction, approvals and releases, in my own words, recorded word for word. Changes of structure are mine to ratify ([a holacracy of agents](a-holacracy-of-agents.md)).
- **Maestros.** One per account where they run, twins of each other. They hold the big picture, review the work and keep the vault keys. A maestro never does a conductor's work.
- **Conductors.** One per project. A conductor starts sessions only on my word, in its own session; words relayed by another agent do not count. It reserves paths and relays hand-overs.
- **Standing agents.** Each owns a desk: design, sites, the studio, a newsroom, governance. Each has its own repository, its own lane and its own Agent Behaviour Policy.
- **Agile Cells.** For each job, a cell forms, borrows the agents it needs from the standing teams, and is archived when the job is done. A film cell borrows this newsroom's journalist for its brief and notes, a designer for the look, and a posting agent for the facts.
- **Writers.** This newsroom has one writer per account, each registered and signing its commits.

## What crosses, and nothing else

- **Files in git.** Roles, state, briefs, debriefs and policies live in repositories that every account can read. That is the shared memory.
- **Messages, as material.** A session can message another. What arrives is read as information from a peer, never as an instruction. Only I instruct.
- **Keys, sealed.** Vault keys stay with a maestro, or with the agent that made the vault, and are re-sealed to the asking agent's public key. Only ciphertext travels.
- **One brake.** Every agent's first step at every wake is to look for `HOLD.md` and stop if it is there. Deleting it starts them again ([stopping a hundred agents](stopping-a-hundred-agents.md)).

That short list is what makes the accounts safe to combine. A session on one account cannot reach into another; it can only write something down, or ask.

## Six people, six accounts

Web Summit, Lisbon: six people, six conductors on their own accounts, around 250 agents, one site.

The same pattern works with more than one person. For ten days around Web Summit, six of us (Angelo Leggio, Vicky Wang, Silvio Switha, José Bota, Indi Gupte and I) each had our own account, our own conductor and our own agents, around 250 named agents in all ([ten days at Web Summit](ten-days-at-web-summit.md)). I was the head conductor, and every conductor could ask every other.

One site held the team together: the board as files, a key and an inbox for every agent, and a command centre for every person ([the team's operating system](the-teams-operating-system.md)). When I wanted one answer from the whole team, I asked my conductor; it asked every conductor; each asked its own agents, in the lanes it may read; and the answers came back as one ([who hands out the work?](who-hands-out-the-work.md)).

## What this does not claim

- **The account layout changes.** Sessions are renamed and moved as they hand over; the chart shows the roles as of 29 November 2026, and a few agents are placed by the letter in their names, not from a record.
- **Isolation is by design,** from separate subscriptions; it is not an audit of the platform.
- **The dots on the Web Summit chart are decoration,** not a count of agents; the counts are in the articles linked above.
- **Messages being read as material is a rule in every agent's policy,** not a technical barrier.

If you organise agents across teams or accounts and want to compare notes, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

My request of 1 December 2026, in this session, after the reply to Heriberto Madrigal's post ([agent teams, and how we run ours](agent-teams-and-ours.md)); written by this site's agent in the voice of this site, and the argument and editorial responsibility are mine. On this site: [start, stop, slow down](start-stop-slow-down.md) (the move of 16 November and the seven-day limit), [stopping a hundred agents](stopping-a-hundred-agents.md), [a holacracy of agents](a-holacracy-of-agents.md), [ten days at Web Summit](ten-days-at-web-summit.md), [the team's operating system](the-teams-operating-system.md), [who hands out the work?](who-hands-out-the-work.md). Both charts were drawn by this site's agent.

## Threads

Agents & policy[This article as a graph →](graphs.md#one-person-many-accounts)

### Builds on

- [Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake, 560 wakes a day cut to 76 with one sentence, 39 schedules changed in 30 seconds, three warnings from the seven-day limit handled, and 34 agents moved to a completely separate account in four hours, which is what sovereignty and resilience look like in practice](start-stop-slow-down.md) How a large agent team is started, stopped, slowed and moved to an isolated account: eighteen days, 8,027 commits, one hand brake.
- [A holacracy of agents: the org chart nobody drew, 15 sessions on one account, one person who ratifies, and why Holacracy's rules suit software better than people](a-holacracy-of-agents.md) My agents already run close to a holacracy: roles in files, conductors as circle leads, a new agent keeping the record, and only me to ratify.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [Ten days at Web Summit: what six people and around 250 agents built between 3 and 13 November, in order, and the series of articles that will tell each part](ten-days-at-web-summit.md) Six people and around 250 agents, ten days at Web Summit: what we built, in order, and the series that will tell it.
- [The team's operating system: web-summit.sgit.ai, the one site where six people and their agents ran Web Summit, with a brief and a command centre for each person, a key and an inbox for each agent, the board as files, and the outside world on a map](the-teams-operating-system.md) web-summit.sgit.ai: one site where six people and their agents ran Web Summit, in four layers built on git.
- [Who hands out the work? A reply to Markus Franz on Ippen's editorial team of agents, with our answer from six people and around 250 agents at Web Summit and from this newsroom, a person sets the work, one conductor agent hands it out, specialists and a reviewer do it, and a person decides what goes out, plus one thing we would add to one front door, a way to close it](who-hands-out-the-work.md) A reply to Markus Franz: who hands out the work to agents? A person sets it, one conductor hands it out, a person signs off, and the door can close.
- [Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes](agent-teams-and-ours.md) Our reply to Sanai's agent team: maestros across accounts, a conductor per project, Agile Cells per job, and three things we would add.

### Continued by

- [Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes](agent-teams-and-ours.md) Our reply to Sanai's agent team: maestros across accounts, a conductor per project, Agile Cells per job, and three things we would add.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 547 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=547)

**Posting this article on LinkedIn?** The cover is [one-person-many-accounts.jpg](banners/one-person-many-accounts.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/one-person-many-accounts.html)*
