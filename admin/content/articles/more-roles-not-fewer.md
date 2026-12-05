---
title: More roles, not fewer: a reply to Vijoy Pandey on tiny teams with tokens, what the model leaves out about explorers, villagers and town planners, and why I work at two altitudes
date: 2026-12-05
author: Dinis Cruz
author_url: about/index.html
summary: Vijoy Pandey, SVP and general manager of Outshift by Cisco, argues in sponsor content on HBR that teams made six times more productive by agents do not make the organisation six times more productive, because coordination is the missing piece. I agree with the problem, and most of his model maps onto what we run: tiny teams are our cells, his organisational memory is our vaults and graphs, his coordination leads are our conductors, and reversible decisions get less governance in both. Where I disagree is the direction it sets for people. Read as a whole, it moves the person up, into coordinating. My experience is the opposite: what agents allow is more roles, not fewer, and much bigger teams where expertise from every department finally connects. On PrompTugal.news the agents' policy file grew from 19 kinds of agent to 49 in 17 days, and across our Sovereign Website repositories there are now about 250 role types; each of those roles should have a person on the other end. And what a person does depends on the phase, in Simon Wardley's terms: explorers can stay light on detail; villagers and town planners read the code. That is why I work at two altitudes, as I did as an executive: set direction, then go deep.
version: v0.14.254
license: https://creativecommons.org/licenses/by/4.0/
tags: teams, cells, wardley, roles, coordination, agents, reply, article
status: published
---

!shot tt-shapes.webp | images/ | Two shapes for a team with agents: fewer people coordinating, or more roles, each with a person. | figure

## In short {#in-short}

- **The problem is right.** Productive teams do not add up to a productive organisation; coordination is the gap.
- **Most of the model maps onto ours:** tiny teams are cells, the memory engine is our vaults and graphs, coordination leads are conductors.
- **Where I disagree:** the model moves people up, into coordinating. What I see is more roles, each with a person.
- **The data:** on PrompTugal.news, the agents' policy file grew from 19 kinds of agent to 49 in 17 days (77 entries, because one place agent is split by town); across our Sovereign Website repositories, about 250 role types ([types, seats and sessions](/articles/types-seats-and-sessions.html)).
- **The phase decides the work:** explorers can stay light on detail; villagers and town planners read the code.
- **So I work at two altitudes:** set direction, then go deep, as I did as an executive.
- **And govern the agents too,** each with a written behaviour policy, not only the people.

## What he said {#post}

!shot tt-post.webp | images/ | Vijoy Pandey's post, promoted by Cisco, linking to his sponsor content on HBR. | medium | screenshot

Vijoy Pandey, SVP and general manager of Outshift by Cisco, wrote on LinkedIn: "Ten teams that each get 6x more productive do not make an organization 6x more productive. Companies are shrinking teams with agents and counting the productivity gain, while the cost shows up between teams, where goals are not aligned, priorities collide and decisions go unmade." The post links to his piece on HBR, [Why AI-Powered Tiny Teams Need a New Operating Model](https://hbr.org/sponsored/2026/11/why-ai-powered-tiny-teams-need-a-new-operating-model), dated 10 November 2026 and marked "Sponsor content from Outshift by Cisco".

The piece names three problems every organisation must solve: productivity, context and coordination. Its answer has three parts:

- **T3s, "Tiny Teams with Tokens":** one to five people, with models and agents, working towards a defined outcome, the people keeping architecture, judgement and the critical decisions.
- **TOME, a "Total Organization Memory Engine":** one memory, fed by discussions, documents, workflow systems and code, of what the organisation currently believes, with where each belief came from.
- **Coordination Leads:** work grouped under a few Objectives, each split into temporary Areas, with leads who settle conflicts between teams. "Issues are settled at the lowest level capable of resolving them."

He reports results from Outshift itself: a three-person team built their memory engine in two weeks, against an estimate of two quarters for eight people; weekly sync meetings down by more than 40% within 30 days, and the rest more than 60% shorter; escalations to senior leadership down by more than half; and, in three quarters, no settled decision reopened. These are his company's own figures, with no method or data published, so I quote them as his.

His views are his own. Here are mine, with the evidence for them.

## Where we agree {#agree}

The problem is real. We have lived it: dozens of focused agents, each doing good work, and the cost showing up between them. His line "Everyone's dashboard stays green while the organization moves in several directions at once" describes a week we have had. So does his closing one: "As artifact generation gets cheaper, artifact velocity will rise. Outcome velocity will not automatically follow."

Most of his model has a counterpart in what we run and have published:

| His model | Ours |
|---|---|
| T3, a tiny team with tokens | The [cell](/articles/the-cell-is-the-unit.html): a small team sized to the job, ended when the job is done |
| TOME, a memory with where each belief came from | Vaults and graphs: every article with its graph, REALITY.md for what exists, signed commits |
| Coordination Leads over Objectives and Areas | [Conductors](/articles/the-conductors-are-conducting.html), one per project, in a tree, with the decision panel |
| "Reversible decisions need less governance than ones with large potential impacts" | Reversible steps go ahead on the agent's own call; [one-way doors](/articles/how-cheap-is-it-to-undo.html) stay with a person |
| Escalation only for high-consequence conflicts | Asks in each team's status that start "Dinis:", and a HOLD file that stops the team |

## The phase decides the work {#phases}

!shot tt-phases.webp | images/ | Explorers stay light on detail; villagers and town planners go deep. Two altitudes cover both. | figure

What the model does not take into account is how the work evolves. Simon Wardley describes three kinds of people and teams: [pioneers, settlers and town planners](https://blog.gardeviance.org/2015/03/on-pioneers-settlers-town-planners-and.html); on this site we call the first two [explorers and villagers](/articles/explorer-coding.html). Each phase needs different work from the person, and different agents.

- **Explorers** are in the world of ideas: prototypes, fast feedback, finding out what is worth building. Here a person can work at a high level and not look at every detail. Most of what is built is thrown away, and that is the point.
- **Villagers** turn what worked into a product, with real users, and the details start to matter: what breaks, what users actually do, what has to be refactored.
- **Town planners** make it scale and make it reliable, and here the details are everything. You read the code. You look at what actually happens, at scalability, at the edge cases.

So the idea that people with agents stop reading and stop paying attention to the details is wrong. It depends on the phase. In the explorer phase, yes. In the villager and town planner phases, the person goes deeper, not higher, and the agents change with them: an explorer's agents prototype; a town planner's agents test, review, measure and harden.

## More roles, not fewer {#roles}

*Corrected on 5 December 2026: the first version counted 77 roles; 23 of those entries are one place agent, so the file holds 49 kinds of agent. The full map is in [types, seats and sessions](/articles/types-seats-and-sessions.html).*

!shot rl-types.webp | images/ | PrompTugal.news: entries count every copy, types count each kind of agent once; 19 became 49. | figure

Read as a whole, his model points the person upward: fewer people per team, and the people's growing job is coordinating, as leads of Areas and Objectives. Coordination is a real problem, and agents help a lot with it. But it is not the direction of travel I see.

What I see is the variety of agents growing, not shrinking. We get more value from agents that are focused and tight, each with one job, and so the number of roles grows. On PrompTugal.news, the newsroom we ran at Web Summit and since, every agent role has a behaviour policy in one file. On 6 November that file held 19 roles, all different. On 23 November it held 77 entries, but not 77 kinds of agent: 23 of them are one place agent, split by town, district and region because each place now has its own repository, and a few more are the same role on another account, such as a second conductor or maestro. Counted once each, the file grew from 19 kinds of agent to 49, from journalist, designer and security to accountant, librarian, translator, historian, weather, civic and rights. In the repository's history, 102 different agent names signed commits.

The richer picture is in the repositories we create for the Sovereign Website work, where every agent has a repository and a published key. Across 124 public repositories there are about 250 role types and about 390 seats, a CRM team and an AWS team with more than 20 specialities each, sub-agents started for one job, and 58 agile cells, teams assembled for a piece of work and ended after it. I mapped all of it, with an org chart, in [types, seats and sessions](/articles/types-seats-and-sessions.html).

## Each role, with a person {#people}

Here is the part I think matters. Each of those roles should be connected to a person on the other end. The PHP story site showed it: its team page listed 21 members, two of them people and 19 roles run by agents or waiting to be filled, and I wrote [a call for help](/articles/a-call-for-help.html) because every one of those roles should have a person steering it.

In a big company, the expertise is everywhere. The problem is that you cannot use it. When I worked in large organisations, it frustrated me that I was not able to draw on the expertise of other departments, because they were not set up for it. Agents change that in two ways:

- **They give people resources they never had.** How many professionals have ever had a developer, a designer, a researcher, legal counsel or a security reviewer working with them? Now a small team can have all of those as agents, each with its own policy.
- **They connect the people behind the roles.** When the legal agent has a lawyer on the other end, the security agent a security engineer and the accountant agent someone from finance, a team can be much bigger than its headcount, and cut across the company in a way an org chart never allowed.

That cross-mapping, between people and agents, and between the people through their agents, is what I think the organisation of the future looks like. It is a much bigger team, with much more overlap between roles, not a tiny one with a coordinator on top.

## Two altitudes {#altitudes}

If I look at where I spend my time now, it is at two altitudes, which is what I did as an executive. I worked at C-level, and then I would skip a couple of levels and work with the team directly, because I still had the domain expertise. That was rare, but it was deliberate.

We do something odd in a lot of businesses: we promote people because they are good at something, and then they stop doing what they are good at. I never wanted that. I kept my skills sharp and stayed technical so I would not lose my edge, and it let me make better decisions, because there was no layer of abstraction between me and the work.

Agents make this operating model possible for many more people. You set direction and approve at the top, and then go deep where your expertise is, reading the code, the data or the draft. We have seen it in our team too: a colleague who [worked at two altitudes](/articles/dont-micromanage-your-agents.html), setting direction for agents outside her own expertise and going deep where she knew best.

## Govern the agents too {#agents}

One more thing the model leaves out. It governs the people: who settles which conflict, at which level. With dozens of agents, the agents need governing too. Each of ours has a written [behaviour policy](https://abp.sgit.ai/): the paths it may write, the tools it may use, the hosts it may reach and what it must never do, checked on every tool call and recorded on every run. And we keep what an agent can reach separate from what it was asked to do. Coordination between people works better when what each agent may do is written down, so the people are not coordinating guesses.

## What I would ask {#asks}

- **Vijoy,** I would like to know how your teams handle the phase: does a T3 change shape when its work moves from exploring to scaling?
- **Anyone running a tiny team with tokens:** count your agent roles over a month. I expect the number to grow.
- **Experts in large companies,** in legal, finance, security or design: which agent role would you put your name to?

## What is not claimed {#limits}

- His results are Outshift's own; I have not seen the data behind them.
- The role counts are from one repository, over 17 days, in a team built for the event; other teams will differ.
- Not every one of our roles has a person connected to it yet. That is the gap I am pointing at, not a thing we have closed.

## Where this comes from {#sources}

Vijoy Pandey's LinkedIn post, promoted by Cisco (screenshot from Dinis Cruz, 5 December 2026), and his [Why AI-Powered Tiny Teams Need a New Operating Model](https://hbr.org/sponsored/2026/11/why-ai-powered-tiny-teams-need-a-new-operating-model), HBR, sponsor content from Outshift by Cisco, 10 November 2026, read 5 December 2026. Simon Wardley, [On Pioneers, Settlers, Town Planners and Theft](https://blog.gardeviance.org/2015/03/on-pioneers-settlers-town-planners-and.html), 2015. The repository [`PrompTugal/PrompTugal__News__Website__WebSumit-Edition`](https://github.com/PrompTugal/PrompTugal__News__Website__WebSumit-Edition): `board/abp/policies.json`, versions 1.7.0 to 1.20.1, and the Agent trailers in its git history (102 agent names across 2,928 of its 10,294 commits), read 5 December 2026. Earlier on this site: [explorer coding](/articles/explorer-coding.html), [a call for help](/articles/a-call-for-help.html), [the cell is the unit](/articles/the-cell-is-the-unit.html), [the conductors are conducting](/articles/the-conductors-are-conducting.html), [how cheap is it to undo](/articles/how-cheap-is-it-to-undo.html), [don't micromanage your agents](/articles/dont-micromanage-your-agents.html), [approve at altitude](/articles/approve-at-altitude.html), [a villager for the agents](/articles/a-villager-for-the-agents.html).
