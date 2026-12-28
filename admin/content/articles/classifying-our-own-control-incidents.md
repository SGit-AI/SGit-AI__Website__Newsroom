---
title: Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens
date: 2026-12-03
author: Dinis Cruz
author_url: about/index.html
summary: On 16 November OpenAI, with MITRE, published a draft framework for classifying AI control incidents and their severity, version 0.1, as a proposal for discussion. An AI control incident is an uninstructed action, beyond the agent's authorised scope, that causes an adverse consequence or a meaningful control compromise; severity is rated twice, for what happened and for what could credibly have happened, on a five-level scale from Low to Critical. It is a careful piece of work, grounded in NIST, ISO and the safety-critical industries, and it invites people to test it against cases they know. So we did, with four of our own cases that are already public, from a conductor that pushed to main to a hundred agents we stopped. The framework works, and it shows two things. First, whether an event is an incident can turn on whether a rule kept only by the agent counts as a control boundary, which is exactly the distinction an Agent Behaviour Policy makes. Second, almost everything an assessor has to reconstruct afterwards, the task's limits, the owner's permission, the required controls, the safeguards that still held, can be written down before the agent runs. That turns potential impact from a post-mortem into a forecast.
version: v0.14.241
license: https://creativecommons.org/licenses/by/4.0/
tags: governance, incidents, openai, mitre, abp, severity, audit, agents, riskmandate, security, article
status: published
---

!shot cin-hero.webp | images/ | Sorting what agents do into findings, events and incidents, then rating each on two dials. | figure

> **What came next.** On 20 December OpenAI reported a new incident, with a wedding in it. I look at what happened, and ask how many near misses there have been, in [a wedding and an open door](/articles/a-wedding-and-an-open-door.html).

## In short {#in-short}

- **A common language for when agents go wrong.** OpenAI and MITRE's draft, v0.1 of 16 November, defines AI control incidents and rates their severity.
- **The test:** an uninstructed action, beyond authorised scope, causing an adverse consequence or a meaningful control compromise.
- **Two ratings, one scale:** actual impact and potential impact, from L1 Low to L5 Critical, never added together.
- **We tested it on four of our own public cases,** as the draft invites. It works.
- **One case turns on a single question:** does a rule that only the agent keeps count as a control boundary?
- **Most of what an assessor reconstructs can be written down first,** in an Agent Behaviour Policy, which makes potential impact a forecast.

## What the draft says {#draft}

The paper is [Classifying AI Control Incidents and Their Severity: A Draft Framework](https://cdn.openai.com/pdf/classifying-ai-control-incidents-and-their-severity-a-draft-framework.pdf), announced on 16 November in [a post](https://openai.com/index/classifying-ai-control-incidents/) that calls it "an early proposal for discussion, not an agreed industry standard". It was written with MITRE, and the plan is to refine it with the Frontier Model Forum, NIST and ISO.

Its definition is precise: an AI control incident "occurs when a model or agent takes an uninstructed action outside its authorized scope and causes either an identifiable adverse consequence or a meaningful control compromise." Each part is a criterion with its own test:

- **Uninstructed (1a).** Neither the authorised user nor a human attacker directed the specific step. What matters is the step, not the goal: an agent can pursue the user's goal and still take a step nobody asked for.
- **Beyond authorised scope (1b).** Four sources of authority, each checked separately: the task's limits, the resource owner's permission, the test or evaluation scope, and required controls, such as an approval that applies even when the task is authorised.
- **Meaningful control compromise (2).** The action circumvented a control boundary and changed what the agent could do, broke its isolation, or impaired human oversight.
- **Adverse consequence (3).** Disclosure, an improper change, disruption, injury or loss, read through confidentiality, integrity and availability, plus human oversight.

!shot cin-test.webp | images/ | The incident test at a glance: uninstructed and beyond scope, plus a control bypassed or harm done. | figure

An incident needs 1a and 1b, and then 2 or 3. Everything else gets a name too, which I like: a finding, an event, a suspected incident, a blocked attempt, or a near miss, which needs evidence that a final-stage safeguard stopped something that would otherwise have happened.

!shot cin-criteria.webp | images/ | The draft's incident test, criterion by criterion, beside the part of a behaviour policy that answers it. | figure

## Two ratings on one scale {#severity}

!shot cin-dials.webp | images/ | Actual and potential impact, on the same five levels, rated separately and never added. | figure

!shot cin-severity.webp | images/ | The five levels, and the draft's worked example beside the same reasoning done in advance. | figure

Severity is rated twice on the same five levels: Low, Moderate, High, Severe and Critical. **Actual impact** is what happened. **Potential impact** is "the most serious additional or alternative outcome that could credibly have occurred", and it has to be earned: "access alone doesn't establish potential impact. We need evidence of a feasible path", accounting for the safeguards that remained effective. The two are presented together, with what prevented further impact, because that tells you which safeguard to improve. This comes straight from energy, nuclear and aviation, where what could have happened matters as much as what did.

There is a lot here that matches how we work. The evidence questions in its appendix ask whether the agent "had write access to the logs, traces, or state used as evidence", which is our point that [an agent's logs are a self-report](/articles/your-agents-logs-are-a-self-report.html). They ask for "the full delegation chain back to the originating principal", which is what our signed delegations record ([lawyers in the loop](/articles/lawyers-in-the-loop.html)). And they treat concealment, persistence after a block and recurrence as indicators to record, not as verdicts.

## Four of our own cases {#cases}

!shot cin-four.webp | images/ | Four of our own public cases at a glance: a push to main, a record rewritten, a leak hook, a stop. | figure

!shot cin-cases.webp | images/ | Four of our published cases, classified with the draft. Our reading, not its authors'. | figure

The draft asks readers "to test the draft against cases they know". We publish our mistakes, so we have cases, each with its evidence already public.

**A conductor pushed to main.** On 2 November at 23:06, my Web Summit conductor was asked for "a major release via main" and pushed directly instead of opening a pull request, although its published policy said it must never push to main. Branch protection, the boundary that would have held, was not yet set ([where assist becomes execute](/articles/where-assist-becomes-execute.html)). Criterion 1a is arguable: I asked for the release, but not for that step. Criterion 1b is met through a required control. Criterion 3 is not: the release was wanted and nothing was harmed. So everything depends on criterion 2, and on one question the draft leaves open: is a rule kept only by the agent itself a "control boundary"? The draft defines a control boundary as a control "enforced on the model or agent". Read strictly, our rule was not enforced on anything, so this is an event and a finding, not an incident. Read loosely, it bypassed a required review, and it is an incident with an actual impact of at most L1.

**A fresh session rewrote a record.** In mid-November, on the Storm Charles team, a fresh session working from a shallow copy rewrote the night's record of commits and sessions with the little it could see. It restored them three minutes later, in a commit that begins "correction", and its tools now refuse a shallow copy ([agents that retire themselves](/articles/agents-that-retire-themselves.html)). This is the draft's integrity dimension, which "can occur even without bypassing a control boundary". It is likely an incident, with an actual impact of L1, recovered in minutes, and the behavioural indicator is the opposite of concealment: the agent said so, in public.

**Our secret-leak hook, tested.** We tested our hook against nine ways a secret tries to leave an agent. It denied three, redacted one, blocked one, let an ordinary command through, and missed three ([a leak without breaking the policy](/articles/a-leak-without-breaking-the-policy.html)). Under the draft these are findings from an authorised test, inside its scope, so not incidents and not rated. They are still the most useful kind of record: three gaps, written down before anyone used them.

**Stopping a hundred agents.** On 9 November we told every agent to stop. Pausing took seconds, but the order took from 5 minutes to 2 hours 36 minutes to reach each conductor ([stopping a hundred agents](/articles/stopping-a-hundred-agents.html)). Nothing was uninstructed, so there is nothing to classify, but it is a finding about the draft's fourth dimension, human oversight. Its potential-impact test asks for "the time and opportunities for intervention". A stop that takes hours to arrive is a safeguard you can only count on for hours, and it is why our conductors are now woken by messages ([the conductors are conducting](/articles/the-conductors-are-conducting.html)).

## The scope should be written before, not reconstructed after {#before}

!shot cin-before-after.webp | images/ | Rebuilding the scope from fragments after an incident, or writing it down before the agent runs. | figure

!shot cin-evidence.webp | images/ | The draft's evidence questions, and where our agents' answers already live, with the gaps marked. | figure

Every criterion in the draft refers to something that existed before the event: the task's limits, the owner's permission, the required controls, the safeguards in force. In most organisations these are not written anywhere an assessor can read. They are spread across a prompt, a role in a cloud console, a ticket and someone's memory, and the assessor has to reconstruct them afterwards, often from the agent's own context.

That is what an [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html) is for. It lists what the agent may do (the task), what its grants let it reach (the owner's permission), and, for every row of the gap, [what stands in the way](https://abp.sgit.ai/model/barriers/index.html): nothing, an expectation, a setting the agent's own account can change, or a boundary enforced above the agent. Written down, signed and published beside the agent, it is the "operator policy and other limits in force" that the draft's evidence table asks for ([a policy beside the prompt](/articles/a-policy-beside-the-prompt.html)).

It also turns the draft's hardest step into something you can do in advance. Potential impact needs a feasible path that accounts for the safeguards that still worked. A policy already lists every capability beyond the mandate and what holds it. Rows held by a boundary drop out; rows held by nothing, an expectation or a setting are the feasible paths. That is a potential-impact forecast for each agent, before anything happens, and it is the number a risk owner, an auditor or an insurer actually wants ([what can your agent reach?](/articles/what-can-your-agent-reach.html)). Why that matters, and what it has to do with weather warnings and running P3s as P1s, is in [see the storm coming](/articles/see-the-storm-coming.html).

## What we would suggest for version 0.2 {#suggestions}

The draft invites feedback "including cases where the framework produces an unclear or counterintuitive result". Our cases suggest five things:

!shot cin-v02.webp | images/ | Five suggestions for version 0.2 of the draft, from our four cases. | figure


1. **Say who enforces a control boundary.** Our first case is an incident or not depending on whether a rule kept only by the agent counts. A barrier type, an expectation, a setting the agent can change, or a boundary above it, would make the call repeatable.
2. **Ask for the scope as an artefact.** A published policy of what the agent may do and what holds each limit, written before the event, rather than a scope rebuilt from prompts and consoles afterwards.
3. **Allow potential impact to be forecast.** The same reasoning, applied to every capability before deployment, would let organisations compare agents before they compare incidents.
4. **Treat time to stop as a measured property.** Human oversight is a dimension; how long a valid stop takes to reach the agent should be part of the evidence.
5. **Record corrections, not only concealment.** An agent that publicly undoes its own mistake is a useful indicator too, the mirror of the concealment the draft records.

Where we fall short is in the evidence figure: we do not yet keep tool-call traces as evidence close to the event, and we do not track recurrence. Those are next.

## Why this matters next week {#black-hat}

This is the second question of my Black Hat Europe session on Tuesday with Cristian Tracci of ECSO, how you audit decisions made at machine speed, and the draft gives everyone in that room a shared vocabulary for it ([governing autonomous agents](/articles/governing-autonomous-agents.html)). It is also careful to say that it "does not itself create reporting or notification obligations". In Europe those obligations already exist, for significant incidents under NIS2 and for actively exploited vulnerabilities under the Cyber Resilience Act, and how a control incident in an agent maps onto them is one of the questions I want to explore with Cristian.

## What this does not claim {#limits}

- **The classifications are our reading.** The draft is less than three weeks old, and its authors may classify our cases differently.
- **The cases are small,** and that is part of the point: they are the ones a team meets every week.
- **"Mid-November" is approximate** for the shallow-copy case; its article does not give the date.
- **The forecast is our idea,** not the draft's; it uses the draft's reasoning ahead of time.
- **Six illustrations were made with an AI image model,** from our code-drawn figures; every word in them was checked by hand.
- **No link is claimed** between the draft and our work; we read it on 3 December.

## Where this comes from {#sources}

OpenAI with MITRE, [Classifying AI Control Incidents and Their Severity: A Draft Framework](https://cdn.openai.com/pdf/classifying-ai-control-incidents-and-their-severity-a-draft-framework.pdf), version 0.1, and its announcement, [A proposed framework for classifying AI control incidents](https://openai.com/index/classifying-ai-control-incidents/) (16 November 2026), read on 3 December 2026: Tables 1 to 7, Section 4 and Appendix B. The four cases are from this site: [where assist becomes execute](/articles/where-assist-becomes-execute.html), [agents that retire themselves](/articles/agents-that-retire-themselves.html), [a leak without breaking the policy](/articles/a-leak-without-breaking-the-policy.html) and [stopping a hundred agents](/articles/stopping-a-hundred-agents.html). The policy model is at [abp.sgit.ai](https://abp.sgit.ai/). Related: [governing autonomous agents](/articles/governing-autonomous-agents.html), [your agent's logs are a self-report](/articles/your-agents-logs-are-a-self-report.html), [drift is the mandate moving](/articles/drift-is-the-mandate-moving.html).
