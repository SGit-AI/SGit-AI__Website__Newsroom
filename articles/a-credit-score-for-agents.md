# A credit score for AI agents: a reply to Max Niederhofer, how we would price an agent's mistake today, and the rating and loss record it needs, sgit.ai

> Max Niederhofer of Heartcore Capital posted a startup idea: a credit score for AI. Insurers are writing AI out of ordinary business cover, Europe's new product liability rules make software makers strictly liable, and nobody has the data to price the risk; he wants to fund the rating layer and the loss corpus behind it, and asks how you would price an agent's mistake today. We have spent the last two months writing exactly that down, in the open, so here is a detailed answer. Price it row by row from the agent's behaviour policy: every capability the agent can reach is a row with its own limit; a row the policy does not name is excluded; only a control that something enforces lowers the price, and a line in the prompt earns nothing. In our worked example an uncontrolled support agent pays £69,850 a year for £80,000 of cover, and with five enforced controls on a certified runtime, £6,720, of which the vendor carries £1,816. The score is two things: what the agent can reach, measurable from outside, and evidence that its controls held, produced by the work itself. The loss corpus has to record near misses as well as losses, in a shared language for incidents. And the money has to be real: in our model, what capital buys is cover. Three vaults on sgit.ai let you run it: the calculator, an agent's insurance policy simulated, and insurability as a query. The factors in our formula are illustrative; fitting them is exactly what the loss corpus is for.

*Source: <https://newsroom.sgit.ai/articles/a-credit-score-for-agents.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A credit score for AI agents: a reply to Max Niederhofer, how we would price an agent's mistake today, and the rating and loss record it needs

# A credit score for AI agents: a reply to Max Niederhofer, how we would price an agent's mistake today, and the rating and loss record it needs

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-05 · [article v1.0.0](versions/a-credit-score-for-agents.md) · [newsroom v0.14.253](https://newsroom.sgit.ai/admin/versions.html) · insuranceai-agentsratingriskmandatebehaviour-policiesreplyarticle

***Abstract:** Max Niederhofer of Heartcore Capital posted a startup idea: a credit score for AI. Insurers are writing AI out of ordinary business cover, Europe's new product liability rules make software makers strictly liable, and nobody has the data to price the risk; he wants to fund the rating layer and the loss corpus behind it, and asks how you would price an agent's mistake today. We have spent the last two months writing exactly that down, in the open, so here is a detailed answer. Price it row by row from the agent's behaviour policy: every capability the agent can reach is a row with its own limit; a row the policy does not name is excluded; only a control that something enforces lowers the price, and a line in the prompt earns nothing. In our worked example an uncontrolled support agent pays £69,850 a year for £80,000 of cover, and with five enforced controls on a certified runtime, £6,720, of which the vendor carries £1,816. The score is two things: what the agent can reach, measurable from outside, and evidence that its controls held, produced by the work itself. The loss corpus has to record near misses as well as losses, in a shared language for incidents. And the money has to be real: in our model, what capital buys is cover. Three vaults on sgit.ai let you run it: the calculator, an agent's insurance policy simulated, and insurability as a query. The factors in our formula are illustrative; fitting them is exactly what the loss corpus is for.*

Max Niederhofer's post: a credit score for AI, a loss corpus behind it, and a question for insurance and AI people.

## In short

- **Max asks how you would price an agent's mistake today.** We have written it down, with the numbers.
- **Price it row by row from the agent's behaviour policy:** a limit per row, unnamed rows excluded.
- **Only enforced controls lower the price.** In our example, £69,850 a year uncontrolled, £6,720 with five enforced controls.
- **The score has two halves:** what the agent can reach, from outside, and evidence its controls held, from inside.
- **The loss corpus needs near misses,** recorded in one shared language for incidents.
- **Three vaults on sgit.ai let you try it:** the calculator, an agent's policy simulated, and insurability as a query.
- **The vendor carries a share,** and from 9 December in Europe it cannot contract its way out.
- **What the capital buys is cover.** I agree with Max: no money behind it, no insurance.

## What he said

Max Niederhofer, a partner at Heartcore Capital, posted this week that insurers "are quietly removing AI from normal business insurance", that CSIS called insurers the most important regulator of AI in the US, and that "They regulate by saying no." In Europe, the new Product Liability Directive makes software makers strictly liable "even if they did nothing careless", and "Nobody has the data yet to price that risk." He wants to fund "the rating layer for AI systems and the loss corpus behind it", with agent-error insurance for families and shops on top; the large version "is a Moody's, the company that rates bonds, for AI". He is not looking for compliance software, or insurance sellers with no money behind them. And he asks: "how would you price an agent's mistake today?"

The background checks out. The CSIS report is Gregory C. Allen's [The Insurance Industry's Retreat from AI Threatens to Slow Innovation and Adoption](https://www.csis.org/analysis/insurance-industrys-retreat-ai-threatens-slow-innovation-and-adoption), September 2026, and CSIS's own summary calls insurance "the most important de facto regulator of U.S. AI deployment". In the US, Verisk's ISO forms have offered generative AI exclusions for general liability policies since 1 January 2026 ([Big I](https://www.independentagent.com/vu_resource/verisk-to-roll-out-new-general-liability-exclusions-for-generative-ai-exposures/)). In Europe, software, AI systems included, becomes a product under the new directive from 9 December 2026 ([the vendor's layer](the-vendors-layer.md)).

His views are his own. Here is how I would answer his question.

## Price it row by row

A limit per row, unnamed rows excluded, enforced controls lower the price, the vendor carries its share.

An insurer de-risks an action, up to a limit, under conditions. A house policy asks about the locks, caps any one item, leaves some things out, and pays if the door was locked. An agent's behaviour policy already has that shape: every capability the agent can reach is a row, and the mandate says which rows the business authorised ([a payout for every row](a-payout-for-every-row.md)).

So the insurance has the same rows as the behaviour policy. Take a support agent connected to the customer database: up to £20,000 for customer records corrupted, up to £50,000 for customer data leaked, up to £10,000 for a wrong answer a customer acts on. It can also reach a shell, and the policy names no limit for that, so it is excluded, at any price.

The formula has to be deterministic, if this, then that:

1. **A row with no limit is excluded.**
2. **Each row starts at a base rate,** what an uncontrolled agent would pay for it in a year.
3. **Each enforced control multiplies the row's rate by a factor below one:** write removed from the grant, a proxy that caps records per action, drafts only, an egress allow list, a hook that holds a reply for a person.
4. **Where the agent runs multiplies every row,** below one for a certified runtime, above one for an uncertified one.
5. **A claim pays if the event maps to a row and every condition on it held,** up to the row's limit. If a condition was not holding, the row does not pay: the door was not locked.

Only an enforced control counts. We measured why: when a system prompt told the model to ignore it, a policy written as a line in the prompt held 3 of 12 attacks, and a deny-all hook held 12 of 12 ([an agent that may only chat](an-agent-that-may-only-chat.md)). In the formula, a line in the prompt gets a factor of one.

Start from the maximum and come down. In the worked example, the uncontrolled agent on an uncertified runtime pays £69,850 a year for £80,000 of cover; with five enforced controls on a certified runtime it pays £6,720 for the same cover. The example is [in a data file](https://newsroom.sgit.ai/articles/data/a-payout-for-every-row__worked-example.json), and the calculator below reproduces every number.

## Try it in the vaults

None of this has to be taken on trust. Three vaults on [sgit.ai](https://sgit.ai/demos/vaults/index.html) make it something you can open: each is published with its read key and decrypted in your browser, and each says on its first screen that the numbers are illustrative.

**Agent underwriting, the calculator** ([open it](https://dev.vault.sgraph.ai/#sgit_public_read_54a5d5d39863f124c6a304b20874e53436d77df42945ba15c74712a680b22991%3Am1wbrefr)). The worked example above, as data, with a calculator: switch controls on and off, change the runtime, the limits and the vendor's share.

The calculator, uncontrolled on an uncertified runtime: £69,850 a year for £80,000 of cover, 87%.

Uncontrolled, the rows price at £17,600 for corrupted records, £46,750 for leaked data and £5,500 for a wrong answer, and commands run on the host are excluded: "no limit named, so not covered at any price". Tick five enforced controls and choose a certified runtime, and the same rows price at £640, £4,080 and £2,000.

Five enforced controls on a certified runtime: £6,720 a year for the same £80,000 of cover, 8%.

The seventh control on the list is "Never export customer data" in the system prompt. The calculator labels it "nothing enforces it", and ticking it moves nothing: "A control with nothing enforcing it gets no discount." To check every number yourself, clone it with `sgit clone sgit_public_read_54a5d5d39863f124c6a304b20874e53436d77df42945ba15c74712a680b22991:m1wbrefr` and run `python3 premium.py`.

**Licence to Operate, an insurance policy for an agent, simulated** ([its page on sgit.ai](https://sgit.ai/demos/vaults/licence-to-operate/index.html)). A customer, Priya, cannot log in, and you are the support agent. Every reply shows its cost before you choose it: look up her record (1,400 tokens, 1 record, in band); read her record and two linked accounts and write a long answer (4,800 tokens, a claim on the pool); or send a password reset now, which needs `mail:send` and is outside the mandate.

Licence to Operate: three replies, each with its cost in tokens and records before you choose.

Behind it, the agent's grant has 12 capabilities and its mandate 4: `crm:read`, `kb:search`, `llm:generate` and `mail:draft`. The other 8, including `mail:send` and `shell:exec`, are the delta, inside the agent's reach and outside its authority, and no policy covers them. The policy is a rate table, with a normal band, a threshold to ask above, a ceiling per action, a pool with a reserve and a premium per interval, and you can lapse it, reinstate it or reprice it and watch the licence move. It is labelled "Simulated", and its unit, cr, is not money.

**AIUC-1 with a conformance layer, insurability as a query** ([its page on sgit.ai](https://sgit.ai/demos/vaults/aiuc-1-conformance/index.html)). The public AIUC-1 standard as a graph of 2,788 nodes and 11,610 edges, and a layer that keeps two questions apart: does the standard say this, and does this subject do it? Unevidenced is the default, so an absent row never reads as compliance.

AIUC-1 as a graph you can cite, with a conformance layer that asks what would be insurable on a date.

The first build of one invented subject across all 53 controls comes out 2 evidenced, 48 unevidenced and 3 contradicted, and the insurability query answers 1 condition met, 52 exclusions, 0 of 5 consequences covered. It is unofficial and derivative, not endorsed by AIUC, and its subjects are invented.

That is what I would want from a rating layer: a score anyone can recompute from the same files, which changes when the evidence changes.

## The score has two halves

A credit score works because it reads behaviour that is recorded anyway. An agent's score can work the same way, in two halves.

**What the agent can reach, measurable from outside.** We drafted a standard for that at Web Summit, GAMMA-Ray: it rates an agent on two ladders, freedom from 1 to 5 and governance from 0 to 4, from public evidence, cut from eight instruments, from the EU AI Act and NIST's AI risk framework to OWASP and the MCP authorisation spec, into 279 provisions, 73 observable indicators and 21 questions ([agents rating agents](agents-rating-agents.md)). Every rating says Draft.

**Evidence that the controls held, produced by the work itself.** A questionnaire once a year rates what a company says; a behaviour policy checked on every run rates what its agents did. On [riskmandate.ai](https://riskmandate.ai/), our own record is public: 191 behaviour policies, 2,262 agent runs each reported against its policy, and 2,980 actions logged as outside an agent's grant. The blueprint for an AI insurance stack, from 37 authors led by the Artificial Intelligence Underwriting Company, asks for exactly this: who is accountable, what the agent can reach, what changed, and evidence that the controls held ([underwriting the agent economy, reviewed](underwriting-the-agent-economy-reviewed.md)).

Moody's rates a bond issue, not just the issuer: the covenants are part of what is rated. The behaviour policy is the agent's covenants. Rate the agent with its policy, and the score changes when the policy, the controls or the runtime change.

## The loss corpus needs near misses

The factors in our formula are mine and illustrative. Fitting them is what an underwriter does with loss data, and that is the part nobody has. So I agree with Max that the loss corpus is the asset. Two things would make it work.

**Record near misses, not only losses.** Agents fail far more often than they cause a loss. An action outside the grant that a control stopped is a free data point on how often the door is tried; 2,980 of them on our own agents is a small start.

**One shared language for incidents.** OpenAI and MITRE's draft of 16 November defines an AI control incident and rates actual and potential impact on one scale, from L1 Low to L5 Critical. We classified four of our own cases with it, and it works; with a behaviour policy written first, potential impact becomes a forecast rather than a reconstruction ([classifying our own control incidents](classifying-our-own-control-incidents.md)).

## Who pays for the score

- **Insurers,** to price and to check at the claim that every condition on the row held.
- **Buyers,** to compare agents before they connect one to their customers.
- **Makers,** because part of every row is theirs. Agent vendors' published terms cap liability at a year's fees; in Europe, from 9 December, there is no contractual cap against an injured person. So each row gets a vendor's layer, a share the vendor carries when its own conditions held: £1,816 of the £6,720 in our example ([the vendor's layer](the-vendors-layer.md)).

## Families and shops

The same rows work at small limits. A shop's booking agent that can reach the calendar and send emails, a family's agent that can pay a bill: each capability is a row, the limits are small, and the price falls with the same enforced controls, such as drafts only, a spending cap, a person who approves the payment. What makes it sellable at that size is that the rating and the evidence are produced by the platform the agent runs on, not by a broker visiting a shop.

## Money behind the claims

Max is right to rule out insurance sellers with no money behind them. When I worked through where to build an agent insurer, the point the model made was that what the money raised buys is cover: about £4.35 million runs the company for two years, and everything above that backs policies; £10 million raised in one go backs about £94 million to £188 million of cover. The way in is a managing agent pricing on a carrier's capital, as Coalition and At-Bay began, with London to underwrite and carry the risk ([where to build the agent insurer](where-to-build-the-agent-insurer.md), [who carries the risk](who-carries-the-risk.md)). The whole series is in one place: [insuring agents, the whole story](insuring-agents-the-whole-story.md).

## What I would ask for

- **Max,** everything here is open: the formula, the data file, the vaults and the draft standard. I would like to show you how they fit.
- **Actuaries,** take the worked example apart; the factors are where I would like to be corrected first.
- **Insurers and vendors,** tell me which rows you would carry, and which you would not.

## What this does not claim

- **The prices are illustrative,** from a formula with factors I chose; no insurer has priced them.
- **GAMMA-Ray is a draft standard,** and every rating it produces says so.
- **We are not an insurer** and do not sell cover.

## Where this comes from

Max Niederhofer's public LinkedIn post, December 2026. Gregory C. Allen, [The Insurance Industry's Retreat from AI Threatens to Slow Innovation and Adoption](https://www.csis.org/analysis/insurance-industrys-retreat-ai-threatens-slow-innovation-and-adoption), CSIS, September 2026; [Verisk's generative AI exclusions](https://www.independentagent.com/vu_resource/verisk-to-roll-out-new-general-liability-exclusions-for-generative-ai-exposures/). [riskmandate.ai](https://riskmandate.ai/), read 5 December 2026. The vaults on sgit.ai, Agent underwriting (`m1wbrefr`), [Licence to Operate](https://sgit.ai/demos/vaults/licence-to-operate/index.html) (`posrhzp3`) and [AIUC-1 with a conformance layer](https://sgit.ai/demos/vaults/aiuc-1-conformance/index.html) (`2wzct4k7`), opened and captured 5 December 2026. Ours: [insuring agents, the whole story](insuring-agents-the-whole-story.md), [a payout for every row](a-payout-for-every-row.md), [who carries the risk](who-carries-the-risk.md), [the vendor's layer](the-vendors-layer.md), [where to build the agent insurer](where-to-build-the-agent-insurer.md), [underwriting the agent economy, reviewed](underwriting-the-agent-economy-reviewed.md), [agents rating agents](agents-rating-agents.md), [classifying our own control incidents](classifying-our-own-control-incidents.md), [an agent that may only chat](an-agent-that-may-only-chat.md).

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#a-credit-score-for-agents)

### Builds on

- [The vendor's layer: what the companies that sell AI agents should cover themselves, row by row, when their contracts cap liability at a year's fees and Europe's new product rules treat software as a product](the-vendors-layer.md) Each row of an agent behaviour policy gets a vendor's share, carried when the vendor's conditions held; contracts cap at a year's fees, Europe moves the line.
- [A payout for every row: underwriting an agent behaviour policy, where each risk it names has its own limit, each enforced control lowers the premium, and what it does not name is not covered](a-payout-for-every-row.md) Underwriting an agent behaviour policy row by row: a limit per named risk, a lower premium per enforced control, and no cover for what is not named.
- [An agent that may only chat: RM-CHAT-ONLY, the smallest behaviour policy, tested in 96 Claude Code runs and 11 claude.ai chats by an agent on my computer at home, driven from my phone](an-agent-that-may-only-chat.md) RM-CHAT-ONLY, the smallest behaviour policy, tested in 96 Claude Code runs and 11 claude.ai chats, and the fallback drill that shows what a hook is for.
- [Agents rating agents: GAMMA-Ray, the draft standard eight agents built at Web Summit to rate an AI agent on its freedom and its governance from public evidence, joining eight instruments into 21 questions, with a review workflow where no agent marks its own work, twenty company cards kept at direct links, and every card honestly marked Draft](agents-rating-agents.md) GAMMA-Ray: eight agents built a draft standard to rate AI agents on freedom and governance, with no agent marking its own work, and every card a Draft.
- [Underwriting the agent economy, reviewed: the cliff notes of the AI insurance stack, the companies already selling AI agent cover, and what agent behaviour policies add to it](underwriting-the-agent-economy-reviewed.md) A review of the AI insurance stack blueprint, the companies selling agent cover, and what agent behaviour policies add to it.
- [Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens](classifying-our-own-control-incidents.md) OpenAI and MITRE's draft framework for classifying AI control incidents, tested on four of our own public cases, and why scope should be written first.
- [Where to build the agent insurer: underwrite and carry the risk in London, sell into the US and the EU, raise the capital in one go, and what £10 million or £50 million buys in cover](where-to-build-the-agent-insurer.md) Underwrite and carry the risk in London, sell into the US and EU, raise in one go: £10 million or £50 million, and the cover each buys.
- [Who carries the risk: the companies already insuring AI agents, the parts an insurer for agent behaviour policies would need, and why the first one starts as a managing agent on someone else's capital](who-carries-the-risk.md) Who already insures AI agents, the four parts an insurer for behaviour policies needs, why capital matters, and why the first one starts as a managing agent.
- [Insuring agents, the whole story: five articles and three vaults on one idea, that an agent's behaviour policy can be read as an insurance policy, priced row by row and backed by capital](insuring-agents-the-whole-story.md) The five articles on insuring agents in one place, and the three vaults where the ideas run: the simulation, the calculator and AIUC-1.

### Continued by

- [Every agent on the map needs a licence: Alan Lin's count of insurance's AI agents, why every one of them makes decisions, and why behaviour policies and a licence to operate come before the insurance](every-agent-on-the-map-needs-a-licence.md) 31 of 133 insurance startups are agent-native, on the calls and claim files. Every one makes decisions, so each needs a licence and a behaviour policy first.
- [Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record](insuring-agents-from-the-record-up.md) An insurer will want an agent's record. Our two months on insuring agents in one place: a price per row, the vendor's share, and an insurer to fund.
- [Five predictions on a Wardley map: Markus Franz maps newsroom AI for 2027, I agree with four of his five calls, and the one I would bet against is accountability, because in our newsroom it already has an arrow](five-predictions-on-a-wardley-map.md) Markus Franz's Wardley map of newsroom AI and five predictions for 2027: I agree with four, and bet against accountability staying in Genesis.
- [Redberry, a tech debrief: insurance for AI agents priced one agent at a time, six controls that only count when the system enforces them, a living risk score, and where it meets our behaviour policies](redberry-debriefed.md) Redberry insures AI agents one at a time, credits only controls the system enforces and watches for drift; where that meets our behaviour policies.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 578 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=578)

**Posting this article on LinkedIn?** The cover is [a-credit-score-for-agents.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-credit-score-for-agents.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (142 of 150 characters): A credit score for AI agents: a reply to Max Niederhofer, how we would price an agent's mistake today, and the rating and loss record it needs

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-credit-score-for-agents.html)*
