# Redberry, a tech debrief: insurance for AI agents priced one agent at a time, six controls that only count when the system enforces them, a living risk score, and where it meets our behaviour policies, sgit.ai

> In a comment on LinkedIn, Chris Murphy, a VC and angel investor, said I should meet "our guys" at Redberry and Boop. So this is one of our tech debriefs, on Redberry Labs, a London company that sells insurance for AI agents and, by its own account, is now a managing general agent writing on a reinsurer's capacity. Redberry prices each agent separately and schedules it onto the organisation's base policy, so a claim names the agent responsible. It scores every agent on five risk dimensions and checks six engineering controls, and its documentation says a human approval gate has to be "enforced at the system level", not left to the agent's own instructions. An SDK reads each agent's model, tools, permissions and system prompt, and watches for drift after the policy starts. That is very close to what we have been writing in the open for two months: price the agent from what it can reach, give credit only to a control that something enforces, and treat the evidence as something the work produces. Where we differ is in the unit and the evidence. Redberry prices an agent from its configuration; we price each capability in an agent's behaviour policy as a row, and leave out what the policy does not name. Redberry's logs are encrypted and private; our behaviour policies, run reports and vaults are public. I think that makes us two halves of one answer: we write, enforce and evidence the policy, and an insurer like Redberry reads it, prices it and carries the risk. Here is what I found, where it meets our work, five ways we could work together, and the questions I would ask. Boop, which records what robots do so they can be insured, gets a short section too. Everything here about both companies is from their public pages and a few published accounts, and neither has reviewed it.

*Source: <https://newsroom.sgit.ai/articles/redberry-debriefed.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Redberry, a tech debrief: insurance for AI agents priced one agent at a time, six controls that only count when the system enforces them, a living risk score, and where it meets our behaviour policies

# Redberry, a tech debrief: insurance for AI agents priced one agent at a time, six controls that only count when the system enforces them, a living risk score, and where it meets our behaviour policies

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-05 · [article v1.0.0](versions/redberry-debriefed.md) · [newsroom v0.14.256](https://newsroom.sgit.ai/admin/versions.html) · redberryboopinsuranceai-agentsunderwritingbehaviour-policiesriskmandatetech-debriefpartnershipsarticle

***Abstract:** In a comment on LinkedIn, Chris Murphy, a VC and angel investor, said I should meet "our guys" at Redberry and Boop. So this is one of our tech debriefs, on Redberry Labs, a London company that sells insurance for AI agents and, by its own account, is now a managing general agent writing on a reinsurer's capacity. Redberry prices each agent separately and schedules it onto the organisation's base policy, so a claim names the agent responsible. It scores every agent on five risk dimensions and checks six engineering controls, and its documentation says a human approval gate has to be "enforced at the system level", not left to the agent's own instructions. An SDK reads each agent's model, tools, permissions and system prompt, and watches for drift after the policy starts. That is very close to what we have been writing in the open for two months: price the agent from what it can reach, give credit only to a control that something enforces, and treat the evidence as something the work produces. Where we differ is in the unit and the evidence. Redberry prices an agent from its configuration; we price each capability in an agent's behaviour policy as a row, and leave out what the policy does not name. Redberry's logs are encrypted and private; our behaviour policies, run reports and vaults are public. I think that makes us two halves of one answer: we write, enforce and evidence the policy, and an insurer like Redberry reads it, prices it and carries the risk. Here is what I found, where it meets our work, five ways we could work together, and the questions I would ask. Boop, which records what robots do so they can be insured, gets a short section too. Everything here about both companies is from their public pages and a few published accounts, and neither has reviewed it.*

## In short

- **The prompt.** In a comment on LinkedIn, Chris Murphy, a VC and angel investor, wrote that I should meet "our guys" at Redberry, "tackling insurance for AI agents", and Boop, which "focuses on robots and physical AI".
- **What Redberry is.** A London company that sells insurance for AI agents: "New cover for a new workforce." A published interview from September 2026 says it is now a managing general agent: "They just do it on a reinsurer's checkbook."
- **How it prices.** One agent at a time, "not the company level". Each agent gets a score on five risk dimensions, a check of six engineering controls, a loss model and its own premium, and is then scheduled onto the organisation's base policy.
- **The line I would underline.** Approval gates have to be "enforced at the system level", not only by "the agent's own instructions, which it could theoretically be prompted to bypass". That is our rule too: a line in the prompt earns nothing.
- **A living score.** An SDK reads each agent's model, tools, permissions and system prompt, and after the policy starts it flags drift: a model swapped, a tool added, a permission widened.
- **Where we meet.** Our behaviour policies, hooks, run reports and pricing model cover the same ground from the other side: we write, enforce and evidence the policy; an insurer reads it, prices it and carries the risk.
- **Where we differ.** Redberry prices an agent; we price each row in its policy and exclude what the policy does not name. Redberry's evidence is private and encrypted; ours is public.
- **Five ways to work together.** Their score could read the behaviour policy as an input. Our run reports could serve as evidence that controls held. Our agents could be a test portfolio. Our vaults could hold tamper-evident claims records. And agent cover could come built into the agent cells we sell.
- **Boop**, in short: "Everything that happens here is recorded. That record is how a robot gets insured." The same idea, for machines that move.

## What he said

Chris Murphy's comment is short, and generous:

Chris Murphy's comment: Redberry for AI agents, Boop for robots, both on the data that makes them insurable.

"Both are working on the risk assessment and data needed to make these systems insurable." That is the problem our insurance series kept returning to, from [a payout for every row](a-payout-for-every-row.md) to [a credit score for AI agents](a-credit-score-for-agents.md): nobody can price an agent's mistake without a record of what agents can reach and what they did. So I read Redberry's site, its documentation and two published accounts of how it works, and this is what I found.

## What Redberry is

Redberry Labs sells insurance for AI agents. Its homepage says "Insurance for AI Agents. New cover for a new workforce.", and its stated aim is "unlocking enterprise AI autonomy".

Redberry's homepage: insurance for AI agents, sold with and through the platforms that build them.

- **Who runs it.** The team page lists the following people:

- Dr Sophia Kalanovska, CEO, and Dr Charles Higgins, CTO. Both have PhDs in AI and are "second-time founder[s]". They co-built Tromero, a GPU aggregation platform that was sold to a cloud infrastructure company. - Alexander Tsetsenekos, COO, who "Architected and led Tesla Insurance". - Lindene Patton, who leads policy wording and insurance legal set-up and spent 18 years at Zurich. - Craig Dunn, Chief Underwriting Officer, who built cyber products for two MGAs, Aon Underwriting Managers and Stoïk. - Jordan Rollins, Head of Product Engineering.

- **Where it stands.** The AI for Founders podcast (2 September 2026) describes it as "a London-based managing general agent", with a seed round, and adds that it writes the policy, assesses the risk, finds the client and sells it: "They just do it on a reinsurer's checkbook." The founders met in the UKRI Safe and Trusted AI programme at King's College London. Ken Johnston's write-up for the AiGovOps Community (16 November 2026) says the company had just turned one and was "close to binding their first policies".
- **Who backs it.** The site shows a "Backed by Visionaries" row: RAISE, Blue Wire Capital, MS&AD, TSIC, Koro and Stoïk. MS&AD Ventures lists Redberry in its portfolio.
- **What it covers.** Its coverage overview splits the cover into first-party and third-party, and prices "each coverage area" for "every agent you schedule onto your policy".

- **First-party:** - data and model restoration and retraining - business interruption - incident response and regulatory costs - "runaway usage and infrastructure overage" - "incorrect funds transfer" - **Third-party:** - harmful or infringing AI outputs, including IP infringement - misrepresentation and misselling - regulatory breach, including fines, penalties and defence costs

The scenarios on the homepage are recognisable from our own work:

- a marketing assistant that overstates a product
- a procurement agent that auto-approves a bulk purchase order and misroutes it
- a botnet that floods a public endpoint with long-context queries and runs up the token bill

The last one is a first-party loss we have written about from the other side, in [route the reads](route-the-reads.md): what an agent costs to run is itself a risk.

## How it prices an agent

The idea at the centre of Redberry is the one at the centre of our [payout for every row](a-payout-for-every-row.md): price the thing that acts, not the company around it. "We insure AI agents at the agent level, not the company level", says its about page, and its how-it-works page gives the reason: "that's where the exposure actually lives." Its documentation makes the point with two agents: one drafts internal meeting summaries, which a human reviews; the other "approves financial transactions" with write access to payments and "without a human approval gate". They may use the same model, but the second agent's "blast radius" is "orders of magnitude larger".

The assessment runs in five steps:

1. **Configuration inspection.** The SDK reads the agent's model version, tools, permissions, system prompt and deployment context.
2. **Controls evaluation.** Six engineering controls are checked.
3. **Risk scoring.** Five dimensions: misrepresentation, operational failure, financial error, data exposure and regulatory breach.
4. **Loss modelling.** The score becomes "expected loss", measured "in dollars, downtime, and legal exposure".
5. **A quote**, "typically within minutes", after which the agent is scheduled onto the policy and monitoring begins.
Redberry's five risk dimensions, each a question about how an agent can fail and what it would cost.

Here are the six controls, with what Redberry's documentation says it looks for and where we already have something:

| Redberry's control | What it looks for | Ours |
|---|---|---|
| Permissioning | Role-based access tied to the agent's tasks, "no blanket admin tokens" | The grant and the mandate in every behaviour policy, and the gap between them ([assume they get in](assume-they-get-in.md)) |
| Tool safety | Validated tool schemas, isolated execution, every tool call "filtered and logged" | Hooks before every tool call, and SHarness, which has the kernel enforce a policy for every process an agent starts ([introducing SHarness](introducing-sharness.md)) |
| Human-in-the-loop | Approval gates "enforced at the system level" for irreversible or financial actions | An agent never sends or posts; a person does. Hooks deny a push to main, a force-push and a commit under another agent's name ([are hooks the sweet spot](are-hooks-the-sweet-spot.md)) |
| Data minimisation | Fetch only what is needed, no sensitive caches | Encrypted vaults and per-session keys ([assume they get in](assume-they-get-in.md)) |
| Auditability | Structured, timestamped logs, stored so they cannot be altered after the fact | Signed commits with an agent trailer, a CI check of who signed each commit, and a report for every run against its policy ([who steered this](who-steered-this.md)) |
| Model and prompt governance | Pinned model versions, prompts in version control and reviewed | Behaviour policies in git, versioned and published; our policies file grew from 19 agent roles to 77 in seventeen days, every step in the history ([more roles, not fewer](more-roles-not-fewer.md)) |

Redberry's controls evaluation: build practices checked before an agent is priced.

The human-in-the-loop line deserves quoting in full, because it is the argument we keep making. Redberry looks at "whether approval gates are enforced at the system level", and not only by "the agent's own instructions, which it could theoretically be prompted to bypass". In our [calculator](a-credit-score-for-agents.md#vaults), the seventh control is "Never export customer data" written in the system prompt, and ticking it moves nothing: "A control with nothing enforcing it gets no discount." Two teams working separately reached the same rule, which makes me trust it more.

The other advice I agree with comes from the AiGovOps write-up. Dylan Burritt, Redberry's Head of Partnerships, told the room "do not let one agent do everything. Break the work into several narrow agents, each with its own task and its own limits." He also said a "scheduled" agent has "a specific task and a named human owner". That is the case I made two days ago in [more roles, not fewer](more-roles-not-fewer.md): more narrow roles, each connected to a person.

## A living score

A policy priced on the day an agent was assessed goes stale the day someone edits the prompt. Redberry's answer is "A living risk score, not a one-time assessment." After the policy starts, the SDK watches:

- tools added and removed
- model changes
- system prompt changes
- permission changes
- usage volume
- context window changes

It logs each change "with a precise timestamp" in "an encrypted, structured log entry", and the documentation says these logs are "tamper-evident and form part of the audit trail available to both you and Redberry in the event of a claim".

The living risk score: a model change and a new refund tool flagged, and the risk profile redrawn.

The documentation's own example is worth reading. A model change raises a flag, "context window increased"; adding a `stripe_refund` tool raises "financial action surface expanded"; and `read_customer_pii=true` raises "data exposure dimension updated". In our language those are three changes to an agent's reach, and each one should move a row in its behaviour policy.

There is a duty that comes with the policy. Customers must "notify Redberry Labs promptly if an agent's configuration changes materially", and "Failure to disclose may result in a claim being reduced or declined." The documentation says "Coverage terms require the SDK to remain active on all insured agents". The AiGovOps account, quoting Dylan Burritt, says "The SDK is optional. Skip it and you pay more." I could not settle which is current. The account also says the SDK "runs simulated tests that try to make the agent fail", and the podcast describes "running an agent against thousands of scenarios to estimate how likely it is to fail and how expensive that failure gets". Redberry's own pages do not describe the simulation.

## Who buys it

Redberry names two buyers: "Platforms & agent-building companies" and "Enterprises deploying agents". The first is the more interesting one. Its partner page says AI companies can "embed agent-level insurance directly into their platforms", and it names the people who stall an enterprise deal:

- Legal asks "Who is liable when the AI acts autonomously?"
- Procurement says vendor risk assessments "don't cover AI agents".
- Compliance "can't quantify the exposure".
- Risk management's "E&O policy doesn't cover AI-driven errors".

Its first partners are in accounts payable, procurement, refunds and credits, logistics, operational co-pilots and workflow automation, the places "where liability clarity matters most".

That is the model we described in [the vendor's layer](the-vendors-layer.md): the company that builds the agent carries a share of each row when its own conditions held, and the cover travels with the product. In our worked example, the vendor carries £1,816 of a £6,720 premium. Redberry's partner model is a real version of that route to market. In [where to build the agent insurer](where-to-build-the-agent-insurer.md), I argued that the way in is to start as a managing agent on someone else's capital, and Redberry, by the podcast's account, already works that way.

## Where it meets our work

Put side by side, the two halves fit:

Two halves of one answer: we write, enforce and evidence the policy; an insurer reads, prices and carries it.

| The question | Redberry's answer | Ours |
|---|---|---|
| What is priced? | Each agent, scheduled onto a base policy | Each capability in an agent's behaviour policy, as a row with its own limit |
| What earns a discount? | Six controls, enforced at the system level | Only a control that something enforces; a line in the prompt earns nothing |
| Where does the evidence come from? | An SDK that reads the configuration, plus private encrypted logs | The work itself: signed commits, hooks that log every decision, a report for every run, public on [riskmandate.ai](https://riskmandate.ai/) |
| What happens when the agent changes? | Drift is flagged and the policy may be repriced | The policy is a versioned file; a change is a commit, and the reach it adds is a new row |
| What is not covered? | Exclusions are not published | Anything the policy does not name is excluded |
| Who carries the risk? | Redberry as an MGA, on a reinsurer's capacity | Nobody yet: we are not an insurer, and our numbers are illustrative |

Our record is the part that may be useful to an insurer. RiskMandate publishes 191 behaviour policies written for our own agents, 2,262 agent runs each reported against its policy, and 2,980 actions logged as outside an agent's grant. That is evidence of controls holding, and of near misses, from around 250 agents, more than 60 of them at once. The [credit score](a-credit-score-for-agents.md#losses) article argued that a loss corpus without near misses prices the wrong thing; a log of what was stopped is exactly that missing half.

## Where we differ

The differences are real, and I think they are useful:

- **The unit.** Redberry prices an agent, with five dimensions inside it. We price a row: one capability, one limit, and anything the policy does not name is not covered at any price. An agent-level score is easier to buy; a row-level policy is easier to check after a claim, because the claim points at a row.
- **The evidence.** Redberry's SDK reads configuration, and its logs are "encrypted" and shared with the insured and the insurer. Our policies and reports are public, so a third party can check the same evidence. Both have a place: some customers will not publish, and an insurer still needs a way to verify what it is told.
- **The formula.** Redberry's loss model is "proprietary", which is normal for an underwriter. Ours is deterministic and open, a script anyone can run in the [calculator vault](https://sgit.ai/demos/vaults/index.html), with factors we say are illustrative. A public model and a private book can live together: one makes the rules legible, the other prices the risk.
- **The scope.** Redberry is an insurer. We build agents, behaviour policies and the harness around them, and we do not sell cover.

## Ways we could work together

These are proposals, not agreements; nobody at Redberry has seen them.

Five ways to work together, from reading the behaviour policy to cover built into an agent cell.

1. **Read the behaviour policy as an input.** Redberry's SDK reads model, tools, permissions and prompt. An open behaviour policy already states all four, plus the mandate, the reach and the barrier on each capability. If the SDK accepted it as an input, the customer's disclosure becomes a signed file rather than a form, and drift becomes a diff.
2. **Run reports as evidence that controls held.** A report for every run against its policy is the kind of record an underwriter cannot otherwise get. It could feed the controls score, and the near misses it logs could feed the loss model.
3. **Our agents as a test portfolio.** Around 250 agents, 191 published policies and two months of public history make a book an underwriter could price as an exercise before it prices a customer's, with every number checkable.
4. **Vaults for claims evidence.** Redberry wants logs that cannot be altered after the fact. An sgit vault is encrypted on the client, versioned and signed, so a claim's evidence could be kept where neither side can change it, and shared with a loss adjuster by key.
5. **Cover built into the cells we sell.** An agent cell is the unit we sell: one focused job, with an objective, a deliverable and a behaviour policy ([the cell is the unit](the-cell-is-the-unit.md)). A cell could come with a quote, priced from its policy, the way Redberry's partner model embeds cover in a platform.

There is one more that I mentioned in the [BigID debrief](bigid-tech-debrief.md#business-case): helping make the business case. Our agent teams can turn a customer's agents into a map of what each one can reach and a brief a CFO can read, which is the conversation that comes before an insurance quote.

## Boop, briefly

Boop is the other company in Chris Murphy's comment, insurance for robots and physical AI. Its site is a desktop run by an AI character, Claudia: "I insure robots now." The line I would underline is this one: "Everything that happens here is recorded. That record is how a robot gets insured." Its tagline in the MS&AD Ventures portfolio is "Deploy robots without the liability risk."

That is the same thesis as ours, for machines that move: evidence produced by the work is what makes a thing insurable. Boop's site says "Nothing on this page is an offer of insurance, a quote or advice", and Redberry said in November that it would not cover robotics "for now", so the two divide the field cleanly. I know less about Boop than about Redberry, and the public accounts of its history do not agree with each other, so I leave it there.

## What I would ask

If we meet, these are my questions for Redberry:

1. Would a control enforced by a hook, outside the agent, count as "enforced at the system level"? And would a control enforced by the kernel, as SHarness does, count for more?
2. Would the SDK accept an open behaviour policy as the disclosure, and treat a commit to it as the notice of a material change?
3. How are near misses treated? Is an action that was stopped a good sign, a bad sign, or both?
4. Is the SDK required or optional today, and what does skipping it cost?
5. What does a sample policy exclude? The site offers one on request; the exclusions are what I would read first.
6. Would you price our own agents as an exercise, with the result published?

## What this does not claim

- Everything about Redberry and Boop comes from their public pages and the published accounts listed below, read on 5 December 2026. Neither company has reviewed this article, and I have not spoken to either.
- I could not verify Redberry's carrier, its regulatory status or its funding. Its terms of service name neither a regulator nor a carrier.
- I do not know which fund Chris Murphy works with, or whether it has invested in either company. "Our guys" is his phrase.
- The SDK's status is unresolved: Redberry's documentation says it is required, and the AiGovOps account says it is optional.
- Our pricing figures are from an illustrative model, not a quote. We are not an insurer.
- I make no claim that Redberry drew on our work, or we on theirs. Two teams reached similar rules separately.

## Where this comes from

Chris Murphy's public LinkedIn comment, December 2026.

Redberry:

- [redberrylabs.com](https://www.redberrylabs.com/), [how it works](https://www.redberrylabs.com/how-it-works), [about](https://www.redberrylabs.com/about) and [for AI companies](https://www.redberrylabs.com/for-ai-companies), read and captured 5 December 2026
- Its documentation: [agent risk assessment](https://redberrylabs.com/docs/risk/agent-assessment.md), [controls](https://redberrylabs.com/docs/risk/controls.md), [risk dimensions](https://redberrylabs.com/docs/risk/dimensions.md), [continuous monitoring](https://redberrylabs.com/docs/risk/continuous-monitoring.md), [coverage overview](https://redberrylabs.com/docs/coverage-overview.md) and [partners](https://redberrylabs.com/docs/partners/overview.md)
- [MS&AD Ventures, Redberry Labs](https://msad.vc/portfolio/redberry-labs)
- AI for Founders, [Insure your AI agent: this PhD built the policy](https://aiforfounders.co/podcast/insure-your-ai-agent-this-phd-built-the-policy), 2 September 2026
- Ken Johnston, [Your AI Liability Policy Is Silent. Your Agent Is Not.](https://aigovops.substack.com/p/your-ai-liability-policy-is-silent), AiGovOps Community, 16 November 2026

Boop:

- [trustboop.com](https://www.trustboop.com/), read 5 December 2026
- [MS&AD Ventures, Boop](https://msad.vc/portfolio/boop)

Ours:

- [a credit score for AI agents](a-credit-score-for-agents.md)
- [insuring agents, the whole story](insuring-agents-the-whole-story.md)
- [a payout for every row](a-payout-for-every-row.md)
- [who carries the risk](who-carries-the-risk.md)
- [the vendor's layer](the-vendors-layer.md)
- [where to build the agent insurer](where-to-build-the-agent-insurer.md)
- [are hooks the sweet spot](are-hooks-the-sweet-spot.md)
- [introducing SHarness](introducing-sharness.md)
- [assume they get in](assume-they-get-in.md)
- [more roles, not fewer](more-roles-not-fewer.md)
- [route the reads](route-the-reads.md)
- [BigID, a tech debrief](bigid-tech-debrief.md)
- [the cell is the unit](the-cell-is-the-unit.md)
- [who steered this](who-steered-this.md)
- [riskmandate.ai](https://riskmandate.ai/), read 5 December 2026

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#redberry-debriefed)

### Builds on

- [A payout for every row: underwriting an agent behaviour policy, where each risk it names has its own limit, each enforced control lowers the premium, and what it does not name is not covered](a-payout-for-every-row.md) Underwriting an agent behaviour policy row by row: a limit per named risk, a lower premium per enforced control, and no cover for what is not named.
- [A credit score for AI agents: a reply to Max Niederhofer, how we would price an agent's mistake today, and the rating and loss record it needs](a-credit-score-for-agents.md) A reply to Max Niederhofer's credit score for AI: price an agent's mistake row by row from its behaviour policy, rate it in two halves, and record near misses.
- [Route the reads, keep the reasoning: a reply to Khadija Akhtar on Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh to keep agents in policy and their bills down](route-the-reads.md) A reply on Spotify's shunt plugin: hooks made its routing stick, ours enforce behaviour policies, CI gates check after, and refreshing sessions cuts re-reads.
- [Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little](assume-they-get-in.md) If an AI agent's credentials were exposed, what could they unlock? How we design our agents so the answer is very little.
- [SHarness: the secure harness we could not find, so we built it, a behaviour policy the Linux kernel enforces for every process an agent starts, and we would like your feedback](introducing-sharness.md) SHarness, the secure harness we built when we could not find one: behaviour policies the Linux kernel enforces on every process an agent starts.
- [Are hooks the sweet spot? Moving an agent's rules from hope into hooks, rule by rule, until enforcement moves off the machine](are-hooks-the-sweet-spot.md) One agent's eleven rules, moved from the prompt into hooks and tested: four fully, two mostly, three partly, two not at all, and a gap in the leak scan.
- [Who wrote it, who steered it, who signs it: the provenance model PrompTugal.news adopted today, a type label, five axes and a ladder from "published by an agent" to "on the record", applied to seven articles on this site, and what the ladder cannot see yet, how much of the author is in a piece, the brief, the corrections and months of background](who-steered-this.md) PrompTugal.news's provenance model, a label, five axes and a ladder, applied to seven articles here, and the two measures it misses.
- [More roles, not fewer: a reply to Vijoy Pandey on tiny teams with tokens, what the model leaves out about explorers, villagers and town planners, and why I work at two altitudes](more-roles-not-fewer.md) A reply to Vijoy Pandey on tiny teams with tokens: agents bring more roles, not fewer, each with a person, and the phase decides how deep a person goes.
- [The vendor's layer: what the companies that sell AI agents should cover themselves, row by row, when their contracts cap liability at a year's fees and Europe's new product rules treat software as a product](the-vendors-layer.md) Each row of an agent behaviour policy gets a vendor's share, carried when the vendor's conditions held; contracts cap at a year's fees, Europe moves the line.
- [Where to build the agent insurer: underwrite and carry the risk in London, sell into the US and the EU, raise the capital in one go, and what £10 million or £50 million buys in cover](where-to-build-the-agent-insurer.md) Underwrite and carry the risk in London, sell into the US and EU, raise in one go: £10 million or £50 million, and the cover each buys.
- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [BigID, a tech debrief: data discovery, DSPM and AgentIQ for securing AI agents' access to data, where it meets our behaviour policies and keys, and how we could help make the business case](bigid-tech-debrief.md) BigID finds and ranks the data and secrets an AI agent could reach; our policies and keys shrink it. And we can help make the business case.
- [Insuring agents, the whole story: five articles and three vaults on one idea, that an agent's behaviour policy can be read as an insurance policy, priced row by row and backed by capital](insuring-agents-the-whole-story.md) The five articles on insuring agents in one place, and the three vaults where the ideas run: the simulation, the calculator and AIUC-1.
- [Who carries the risk: the companies already insuring AI agents, the parts an insurer for agent behaviour policies would need, and why the first one starts as a managing agent on someone else's capital](who-carries-the-risk.md) Who already insures AI agents, the four parts an insurer for behaviour policies needs, why capital matters, and why the first one starts as a managing agent.

### Continued by

- [Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton, who does not see how underwriting agents one by one can last](insurance-for-every-agent.md) Craig A. Linton says agents are too many to underwrite one by one. My reply: that is why each one needs its own insurance.
- [The record behind a rule: a reply to Markus Franz, who asked what an insurer would want to see when an editor's correction becomes a rule for an agent, and why the approval is one line in a longer record](the-record-behind-a-rule.md) What would an insurer want to see when an editor's correction becomes a rule for an agent? Nine things, with an example record.
- [Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record](insuring-agents-from-the-record-up.md) An insurer will want an agent's record. Our two months on insuring agents in one place: a price per row, the vendor's share, and an insurer to fund.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 581 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=581)

**Posting this article on LinkedIn?** The cover is [redberry-debriefed.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/redberry-debriefed.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (149 of 150 characters): Redberry, a tech debrief: insurance for AI agents priced one agent at a time, controls that count only when enforced, and where it meets our policies

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/redberry-debriefed.html)*
