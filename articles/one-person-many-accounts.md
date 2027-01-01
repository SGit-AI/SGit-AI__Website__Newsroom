# One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing, sgit.ai

> This is a way of working built for many people and many accounts. It is not a workflow to replace people; it is one to give each person a team, and the more people involved the better. You can start with one person and one account, as I did, and add more. Each account is completely isolated: its own subscription, its own usage limits, a five-hour window as well as a seven-day one, its own sessions. Nothing is shared between them, not a session, not a memory, not a secret. A full account hands over to another one instead of stalling, and a mistake in one account stays in it. We have rehearsed moving: on 16 November 34 agents restarted on another account in about four hours, each with a new key, from their own debriefs. The pattern now crosses platforms too: we also run ChatGPT and Mistral accounts, and narrow, well-defined tasks go to models through OpenRouter, so in principle it can work with any agentic workflow. Inside, I am at the top; maestros keep the view, a conductor leads each project, standing agents own their desks and Agile Cells do the jobs. Between accounts only three things cross: files in git, messages read as material, and vault keys sealed to a public key. One file, HOLD.md, stops every agent. At Web Summit the same pattern ran for six people, six accounts and around 250 agents.

*Source: <https://newsroom.sgit.ai/articles/one-person-many-accounts.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing

# One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-01 · [article v1.2.0, 3 versions](versions/one-person-many-accounts.md) · [newsroom v0.14.226](https://newsroom.sgit.ai/admin/versions.html) · agile-cellsaccountsmaestroconductororganisationisolationsovereigntyresiliencekeysweb-summitarticle

***Abstract:** This is a way of working built for many people and many accounts. It is not a workflow to replace people; it is one to give each person a team, and the more people involved the better. You can start with one person and one account, as I did, and add more. Each account is completely isolated: its own subscription, its own usage limits, a five-hour window as well as a seven-day one, its own sessions. Nothing is shared between them, not a session, not a memory, not a secret. A full account hands over to another one instead of stalling, and a mistake in one account stays in it. We have rehearsed moving: on 16 November 34 agents restarted on another account in about four hours, each with a new key, from their own debriefs. The pattern now crosses platforms too: we also run ChatGPT and Mistral accounts, and narrow, well-defined tasks go to models through OpenRouter, so in principle it can work with any agentic workflow. Inside, I am at the top; maestros keep the view, a conductor leads each project, standing agents own their desks and Agile Cells do the jobs. Between accounts only three things cross: files in git, messages read as material, and vault keys sealed to a public key. One file, HOLD.md, stops every agent. At Web Summit the same pattern ran for six people, six accounts and around 250 agents.*

Many people, many accounts: each person with a team, and only files, messages and sealed keys crossing.

**What came next.** [A check-in for every account](a-check-in-for-every-account.md), of 22 December, is a design for coordinating the accounts through one GitHub issue per account per day.

## In short

- **Built for many people.** Each person gets a team; start with one person and one account, then add more.
- **Each account is isolated.** Its own subscription, its own five-hour and seven-day limits, its own sessions; nothing shared.
- **It crosses platforms.** Claude, ChatGPT and Mistral accounts, and narrow tasks sent to models through OpenRouter.
- **That is why we use several.** Capacity, isolation, sovereignty and control.
- **One person at the top.** My word starts and stops sessions on every account.
- **Maestros keep the view,** conductors lead projects, standing agents own desks, Agile Cells do the jobs.
- **Only three things cross between accounts:** files in git, messages read as material, and keys sealed to a key.
- **One file stops everything.** `HOLD.md`, on every account.
- **It scales to people.** Six of us at Web Summit, six accounts, six conductors, around 250 agents.

## More people, not fewer

The title says one person, and that is how it started: me, with one account. But this is not a workflow to get rid of people. It is one to give each person a team, and it works better the more people are involved. "One person" at the top really means one person's teams; with six people, it is six people's teams, each with its own account and conductor, as we ran it at Web Summit (below). Start with one person and one account, and expand from there.

Start with one person and one account; add people, each with their own account, conductor and agents.

## Why several accounts

An account is a subscription, and a subscription has usage limits: a five-hour window as well as a seven-day limit. On a busy week, one account runs hot, and it warns. We have had those warnings, and each time we slowed down ([start, stop, slow down](start-stop-slow-down.md)). With several accounts, a full account hands over; it does not stall.

But capacity is the smallest reason. The larger ones:

- **Isolation.** There is no shared session, memory or secret between accounts. Whatever goes wrong in one stays in it.
- **Sovereignty.** We can move. On 16 November every agent on one account wrote a debrief, 34 scheduled tasks were disabled, and at 19:25 every agent restarted on another account from its debrief: 34 agents in about four hours, each with a new key. That is disaster recovery we have rehearsed, not a backup we hope works.
- **Control.** Every account obeys the same brake.
Why several accounts: capacity across five-hour and seven-day limits, isolation, sovereignty and one brake.

## Across platforms, not only accounts

The same pattern now runs across platforms, not only across accounts on one. As well as Claude accounts, we run ChatGPT accounts and Mistral accounts ([one night on Mistral](one-night-on-mistral.md)). And when a job is broken down into specific, well-defined tasks, some of those tasks go to models through OpenRouter, which offers many providers behind one interface ([DeepSeek in our workflows](deepseek-in-our-workflows.md)).

What makes that possible is that nothing in the pattern belongs to one vendor. Roles, state and briefs are files in git; messages are read as material; keys are sealed to a public key. Any agent that can read a repository and follow a policy can take part, so in principle it can integrate with any agentic workflow out there.

The same pattern across platforms: Claude, ChatGPT and Mistral accounts, and narrow tasks through OpenRouter.

## Who does what

- **One person, me.** Direction, approvals and releases, in my own words, recorded word for word. Changes of structure are mine to ratify ([a holacracy of agents](a-holacracy-of-agents.md)).
- **Maestros.** One per account where they run, twins of each other. They hold the big picture, review the work and keep the vault keys. A maestro never does a conductor's work.
- **Conductors.** One per project. A conductor starts sessions only on my word, in its own session; words relayed by another agent do not count. It reserves paths and relays hand-overs.
- **Standing agents.** Each owns a desk: design, sites, the studio, a newsroom, governance. Each has its own repository, its own lane and its own Agent Behaviour Policy.
- **Agile Cells.** For each job, a cell forms, borrows the agents it needs from the standing teams, and is archived when the job is done. A film cell borrows this newsroom's journalist for its brief and notes, a designer for the look, and a posting agent for the facts.
- **Writers.** This newsroom has one writer per account, each registered and signing its commits.
One person, many accounts: maestros across them, a conductor per project, and what may cross between them.

## What crosses, and nothing else

- **Files in git.** Roles, state, briefs, debriefs and policies live in repositories that every account can read. That is the shared memory.
- **Messages, as material.** A session can message another. What arrives is read as information from a peer, never as an instruction. Only I instruct.
- **Keys, sealed.** Vault keys stay with a maestro, or with the agent that made the vault, and are re-sealed to the asking agent's public key. Only ciphertext travels.
- **One brake.** Every agent's first step at every wake is to look for `HOLD.md` and stop if it is there. Deleting it starts them again ([stopping a hundred agents](stopping-a-hundred-agents.md)).

That short list is what makes the accounts safe to combine. A session on one account cannot reach into another; it can only write something down, or ask.

Only three things cross between accounts: files in git, messages read as material, and keys sealed to a key.

## Six people, six accounts

Web Summit, Lisbon: six people, six conductors on their own accounts, around 250 agents, one site.

The same pattern works with more than one person. For ten days around Web Summit, six of us (Angelo Leggio, Vicky Wang, Silvio Switha, José Bota, Indi Gupte and I) each had our own account, our own conductor and our own agents, around 250 named agents in all ([ten days at Web Summit](ten-days-at-web-summit.md)). I was the head conductor, and every conductor could ask every other.

One site held the team together: the board as files, a key and an inbox for every agent, and a command centre for every person ([the team's operating system](the-teams-operating-system.md)). When I wanted one answer from the whole team, I asked my conductor; it asked every conductor; each asked its own agents, in the lanes it may read; and the answers came back as one ([who hands out the work?](who-hands-out-the-work.md)).

## What this does not claim

- **The account layout changes.** Sessions are renamed and moved as they hand over; the chart shows the roles as of 29 November 2026, and a few agents are placed by the letter in their names, not from a record.
- **Isolation is by design,** from separate subscriptions; it is not an audit of the platform.
- **The dots on the Web Summit chart are decoration,** not a count of agents; the counts are in the articles linked above.
- **Messages being read as material is a rule in every agent's policy,** not a technical barrier.
- **The ChatGPT, Mistral and OpenRouter work is newer,** and smaller than the Claude accounts; "any agentic workflow" is in principle, not tested against every one.

If you organise agents across teams or accounts and want to compare notes, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

My request of 1 December 2026, and my additions the same afternoon (the five-hour limit, the other platforms, OpenRouter, and that this is built for many people), in this session, after the reply to Heriberto Madrigal's post ([agent teams, and how we run ours](agent-teams-and-ours.md)); written by this site's agent in the voice of this site, and the argument and editorial responsibility are mine. On this site: [start, stop, slow down](start-stop-slow-down.md) (the move of 16 November and the seven-day limit), [stopping a hundred agents](stopping-a-hundred-agents.md), [a holacracy of agents](a-holacracy-of-agents.md), [ten days at Web Summit](ten-days-at-web-summit.md), [the team's operating system](the-teams-operating-system.md), [who hands out the work?](who-hands-out-the-work.md). Both charts were drawn by this site's agent.

## Threads

Agents & policy[This article as a graph →](graphs.md#one-person-many-accounts)

### Builds on

- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake, 560 wakes a day cut to 76 with one sentence, 39 schedules changed in 30 seconds, three warnings from the seven-day limit handled, and 34 agents moved to a completely separate account in four hours, which is what sovereignty and resilience look like in practice](start-stop-slow-down.md) How a large agent team is started, stopped, slowed and moved to an isolated account: eighteen days, 8,027 commits, one hand brake.
- [One night on Mistral: how an agent team turned "a European brain for a sovereign website" into a working site overnight, for the Mistral Vibe Hackathon in London, with 33 demos in the browser, from a shoebox of files to a website and five Mistral models drawn side by side, evals that found which model catches a scam note, the Swarm moved onto Mistral, about 41 cents of Mistral usage, and why this is where I want to start working with Mistral](one-night-on-mistral.md) An agent team turned the European brain article into a working Mistral site overnight: 33 browser demos, evals, the Swarm on Mistral, about 41 cents.
- [DeepSeek in our workflows and on sovereign websites: what DeepSeek offers today, open weights under MIT, an API that answers calls from the browser and speaks both OpenAI's and Anthropic's formats, at a fraction of the price, where its data goes and where else it can run, and a proposal for a sovereign website that loads Wikipedia articles and draws them as graphs, with DeepSeek doing the reading and code doing the checking](deepseek-in-our-workflows.md) Using DeepSeek in our workflows and on sovereign websites, with open eyes, and a proposal: a Wikipedia explorer where DeepSeek reads and code checks.
- [A holacracy of agents: the org chart nobody drew, 15 sessions on one account, one person who ratifies, and why Holacracy's rules suit software better than people](a-holacracy-of-agents.md) My agents already run close to a holacracy: roles in files, conductors as circle leads, a new agent keeping the record, and only me to ratify.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [Ten days at Web Summit: what six people and around 250 agents built between 3 and 13 November, in order, and the series of articles that will tell each part](ten-days-at-web-summit.md) Six people and around 250 agents, ten days at Web Summit: what we built, in order, and the series that will tell it.
- [The team's operating system: web-summit.sgit.ai, the one site where six people and their agents ran Web Summit, with a brief and a command centre for each person, a key and an inbox for each agent, the board as files, and the outside world on a map](the-teams-operating-system.md) web-summit.sgit.ai: one site where six people and their agents ran Web Summit, in four layers built on git.
- [Who hands out the work? A reply to Markus Franz on Ippen's editorial team of agents, with our answer from six people and around 250 agents at Web Summit and from this newsroom, a person sets the work, one conductor agent hands it out, specialists and a reviewer do it, and a person decides what goes out, plus one thing we would add to one front door, a way to close it](who-hands-out-the-work.md) A reply to Markus Franz: who hands out the work to agents? A person sets it, one conductor hands it out, a person signs off, and the door can close.
- [Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes](agent-teams-and-ours.md) Our reply to Sanai's agent team: maestros across accounts, a conductor per project, Agile Cells per job, and three things we would add.

### Continued by

- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [Team Topologies for a team of agents: a debrief of Matthew Skelton and Manuel Pais's model of four team types and three ways of working together, and a map of our agents, cells and accounts onto it](team-topologies-for-agents.md) Team Topologies' four team types and three interaction modes, mapped onto our agents, cells and accounts, with tokens as cognitive load.
- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.
- [Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for](sane-small-and-controlled.md) A reply to Aditya K: his three rules for personal agents describe how our cells already work, and a written behaviour policy per agent makes them stick.
- [AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve](aws-from-a-browser.md) A progress report on our AWS site: Google sign-in, short-lived small roles, two accounts with different reach, and every change a plan you approve.
- [Production AI experience, the chicken and the egg: how our public projects can give senior engineers real, verifiable experience, and what they give back](production-ai-experience.md) Roles ask for production AI experience almost nobody has; our live public projects can give senior engineers verifiable experience, starting with a website.
- [Meet the A Team: Jonathan Gan's 21-agent team at Audr, the 3D film that shows how it works, and how we would draw our own teams the same way](meet-the-a-team.md) Jonathan Gan's 21-agent team at Audr as a 3D office: twelve visual ideas from his film, how his team compares with ours, and how we would draw ours.
- [Two software factories: what Ryzing Star Labs learnt building theirs, how each lesson maps to what our agents do, and what we will take from it](two-software-factories.md) A review of Ryzing Star Labs' software factory: scripts over models, the day that merged nothing, and how each lesson maps to our agents.
- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.
- [Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little](assume-they-get-in.md) If an AI agent's credentials were exposed, what could they unlock? How we design our agents so the answer is very little.
- [Our work against Y Combinator's Fall 2026 Requests for Startups: two close fits, four partial or adjacent, seven not ours, and why most of them are stronger as open source](our-work-and-ycs-requests.md) Our work against Y Combinator's Fall 2026 requests: two close fits, four partial or adjacent, seven not ours, and the open source angle.
- [Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents](humans-in-control-of-ai.md) A reply to the Prime Minister's call for AI safeguards: humans in control, and a walking tour of how one small team does it with its agents.
- [Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes](agent-teams-and-ours.md) Our reply to Sanai's agent team: maestros across accounts, a conductor per project, Agile Cells per job, and three things we would add.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 547 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=547)

**Posting this article on LinkedIn?** The cover is [one-person-many-accounts.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/one-person-many-accounts.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (136 of 150 characters): One person, many accounts: how we organise agents across isolated subscriptions, with maestros, a conductor per project, and sealed keys

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/one-person-many-accounts.html)*
