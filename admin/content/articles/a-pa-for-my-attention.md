---
title: A PA for my attention: why my newest agent keeps one list of what only I can answer, why the job is to pick the two or three things that matter today, and why a job is a bundle of roles that each need an owner
date: 2026-12-14
author: Dinis Cruz
author_url: about/index.html
summary: My newest agent is a personal assistant. I did not plan it; the environment needed it. With dozens of agent sessions asking me questions, its job is one list of what only I can answer, oldest first, with the line to type and where. On 12 December that list held 37 asks across 13 areas, and three of them may close without any answer at all. That is the point. Agents can create tasks forever, so being busy is easy; the PA's job is focus, the two or three things I want done today, and a daily report on the rest. The second idea is about roles. A job spec is too wide: the CISO MindMap 2026 has twelve top-level branches. Every task also needs its why, connected up to what we want to do. A job is a bundle of focused roles, and each role needs an owner, or it is orphaned when the person leaves.
version: v0.14.318
license: https://creativecommons.org/licenses/by/4.0/
tags: agents, personal-assistant, focus, decisions, roles, leverage, ciso, agent-teams, article
status: published
---

!shot pa-attention.webp | images/ | The PA's own picture of my day: 37 asks waiting on me, oldest first, and how they split by area. | screenshot

## In short {#in-short}

- **My newest agent is a PA,** a personal assistant. I grew into it: the environment I now work in needed one.
- **Its job is my attention.** One list of what only I can answer, with the line to type, where, and why.
- **On 12 December the list held 37 asks** across 13 areas, the oldest from 5 December.
- **Not every task needs doing.** Three of the 37 may close without an answer, because something else moved.
- **Busy is easy now.** Agents can create tasks forever. The PA's job is focus: the two or three things that matter today.
- **Every task has a why.** Connect each one to the reason above it, all the way up, and the detours turn out to be on the path.
- **An open list is not failure.** There are always more tasks and bugs than time. Try, look for traction, and pause what has none.
- **A job is a bundle of roles.** The CISO MindMap 2026 has twelve branches. Each role needs an owner, or it is orphaned when someone leaves.
- **A guided tour.** Each idea links to earlier articles, and their figures are here, so you do not need to have read them.
- **Over time, the list calibrates me.** What I thought mattered, and what did, is a record the newsroom can write up.

## Why a PA, and why now {#why-now}

The latest agent I have added is a PA, as in personal assistant. I think a lot of people will want one, because it is useful. But I did not start with it. I evolved into it, as I have with everything else, because it is a role that needed the environment I have now.

That environment has a large number of tasks, actions and agents all moving at once. In a way it is a team that is working, and the team needs my decisions, my feedback and my time. The problem is where those requests live. I have questions waiting in dozens of sessions, and that is starting to get hard to manage.

To see how many, look at the [agent observatory](/articles/an-observatory-for-our-agents.html). It reads our public repositories and lists every agent label it finds, with its account, what it says it does and its last record: 623 labels in its export of 14 December.

!shot aob-directory.webp | images/ | The Agent Observatory's directory: each agent with its account, what it says it does, and its last record. | screenshot

The PA is not my first attempt at this. The agent teams already brief me: in [how an agent team briefs its people](/articles/how-an-agent-team-briefs-its-people.html), every brief answers four questions in a fixed order, from one JSON file to a PDF. The PA is the one place where all of those briefs, and every question waiting on me, come together.

!shot brf-shape.webp | images/ | How an agent team briefs me: four questions in a fixed order, from one JSON file to a PDF of one to three pages. | architecture

So on 11 December I asked our maestro agent on that account to create one. Its brief, which it wrote down and published with its role file, is short:

- **Does:** keeps one list of what needs my attention: every session waiting on me, each with the one line I must type, where, and why, oldest first; what is ready for me to look at; and progress on what I asked for.
- **Never:** decides or answers for me; does a cell's work; contacts anyone outside; uses a credential without my word in its own session.
- **Wrong session:** if I ask it for something outside its lane, it says so, names the owner, and offers to pass my words on.

The PA owns my attention. A separate agent, the programme manager, owns the view of all the projects. Keeping those two apart matters, and I come back to why below.

## 37 asks, and three that may close by themselves {#asks}

The PA's first list, refreshed on 12 December at 11:37 UTC, held 37 asks waiting on me. They came from 13 areas: 14 from the CRM work, 4 from services, 3 each from AWS, padel and the maestro, 2 each from the agent behaviour policies and infrastructure, and 1 each from six others. The oldest was raised on 5 December; 23 were raised on 11 December alone.

!shot pa-asks.webp | images/ | The 37 asks by the day they were raised; the three dashed ones may close without my answer. | chart

Three of those asks carry a note that matters more than the ask. Two, from the AWS work, say each "closes if the AWS cell folds into cl-2", another account. One, from a behaviour policy reviewer, "may be superseded" because a newer generation of that agent exists. A fourth, raised on 11 December, says "answer this first: folding into cl-2 closes the iam and lambda asks".

That is the lesson I wanted the PA to make visible. A task does not always get done by doing it. Sometimes it gets completed by proxy: a decision somewhere else makes it moot, or a better version replaces it, or it stops mattering. One answer, the fold, closes two others.

I think this is something experience gives you. Early in a career you think you have to do every task. You do not. You have to do the tasks that matter, the ones that make sense. And now that agents can create tasks forever, you can be very busy all the time without moving the needle.

## The job is focus {#focus}

So the PA's real job is to bring focus, and with it execution. It is the place where I say: these are the two or three things I want to do today, these are the things I want us executing, this is what matters.

I have written before about [places of highest leverage](/articles/places-of-highest-leverage.html): go where you can add the value that counts right now. Sometimes that is very hands on, reviewing code, writing code, looking at the work at that level. Sometimes it is defining strategy, aligning people and setting direction. I work at [more than one altitude](/articles/more-roles-not-fewer.html), and the work should not be reactive by default. Working strategically means not drowning in it.

!shot tt-phases.webp | images/ | Explorers stay light on detail; villagers and town planners go deep. Working at two altitudes covers both. | figure

The two altitudes come from the phases of the work. Explorers can stay light on detail and move fast; villagers and town planners need to read the code. I set direction, then go deep where the leverage is.

The PA is how I keep that. It nudges me in its own session with short, linked lines, and it gives the list to the maestro as data and as a picture. On 12 December I confirmed its lane and widened it: a PA per person, a PA on every account I run, and the PAs working together.

I also want a daily report from it: where everything is. And because the PA is mine, I can say how I want to receive information and how I want to consume it. With more projects, deliveries and clients now, that is the difference between being effective and being busy.

## Every task has a why {#why}

Decisions and tasks need to be seen in more than one dimension, and over time. A task is something someone thinks needs doing: somebody said "we should do A". But there is always a why. No task exists in a vacuum.

That is the power of graphs, and of semantic graphs in particular. We should connect every question and every task to a why, and the whys should connect to other whys, fractal all the way to the top, until they line up with what we want to do.

Here is why it matters. We are about to go live with the medical templates, the health sites. One of the things they carry is pricing by consumption: the [Health check template](https://github.com/SovereignWebsite/Site__Template__Health-Check) adapts this newsroom's [meter](/meter/index.html), and charges 10p a page from the first page. In the template that charge is still simulated, until payment collection is configured.

!shot mon-meter.webp | images/ | The meter from paid by the read: £5 of credit, a few pence a page, charged by the share read, in the reader's browser. | process

That meter did not come from health. It came from [PrompTugal.news](https://promptugal.news/), from the news work: [paid by the read](/articles/paid-by-the-read.html) was a proposal to news editors before it was a price list for a clinic. So was the news organisation a waste of time? It was not. A lot of the technology was built there, and PrompTugal.news gave us some of the first examples of [swarms of agents](/articles/the-swarm-one-real-run-at-a-time.html) working well.

!shot mon-flow.webp | images/ | A newsroom's story read on its own site and on PrompTugal.news, with the source tracked and a share paid back. | process

The swarm work is visible too. [The Swarm](/articles/the-swarm-one-real-run-at-a-time.html), at swarm.promptugal.news, ran agents, their loops and their model calls for real at Web Summit, each run signed and replayable.

!shot swm-home.webp | images/ | The Swarm at swarm.promptugal.news: every run real, signed and replayable; model text never stored. | screenshot

!shot pa-why.webp | images/ | Follow the whys up: PrompTugal.news and the health sites' pricing both lead to stress-testing the behaviour policies. | concept

My whys right now are still about using the technology: make sure it works, make sure the agent behaviour policies work, get usage, have real experience of it, so we can show it. Show the agile cells, ship them, and see what the market says. That is how we evolve. Progress is [not a straight line](/articles/not-a-straight-line.html), and connecting each task to its why is what lets me see that.

At the top of that graph is my main why: using and stress-testing [Agent Behaviour Policies](https://abp.sgit.ai/) in the real world. A behaviour policy is a written statement of what an agent may and may not do, checked rather than trusted. PrompTugal.news, the swarms, this newsroom and now the health sites are all places where those policies meet real agents, real readers and, soon, real payments. In the Swarm, the same work run under a harness left 3 of 12 risky actions possible instead of 11, which is the kind of result you only get by running it for real.

And what the policies learn feeds [RiskMandate.ai](https://riskmandate.ai/): risk, accountability and insurance for agents. A policy that has been tested in the field is one a person can accept, a board can approve and an insurer can price. So when I ask whether a task matters, the last question is always the same: does it help us test the behaviour policies, or turn them into something RiskMandate can stand behind?

It also explains why a task can make sense in the micro and none in the macro. The priorities and the strategy are what make it easy to decide what to do, and what to ignore.

## An open list is not failure {#constraints}

The other half is constraints and diminishing returns. Do something for a while, improve it a little, then look. If it gains traction, continue. If it does not, learn, and pause it.

This is something businesses, and especially teams in the agile world, stop being good at. They set up whole teams to do all the things, and with them comes a feeling that you are failing if you leave a lot of tasks undone. Part of that is personality, but part of it is a fear the process creates.

The reality is the opposite. You should always have lots of tasks, lots of bugs, lots of things you know about, because the list of things you could be doing has no end. The question is focus: knowing what to do and what not to do. That runs all the way up to the PA and all the way down to the piece of work in front of me now.

I think this is what a lot of successful founders and leaders do. They focus on the couple of things they need to do, and they execute those.

## A job is a bundle of roles {#roles}

The second idea is about why the PA works at all: it is focused. The more focused an agent's role, the better it does. I [wrote about this](/articles/agents-need-direction.html) for agents, but I think it is what happens in business too. We just never quantify it.

The surprising part with agents is that a focused role does not mean a narrow agent. One agent with one role, the historian, can also be a developer, a designer and a data scientist. What keeps it useful is the scope around it.

!shot dr-many.webp | images/ | One role, many skills, one scope: the historian at the centre, the roles it can also be, and the scope that contains it. | concept

In business you have one big role and one job spec, and the spec is too wide. Look at the CISO. Rafeeq Rehman's [CISO MindMap 2026](https://rafeeqrehman.com/2026/04/11/ciso-mindmap-2026-what-do-infosec-professionals-really-do/) maps what security leaders do. I count twelve top-level branches, from security operations and identity to governance, risk, legal, team management and using and securing AI, and its PDF runs to 447 lines of text. He says it himself: "The job of a Chief Information Security Officer (CISO) is complex."

!shot pa-roles.webp | images/ | A job spec split into focused roles; a person holds some of them for a while, and each needs an owner when they leave. | concept

What we are starting to do with agents is define those roles one at a time, each with its own brief, its own limits and its own owner. Then the job of a person, or of an agent, is the set of roles they hold at that moment.

And the roles multiply. On PrompTugal.news, the agents' policy file grew from 19 kinds of agent to 49 in 17 days, which is why I argued for [more roles, not fewer](/articles/more-roles-not-fewer.html).

!shot rl-types.webp | images/ | PrompTugal.news: entries count every copy, types count each kind of agent once; 19 kinds became 49 in 17 days. | figure

!shot tt-shapes.webp | images/ | Two shapes for a team with agents: fewer people coordinating, or more roles, each with a person. | figure

Many of those roles are jobs that never scaled when only people could do them: the historian, the librarian, the translator, the security lead. In [jobs that never scaled](/articles/jobs-that-never-scaled.html) I listed twelve.

!shot js-jobs.webp | images/ | Twelve jobs that never scaled, from historian and librarian to security lead, project manager and translator. | concept

A set of roles with one objective becomes a cell. [The cell is the unit](/articles/the-cell-is-the-unit.html): an objective, a deliverable and a behaviour policy always, and other parts as the job needs. The PA is now a cell of its own.

!shot cel-anatomy.webp | images/ | The anatomy of a cell: an objective, a deliverable and a behaviour policy always; other parts as the job needs. | concept

## Orphaned roles {#orphans}

Business is also not good at connecting every role and every responsibility to a person. When someone leaves, you end up with orphaned work: things that still need doing, with nobody holding them.

That is why it helps to map what matters. For each role a leaver held, there are three answers: hand it over to a named owner, drop it because nobody needs it, or let it wait, because it may stop being relevant. A lot of what you think is important ends up not being important.

Our agents already work this way. Four of our accounts have a JML agent, for joiners, movers and leavers, that reviews each new agent before it gets its [licence to operate](/articles/give-your-agents-a-licence.html); one of them keeps that account's leavers list.

!shot l2-round.webp | images/ | The licence round: four reviewers check a new agent at once; only the licence agent signs; a ledger keeps them all. | figure

The licence also says what the agent is for. Its grant is what it can do, its mandate is what it is for, and today is what it may do now. That is a role written down, which is what a leaver's work needs to be handed over.

!shot lq-mandate.webp | images/ | Grant, mandate and today: what an agent's session can do, what it is for, and what it may do now. | medium When an agent is recycled, the next generation starts from its role file and its notes, so nothing it held is orphaned.

## The newsroom's part {#newsroom}

This is also a brief for this site's journalist and reporter agents.

The PA's list is a record. Over time it shows what I thought was important and what turned out to be, and the other way round. What closed by proxy, what waited and died, what I answered first and what that unlocked. That is calibration, and it is a story worth reporting.

This newsroom already has an agent that does something close, for threads rather than asks. [The librarian's daily brief](/articles/the-librarians-daily-brief.html) reads each morning what changed and reminds me of what I started and might return to.

!shot lb-brief.webp | images/ | The librarian's daily brief: what it reads each morning, its page, and the loop back to me. | architecture

So the plan is that the newsroom reads the PA's public list, and from time to time writes up what moved: how many asks, how old, how many closed without an answer, and what we learned about which tasks matter. Nothing private goes in. The PA keeps a public list and, separately, a private one in a vault, and a security agent checks that nothing crosses.

## What this does not claim {#limits}

- **One snapshot.** The numbers are from the PA's list of 12 December at 11:37 UTC. The list changes every hour.
- **The notes are the agents' own words.** The PA says its summaries are not checked at source. "May close" is a forecast, not a result.
- **The branch count is mine.** The CISO MindMap is an image; I counted twelve top-level branches in the 2026 PDF.
- **The health pricing is not live money yet.** The template's meter is marked simulated; real collection needs payment set up.
- **The roles in the figure are illustrative.** They show the idea, not a real person's job.
- **Early days.** The PA is generation 1, started on 11 December. Its own repositories were created on 12 December.

## Where this comes from {#sources}

Two voice memos from me on 14 December 2026. The PA's public files in [Site__Agent__Maestro](https://github.com/SovereignWebsite/Site__Agent__Maestro/tree/dev/site/factory/dinis-cruz/cl-8/personal-assistant): its [role file](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-8/personal-assistant/role.md), its list (attention.json, schema pa.attention/0.2, updated 12 December 11:37 UTC) and its [picture of the list](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-8/personal-assistant/attention/latest.png). The cell repository [AgileCell__Assistant__Personal-Assistant](https://github.com/SovereignWebsite/AgileCell__Assistant__Personal-Assistant). The [Health check template's README](https://github.com/SovereignWebsite/Site__Template__Health-Check) on its meter, read on 14 December. Rafeeq Rehman, [CISO MindMap 2026](https://rafeeqrehman.com/2026/04/11/ciso-mindmap-2026-what-do-infosec-professionals-really-do/), read on 14 December. The figures from earlier articles are reused from [an observatory for our agents](/articles/an-observatory-for-our-agents.html), [how an agent team briefs its people](/articles/how-an-agent-team-briefs-its-people.html), [paid by the read](/articles/paid-by-the-read.html), [the Swarm](/articles/the-swarm-one-real-run-at-a-time.html), [agents need direction](/articles/agents-need-direction.html), [more roles, not fewer](/articles/more-roles-not-fewer.html), [jobs that never scaled](/articles/jobs-that-never-scaled.html), [the cell is the unit](/articles/the-cell-is-the-unit.html), [the licence agent](/articles/the-licence-agent.html), [the first licences to operate](/articles/the-first-licences-to-operate.html) and [the librarian's daily brief](/articles/the-librarians-daily-brief.html). Related: [places of highest leverage](/articles/places-of-highest-leverage.html), [more roles, not fewer](/articles/more-roles-not-fewer.html), [agents need direction](/articles/agents-need-direction.html), [approve at altitude](/articles/approve-at-altitude.html), [not a straight line](/articles/not-a-straight-line.html), [paid by the read](/articles/paid-by-the-read.html), [an observatory for our agents](/articles/an-observatory-for-our-agents.html). Written up and checked by this site's agent, newsroom.writer; the editorial responsibility is mine.
