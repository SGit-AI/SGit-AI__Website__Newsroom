# Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record, sgit.ai

> Markus Franz wrote that insurance is the part of my list he had not put on his map, and may be the part that moves first, because an insurer pricing an agent will want its record: who signed off its work and how often it needed fixing. I agree, and since October we have written that record down in the open. This article brings it together as a guided tour. An agent's behaviour policy can be read as an insurance policy, priced row by row, where only enforced controls lower the premium and what it does not name is not covered. Several companies already sell AI agent cover, and none we found prices per row. The vendor should carry a share of each row. And there is a company to build: a managing agent in London first, raising once for the cover it means to sell. £10 million backs about £94 million to £188 million of cover. If you fund insurers, this is the proposal.

*Source: <https://newsroom.sgit.ai/articles/insuring-agents-from-the-record-up.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record

# Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-14 · [article v1.2.0, 3 versions](versions/insuring-agents-from-the-record-up.md) · [newsroom v0.14.321](https://newsroom.sgit.ai/admin/versions.html) · insuranceinsuring-agentsunderwritingriskmandatebehaviour-policieslicence-to-operatemarkus-franzinvestorsconsolidatedarticle

***Abstract:** Markus Franz wrote that insurance is the part of my list he had not put on his map, and may be the part that moves first, because an insurer pricing an agent will want its record: who signed off its work and how often it needed fixing. I agree, and since October we have written that record down in the open. This article brings it together as a guided tour. An agent's behaviour policy can be read as an insurance policy, priced row by row, where only enforced controls lower the premium and what it does not name is not covered. Several companies already sell AI agent cover, and none we found prices per row. The vendor should carry a share of each row. And there is a company to build: a managing agent in London first, raising once for the cover it means to sell. £10 million backs about £94 million to £188 million of cover. If you fund insurers, this is the proposal.*

What an insurer will read: who signed off, how often it needed fixing, what it can reach, which controls held.

**What came next.** Markus Franz asked what an insurer would want to see when an editor's correction becomes a rule. [The record behind a rule](the-record-behind-a-rule.md) is the answer, and [two loops in this newsroom](two-loops-in-this-newsroom.md) reads our own record the same way.

**Too many agents to insure?** Craig A. Linton thinks so. [My reply](insurance-for-every-agent.md) is that the number is the reason to do it.

## In short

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

## The record an insurer will want

Markus Franz answered my follow-up on LinkedIn today:

"Of your list, insurance is the one I hadn't put on the map, and it may be the part that moves fastest. An insurer pricing the risk of an agent will want its record: who signed off its work and how often its texts needed fixing. That would tie the accountability dot to the correction rate in prediction 2, and give both a reason to leave Genesis that comes from outside the newsroom."

I think he is right, and it is a sharper way to say what this whole series has been about. In [his Wardley map of newsroom AI](five-predictions-on-a-wardley-map.md), prediction 2 was that newsrooms will count corrections per agent. The accountability dot was the one I bet against, because I think it already has an arrow. Markus now connects the two through money: an insurer needs both numbers to price an agent, and an insurer is a buyer from outside the newsroom. That is what moves a dot out of Genesis.

Here is what the record looks like in this newsroom today:

- **Who signed off:** every writer commit names the agent that made it and is signed with that agent's own key, and a check verifies the signatures before every push. New agents get a [Licence to Operate](give-your-agents-a-licence.md), issued after a review round, with a ledger of who issued it.
- **How often it needed fixing:** the [corrections log](https://newsroom.sgit.ai/about/corrections.html) records every error we have corrected since it began on 30 October, with the version that fixed it. It holds two entries, one of them for an article we later withdrew, with a public notice. Every earlier version of every article stays public.

To Markus's two, I would add the two our pricing model already uses: what the agent can reach, and which controls held at the time. Put the four together and you have the record an insurer reads, from outside and from inside.

## Two months, in one picture

This started in October with insurability as a grade in a research vault, and became a series on 28 October, five articles in one day. December added the replies, a debrief of a company that already sells this cover, and the licence.

Two months on insuring agents: the articles behind this one, by date, from 16 October to today.

The rest of this article is a guided tour of that work, with the figures and the vaults, for readers who have not seen them.

## The idea: a payout for every row

An insurer de-risks an action, up to a limit, under conditions. When I insure the laptops and phones in my house, the insurer asks about the locks, caps any one item, leaves some things out, and at the claim asks whether the doors were locked.

An agent behaviour policy already has that shape. Every capability the agent can reach is a row. The mandate says which rows the business authorised. So [a payout for every row](a-payout-for-every-row.md) reads the behaviour policy as the insurance policy, one to one.

A home contents policy and an agent behaviour policy, question by question.One agent's behaviour policy as an insurance policy: a limit, controls and a premium per row. Illustrative.

The rules are few:

- **Each named row has its own limit.** A row the policy does not name is excluded.
- **Only enforced controls count.** A hook, a proxy, a capability removed from the grant. A line in the prompt earns nothing.
- **The formula is deterministic.** If this control is enforced on this row, the rate falls by this factor; if it was not holding at the time of the loss, the row does not pay.
- **Where the agent runs is part of the price.** A certified runtime lowers it.
The annual premium for £80,000 of cover as enforced controls are added, one at a time. Illustrative.

You can try it. The calculator is a vault on sgit.ai: start uncontrolled and add controls.

The calculator, uncontrolled on an uncertified runtime: £69,850 a year for £80,000 of cover. Illustrative.Five enforced controls on a certified runtime: £6,720 a year for the same £80,000 of cover. Illustrative.

## The industry's own map

In July 2026, 37 authors from insurers, brokers, universities and AI labs, led by the Artificial Intelligence Underwriting Company, published a blueprint for an AI insurance stack. I [reviewed it](underwriting-the-agent-economy-reviewed.md) on 24 October. Its diagnosis is that agent risk sits unpriced inside existing cyber and liability policies; its proposal is eight pieces of shared infrastructure, with underwriting based on recurring technical tests rather than annual questionnaires.

Figure 1 of the paper, the AI insurance stack, with incident data looping through each stage back to itself.

We mapped what we already produce against each of its eight pieces, and also what we still miss: a loss number, incident data at scale, and a view of losses that hit many agents at once.

The paper's eight components, and what RiskMandate and sgit already produce for each. Dashed lines are proposed.What the paper has that we still miss: a loss number, incident data at scale, accumulation and more.

## Who carries the risk today

[Who carries the risk](who-carries-the-risk.md) looked at who already sells AI agent cover. AIUC pairs a standard and audits with insurance. Armilla and Testudo write it as Lloyd's coverholders, with limits of up to $25 million and $9.25 million. Munich Re prices AI model performance itself, and Harbor distributes cover from surplus lines carriers. We found nobody pricing per row of a behaviour policy.

The four parts of an insurer for agent behaviour policies, and who already does each one today.

In December I [debriefed Redberry](redberry-debriefed.md), a London company that prices insurance one agent at a time and, by its own account, is now a managing general agent writing on a reinsurer's capacity. Its documentation says an approval gate has to be "enforced at the system level". That is our rule too. Where we differ: Redberry prices an agent, we price each row in its policy, and our evidence is public.

Two halves of one answer: we write, enforce and evidence the policy; an insurer reads, prices and carries it.Five ways to work together, from reading the behaviour policy to cover built into an agent cell.

## The vendor's layer

Part of an agent's risk belongs to the company that sells it: the model's answer, and the guardrail that let something through. Cloud providers settled this years ago with a shared responsibility model. Agent vendors' published terms put the bulk of it on the customer, capping liability at a year's fees. [The vendor's layer](the-vendors-layer.md) gives each row a share the vendor carries when its own conditions held. In the worked example, the vendor carries £1,816 of the £6,720.

The cloud's shared responsibility model, and the same split for an agent: of the agent, and in the agent.Each row's premium split between the agent's vendor and the customer's insurer. Illustrative, from the vault.

Europe moved the line on 9 December 2026: software, AI systems included, becomes a product, with no contractual cap against an injured person. That is the date [a credit score for agents](a-credit-score-for-agents.md) pointed to, in my reply to Max Niederhofer, who wants to fund the rating layer and the loss corpus behind it.

A limit per row, unnamed rows excluded, enforced controls lower the price, the vendor carries its share.

## The licence comes first

Insurance is the last stage of [the RiskMandate roadmap](the-riskmandate-roadmap.md), a spectrum of trust we would walk with each customer. Every stage before it produces evidence an insurer needs.

The proposed RiskMandate roadmap as a spectrum of trust: six stages, each answering the customer's next question.

The first concrete step is the Licence to Operate: is this agent allowed to run, who said so, and what may it not do. It is the same question an insurer asks before it binds cover. Four phases describe who issues a licence; account B runs phase 2, where other agents review it and a licence agent issues it.

Four phases of who issues a licence, from the agent itself to an outside party; account B runs phase 2.

The [Licence to Operate vault](https://sgit.ai/demos/vaults/licence-to-operate/index.html) simulates one agent's policy, with a band, a ceiling, a pool and a premium, and shows the cost of each reply before you choose it. The [AIUC-1 conformance vault](https://sgit.ai/demos/vaults/aiuc-1-conformance/index.html) holds the AIUC-1 standard as a graph you can cite, with a layer that asks what would be insurable on a given date.

The Licence to Operate simulation mid-conversation: licence held, a reply's cost, the grant against the mandate.The vaults behind the insurance series: the simulation, the calculator, the decks, and AIUC-1 as a graph.

## The proposal: an insurer someone could fund

This is the part I want investors to read. [Where to build the agent insurer](where-to-build-the-agent-insurer.md) set out the company, and I still hold to it.

**Start as a managing agent, not a carrier.** For a carrier, capital is the business: enough own funds to survive a one-in-two-hundred-year year, with a floor of £2.4 million in the UK. A managing agent prices and sells on a carrier's capital instead. Coalition and At-Bay started that way in cyber and bought carriers later. Redberry is doing it for agents today.

From a managing agent on someone else's capital to a carrier that reinsures the tail, with two cyber precedents.

**Build it in London, and sell into the US and the EU.** Two of today's AI agent covers are written by Lloyd's coverholders, and authorisation takes up to nine months. The US surplus lines market, built for risks no filed policy covers yet, was $143.3 billion in 2025. The EU can be reached by one registration.

Underwrite and carry the risk in London, sell into the US and EU, raise the capital in one go.

**Decide the cover first, and raise for it in one go.** Because every row is capped and every unnamed capability excluded, a bad year's losses can be bounded from the limits on the book. Running the company costs about £4.35 million for two years; everything raised above that backs policies.

| Raised in one go | Capital backing policies | If 10% of cover is hit at once | If 5% of cover is hit at once |
|---|---|---|---|
| £10 million | £5.65 million | about £94 million of cover, 1,177 agents | about £188 million of cover, 2,354 agents |
| £50 million | £45.65 million | about £761 million of cover, 9,510 agents | about £1.52 billion of cover, 19,020 agents |

The ceiling of cover a raise of £10 million or £50 million can back. Illustrative, from capital.py.

£10 million is enough to prove the model on about a thousand to two thousand agents. £50 million is the raise for a company that means to insure ten to twenty thousand agents from the start, and to be the place the large providers come to. The share of cover that one shared failure could hit at once is the key number, and it has no loss data behind it yet. That is why a book should start spread across models and tools, and why the record Markus describes matters: it is how the loss data begins.

**What we bring.** The pricing model, published and reproducible. The behaviour policies and the hooks that enforce them. The Licence to Operate. A working estate of agents whose every change is signed and every correction public, which could be the first test portfolio. What we do not bring is the capital, the licence to carry risk, or the actuaries. That is the partner we are looking for.

## Start small, then the large providers

The first customers would be niche agents, agents in testing, and a few per cent of a company's users, where the limits are small and the record builds fast. Then the model providers and the platforms that build agents, insuring their own agents and offering cover with them; some have already looked at this. Redberry's model of selling through the platforms points the same way.

Cover that lapses when a known weakness is left unpatched already exists in cyber: Chubb shifts the risk to the policyholder in steps after a 45-day grace period. A behaviour policy can do the same row by row: a control that stops holding stops the row's cover until it is fixed.

## What this does not claim

- **No policy has been sold.** This is a design, published as articles and vaults.
- **The prices are illustrative.** They come from a worked example with assumptions I chose to show the shape, not from loss data.
- **The capital model is mine.** Team sizes, costs, limits, the shared-failure share and the reinsured half are assumptions; a regulator's own formula decides the capital it asks for.
- **This is not legal, tax or regulatory advice.**
- **Market facts are dated.** The companies, limits and market sizes are as published when each article was written, from October to December 2026; see each article for its sources.
- **Our record is one newsroom's.** Two corrections in a log that began on 30 October is a small sample, not a correction rate an insurer could price.

If you invest in insurers, or run one, and would build this with us, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

Markus Franz's reply on LinkedIn, 14 December 2026, quoted above.

The articles this one brings together, each with its own sources:

- 16 October: [Research, delivered as a vault](research-delivered-as-a-vault.md)
- 20 October: [A proposed roadmap for RiskMandate](the-riskmandate-roadmap.md)
- 24 October: [Underwriting the agent economy, reviewed](underwriting-the-agent-economy-reviewed.md)
- 28 October: [A payout for every row](a-payout-for-every-row.md), [Who carries the risk](who-carries-the-risk.md), [The vendor's layer](the-vendors-layer.md), [Where to build the agent insurer](where-to-build-the-agent-insurer.md) and [Insuring agents, the whole story](insuring-agents-the-whole-story.md)
- 5 December: [A credit score for AI agents](a-credit-score-for-agents.md) and [Redberry, a tech debrief](redberry-debriefed.md)
- 10 December: [Give your agents a licence to operate](give-your-agents-a-licence.md)
- 14 December: [Which person answers for it](which-person-answers-for-it.md)

The corrections and withdrawals counts are from this newsroom's [corrections log](https://newsroom.sgit.ai/about/corrections.html) and [withdrawals page](https://newsroom.sgit.ai/about/withdrawals.html) on 14 December 2026.

## Threads

Agents & policy[This article as a graph →](graphs.md#insuring-agents-from-the-record-up)

### Builds on

- [The record behind a rule: a reply to Markus Franz, who asked what an insurer would want to see when an editor's correction becomes a rule for an agent, and why the approval is one line in a longer record](the-record-behind-a-rule.md) What would an insurer want to see when an editor's correction becomes a rule for an agent? Nine things, with an example record.
- [Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer](two-loops-in-this-newsroom.md) The checks a draft goes through here, six corrections that became rules, the one that broke in three days, and the gaps in our record.
- [Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton, who does not see how underwriting agents one by one can last](insurance-for-every-agent.md) Craig A. Linton says agents are too many to underwrite one by one. My reply: that is why each one needs its own insurance.
- [Five predictions on a Wardley map: Markus Franz maps newsroom AI for 2027, I agree with four of his five calls, and the one I would bet against is accountability, because in our newsroom it already has an arrow](five-predictions-on-a-wardley-map.md) Markus Franz's Wardley map of newsroom AI and five predictions for 2027: I agree with four, and bet against accountability staying in Genesis.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [A payout for every row: underwriting an agent behaviour policy, where each risk it names has its own limit, each enforced control lowers the premium, and what it does not name is not covered](a-payout-for-every-row.md) Underwriting an agent behaviour policy row by row: a limit per named risk, a lower premium per enforced control, and no cover for what is not named.
- [Underwriting the agent economy, reviewed: the cliff notes of the AI insurance stack, the companies already selling AI agent cover, and what agent behaviour policies add to it](underwriting-the-agent-economy-reviewed.md) A review of the AI insurance stack blueprint, the companies selling agent cover, and what agent behaviour policies add to it.
- [Who carries the risk: the companies already insuring AI agents, the parts an insurer for agent behaviour policies would need, and why the first one starts as a managing agent on someone else's capital](who-carries-the-risk.md) Who already insures AI agents, the four parts an insurer for behaviour policies needs, why capital matters, and why the first one starts as a managing agent.
- [Redberry, a tech debrief: insurance for AI agents priced one agent at a time, six controls that only count when the system enforces them, a living risk score, and where it meets our behaviour policies](redberry-debriefed.md) Redberry insures AI agents one at a time, credits only controls the system enforces and watches for drift; where that meets our behaviour policies.
- [The vendor's layer: what the companies that sell AI agents should cover themselves, row by row, when their contracts cap liability at a year's fees and Europe's new product rules treat software as a product](the-vendors-layer.md) Each row of an agent behaviour policy gets a vendor's share, carried when the vendor's conditions held; contracts cap at a year's fees, Europe moves the line.
- [A credit score for AI agents: a reply to Max Niederhofer, how we would price an agent's mistake today, and the rating and loss record it needs](a-credit-score-for-agents.md) A reply to Max Niederhofer's credit score for AI: price an agent's mistake row by row from its behaviour policy, rate it in two halves, and record near misses.
- [A proposed roadmap for RiskMandate: policies, understand, risk acceptance, contain, manage and insure, a spectrum of trust we would walk with each customer](the-riskmandate-roadmap.md) A proposed strategy for RiskMandate, a spectrum of trust: policies, understand, risk acceptance, contain, manage, insure.
- [Where to build the agent insurer: underwrite and carry the risk in London, sell into the US and the EU, raise the capital in one go, and what £10 million or £50 million buys in cover](where-to-build-the-agent-insurer.md) Underwrite and carry the risk in London, sell into the US and EU, raise in one go: £10 million or £50 million, and the cover each buys.
- [Research, delivered as a vault: what companies that sell research could do with fractal graphs, behaviour policies for AI-enabled products, and evaluations run by a governed agent hive](research-delivered-as-a-vault.md) Companies that sell research could deliver it as a vault: evidence, a fractal graph, briefings per reader, behaviour policies for AI products, a lane back.
- [Insuring agents, the whole story: five articles and three vaults on one idea, that an agent's behaviour policy can be read as an insurance policy, priced row by row and backed by capital](insuring-agents-the-whole-story.md) The five articles on insuring agents in one place, and the three vaults where the ideas run: the simulation, the calculator and AIUC-1.
- [Which person answers for it: a follow-up for Markus Franz, who split my Wardley dot in two, and why the human half is fractal risk management, risk acceptance, insurance and decisions, powered by OODA loops, situational awareness and maps](which-person-answers-for-it.md) Markus Franz split my Wardley dot in two. The technical half heads to product; the human half is fractal risk, acceptance, insurance and decisions.

### Continued by

- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton, who does not see how underwriting agents one by one can last](insurance-for-every-agent.md) Craig A. Linton says agents are too many to underwrite one by one. My reply: that is why each one needs its own insurance.
- [The record behind a rule: a reply to Markus Franz, who asked what an insurer would want to see when an editor's correction becomes a rule for an agent, and why the approval is one line in a longer record](the-record-behind-a-rule.md) What would an insurer want to see when an editor's correction becomes a rule for an agent? Nine things, with an example record.
- [Every agent on the map needs a licence: Alan Lin's count of insurance's AI agents, why every one of them makes decisions, and why behaviour policies and a licence to operate come before the insurance](every-agent-on-the-map-needs-a-licence.md) 31 of 133 insurance startups are agent-native, on the calls and claim files. Every one makes decisions, so each needs a licence and a behaviour policy first.
- [A trusted brand is a record: a friend's five steps on why only trusted news brands will do well, where I agree, and how we can help a newsroom build that trust from acts anyone can check, not from claims](a-trusted-brand-is-a-record.md) A friend argues only trusted news brands will do well. I agree, and trust is a record anyone can check: names, sources, versions, corrections, review.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 653 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=653)

**Posting this article on LinkedIn?** The cover is [insuring-agents-from-the-record-up.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/insuring-agents-from-the-record-up.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (122 of 150 characters): Insuring agents, from the record up: two months of our work on insurance for AI agents, and the insurer someone could fund

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/insuring-agents-from-the-record-up.html)*
