# The technical engine: we want to be for agent teams what Industrial Light & Magic and Aardman are for films, the studio you hire to build sovereign agent teams, delivered as fully configured, governed repositories, behind partners who keep the customers, the brand and the story, sgit.ai

> When I explain what we do, one line now lands every time: we are the technical engine. A film studio that wants special effects does not build its own effects house; it calls one, and for decades the reference has been Industrial Light & Magic, which George Lucas set up in 1975 to make Star Wars and which has since worked on hundreds of projects. I want us to be that for agents. Security firms, consultancies, agencies and investors' portfolio companies keep their customers, their brand and the story; we bring the engine underneath: vaults and lanes, a key for every person and agent, behaviour policies, licences to operate, the site factory and the cells, run by agent teams that have already built at scale. We are working with partners on exactly this, and I cannot name them yet. The engine is open source, and that is what makes the model work: it removes a lot of complexity, there is nothing to lock in, and a partner can look under the bonnet before they sign anything. So the line is short. You want to make a movie with special effects? Talk to them. You want to run agents in an effective way? Talk to us. Everything here is in beta and nothing has a price.

*Source: <https://newsroom.sgit.ai/articles/the-technical-engine.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The technical engine: we want to be for agent teams what Industrial Light & Magic and Aardman are for films, the studio you hire to build sovereign agent teams, delivered as fully configured, governed repositories, behind partners who keep the customers, the brand and the story

# The technical engine: we want to be for agent teams what Industrial Light & Magic and Aardman are for films, the studio you hire to build sovereign agent teams, delivered as fully configured, governed repositories, behind partners who keep the customers, the brand and the story

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.1.0, 2 versions](versions/the-technical-engine.md) · [newsroom v0.14.283](https://newsroom.sgit.ai/admin/versions.html) · strategypartnersopen-sourceagentsenginepositioningarticle

***Abstract:** When I explain what we do, one line now lands every time: we are the technical engine. A film studio that wants special effects does not build its own effects house; it calls one, and for decades the reference has been Industrial Light & Magic, which George Lucas set up in 1975 to make Star Wars and which has since worked on hundreds of projects. I want us to be that for agents. Security firms, consultancies, agencies and investors' portfolio companies keep their customers, their brand and the story; we bring the engine underneath: vaults and lanes, a key for every person and agent, behaviour policies, licences to operate, the site factory and the cells, run by agent teams that have already built at scale. We are working with partners on exactly this, and I cannot name them yet. The engine is open source, and that is what makes the model work: it removes a lot of complexity, there is nothing to lock in, and a partner can look under the bonnet before they sign anything. So the line is short. You want to make a movie with special effects? Talk to them. You want to run agents in an effective way? Talk to us. Everything here is in beta and nothing has a price.*

Partners keep the customer, the brand and the story; the open-source engine underneath runs the agents.

## In short

- **The line.** We are the technical engine. You want to run agents in an effective way? Talk to us.
- **The picture.** A studio that wants special effects calls an effects house. Industrial Light & Magic, set up by George Lucas in 1975 for Star Wars, has worked on hundreds of projects since.
- **Aardman too.** The Bristol studio known for stop-motion works with brands and agencies worldwide; its craft is the reason people hire it.
- **What we deliver.** A sovereign agent team: a fully configured GitHub repository with working, controlled and governed agents that the customer owns.
- **The engine.** Vaults and lanes, a key for every person and agent, behaviour policies, licences to operate, the site factory and cells, run by agent teams that have built at scale.
- **The partners.** We are working with partners on this, and cannot name them yet. They keep the customer, the brand and the story.
- **Open source.** It removes a lot of complexity: nothing to lock in, everything to inspect, and a partner who does it alone is still running our technology.

## The line that lands

For a few weeks I have been trying different ways to explain what we do. The one that works, every time, with people from security, consulting and investment, is this: we are the technical engine.

Many companies that want agents do not want to become an agent company. They want the outcome: a team that answers its email, a website that keeps itself current, a security review that runs every night, a portfolio company that moves faster. Underneath each of those is the same hard part: running many agents safely, with identities, policies, evidence and a way to stop them. That hard part is what we have spent the last months building and using every day.

## What a special-effects house does

When George Lucas wanted to make Star Wars, there was no effects company that could do what he had in mind, so in 1975 he set one up: [Industrial Light & Magic](https://www.ilm.com/?p=40306), named after the light-industrial zoning of the warehouse where it started. It has since [worked on more than 400 projects](https://ilm.com/about/), many of them for other studios.

The point of the analogy is the division of labour. The director owns the story, the cast and the audience. The effects house owns the machinery that makes the impossible shots possible, and gets better at it with every film, because every film feeds the same pipeline. Nobody expects each studio to build its own.

There is a second kind of studio in the same picture: [Aardman](https://www.aardman.com/short-form-commercials/), founded in Bristol in 1972 by Peter Lord and David Sproxton, known for the stop-motion and clay animation of Wallace & Gromit, Chicken Run and Shaun the Sheep. Aardman says it works "with brands and agencies across the globe", making work for advertising agencies and third-party brands as well as its own characters. People do not hire Aardman for generic animation; they hire it for a craft nobody else does as well.

That is the position I want for us with agents: the effects house for the hard machinery, and the craft studio for a particular kind of work. The partner owns the customer, the brand and the story; we own the engine, and every project makes it better for all of them.

## What we deliver: a sovereign agent team

The thing a customer or partner gets from us is concrete: a **sovereign agent team**, delivered as a fully configured GitHub repository.

- **Working agents,** each with a defined role, a key of its own and a licence to operate that says what it may do and who allowed it.
- **Controls, not only rules.** Behaviour policies for every agent, with the checks that enforce them running in CI, outside the model.
- **Governed by default.** Every commit signed by the agent that made it, every decision logged, a way to stop any agent, and a person named as accountable.
- **Owned by the customer.** The repository, the keys and the vaults are theirs; it runs without us, and it is open source underneath.
- **Ready on day one.** Not a framework to assemble: a team that does its job from the first session, with the runbooks to keep it going.

That is what "sovereign" means here: the customer owns and controls the team, its identities and its data, and can inspect every part of it.

## What is in the engine

None of this is a slide; it is what we run:

- **Vaults and lanes.** SGit, encrypted vaults with lanes for who may read and write what, is the storage and the handover between agents and people ([the intersection](the-intersection.md)).
- **A key for every person and agent,** so every commit, licence and review says who made it ([a container per user](a-container-per-user.md)).
- **Behaviour policies with controls.** Agent Behaviour Policies say what an agent may do; the controls that enforce each rule sit outside the model ([every rule needs a control](every-rule-needs-a-control.md)).
- **Licences to operate.** One per agent: may it run, who said so, what it may not do ([give your agents a licence](give-your-agents-a-licence.md)).
- **The factory and the cells.** A cell is one focused job with everything it needs; the site factory builds and keeps websites as cells ([the cell is the unit](the-cell-is-the-unit.md)).
- **Teams that have done it.** Six people and around 250 agents at Web Summit, with more than 60 running at once; this newsroom is written and released by agents under the same rules.

## Working with partners

We are working with partners on exactly this. I cannot name them yet, and I will not hint at who they are. What I can describe is the shape:

- **Security firms** that want agents to do the reviews, tests and evidence gathering their customers pay for, with an audit trail they can defend.
- **Consultancies and agencies** that want to deliver more for the clients they already have, without becoming a software company ([partners sell, we build](partners-sell-we-build.md)).
- **Investors** who want their portfolio companies to get the gains of agents without each one learning the hard way.

In each case the partner keeps the relationship and the brand. We bring the engine, the set-up and the coaching, and the agent teams that know how to run it.

## Why open source makes this work

The engine is open source, and that is not a side detail. It is what removes a lot of the complexity from these conversations.

- **Nothing to lock in.** A partner is not betting on our survival or our pricing; the code and the policies stay theirs to run ([open source so you keep it](open-source-so-you-keep-it.md)).
- **Everything to inspect.** A security firm can read the controls before it puts its name on them. Trust comes from reading, not from a sales deck.
- **A partner who goes alone still wins for us.** They are running our technology and our behaviour policies for real, and they are likely to come back for the harder parts.

Where we earn is what open source does not hand over: the experience of running hundreds of agents, the set-up, the specialist agent teams and the speed.

## Talk to us

So the line is short. You want to make a movie with special effects? Talk to the effects house. You want a particular kind of animation? Talk to Aardman. You want a sovereign agent team that works, under control, from day one? Talk to us.

## What this does not claim

- **The partners are real and unnamed.** Nothing here should be read as a hint at who they are.
- **This is a position, not a finished product.** Everything is in beta, and nothing here has a price.
- **The analogy is an analogy.** We have no connection with Industrial Light & Magic or Lucasfilm; their story is used only to explain the division of labour.

## Where this comes from

- My voice note of 10 December 2026 (memo 18 in this site's notes), which asked for this article and for the partners to stay unnamed.
- Aardman, [commercials](https://www.aardman.com/short-form-commercials/) and [home page](https://www.aardman.com/), read 10 December 2026; founding year and founders from [Wikipedia](https://en.wikipedia.org/wiki/Aardman_Animations), as Aardman's own about page was broken.
- Industrial Light & Magic, [its own history of its start in 1975](https://www.ilm.com/?p=40306) and [about page](https://ilm.com/about/), read 10 December 2026.
- Earlier articles: [the intersection](the-intersection.md), [partners sell, we build](partners-sell-we-build.md), [partners sell, the agents build](partners-sell-the-agents-build.md), [the cell is the unit](the-cell-is-the-unit.md), [open source so you keep it](open-source-so-you-keep-it.md) and [give your agents a licence](give-your-agents-a-licence.md).

## Threads

Startups & strategyAgents & policy[This article as a graph →](graphs.md#the-technical-engine)

### Builds on

- [The intersection: SGit, SHarness, Agent Behaviour Policies, RiskMandate and AgentiCCells as one stack of separate companies, now with real customers, real usage and real examples, one ladder of offers on every site, and a plan to align them all](the-intersection.md) SGit, SHarness, ABP, RiskMandate and AgentiCCells as one stack of separate companies, with real usage and one ladder of offers on every site.
- [A container per user, keys per user: the architecture I would use for a server-side sgit, where authorisation is done by encryption instead of code, so a tricked process still cannot read anyone else's data](a-container-per-user.md) A container per user, holding only that user's keys: shared storage, but nothing a tricked process can decrypt. The design I would use for a server-side sgit.
- [Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model](every-rule-needs-a-control.md) After a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what holds each one: fewer than half are held outside the model.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [Partners sell, we build: the AgentiCCells partner programme in full, three kinds of partner, a freelancer, a small consultancy and a larger firm, what each one sells, the agent team behind even the smallest website cell, the rules of engagement, who owns what, who invoices, who gets paid and when, what stays with the partner, and why a partner who takes the open code and does it alone is still a win](partners-sell-we-build.md) The AgentiCCells partner programme: three kinds of partner, the agent team they resell, and the rules of engagement, 50/50.
- [Open source what you build, even while you are employed: nobody copies it, and it is the only way you get to keep using it](open-source-so-you-keep-it.md) Nobody copies your open source ideas; the real advantage is that you keep using your own work from job to job, and a rough public history protects you.
- [Partners sell, the agents build: a film for creative agencies, and the same offer for freelancers and anyone who wants to earn from making websites](partners-sell-the-agents-build.md) A film for creative agencies, and the same partner offer for freelancers and anyone who wants to earn from making websites.

### Continued by

- [The studio for creatives: what the knee and the health check show about being the technical engine, the place an expert comes to when they want an agent team to build their idea, with the health check as the first example](the-studio-for-creatives.md) The studio for creatives: the knee and the health check are the first worked example of experts bringing ideas to our agent teams.
- [The economics of a health cell: a 25% and 75% split of gross profit with OmKneeHealth, LLM costs counted from day one, no backend to run, and investors who like open source](the-economics-of-a-health-cell.md) The economics of a health cell: 25% RiskMandate, 75% OmKneeHealth, of gross profit, with LLM costs counted and no backend to run.
- [Outreach for the health cell: our commercial and outreach plan with OmKneeHealth, who we talk to, in what order, what we measure, and the rule that people send the messages, not agents](outreach-for-the-health-cell.md) Outreach for the health cell: five audiences, what we offer and ask each, five measures, and a person sends every message.
- [The Venn of a follow-up: why good ideas are not copied, why a good conversation rarely leads anywhere, and why that is my problem to fix, not theirs](the-venn-of-a-follow-up.md) Seeing an idea is not enough to copy it, and good conversations rarely lead anywhere: five circles must overlap. My job is to make it easy to help.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 612 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=612)

**Posting this article on LinkedIn?** The cover is [the-technical-engine.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-technical-engine.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (143 of 150 characters): The technical engine: for agents what a special-effects house is for films. Partners keep the customer; you want to run agents well? Talk to us

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-technical-engine.html)*
