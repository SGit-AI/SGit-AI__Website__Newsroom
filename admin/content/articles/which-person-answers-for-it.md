---
title: Which person answers for it: a follow-up for Markus Franz, who split my Wardley dot in two, and why the human half is fractal risk management, risk acceptance, insurance and decisions, powered by OODA loops, situational awareness and maps
date: 2026-12-14
author: Dinis Cruz
author_url: about/index.html
summary: Markus Franz answered my reply to his Wardley map of newsroom AI. He granted part of my bet, that keys per agent, signed commits and a check that refuses its own release show the accountability dot can leave Genesis faster than he drew it. Then he split the dot in two. "Which agent wrote this" is a technical question and can become something you pick off the shelf. "Which person answers for it" sits in each newsroom's own rules and legal liability, and he expects it to stay handmade for a while; even in my setup, a person signs the Licence to Operate. I agree with the split. The second half is where the important topics are: fractal risk management up to the board, risk acceptance and accountability, insurance tied to the Licence to Operate, and decisions based on facts. They are powered by OODA loops, situational awareness and Wardley maps. This article weaves together what I have written on each, and takes his bet for December 2027.
version: v0.14.318
license: https://creativecommons.org/licenses/by/4.0/
tags: wardley-maps, accountability, risk-acceptance, fractal-risk, insurance, licence-to-operate, ooda, situational-awareness, decisions, reply, article
status: published
---

!shot wm-split.webp | images/ | Markus's split on the map: which agent wrote this moves to product; which person answers for it stays custom-built. | wardley-map

## In short {#in-short}

- **Markus granted part of my bet.** Keys per agent, signed commits and a check that refuses its own release move the dot out of Genesis, "at least in a house that decides to build it".
- **Then he split the dot in two.** "Which agent wrote this" is technical. "Which person answers for it" sits in each newsroom's rules and liability.
- **I agree with the split.** The technical half is heading to product. The human half stays handmade, and a person does sign our Licences to Operate.
- **The human half is where the work is:** fractal risk management up to the board, risk acceptance with a name and an interval, insurance tied to the licence, and decisions from facts.
- **Three things power it:** OODA loops, situational awareness, and Wardley maps.
- **A guided tour.** Many readers, Markus included, have not read the earlier articles or opened the vaults, so this one walks through their figures and screenshots.
- **The bet stands.** In December 2027 we check whether some newsrooms picked agent identity as a product.

## What Markus said {#reply}

After I published [five predictions on a Wardley map](/articles/five-predictions-on-a-wardley-map.html), my reply to his map of newsroom AI, Markus Franz, who leads the incubator lab at ippen.ai, answered on LinkedIn on 14 December. He wrote that he "didn't expect an answer this detailed", and then made the point that this article is about:

> "I'll grant you part of it. Keys per agent, signed commits and a check that refuses its own release show that the dot can leave Genesis faster than I drew it, at least in a house that decides to build it."

> "I would split the dot in two, though. "Which agent wrote this" is a technical question, and I can see that becoming something you pick off the shelf. "Which person answers for it" sits in each newsroom's own rules and legal liability, and I expect that half to stay handmade for a while. Even in your setup, a person signs the Licence to Operate at the end."

And he took the bet: "In December 2027 we check whether some newsrooms picked agent identity as a product."

## The split is right {#split}

He is right, and the split makes the map better. The first map I drew moved one dot. This one has two.

**Which agent wrote this** is the technical half. A key per agent, a signature on every commit, a register of who holds which key, a check in CI that refuses what it cannot verify. All of it sits on commodities: git signing, key formats, hosting. That half is moving to product, and I think it gets there before December 2027.

**Which person answers for it** is the human half, and I agree it stays custom-built for a while. Every newsroom has its own rules, its own lawyers, its own idea of who signs what. And yes, in our setup a person's word comes first. When our licence agent issues a [Licence to Operate](/articles/the-licence-agent.html), four agent reviewers sign their reviews, and the first requirement is still mine, given in the agent's own session.

Here is what that looks like. In [the licence agent](/articles/the-licence-agent.html), four reviewers check every new agent session at once: joiners and leavers, behaviour policy, security and the accountant. Only the licence agent can sign, and each licence lands in a ledger per account with one line that stops them all.

!shot l2-round.webp | images/ | The licence round: four reviewers check a new agent at once; only the licence agent signs; a ledger keeps them all. | figure

A licence can be drawn as a badge, so a person can read it at a glance: its state, the four reviews, its conditions, and what the agent can reach but may not do.

!shot l2-badge.webp | images/ | A Licence to Operate as a badge: state, four reviews, conditions, and what the agent can reach but may not do. | narrow

Who issues the licence is itself a choice, and it moves over time. In [give your agents a licence](/articles/give-your-agents-a-licence.html) I set out four phases, from an agent issuing its own to an outside party countersigning. We run phase 2, peer-reviewed. Markus's "a person signs at the end" sits across all four.

!shot lz-phases.webp | images/ | Who issues a Licence to Operate: self-issued, person-issued, peer-reviewed, and from outside. We run phase 2. | figure

So custom-built does not mean unstructured. Underneath the human half there are pieces that can be made repeatable, and they are the four topics in my reply.

## Fractal risk management, all the way to the board {#fractal}

"Which person answers for it" is not one person. It is a chain: the operator who runs the agent, the team lead who owns the service, the business owner who owns the outcome, and the board.

I wrote this up in [accountable all the way up](/articles/accountable-all-the-way-up.html). Each accepting role has its own risk register, in its own words, joined to the registers above and below it. A lower level may narrow what the level above allows, and never widen it; that is [approve at altitude](/articles/approve-at-altitude.html). The same structure repeats at every level, which is what makes it fractal.

!shot rsk-hero.webp | images/ | Accountable all the way up: one risk, signed for on every floor, from the agent's run to the board. | figure

Each register speaks its own language. The board does not read an agent's run log, and the operator does not read the board's risk appetite. The same risk is written six times, each with a named holder and an interval, joined by "leads to".

!shot rsk-altitudes.webp | images/ | One risk at every altitude: the board, C-level, CISO and CTO, business owner, operator, and the agent's run. | figure

And each level approves an envelope inside the one above it. In [approve at altitude](/articles/approve-at-altitude.html) one example, automatic refunds, goes down five levels from the board's risk appetite to one agent's run. A workflow that is wider than its parent is caught before it runs, the way delegated law that exceeds its Act is ultra vires.

!shot dn-altitude.webp | images/ | Approve at altitude: one envelope, automatic refunds, followed from the board's risk appetite down to one agent's run. | concept

You can try this in the [Risk Graph Explorer](https://sgit.ai/demos/vaults/risk-graph-explorer/index.md) vault. Answer a few questions about an agent, where it runs, what data it reaches and whether it can change production, and it assembles the registers and shows who holds what, up to the board.

!shot rsk-role-map.webp | images/ | The Risk Graph Explorer vault: every risk assigned to somebody, and every risk reaching the board. | medium | screenshot

## Risk acceptance and accountability {#acceptance}

The core of the human half is risk acceptance. There is no deny button. For each risk, a named person does one of three things: accepts it for an interval, funds the work to fix it, or fixes it. Four hours is an incident, a month is a funded project, six months is a named decision to wait. Silence escalates to the level above.

!shot rsk-doors.webp | images/ | There is no deny button: accept for an interval, fund the work, or fix it. Silence escalates to the next level up. | figure

The interval is the decision. The same "accept" means different things at an hour, four hours, a month or six months, and each length names a different response.

!shot rsk-ladder.webp | images/ | The interval is the decision: an hour to get data, four hours for an incident, a month by default, six months to wait. | figure

This is not new for me. My 2016 book [SecDevOps Risk Workflow](https://leanpub.com/secdevops) was about making sure security risks are accepted and understood, with the risk workflow in JIRA. What is new is that agents make the volume of decisions much larger, and that the decision records can now be signed and checked like code. The [Risk Acceptance Office](https://sgit.ai/demos/vaults/risk-acceptance/index.md) vault replays one invented risk over six weeks, with its decision record verified in the browser. A deployment agent may change a production ledger; the SRE lead accepts it for two weeks; the action is not done, the acceptance expires, and the risk moves up to the platform owner, who must accept, fund or fix.

!shot rsk-escalated.webp | images/ | The Risk Acceptance Office vault, day 15: an acceptance expired with its action undone, so the risk moved up. | medium | screenshot

## Insurance, tied to the Licence to Operate {#insurance}

Liability is where accountability meets money, and that is where insurance comes in. An agent's behaviour policy can be read as an insurance policy: each risk it names is a row with a limit, each enforced control lowers the premium for that row, and what it does not name is not covered. I wrote the series in [insuring agents, the whole story](/articles/insuring-agents-the-whole-story.html), starting from [a payout for every row](/articles/a-payout-for-every-row.html).

!shot pr-rows.webp | images/ | A behaviour policy read as an insurance policy: each row a risk, with a limit, its controls and a premium. Illustrative. | comparison

The controls are what change the price. Start from an uncontrolled agent and add one enforced control at a time, and the premium for the same cover falls row by row.

!shot pr-walk.webp | images/ | The annual premium for £80,000 of cover as enforced controls are added one at a time. Illustrative figures. | comparison

The Licence to Operate is the natural place to tie it in. It is the record that says this agent was reviewed, by whom, under which conditions, and what it can reach but may not do. That is what an underwriter needs to price the risk. So "which person answers for it" gets a second answer: the person who signed, and the capital that backs them.

You can see the whole idea running in the [Licence to Operate](https://sgit.ai/demos/vaults/licence-to-operate/index.html) vault: a simulated support agent working under a licence, with the cost of each reply, and what it was granted set against what its mandate allows.

!shot is-lto-simulation.webp | images/ | The Licence to Operate simulation vault mid-conversation: licence held, a reply's cost, the grant against the mandate. | screenshot

There are three vaults behind the insurance series, all running in the browser: the simulation, an underwriting calculator, and the AIUC-1 standard as a graph with a conformance layer.

!shot is-vaults.webp | images/ | The vaults behind the insurance series: the simulation, the calculator, the decks, and AIUC-1 as a graph. | collage

## Decision making, as fact-based as possible {#decisions}

All of this is decision making. Who accepts, for how long, at what price. Those decisions should be as fact-based as possible, and here the technical half of Markus's split serves the human half. A signed commit, a verified key, a decision record that checks in the browser: these are facts, not reports about facts. A person who answers for an agent should be able to see exactly what that agent did.

Here is what that looks like as a record. These are the first nine licences we issued, to six agents, in about twelve and a half hours, each a signed commit. One was withheld.

!shot lq-timeline.webp | images/ | Nine Licences to Operate to six agents in about twelve and a half hours, each a signed commit, and one withheld. | figure

## What powers it: OODA, situational awareness and maps {#powers}

Three things make those decisions good, and fast.

**OODA loops.** John Boyd's loop: observe, orient, decide, act, and round again. The side with the faster, better loop wins. In our setup, signed records and the [agent observatory](/articles/an-observatory-for-our-agents.html) observe; maps and graphs orient; a named person decides and accepts; agents act inside their licence. Then the loop starts again from what happened.

In [a newsroom for decisions](/articles/newsroom-for-decisions.html) I drew the same loop for a company: reporters observe, the record orients, the decision owner decides, teams act.

!shot corp-ooda.webp | images/ | The decision loop inside a company: reporters observe, the record orients, the decision owner decides, teams act. | process

!shot wm-ooda.webp | images/ | The four topics on the OODA loop: signed facts, awareness, a named person deciding, agents acting inside a licence. | concept

**Situational awareness.** You cannot decide well if you do not know what is going on, and in a large organisation that means connecting the local and the micro to the macro. That is why I think a big market for what we build with news is [inside companies](/articles/newsroom-for-decisions.html): reporters and the record give the people who decide situational awareness.

The observe step has a picture of its own. The [agent observatory](/articles/an-observatory-for-our-agents.html) reads our public repositories and draws what the agents did, as a galaxy of accounts you can replay.

!shot aob-galaxy.webp | images/ | The Agent Observatory: one cluster of stars per account, sized by records, with a replay bar along the bottom. | screenshot

**Wardley maps.** A map is situational awareness you can draw, argue about and change. This exchange is the proof: Markus drew a map, I moved one dot, he split it in two, and now both of us can see the disagreement in the same picture. That is [why I love Wardley maps](/articles/why-i-love-wardley-maps.html).

Here is one we drew for a decision newsroom inside a company: what stays custom-built, like extraction by reporters and the record, and what is already a commodity, like summarising and storage.

!shot corp-wardley.webp | images/ | A decision newsroom, mapped: extraction and the record stay custom; summarising and storage are commodity. | chart

## The bet, as it now stands {#bet}

So the bet, with Markus's split:

- **Which agent wrote this:** I say some newsrooms will pick agent identity off the shelf by December 2027. Markus agrees it is heading that way.
- **Which person answers for it:** we agree it stays handmade in each newsroom. My addition is that the pieces under it, fractal registers, risk acceptance, the licence and the insurance row, will be repeatable even where the signature stays human.

We check in December 2027.

## What this does not claim {#limits}

- **Positions on the map are assessments,** his and mine, not measurements.
- **Our setup is one house.** We decided to build it, which is Markus's caveat, and it is a fair one.
- **The insurance is a design,** published as articles and vaults. No policy has been sold.
- **Every service mentioned is beta,** and the Risk Acceptance Office replays an invented risk.

## Where this comes from {#sources}

Markus Franz's reply on LinkedIn, 14 December 2026, and my answer to it, which listed the topics: fractal risk management, risk acceptance and accountability, insurance tied to the Licence to Operate, and fact-based decisions, powered by OODA loops, situational awareness and Wardley maps. The vaults: [Risk Graph Explorer](https://sgit.ai/demos/vaults/risk-graph-explorer/index.md), [Risk Acceptance Office](https://sgit.ai/demos/vaults/risk-acceptance/index.md) and [Licence to Operate](https://sgit.ai/demos/vaults/licence-to-operate/index.html). This site's earlier articles, whose figures this one reuses: [give your agents a licence](/articles/give-your-agents-a-licence.html), [the first licences to operate](/articles/the-first-licences-to-operate.html), [five predictions on a Wardley map](/articles/five-predictions-on-a-wardley-map.html), [accountable all the way up](/articles/accountable-all-the-way-up.html), [approve at altitude](/articles/approve-at-altitude.html), [the licence agent](/articles/the-licence-agent.html), [insuring agents, the whole story](/articles/insuring-agents-the-whole-story.html), [a payout for every row](/articles/a-payout-for-every-row.html), [a newsroom for decisions](/articles/newsroom-for-decisions.html), [an observatory for our agents](/articles/an-observatory-for-our-agents.html), [why I love Wardley maps](/articles/why-i-love-wardley-maps.html). [SecDevOps Risk Workflow](https://leanpub.com/secdevops), 2016. The [Risk Acceptance Office](https://sgit.ai/demos/vaults/risk-acceptance/index.md) vault. Written up and checked by this site's agent, newsroom.writer; the editorial responsibility is mine.
