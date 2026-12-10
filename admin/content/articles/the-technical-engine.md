---
title: The technical engine: we want to be for agent teams what Industrial Light & Magic and Aardman are for films, the studio you hire to build sovereign agent teams, delivered as fully configured, governed repositories, behind partners who keep the customers, the brand and the story
date: 2026-12-10
author: Dinis Cruz
author_url: about/index.html
summary: When I explain what we do, one line now lands every time: we are the technical engine. A film studio that wants special effects does not build its own effects house; it calls one, and for decades the reference has been Industrial Light & Magic, which George Lucas set up in 1975 to make Star Wars and which has since worked on hundreds of projects. I want us to be that for agents. Security firms, consultancies, agencies and investors' portfolio companies keep their customers, their brand and the story; we bring the engine underneath: vaults and lanes, a key for every person and agent, behaviour policies, licences to operate, the site factory and the cells, run by agent teams that have already built at scale. We are working with partners on exactly this, and I cannot name them yet. The engine is open source, and that is what makes the model work: it removes a lot of complexity, there is nothing to lock in, and a partner can look under the bonnet before they sign anything. So the line is short. You want to make a movie with special effects? Talk to them. You want to run agents in an effective way? Talk to us. Everything here is in beta and nothing has a price.
version: v0.14.283
license: https://creativecommons.org/licenses/by/4.0/
tags: strategy, partners, open-source, agents, engine, positioning, article
status: published
---

!shot te-engine.webp | images/ | Partners keep the customer, the brand and the story; the open-source engine underneath runs the agents. | figure

## In short {#in-short}

- **The line.** We are the technical engine. You want to run agents in an effective way? Talk to us.
- **The picture.** A studio that wants special effects calls an effects house. Industrial Light & Magic, set up by George Lucas in 1975 for Star Wars, has worked on hundreds of projects since.
- **Aardman too.** The Bristol studio known for stop-motion works with brands and agencies worldwide; its craft is the reason people hire it.
- **What we deliver.** A sovereign agent team: a fully configured GitHub repository with working, controlled and governed agents that the customer owns.
- **The engine.** Vaults and lanes, a key for every person and agent, behaviour policies, licences to operate, the site factory and cells, run by agent teams that have built at scale.
- **The partners.** We are working with partners on this, and cannot name them yet. They keep the customer, the brand and the story.
- **Open source.** It removes a lot of complexity: nothing to lock in, everything to inspect, and a partner who does it alone is still running our technology.

## The line that lands {#line}

For a few weeks I have been trying different ways to explain what we do. The one that works, every time, with people from security, consulting and investment, is this: we are the technical engine.

Many companies that want agents do not want to become an agent company. They want the outcome: a team that answers its email, a website that keeps itself current, a security review that runs every night, a portfolio company that moves faster. Underneath each of those is the same hard part: running many agents safely, with identities, policies, evidence and a way to stop them. That hard part is what we have spent the last months building and using every day.

## What a special-effects house does {#effects-house}

When George Lucas wanted to make Star Wars, there was no effects company that could do what he had in mind, so in 1975 he set one up: [Industrial Light & Magic](https://www.ilm.com/?p=40306), named after the light-industrial zoning of the warehouse where it started. It has since [worked on more than 400 projects](https://ilm.com/about/), many of them for other studios.

The point of the analogy is the division of labour. The director owns the story, the cast and the audience. The effects house owns the machinery that makes the impossible shots possible, and gets better at it with every film, because every film feeds the same pipeline. Nobody expects each studio to build its own.

There is a second kind of studio in the same picture: [Aardman](https://www.aardman.com/short-form-commercials/), founded in Bristol in 1972 by Peter Lord and David Sproxton, known for the stop-motion and clay animation of Wallace & Gromit, Chicken Run and Shaun the Sheep. Aardman says it works "with brands and agencies across the globe", making work for advertising agencies and third-party brands as well as its own characters. People do not hire Aardman for generic animation; they hire it for a craft nobody else does as well.

That is the position I want for us with agents: the effects house for the hard machinery, and the craft studio for a particular kind of work. The partner owns the customer, the brand and the story; we own the engine, and every project makes it better for all of them.

## What we deliver: a sovereign agent team {#sovereign-teams}

The thing a customer or partner gets from us is concrete: a **sovereign agent team**, delivered as a fully configured GitHub repository.

- **Working agents,** each with a defined role, a key of its own and a licence to operate that says what it may do and who allowed it.
- **Controls, not only rules.** Behaviour policies for every agent, with the checks that enforce them running in CI, outside the model.
- **Governed by default.** Every commit signed by the agent that made it, every decision logged, a way to stop any agent, and a person named as accountable.
- **Owned by the customer.** The repository, the keys and the vaults are theirs; it runs without us, and it is open source underneath.
- **Ready on day one.** Not a framework to assemble: a team that does its job from the first session, with the runbooks to keep it going.

That is what "sovereign" means here: the customer owns and controls the team, its identities and its data, and can inspect every part of it.

## What is in the engine {#engine}

None of this is a slide; it is what we run:

- **Vaults and lanes.** SGit, encrypted vaults with lanes for who may read and write what, is the storage and the handover between agents and people ([the intersection](/articles/the-intersection.html)).
- **A key for every person and agent,** so every commit, licence and review says who made it ([a container per user](/articles/a-container-per-user.html)).
- **Behaviour policies with controls.** Agent Behaviour Policies say what an agent may do; the controls that enforce each rule sit outside the model ([every rule needs a control](/articles/every-rule-needs-a-control.html)).
- **Licences to operate.** One per agent: may it run, who said so, what it may not do ([give your agents a licence](/articles/give-your-agents-a-licence.html)).
- **The factory and the cells.** A cell is one focused job with everything it needs; the site factory builds and keeps websites as cells ([the cell is the unit](/articles/the-cell-is-the-unit.html)).
- **Teams that have done it.** Six people and around 250 agents at Web Summit, with more than 60 running at once; this newsroom is written and released by agents under the same rules.

## Working with partners {#partners}

We are working with partners on exactly this. I cannot name them yet, and I will not hint at who they are. What I can describe is the shape:

- **Security firms** that want agents to do the reviews, tests and evidence gathering their customers pay for, with an audit trail they can defend.
- **Consultancies and agencies** that want to deliver more for the clients they already have, without becoming a software company ([partners sell, we build](/articles/partners-sell-we-build.html)).
- **Investors** who want their portfolio companies to get the gains of agents without each one learning the hard way.

In each case the partner keeps the relationship and the brand. We bring the engine, the set-up and the coaching, and the agent teams that know how to run it.

## Why open source makes this work {#open-source}

The engine is open source, and that is not a side detail. It is what removes a lot of the complexity from these conversations.

- **Nothing to lock in.** A partner is not betting on our survival or our pricing; the code and the policies stay theirs to run ([open source so you keep it](/articles/open-source-so-you-keep-it.html)).
- **Everything to inspect.** A security firm can read the controls before it puts its name on them. Trust comes from reading, not from a sales deck.
- **A partner who goes alone still wins for us.** They are running our technology and our behaviour policies for real, and they are likely to come back for the harder parts.

Where we earn is what open source does not hand over: the experience of running hundreds of agents, the set-up, the specialist agent teams and the speed.

## Talk to us {#talk}

So the line is short. You want to make a movie with special effects? Talk to the effects house. You want a particular kind of animation? Talk to Aardman. You want a sovereign agent team that works, under control, from day one? Talk to us.

## What this does not claim {#limits}

- **The partners are real and unnamed.** Nothing here should be read as a hint at who they are.
- **This is a position, not a finished product.** Everything is in beta, and nothing here has a price.
- **The analogy is an analogy.** We have no connection with Industrial Light & Magic or Lucasfilm; their story is used only to explain the division of labour.

## Where this comes from {#sources}

- Dinis Cruz's voice note of 10 December 2026 (memo 18 in this site's notes), which asked for this article and for the partners to stay unnamed.
- Aardman, [commercials](https://www.aardman.com/short-form-commercials/) and [home page](https://www.aardman.com/), read 10 December 2026; founding year and founders from [Wikipedia](https://en.wikipedia.org/wiki/Aardman_Animations), as Aardman's own about page was broken.
- Industrial Light & Magic, [its own history of its start in 1975](https://www.ilm.com/?p=40306) and [about page](https://ilm.com/about/), read 10 December 2026.
- Earlier articles: [the intersection](/articles/the-intersection.html), [partners sell, we build](/articles/partners-sell-we-build.html), [partners sell, the agents build](/articles/partners-sell-the-agents-build.html), [the cell is the unit](/articles/the-cell-is-the-unit.html), [open source so you keep it](/articles/open-source-so-you-keep-it.html) and [give your agents a licence](/articles/give-your-agents-a-licence.html).
