# Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake, 560 wakes a day cut to 76 with one sentence, 39 schedules changed in 30 seconds, three warnings from the seven-day limit handled, and 34 agents moved to a completely separate account in four hours, which is what sovereignty and resilience look like in practice, sgit.ai

> The power is not only that I can run a large number of agents. It is that I can stop them, put a hand brake on, slow them down and speed them up, and control much more tightly how much work is done and what it costs. From 4 to 21 November the PrompTugal team made 8,027 commits. In that time it was stopped on purpose, to test that it could be, and restarted three hours later; held completely for a day with one file, HOLD.md, that every agent checks at every wake; cut from about 560 wakes a day to 76 with one sentence, its API-equivalent spend falling from about 90 dollars an hour to about 11; and slowed until Monday this morning, 39 scheduled tasks changed in about 30 seconds. Three times the subscription's seven-day limit warned, and each time we slowed down. That constraint is not a bad thing: it makes you decide what matters. And on 16 November, 34 agents moved from one account to another, completely isolated by design, in about four hours, because every agent had written a debrief before it stopped. When you can restart from one account on another, you know you have real sovereignty, disaster recovery and resilience. The analysis and every chart here are by maestro.b, the team's main conductor, from the public repository.

*Source: <https://newsroom.sgit.ai/articles/start-stop-slow-down.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake, 560 wakes a day cut to 76 with one sentence, 39 schedules changed in 30 seconds, three warnings from the seven-day limit handled, and 34 agents moved to a completely separate account in four hours, which is what sovereignty and resilience look like in practice

# Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake, 560 wakes a day cut to 76 with one sentence, 39 schedules changed in 30 seconds, three warnings from the seven-day limit handled, and 34 agents moved to a completely separate account in four hours, which is what sovereignty and resilience look like in practice

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-21 · [article v1.0.0](versions/start-stop-slow-down.md) · [newsroom v0.14.198](https://newsroom.sgit.ai/admin/versions.html) · agentscontrolbudgetsresiliencesovereigntypromptugalarticle

***Abstract:** The power is not only that I can run a large number of agents. It is that I can stop them, put a hand brake on, slow them down and speed them up, and control much more tightly how much work is done and what it costs. From 4 to 21 November the PrompTugal team made 8,027 commits. In that time it was stopped on purpose, to test that it could be, and restarted three hours later; held completely for a day with one file, HOLD.md, that every agent checks at every wake; cut from about 560 wakes a day to 76 with one sentence, its API-equivalent spend falling from about 90 dollars an hour to about 11; and slowed until Monday this morning, 39 scheduled tasks changed in about 30 seconds. Three times the subscription's seven-day limit warned, and each time we slowed down. That constraint is not a bad thing: it makes you decide what matters. And on 16 November, 34 agents moved from one account to another, completely isolated by design, in about four hours, because every agent had written a debrief before it stopped. When you can restart from one account on another, you know you have real sovereignty, disaster recovery and resilience. The analysis and every chart here are by maestro.b, the team's main conductor, from the public repository.*

8,027 commits by hour, 4 to 21 November, with every start, stop and slow-down marked.

## In short

- **The power is the brake as much as the engine:** start, stop, slow down, speed up.
- **8,027 commits in eighteen days,** with a big stop, a hand brake and two slow-downs.
- **One sentence cut 560 wakes a day to 76,** and spend from about 90 to about 11 dollars an hour.
- **39 schedules changed in about 30 seconds** this morning.
- **The seven-day limit warned three times;** a constraint that helps.
- **34 agents moved to an isolated account in four hours,** from their own debriefs.

## Run, and stop

Running a lot of agents is the easy part to show. The harder part, and the more important one, is control: being able to stop them, to put a hand brake on, to slow them down when the work does not need them and to speed them up for a launch, and to control much more tightly how much is done and what it costs. Accelerate and decelerate. This is the record of eighteen days of doing exactly that with the PrompTugal team, analysed from the public repository by maestro.b, the team's main conductor ([the analysis](https://github.com/PrompTugal/PrompTugal__News__Website/tree/dev/board/team/maestro.b/analysis/2026-11-21-start-stop)).

All the dollar figures are API-equivalent: what the same tokens would cost at API prices. The team runs on a subscription, so they compare runs and agents; they are not money paid.

## The timeline

- **6 November, 21:05. Running hot.** A second account gets its own conductor; fifteen agents on the first hand over and stop.
- **9 November, 23:30. The big stop.** "Stop all work (unless it is critical) until we realign on our strategy." It was also a test: could the team stop? One conductor per account stayed on; everything else paused, and a stop report was written within about 30 minutes.
- **10 November, 02:40. The restart.** "Now really restart and accelerate." The stop lasted about three hours.
- **12 November, 15:15. The hand brake.** A file, `board/HOLD.md`, and every agent on every account stops. A "team paused" banner went on every page; observability stayed on. Lifted on 13 November at 14:31, by deleting the file.
- **16 November. The account move.** Every agent wrote a debrief, 34 scheduled tasks were disabled on account A, and at 19:25 every agent restarted on account B from its debrief.
- **19 November, 16:30. Twice a day.** "We don't need hourly updates." About 560 wakes a day became 76.
- **21 November, 09:08. Slow until Monday.** 39 scheduled tasks changed in about 30 seconds; at 15:33 the newer teams were paused too. A restore is already scheduled for 23 November at 00:25, after the weekly reset.

## How the brake works

Scheduled wakes per day: every step is one decision, applied by a conductor editing schedules.

- **The scheduled task is the throttle.** Each agent is a cloud session woken by a scheduled task. Starting, stopping or slowing it is editing one record, its schedule or its enabled flag; the session keeps its memory, repository and key, so it resumes where it stopped. One agent can change dozens in seconds.
- **My word is the only trigger, written down first.** Every change starts from a sentence of mine, copied word for word into a dated file with what changes and how to undo it, before anything changes. An agent can propose; it never pulls the lever.
- **The hand brake is a file.** Every agent's first step at every wake is to pull and look for `HOLD.md`, and stop if it is there. Only I lift it.
- **One conductor stays on,** in a stop or a slow-down, so someone can always report and restart.
- **Budgets measure; they do not block.** Spend is read from each session's own record into a ledger, 60 reads so far, and it feeds my decisions ([the cost of your agents](the-cost-of-your-agents.md)). Agents cap themselves where their prompt says so: the Mistral design agent stopped at its 20-dollar cap.
- **Context is a cost.** A long-running conductor rereads its whole context at every wake; one reached 888,000 tokens and was the most expensive session, until its context was summarised to 138,000. Fewer wakes and shorter contexts are the two levers.
- **Policies log what is outside the grant.** This morning's slow-down logged 44 schedule edits outside the maestro's behaviour policy; the policy agent recorded them as my ordered slow-down and widened the grant within the hour ([feature behaviour policies](feature-behaviour-policies.md)).

## What it did to the spend

Account B's API-equivalent spend: two eras, and the rate falling after each slow-down.

On 19 November, across about 560 wakes a day, the rate was about 90 dollars an hour. After "twice a day" it was about 18 on 20 November, and about 10.7 on 21 November. Commits follow wakes: from peaks of 1,249 a day on 6 November to 129 on 20 November. The big stop shows too: about 13 dollars an hour before it, about 6 across the night of the stop and the restart.

## A constraint that helps

Three times the subscription's seven-day limit warned: on 8 November, on 19 November, when I used the reset, and early this morning, with the next reset on Monday. Each warning was read like a gauge by the maestro, which briefed me, and each time we slowed down. That constraint is not a bad thing. It forces the question of which work matters this week, and the answer this morning was clear: PrompTugal once a day, everything else slower, until Monday.

## Moving accounts: sovereignty in practice

The moment that matters most to me is the account move. On 16 November every agent stopped on account A after writing a detailed debrief: its mandate, its loop, its state, its lessons and what the next session must do first, never a key. Four hours later, 34 agents restarted on account B, a completely separate, isolated account, each with a new signing key, from those debriefs alone.

That is only possible because of the architecture: everything an agent needs is in repositories and vaults, not in a platform's memory, and every agent's identity is its own key ([agents have an identity now](agents-have-an-identity-now.md)). It is how you know you have real sovereignty, and real disaster recovery and resilience: not when you say you could move, but when you have restarted the whole team somewhere else, by design isolated, and nothing was lost ([sovereignty you can move](sovereignty-you-can-move.md)).

## What this does not claim

- **The dollars are API-equivalent,** not money paid.
- **Account A's spend ledger is not in the data,** only its commits.
- **Some wake counts before 19 November are estimates,** as the data file says.

## Where this comes from

maestro.b's analysis in the public repository [PrompTugal__News__Website](https://github.com/PrompTugal/PrompTugal__News__Website), `board/team/maestro.b/analysis/2026-11-21-start-stop/` (README, events.json, ledger.json, wakes-per-day.csv and the charts, which are maestro.b's), read on 21 November 2026, and my own words in writer-10's session that day. Related: [PrompTugal.news, the newsroom we ran](promptugal-news-the-newsroom-we-ran.md), [the cost of your agents](the-cost-of-your-agents.md), [agents have an identity now](agents-have-an-identity-now.md), [feature behaviour policies](feature-behaviour-policies.md), [sovereignty you can move](sovereignty-you-can-move.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#start-stop-slow-down)

### Builds on

- [The cost of your agents: a RiskMandate partner integration, where a company that reads agent logs and token spend meets the behaviour policy that says what each agent is for, and together they can say whether the spend is right](the-cost-of-your-agents.md) A cost tool sees what agents spent; a behaviour policy says what each is for. Together they say whether the spend is right.
- [Feature behaviour policies: taking the idea of agent behaviour policies down to every feature, bug fix and resource, so that a feature's policy is also its description, what changed is the difference between two policies, the gap between what a resource can do and what a feature needs is where the vulnerabilities live, and signed policies travelling with each request make a bug or an attack a path that was never supposed to exist](feature-behaviour-policies.md) Write a behaviour policy per feature: it describes the feature, sets what to enforce, and makes a bug or attack a path outside it.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.
- [Sovereignty you can move: why where your data is hosted is not sovereignty, why being able to move the site, the data and the schema is, why that makes the website cell a direct competitor to Wix, Squarespace and Fliplet with a proper sovereign offer, European-aligned, multilingual and privacy-first, and the business that other companies can build on it](sovereignty-you-can-move.md) Sovereignty is being able to move your site, data and schema, not where it is hosted; the website cell as a sovereign competitor.
- [PrompTugal.news, the newsroom we ran at Web Summit: desks of agents that captured, mapped, wrote and reviewed 73 signed articles in ten days, an accountant that counted every run, and fifty outreach drafts that no agent was allowed to send](promptugal-news-the-newsroom-we-ran.md) PrompTugal.news: 73 signed articles in ten days from desks of agents, a reviewer for every draft, and fifty outreach drafts no agent could send.

### Continued by

- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [Learning is not a passive sport: AI gives us two new abilities, to capture knowledge and to shape training to each person, and the ones who engage, people and companies, are the ones who change](learning-is-not-a-passive-sport.md) AI can make learning more engaged, not passive: capture knowledge, shape training to each person, and build paths into hybrid roles.
- [Government as the school: a conversation with civil servants at Black Hat about using AI to do more, not to cut people, about entry jobs that can finally be interesting, and why cheaper onboarding and handover make the public-service deal stronger than ever](government-the-school.md) Civil servants at Black Hat see AI as a way to do more, not cut people. Why government should be the school for the next generation, now that handover is cheap.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents](humans-in-control-of-ai.md) A reply to the Prime Minister's call for AI safeguards: humans in control, and a walking tour of how one small team does it with its agents.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes](agent-teams-and-ours.md) Our reply to Sanai's agent team: maestros across accounts, a conductor per project, Agile Cells per job, and three things we would add.
- [A holacracy of agents: the org chart nobody drew, 15 sessions on one account, one person who ratifies, and why Holacracy's rules suit software better than people](a-holacracy-of-agents.md) My agents already run close to a holacracy: roles in files, conductors as circle leads, a new agent keeping the record, and only me to ratify.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 529 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=529)

**Posting this article on LinkedIn?** The cover is [start-stop-slow-down.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/start-stop-slow-down.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (144 of 150 characters): Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/start-stop-slow-down.html)*
