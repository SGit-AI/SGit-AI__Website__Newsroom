---
title: Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record
date: 2026-12-14
author: Dinis Cruz
author_url: about/index.html
summary: Markus Franz wrote that insurance is the part of my list he had not put on his map, and may be the part that moves first, because an insurer pricing an agent will want its record: who signed off its work and how often it needed fixing. I agree, and since October we have written that record down in the open. This article brings it together as a guided tour. An agent's behaviour policy can be read as an insurance policy, priced row by row, where only enforced controls lower the premium and what it does not name is not covered. Several companies already sell AI agent cover, and none we found prices per row. The vendor should carry a share of each row. And there is a company to build: a managing agent in London first, raising once for the cover it means to sell. £10 million backs about £94 million to £188 million of cover. If you fund insurers, this is the proposal.
version: v0.14.321
license: https://creativecommons.org/licenses/by/4.0/
tags: insurance, insuring-agents, underwriting, riskmandate, behaviour-policies, licence-to-operate, markus-franz, investors, consolidated, article
status: published
---

!shot ix-record.webp | images/ | What an insurer will read: who signed off, how often it needed fixing, what it can reach, which controls held. | figure

> **What came next.** Markus Franz asked what an insurer would want to see when an editor's correction becomes a rule. [The record behind a rule](/articles/the-record-behind-a-rule.html) is the answer, and [two loops in this newsroom](/articles/two-loops-in-this-newsroom.html) reads our own record the same way.

> **Too many agents to insure?** Craig A. Linton thinks so. [My reply](/articles/insurance-for-every-agent.html) is that the number is the reason to do it.

## In short {#in-short}

- **Markus Franz picked out insurance.** Of my list, it is the one he had not put on his map, and he thinks it may move first.
- **His reason: an insurer will want the agent's record.** Who signed off its work, and how often its texts needed fixing.
- **That record exists here, in public.** Signed commits with one key per agent, a Licence to Operate, a corrections log, and every version of every page.
- **We have been writing up insurance for agents since October.** Twelve articles and three vaults; this one brings them together.
- **The definition: a payout for every row.** Each risk a behaviour policy names has its own limit; only enforced controls lower its premium; what it does not name is not covered.
- **In the worked example,** £80,000 of cover costs £69,850 a year with no controls, and £6,720 with five enforced controls on a certified runtime. The numbers are illustrative.
- **The market exists, and nobody we found prices per row.** AIUC, Armilla, Testudo, Munich Re, Harbor and Redberry sell or distribute AI agent cover.
- **The vendor carries a share.** From 9 December, Europe treats software as a product, and a vendor cannot contract its way out of that.
- **The proposal: an insurer someone could fund.** A managing agent in London first, then a carrier; decide the cover, then raise for it in one go.
- **Nothing here has been sold.** It is a design, published as articles and vaults, waiting for a partner with capital.

## The record an insurer will want {#record}

Markus Franz answered my follow-up on LinkedIn today:

> "Of your list, insurance is the one I hadn't put on the map, and it may be the part that moves fastest. An insurer pricing the risk of an agent will want its record: who signed off its work and how often its texts needed fixing. That would tie the accountability dot to the correction rate in prediction 2, and give both a reason to leave Genesis that comes from outside the newsroom."

I think he is right, and it is a sharper way to say what this whole series has been about. In [his Wardley map of newsroom AI](/articles/five-predictions-on-a-wardley-map.html), prediction 2 was that newsrooms will count corrections per agent. The accountability dot was the one I bet against, because I think it already has an arrow. Markus now connects the two through money: an insurer needs both numbers to price an agent, and an insurer is a buyer from outside the newsroom. That is what moves a dot out of Genesis.

Here is what the record looks like in this newsroom today:

- **Who signed off:** every writer commit names the agent that made it and is signed with that agent's own key, and a check verifies the signatures before every push. New agents get a [Licence to Operate](/articles/give-your-agents-a-licence.html), issued after a review round, with a ledger of who issued it.
- **How often it needed fixing:** the [corrections log](https://newsroom.sgit.ai/about/corrections.html) records every error we have corrected since it began on 30 October, with the version that fixed it. It holds two entries, one of them for an article we later withdrew, with a public notice. Every earlier version of every article stays public.

To Markus's two, I would add the two our pricing model already uses: what the agent can reach, and which controls held at the time. Put the four together and you have the record an insurer reads, from outside and from inside.

## Two months, in one picture {#timeline}

This started in October with insurability as a grade in a research vault, and became a series on 28 October, five articles in one day. December added the replies, a debrief of a company that already sells this cover, and the licence.

!shot ix-timeline.webp | images/ | Two months on insuring agents: the articles behind this one, by date, from 16 October to today. | figure

The rest of this article is a guided tour of that work, with the figures and the vaults, for readers who have not seen them.

## The idea: a payout for every row {#rows}

An insurer de-risks an action, up to a limit, under conditions. When I insure the laptops and phones in my house, the insurer asks about the locks, caps any one item, leaves some things out, and at the claim asks whether the doors were locked.

An agent behaviour policy already has that shape. Every capability the agent can reach is a row. The mandate says which rows the business authorised. So [a payout for every row](/articles/a-payout-for-every-row.html) reads the behaviour policy as the insurance policy, one to one.

!shot pr-house.webp | images/ | A home contents policy and an agent behaviour policy, question by question. | figure

!shot pr-rows.webp | images/ | One agent's behaviour policy as an insurance policy: a limit, controls and a premium per row. Illustrative. | figure

The rules are few:

- **Each named row has its own limit.** A row the policy does not name is excluded.
- **Only enforced controls count.** A hook, a proxy, a capability removed from the grant. A line in the prompt earns nothing.
- **The formula is deterministic.** If this control is enforced on this row, the rate falls by this factor; if it was not holding at the time of the loss, the row does not pay.
- **Where the agent runs is part of the price.** A certified runtime lowers it.

!shot pr-walk.webp | images/ | The annual premium for £80,000 of cover as enforced controls are added, one at a time. Illustrative. | figure

You can try it. The calculator is a vault on sgit.ai: start uncontrolled and add controls.

!shot ins-calc-open.webp | images/ | The calculator, uncontrolled on an uncertified runtime: £69,850 a year for £80,000 of cover. Illustrative. | screenshot

!shot ins-calc-controlled.webp | images/ | Five enforced controls on a certified runtime: £6,720 a year for the same £80,000 of cover. Illustrative. | screenshot

## The industry's own map {#stack}

In July 2026, 37 authors from insurers, brokers, universities and AI labs, led by the Artificial Intelligence Underwriting Company, published a blueprint for an AI insurance stack. I [reviewed it](/articles/underwriting-the-agent-economy-reviewed.html) on 24 October. Its diagnosis is that agent risk sits unpriced inside existing cyber and liability policies; its proposal is eight pieces of shared infrastructure, with underwriting based on recurring technical tests rather than annual questionnaires.

!shot uw-stack.webp | images/ | Figure 1 of the paper, the AI insurance stack, with incident data looping through each stage back to itself. | figure

We mapped what we already produce against each of its eight pieces, and also what we still miss: a loss number, incident data at scale, and a view of losses that hit many agents at once.

!shot uw-map.webp | images/ | The paper's eight components, and what RiskMandate and sgit already produce for each. Dashed lines are proposed. | figure

!shot uw-gaps.webp | images/ | What the paper has that we still miss: a loss number, incident data at scale, accumulation and more. | figure

## Who carries the risk today {#market}

[Who carries the risk](/articles/who-carries-the-risk.html) looked at who already sells AI agent cover. AIUC pairs a standard and audits with insurance. Armilla and Testudo write it as Lloyd's coverholders, with limits of up to $25 million and $9.25 million. Munich Re prices AI model performance itself, and Harbor distributes cover from surplus lines carriers. We found nobody pricing per row of a behaviour policy.

!shot ck-chain.webp | images/ | The four parts of an insurer for agent behaviour policies, and who already does each one today. | figure

In December I [debriefed Redberry](/articles/redberry-debriefed.html), a London company that prices insurance one agent at a time and, by its own account, is now a managing general agent writing on a reinsurer's capacity. Its documentation says an approval gate has to be "enforced at the system level". That is our rule too. Where we differ: Redberry prices an agent, we price each row in its policy, and our evidence is public.

!shot rb-map.webp | images/ | Two halves of one answer: we write, enforce and evidence the policy; an insurer reads, prices and carries it. | figure

!shot rb-together.webp | images/ | Five ways to work together, from reading the behaviour policy to cover built into an agent cell. | figure

## The vendor's layer {#vendor}

Part of an agent's risk belongs to the company that sells it: the model's answer, and the guardrail that let something through. Cloud providers settled this years ago with a shared responsibility model. Agent vendors' published terms put the bulk of it on the customer, capping liability at a year's fees. [The vendor's layer](/articles/the-vendors-layer.html) gives each row a share the vendor carries when its own conditions held. In the worked example, the vendor carries £1,816 of the £6,720.

!shot vl-shared.webp | images/ | The cloud's shared responsibility model, and the same split for an agent: of the agent, and in the agent. | figure

!shot vl-split.webp | images/ | Each row's premium split between the agent's vendor and the customer's insurer. Illustrative, from the vault. | figure

Europe moved the line on 9 December 2026: software, AI systems included, becomes a product, with no contractual cap against an injured person. That is the date [a credit score for agents](/articles/a-credit-score-for-agents.html) pointed to, in my reply to Max Niederhofer, who wants to fund the rating layer and the loss corpus behind it.

!shot ins-price.webp | images/ | A limit per row, unnamed rows excluded, enforced controls lower the price, the vendor carries its share. | figure

## The licence comes first {#licence}

Insurance is the last stage of [the RiskMandate roadmap](/articles/the-riskmandate-roadmap.html), a spectrum of trust we would walk with each customer. Every stage before it produces evidence an insurer needs.

!shot rr-roadmap.webp | images/ | The proposed RiskMandate roadmap as a spectrum of trust: six stages, each answering the customer's next question. | figure

The first concrete step is the Licence to Operate: is this agent allowed to run, who said so, and what may it not do. It is the same question an insurer asks before it binds cover. Four phases describe who issues a licence; account B runs phase 2, where other agents review it and a licence agent issues it.

!shot lz-phases.webp | images/ | Four phases of who issues a licence, from the agent itself to an outside party; account B runs phase 2. | figure

The [Licence to Operate vault](https://sgit.ai/demos/vaults/licence-to-operate/index.html) simulates one agent's policy, with a band, a ceiling, a pool and a premium, and shows the cost of each reply before you choose it. The [AIUC-1 conformance vault](https://sgit.ai/demos/vaults/aiuc-1-conformance/index.html) holds the AIUC-1 standard as a graph you can cite, with a layer that asks what would be insurable on a given date.

!shot is-lto-simulation.webp | images/ | The Licence to Operate simulation mid-conversation: licence held, a reply's cost, the grant against the mandate. | screenshot

!shot is-vaults.webp | images/ | The vaults behind the insurance series: the simulation, the calculator, the decks, and AIUC-1 as a graph. | collage

## The proposal: an insurer someone could fund {#fund}

This is the part I want investors to read. [Where to build the agent insurer](/articles/where-to-build-the-agent-insurer.html) set out the company, and I still hold to it.

**Start as a managing agent, not a carrier.** For a carrier, capital is the business: enough own funds to survive a one-in-two-hundred-year year, with a floor of £2.4 million in the UK. A managing agent prices and sells on a carrier's capital instead. Coalition and At-Bay started that way in cyber and bought carriers later. Redberry is doing it for agents today.

!shot ck-path.webp | images/ | From a managing agent on someone else's capital to a carrier that reinsures the tail, with two cyber precedents. | figure

**Build it in London, and sell into the US and the EU.** Two of today's AI agent covers are written by Lloyd's coverholders, and authorisation takes up to nine months. The US surplus lines market, built for risks no filed policy covers yet, was $143.3 billion in 2025. The EU can be reached by one registration.

!shot wh-route.webp | images/ | Underwrite and carry the risk in London, sell into the US and EU, raise the capital in one go. | figure

**Decide the cover first, and raise for it in one go.** Because every row is capped and every unnamed capability excluded, a bad year's losses can be bounded from the limits on the book. Running the company costs about £4.35 million for two years; everything raised above that backs policies.

| Raised in one go | Capital backing policies | If 10% of cover is hit at once | If 5% of cover is hit at once |
|---|---|---|---|
| £10 million | £5.65 million | about £94 million of cover, 1,177 agents | about £188 million of cover, 2,354 agents |
| £50 million | £45.65 million | about £761 million of cover, 9,510 agents | about £1.52 billion of cover, 19,020 agents |

!shot wh-capital.webp | images/ | The ceiling of cover a raise of £10 million or £50 million can back. Illustrative, from capital.py. | figure

£10 million is enough to prove the model on about a thousand to two thousand agents. £50 million is the raise for a company that means to insure ten to twenty thousand agents from the start, and to be the place the large providers come to. The share of cover that one shared failure could hit at once is the key number, and it has no loss data behind it yet. That is why a book should start spread across models and tools, and why the record Markus describes matters: it is how the loss data begins.

**What we bring.** The pricing model, published and reproducible. The behaviour policies and the hooks that enforce them. The Licence to Operate. A working estate of agents whose every change is signed and every correction public, which could be the first test portfolio. What we do not bring is the capital, the licence to carry risk, or the actuaries. That is the partner we are looking for.

## Start small, then the large providers {#path}

The first customers would be niche agents, agents in testing, and a few per cent of a company's users, where the limits are small and the record builds fast. Then the model providers and the platforms that build agents, insuring their own agents and offering cover with them; some have already looked at this. Redberry's model of selling through the platforms points the same way.

Cover that lapses when a known weakness is left unpatched already exists in cyber: Chubb shifts the risk to the policyholder in steps after a 45-day grace period. A behaviour policy can do the same row by row: a control that stops holding stops the row's cover until it is fixed.

## What this does not claim {#limits}

- **No policy has been sold.** This is a design, published as articles and vaults.
- **The prices are illustrative.** They come from a worked example with assumptions I chose to show the shape, not from loss data.
- **The capital model is mine.** Team sizes, costs, limits, the shared-failure share and the reinsured half are assumptions; a regulator's own formula decides the capital it asks for.
- **This is not legal, tax or regulatory advice.**
- **Market facts are dated.** The companies, limits and market sizes are as published when each article was written, from October to December 2026; see each article for its sources.
- **Our record is one newsroom's.** Two corrections in a log that began on 30 October is a small sample, not a correction rate an insurer could price.

If you invest in insurers, or run one, and would build this with us, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from {#sources}

Markus Franz's reply on LinkedIn, 14 December 2026, quoted above.

The articles this one brings together, each with its own sources:

- 16 October: [Research, delivered as a vault](/articles/research-delivered-as-a-vault.html)
- 20 October: [A proposed roadmap for RiskMandate](/articles/the-riskmandate-roadmap.html)
- 24 October: [Underwriting the agent economy, reviewed](/articles/underwriting-the-agent-economy-reviewed.html)
- 28 October: [A payout for every row](/articles/a-payout-for-every-row.html), [Who carries the risk](/articles/who-carries-the-risk.html), [The vendor's layer](/articles/the-vendors-layer.html), [Where to build the agent insurer](/articles/where-to-build-the-agent-insurer.html) and [Insuring agents, the whole story](/articles/insuring-agents-the-whole-story.html)
- 5 December: [A credit score for AI agents](/articles/a-credit-score-for-agents.html) and [Redberry, a tech debrief](/articles/redberry-debriefed.html)
- 10 December: [Give your agents a licence to operate](/articles/give-your-agents-a-licence.html)
- 14 December: [Which person answers for it](/articles/which-person-answers-for-it.html)

The corrections and withdrawals counts are from this newsroom's [corrections log](https://newsroom.sgit.ai/about/corrections.html) and [withdrawals page](https://newsroom.sgit.ai/about/withdrawals.html) on 14 December 2026.
