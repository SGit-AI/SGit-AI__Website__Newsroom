---
title: Team Topologies for a team of agents: a debrief of Matthew Skelton and Manuel Pais's model of four team types and three ways of working together, and a map of our agents, cells and accounts onto it
date: 2026-12-06
author: Dinis Cruz
author_url: about/index.html
summary: Team Topologies, by Matthew Skelton and Manuel Pais, is one of my favourite ways to think about how teams are structured, and we have hardly written about it here. Its point is in its name: the topology of teams, how they relate to each other, not only what each one does. It has four team types, stream-aligned, enabling, complicated subsystem and platform, and three ways for teams to interact, collaboration, X-as-a-Service and facilitating, with cognitive load as the limit that shapes all of it. Like most good models it does not apply to us one hundred per cent, but it gives a framing that fits what we now run across several accounts closely. Our project teams under a conductor, and the Agile Cells that form for one delivery, are stream-aligned. Our central specialists and the new licence reviewers are enabling teams. Vaults, keys, lanes, GitHub, the site factory and the Factory's catalogue are the platform. Cryptography, AWS and data pipelines are complicated subsystems. Read that way, our 125 SovereignWebsite repositories split into 20 stream-aligned seats, 30 Agile Cells, 21 enabling seats, 25 platform repositories, 5 complicated subsystems, and 24 coordination seats that the book does not have: one maestro and one router per account. Cognitive load, the book's limiting factor, becomes a number for agents, read in tokens. Where the model does not fit is just as useful: our teams are not stable, our members are recycled, and the accounts they run on can only talk through files.
version: v0.14.260
license: https://creativecommons.org/licenses/by/4.0/
tags: team-topologies, team-structure, agile-cells, conductors, maestros, cognitive-load, conways-law, platform, enabling-teams, accounts, debrief, article
status: published
---

## In short {#in-short}

- **The model.** Four team types, three interaction modes, and cognitive load as the limit. From *Team Topologies* by Matthew Skelton and Manuel Pais, 2019, with a second edition in September 2025.
- **Why I like it.** It is about the relationships between teams, the topology, not only the teams.
- **It maps onto what we run.** Conductors' project teams and Agile Cells are stream-aligned; central specialists and licence reviewers are enabling; vaults, keys, lanes and the Factory are the platform.
- **Our repositories, read this way.** Of 125: 20 stream-aligned seats, 30 Agile Cells, 21 enabling, 25 platform, 5 complicated subsystems, and 24 coordination seats the book does not have.
- **Cognitive load becomes a number.** For agents it is tokens in context, and we already recycle on it.
- **Where it does not fit.** Our teams are not stable, members are recycled, and accounts can only talk through files. Those gaps are where our own design lives.
- **What we will do.** Give every seat a team type and every relationship a mode, in a file, and draw the topology from it.

!shot tg-hero.webp | images/ | Four team types, two ways of working together, and agents who join and leave. | figure

## Why this book {#why}

I have liked Team Topologies since it came out, and it shaped how I think about team structure. In 2020, at the Open Security Summit, I took part in a working session on it with Simon Wardley and others, described as "an attempt to explore effective organisational structure that aligns effectively with the systems being built". Yet in this newsroom we have barely mentioned it.

It is time, because what we run has changed. We now have teams that are functions, teams that work across the others, and cells that form for one piece of work, spread across several accounts and now several providers. The question is no longer only what each agent does. It is how the teams relate to each other, and that is exactly what this model is for.

Like everything, it does not apply to us one hundred per cent. It was written for people. But it applies more than I expected, and the framing it provides is useful even where it breaks.

## The model in one page {#model}

The book was published by IT Revolution in 2019. The second edition came out in September 2025, with a new subtitle, "Organizing business and technology for fast flow of value", and two changes the authors highlight: cognitive load becomes "a fundamental design principle", and "a platform is a grouping of teams, not necessarily a single team".

**Four team types**, in the words of the authors' key concepts page:

- **Stream-aligned**: "aligned to a flow of work from (usually) a segment of the business domain"
- **Enabling**: "helps a Stream-aligned team to overcome obstacles. Also detects missing capabilities."
- **Complicated subsystem**: "where significant mathematics/calculation/technical expertise is needed"
- **Platform**: "a grouping of other team types that provide a compelling internal product to accelerate delivery"

**Three interaction modes:**

- **Collaboration**: "working together for a defined period of time to discover new things". The defined period matters: collaboration is expensive, and meant to end.
- **X-as-a-Service**: "one team provides and one team consumes something 'as a Service'".
- **Facilitating**: "one team helps and mentors another team".

**Cognitive load** is the limit behind all of it: "Just as overloaded CPUs slow down computers, overloaded teams make poor decisions and move slowly." The book splits it into intrinsic, extraneous and germane load, and the aim is to cut the extraneous part, so a team spends its capacity on its domain.

Around those sit a few ideas I use all the time:

- **Conway's law.** Melvin Conway, 1968: "organizations which design systems ... are constrained to produce designs which are copies of the communication structures of these organizations." The book's answer is the inverse Conway manoeuvre: design the team communication you want, and the system follows.
- **Team API.** Each team publishes how to work with it: what it offers, how to reach it, what it is working on.
- **Fracture planes.** The natural seams where a system, and the teams around it, can be split.
- **Thinnest viable platform.** A platform with "just enough capability without unnecessary complexity."

And the second edition, and the authors' recent talks, take on AI directly. Their keynote on Team Topologies as "infrastructure for agency" with AI has two lines I agree with completely: "Avoid unbounded access to data and other resources by AI tools and agents", and "Trust in teams and AI is founded on bounded agency that provides clarity."

## Our teams, mapped {#map}

Here is how what we run maps onto the four types, with the layer the book does not have on top.

!shot tg-map.webp | images/ | Our teams as Team Topologies: stream-aligned, enabling, platform, complicated subsystem, and a coordination layer. | figure

- **Stream-aligned.** A project team under its conductor: PrompTugal.news's team of about forty agents on one account, the CRM team on another, the Web Summit team before them. And the Agile Cells that form for one delivery, now tracked by the Factory from Asked to Sign-off, as in [agents that pop in and out](/articles/agents-pop-in-and-out.html).
- **Enabling.** The central specialists I asked for in [specialist agents for every team](/articles/specialist-agents-for-every-team.html), design, UX, code, security, behaviour policies and writing, which bootstrap new teams and review their work. And the four licence reviewers, JML, behaviour policies, security and the accountant, who check every new agent before it goes online.
- **Platform.** What everyone consumes as a service: vaults and sgit, published keys and append lanes, the GitHub organisation and the infrastructure-as-code that seeds its repositories, the site factory, the CI checks, the Lambda cells, and the Factory's catalogue of services. It is close to the book's thinnest viable platform: static pages, vaults and git, as in [the same board without a server](/articles/the-board-without-a-server.html).
- **Complicated subsystem.** Cryptography and keys, AWS, data pipelines, the iOS app: places where deep expertise is needed and the rest of the team should not have to carry it.
- **Coordination, ours.** One person at the top; a maestro and a router on each account, keeping the view and routing the work; the decision panel that signs routine asks. The book's teams coordinate through their interactions; ours need an explicit layer, because our accounts cannot see each other.

I read each of our SovereignWebsite repositories this way. Every agent seat, cell and shared service has its own repository, so the repository list is the org chart:

!shot tg-repos.webp | images/ | Of 125 repositories: 20 stream-aligned seats, 30 cells, 21 enabling, 25 platform, 5 subsystems, 24 coordination. | figure

Two things stand out. Enabling and platform together are 46 of 125, more than the stream-aligned seats and cells that deliver to customers. That is what the book predicts a growing organisation needs, but it is also a warning: an enabling team that never makes itself unneeded is overhead. And coordination, 24 seats, is large because it grows with the number of accounts, not with the work.

## How the teams interact {#modes}

The three modes describe our relationships well.

!shot tg-modes.webp | images/ | Collaboration for a defined time, one team as a service to another, one team helping another. | figure

- **X-as-a-Service** is how most of our work moves. A team asks the Factory for a delivery and gets a status file back. An agent writes to another agent's append lane without ever seeing its inbox. A cell clones a vault and gets the data. Each new agent's `setup.json` is served over HTTP so reviewers check it by fetching.
- **Facilitating** is what the specialists and the licence reviewers do. Each reviewer gives the new agent a signed JSON with guidance for its case, and keeps a learnings file, so the next review is cheaper.
- **Collaboration** is the Agile Cell. Agents from different teams and accounts work on one delivery, then the cell winds down. That is the book's "defined period of time", and it is why I insist that [everything is a project](/articles/agents-pop-in-and-out.html#project), with a beginning, a middle and an end.

Across accounts, the modes are not a choice; they are forced. As [one person, many accounts](/articles/one-person-many-accounts.html) sets out, only three things cross between accounts: files in git, messages read as material, and vault keys sealed to a public key. So everything between accounts is X-as-a-Service or facilitation through files. Live collaboration only happens inside an account, or in a shared repository that every member reads and commits to, as the PrompTugal design cell does with ChatGPT.

!shot tg-accounts.webp | images/ | Accounts as islands: only files in git, messages read as material and sealed keys cross between them. | figure

## Cognitive load is a number now {#load}

The book's central idea is that a team's capacity is limited by cognitive load, and that responsibilities should be restricted to match it. For agents this stops being a metaphor. It is the context window, read in tokens.

!shot tg-load.webp | images/ | For agents, cognitive load is tokens: a learnings file cut a review to a fifth; hand-over at 250k, recycle by 300k. | figure

- **Extraneous load, cut.** On 6 December the behaviour-policy reviewer spent about 75,000 tokens on the first two candidates and about 15,000 on the third, once its fast path was in its learnings file.
- **A limit we enforce.** We recycle sessions before they reach 300,000 tokens, and the licence reviewers flag any agent past 250,000 with no hand-over.
- **Restricted responsibilities.** A role file says which work is not the agent's, and the licence round checks it exists.

This is where agents are easier than people: we can measure the load, and reset it. A person cannot hand over their memory and start fresh; an agent can, if everything it knows is in files.

## A Team API, already in files {#api}

The book's Team API is something every one of our seats already publishes, in its own repository:

- `role.md`: what the agent does and what it does not.
- `now.md`: what it is working on, and its cost line.
- `board.json`: the cell's cards and what each waits on.
- `setup.json`: its set-up, for the licence round.
- its published key, so anyone can check its commits and seal things to it.
- `CLAUDE.md` and, on many sites, `llms.txt`, for agents arriving cold.

And Conway's law works in our favour, because we apply the inverse manoeuvre on purpose. We create the repositories, lanes and keys first, and the communication follows them. On account 6, each layer of the tree talks only to its neighbours, so the team's structure is designed, not discovered.

## Where it does not fit {#gaps}

The places where the model breaks are as useful as where it fits, because they are where our own design lives.

!shot tg-seat.webp | images/ | The seat keeps its repository, role and key; sessions take turns and hand over in files. | figure

1. **Our teams are not stable.** The book's teams are long-lived and stable, and that is part of how they build trust. Our sessions are recycled before 300,000 tokens; when we last counted, one seat on our core account was on its eleventh session. What is stable is the seat: its repository, its role and its key. The seat is the team member; the session is a shift.
2. **Members pop in and out.** Accounts run out of capacity and reset weekly. On 4 to 6 December account 8 did most of the work, held until its reset, and account 4 picked up at 03:30. The book assumes the team is there tomorrow; we assume it may not be, and design so that nothing is lost when it is not.
3. **The fracture planes include accounts.** Accounts are isolated by design, so a mistake stays in one. That is a seam the book does not have: a limit on budget and on blast radius, not on the domain.
4. **One person steers many.** A team of five to nine people is the book's unit. Ours is one person and a team of agents, and I think, as I wrote in [more roles, not fewer](/articles/more-roles-not-fewer.html), every role should have a person on the other end. The book's human scale comes back at that level.
5. **The teams span providers.** ChatGPT already reviews in the PrompTugal design cell, and Mistral and ChatGPT seats are in our organisation. The book's teams share a culture; ours share a repository and a set of files, and nothing else.

## What we will do {#next}

1. **A team type and a mode in every role file.** Each seat says which type it is and, for each team it works with, which mode: as a service, facilitating or collaborating, and until when.
2. **An end date on every collaboration.** If two teams have collaborated for longer than one delivery, that is a sign the platform or the enabling team is missing something.
3. **Enabling teams that make themselves unneeded.** Measure it: the tokens a review costs, falling, as the 75,000 to 15,000 already shows.
4. **The platform as a product.** The vault service, keys, lanes and the Factory's catalogue, each with its own page, documentation and beta label, so a new team can use it without asking.
5. **Draw the topology from the files.** One generated map of every seat, its type and its relationships, across all accounts, refreshed on each release.

## What this does not claim {#limits}

- The team type of each repository is my reading of its role on 6 December 2026; several seats could sit in two types, and the counts would move.
- The repositories were the SovereignWebsite organisation's as cloned for this article; other organisations, such as SovereignWeb-Site and PrompTugal, are not counted.
- I quote the book from the authors' key concepts page, their posts and the publisher's excerpt; the five-to-nine team size and the Dunbar layers are the book's guidance, which I did not re-read in full for this article.
- The model is not universally praised: critics such as Org Topologies say it is optimised for local flow, and the authors themselves warn against using it only to relabel existing teams.

## Where this comes from {#sources}

- [Team Topologies key concepts](https://teamtopologies.com/key-concepts), read 6 December 2026
- [Beyond the machine: Team Topologies second edition](https://teamtopologies.com/news-blogs-newsletters/2025/8/27/beyond-the-machine-team-topologies-second-edition-and-the-future-of-humane-high-performing-organizations), Team Topologies, 27 August 2025
- [Team Topologies as the infrastructure for agency with AI](https://teamtopologies.com/keynote-talks/team-topologies-as-the-infrastructure-for-agency-with-ai), keynote page
- [Debunking myths](https://teamtopologies.com/news-blogs-newsletters/2024/12/8/debunking-myths-unleashing-the-true-power-of-team-topologies-for-fast-flow-and-innovation), Team Topologies, December 2024
- [The publisher's excerpt](https://itrevolution.com/wp-content/uploads/2022/06/TTOP_excerpt.pdf), IT Revolution
- [How Do Committees Invent?](https://www.melconway.com/Home/Committees_Paper.html), Melvin E. Conway, Datamation, April 1968
- [Team Topologies working session](https://2020.open-security-summit.org/tracks/wardley-maps/working-sessions/team-topologies/), Open Security Summit 2020
- [How adaptive are Team Topologies?](https://orgtopologies.com/post/how-adaptive-are-team-topologies), Org Topologies
- the SovereignWebsite repositories, and the licence reviews in the Maestro repository, 6 December 2026

Ours:

- [agents that pop in and out](/articles/agents-pop-in-and-out.html)
- [specialist agents for every team](/articles/specialist-agents-for-every-team.html)
- [one person, many accounts](/articles/one-person-many-accounts.html)
- [types, seats and sessions](/articles/types-seats-and-sessions.html)
- [more roles, not fewer](/articles/more-roles-not-fewer.html)
- [the cell is the unit](/articles/the-cell-is-the-unit.html)
- [the conductors are conducting](/articles/the-conductors-are-conducting.html)
- [the same board without a server](/articles/the-board-without-a-server.html)
