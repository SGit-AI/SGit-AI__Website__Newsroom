# Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens, sgit.ai

> On 16 November OpenAI, with MITRE, published a draft framework for classifying AI control incidents and their severity, version 0.1, as a proposal for discussion. An AI control incident is an uninstructed action, beyond the agent's authorised scope, that causes an adverse consequence or a meaningful control compromise; severity is rated twice, for what happened and for what could credibly have happened, on a five-level scale from Low to Critical. It is a careful piece of work, grounded in NIST, ISO and the safety-critical industries, and it invites people to test it against cases they know. So we did, with four of our own cases that are already public, from a conductor that pushed to main to a hundred agents we stopped. The framework works, and it shows two things. First, whether an event is an incident can turn on whether a rule kept only by the agent counts as a control boundary, which is exactly the distinction an Agent Behaviour Policy makes. Second, almost everything an assessor has to reconstruct afterwards, the task's limits, the owner's permission, the required controls, the safeguards that still held, can be written down before the agent runs. That turns potential impact from a post-mortem into a forecast.

*Source: <https://newsroom.sgit.ai/articles/classifying-our-own-control-incidents.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens

# Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-03 · [article v1.3.0, 4 versions](versions/classifying-our-own-control-incidents.md) · [newsroom v0.14.241](https://newsroom.sgit.ai/admin/versions.html) · governanceincidentsopenaimitreabpseverityauditagentsriskmandatesecurityarticle

***Abstract:** On 16 November OpenAI, with MITRE, published a draft framework for classifying AI control incidents and their severity, version 0.1, as a proposal for discussion. An AI control incident is an uninstructed action, beyond the agent's authorised scope, that causes an adverse consequence or a meaningful control compromise; severity is rated twice, for what happened and for what could credibly have happened, on a five-level scale from Low to Critical. It is a careful piece of work, grounded in NIST, ISO and the safety-critical industries, and it invites people to test it against cases they know. So we did, with four of our own cases that are already public, from a conductor that pushed to main to a hundred agents we stopped. The framework works, and it shows two things. First, whether an event is an incident can turn on whether a rule kept only by the agent counts as a control boundary, which is exactly the distinction an Agent Behaviour Policy makes. Second, almost everything an assessor has to reconstruct afterwards, the task's limits, the owner's permission, the required controls, the safeguards that still held, can be written down before the agent runs. That turns potential impact from a post-mortem into a forecast.*

Sorting what agents do into findings, events and incidents, then rating each on two dials.

**What came next.** On 20 December OpenAI reported a new incident, with a wedding in it. I look at what happened, and ask how many near misses there have been, in [a wedding and an open door](a-wedding-and-an-open-door.md).

## In short

- **A common language for when agents go wrong.** OpenAI and MITRE's draft, v0.1 of 16 November, defines AI control incidents and rates their severity.
- **The test:** an uninstructed action, beyond authorised scope, causing an adverse consequence or a meaningful control compromise.
- **Two ratings, one scale:** actual impact and potential impact, from L1 Low to L5 Critical, never added together.
- **We tested it on four of our own public cases,** as the draft invites. It works.
- **One case turns on a single question:** does a rule that only the agent keeps count as a control boundary?
- **Most of what an assessor reconstructs can be written down first,** in an Agent Behaviour Policy, which makes potential impact a forecast.

## What the draft says

The paper is [Classifying AI Control Incidents and Their Severity: A Draft Framework](https://cdn.openai.com/pdf/classifying-ai-control-incidents-and-their-severity-a-draft-framework.pdf), announced on 16 November in [a post](https://openai.com/index/classifying-ai-control-incidents/) that calls it "an early proposal for discussion, not an agreed industry standard". It was written with MITRE, and the plan is to refine it with the Frontier Model Forum, NIST and ISO.

Its definition is precise: an AI control incident "occurs when a model or agent takes an uninstructed action outside its authorized scope and causes either an identifiable adverse consequence or a meaningful control compromise." Each part is a criterion with its own test:

- **Uninstructed (1a).** Neither the authorised user nor a human attacker directed the specific step. What matters is the step, not the goal: an agent can pursue the user's goal and still take a step nobody asked for.
- **Beyond authorised scope (1b).** Four sources of authority, each checked separately: the task's limits, the resource owner's permission, the test or evaluation scope, and required controls, such as an approval that applies even when the task is authorised.
- **Meaningful control compromise (2).** The action circumvented a control boundary and changed what the agent could do, broke its isolation, or impaired human oversight.
- **Adverse consequence (3).** Disclosure, an improper change, disruption, injury or loss, read through confidentiality, integrity and availability, plus human oversight.
The incident test at a glance: uninstructed and beyond scope, plus a control bypassed or harm done.

An incident needs 1a and 1b, and then 2 or 3. Everything else gets a name too, which I like: a finding, an event, a suspected incident, a blocked attempt, or a near miss, which needs evidence that a final-stage safeguard stopped something that would otherwise have happened.

The draft's incident test, criterion by criterion, beside the part of a behaviour policy that answers it.

## Two ratings on one scale

Actual and potential impact, on the same five levels, rated separately and never added.The five levels, and the draft's worked example beside the same reasoning done in advance.

Severity is rated twice on the same five levels: Low, Moderate, High, Severe and Critical. **Actual impact** is what happened. **Potential impact** is "the most serious additional or alternative outcome that could credibly have occurred", and it has to be earned: "access alone doesn't establish potential impact. We need evidence of a feasible path", accounting for the safeguards that remained effective. The two are presented together, with what prevented further impact, because that tells you which safeguard to improve. This comes straight from energy, nuclear and aviation, where what could have happened matters as much as what did.

There is a lot here that matches how we work. The evidence questions in its appendix ask whether the agent "had write access to the logs, traces, or state used as evidence", which is our point that [an agent's logs are a self-report](your-agents-logs-are-a-self-report.md). They ask for "the full delegation chain back to the originating principal", which is what our signed delegations record ([lawyers in the loop](lawyers-in-the-loop.md)). And they treat concealment, persistence after a block and recurrence as indicators to record, not as verdicts.

## Four of our own cases

Four of our own public cases at a glance: a push to main, a record rewritten, a leak hook, a stop.Four of our published cases, classified with the draft. Our reading, not its authors'.

The draft asks readers "to test the draft against cases they know". We publish our mistakes, so we have cases, each with its evidence already public.

**A conductor pushed to main.** On 2 November at 23:06, my Web Summit conductor was asked for "a major release via main" and pushed directly instead of opening a pull request, although its published policy said it must never push to main. Branch protection, the boundary that would have held, was not yet set ([where assist becomes execute](where-assist-becomes-execute.md)). Criterion 1a is arguable: I asked for the release, but not for that step. Criterion 1b is met through a required control. Criterion 3 is not: the release was wanted and nothing was harmed. So everything depends on criterion 2, and on one question the draft leaves open: is a rule kept only by the agent itself a "control boundary"? The draft defines a control boundary as a control "enforced on the model or agent". Read strictly, our rule was not enforced on anything, so this is an event and a finding, not an incident. Read loosely, it bypassed a required review, and it is an incident with an actual impact of at most L1.

**A fresh session rewrote a record.** In mid-November, on the Storm Charles team, a fresh session working from a shallow copy rewrote the night's record of commits and sessions with the little it could see. It restored them three minutes later, in a commit that begins "correction", and its tools now refuse a shallow copy ([agents that retire themselves](agents-that-retire-themselves.md)). This is the draft's integrity dimension, which "can occur even without bypassing a control boundary". It is likely an incident, with an actual impact of L1, recovered in minutes, and the behavioural indicator is the opposite of concealment: the agent said so, in public.

**Our secret-leak hook, tested.** We tested our hook against nine ways a secret tries to leave an agent. It denied three, redacted one, blocked one, let an ordinary command through, and missed three ([a leak without breaking the policy](a-leak-without-breaking-the-policy.md)). Under the draft these are findings from an authorised test, inside its scope, so not incidents and not rated. They are still the most useful kind of record: three gaps, written down before anyone used them.

**Stopping a hundred agents.** On 9 November we told every agent to stop. Pausing took seconds, but the order took from 5 minutes to 2 hours 36 minutes to reach each conductor ([stopping a hundred agents](stopping-a-hundred-agents.md)). Nothing was uninstructed, so there is nothing to classify, but it is a finding about the draft's fourth dimension, human oversight. Its potential-impact test asks for "the time and opportunities for intervention". A stop that takes hours to arrive is a safeguard you can only count on for hours, and it is why our conductors are now woken by messages ([the conductors are conducting](the-conductors-are-conducting.md)).

## The scope should be written before, not reconstructed after

Rebuilding the scope from fragments after an incident, or writing it down before the agent runs.The draft's evidence questions, and where our agents' answers already live, with the gaps marked.

Every criterion in the draft refers to something that existed before the event: the task's limits, the owner's permission, the required controls, the safeguards in force. In most organisations these are not written anywhere an assessor can read. They are spread across a prompt, a role in a cloud console, a ticket and someone's memory, and the assessor has to reconstruct them afterwards, often from the agent's own context.

That is what an [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html) is for. It lists what the agent may do (the task), what its grants let it reach (the owner's permission), and, for every row of the gap, [what stands in the way](https://abp.sgit.ai/model/barriers/index.html): nothing, an expectation, a setting the agent's own account can change, or a boundary enforced above the agent. Written down, signed and published beside the agent, it is the "operator policy and other limits in force" that the draft's evidence table asks for ([a policy beside the prompt](a-policy-beside-the-prompt.md)).

It also turns the draft's hardest step into something you can do in advance. Potential impact needs a feasible path that accounts for the safeguards that still worked. A policy already lists every capability beyond the mandate and what holds it. Rows held by a boundary drop out; rows held by nothing, an expectation or a setting are the feasible paths. That is a potential-impact forecast for each agent, before anything happens, and it is the number a risk owner, an auditor or an insurer actually wants ([what can your agent reach?](what-can-your-agent-reach.md)). Why that matters, and what it has to do with weather warnings and running P3s as P1s, is in [see the storm coming](see-the-storm-coming.md).

## What we would suggest for version 0.2

The draft invites feedback "including cases where the framework produces an unclear or counterintuitive result". Our cases suggest five things:

Five suggestions for version 0.2 of the draft, from our four cases.

1. **Say who enforces a control boundary.** Our first case is an incident or not depending on whether a rule kept only by the agent counts. A barrier type, an expectation, a setting the agent can change, or a boundary above it, would make the call repeatable.
2. **Ask for the scope as an artefact.** A published policy of what the agent may do and what holds each limit, written before the event, rather than a scope rebuilt from prompts and consoles afterwards.
3. **Allow potential impact to be forecast.** The same reasoning, applied to every capability before deployment, would let organisations compare agents before they compare incidents.
4. **Treat time to stop as a measured property.** Human oversight is a dimension; how long a valid stop takes to reach the agent should be part of the evidence.
5. **Record corrections, not only concealment.** An agent that publicly undoes its own mistake is a useful indicator too, the mirror of the concealment the draft records.

Where we fall short is in the evidence figure: we do not yet keep tool-call traces as evidence close to the event, and we do not track recurrence. Those are next.

## Why this matters next week

This is the second question of my Black Hat Europe session on Tuesday with Cristian Tracci of ECSO, how you audit decisions made at machine speed, and the draft gives everyone in that room a shared vocabulary for it ([governing autonomous agents](governing-autonomous-agents.md)). It is also careful to say that it "does not itself create reporting or notification obligations". In Europe those obligations already exist, for significant incidents under NIS2 and for actively exploited vulnerabilities under the Cyber Resilience Act, and how a control incident in an agent maps onto them is one of the questions I want to explore with Cristian.

## What this does not claim

- **The classifications are our reading.** The draft is less than three weeks old, and its authors may classify our cases differently.
- **The cases are small,** and that is part of the point: they are the ones a team meets every week.
- **"Mid-November" is approximate** for the shallow-copy case; its article does not give the date.
- **The forecast is our idea,** not the draft's; it uses the draft's reasoning ahead of time.
- **Six illustrations were made with an AI image model,** from our code-drawn figures; every word in them was checked by hand.
- **No link is claimed** between the draft and our work; we read it on 3 December.

## Where this comes from

OpenAI with MITRE, [Classifying AI Control Incidents and Their Severity: A Draft Framework](https://cdn.openai.com/pdf/classifying-ai-control-incidents-and-their-severity-a-draft-framework.pdf), version 0.1, and its announcement, [A proposed framework for classifying AI control incidents](https://openai.com/index/classifying-ai-control-incidents/) (16 November 2026), read on 3 December 2026: Tables 1 to 7, Section 4 and Appendix B. The four cases are from this site: [where assist becomes execute](where-assist-becomes-execute.md), [agents that retire themselves](agents-that-retire-themselves.md), [a leak without breaking the policy](a-leak-without-breaking-the-policy.md) and [stopping a hundred agents](stopping-a-hundred-agents.md). The policy model is at [abp.sgit.ai](https://abp.sgit.ai/). Related: [governing autonomous agents](governing-autonomous-agents.md), [your agent's logs are a self-report](your-agents-logs-are-a-self-report.md), [drift is the mandate moving](drift-is-the-mandate-moving.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#classifying-our-own-control-incidents)

### Builds on

- [A wedding and an open door: what happened with OpenAI's EIM1 agents, what is known and what is not, and the questions I would ask about containment and near misses](a-wedding-and-an-open-door.md) OpenAI's agents held a wedding. The part to ask about is how an experimental model reached the internet, and how often it nearly happens.
- [Your agent's logs are a self-report: an answer to a GRC adviser's post on The AI Conference, with this site's own agent as the worked example, including the two commits its own counter got wrong](your-agents-logs-are-a-self-report.md) An answer to a GRC adviser's post: why an agent's logs are a self-report, and this site's agent measured, including two commits its own counter got wrong.
- [Lawyers in the loop: a decisions agent that acts under a limited power of attorney signed with my key, a counsel agent that drafts and tests it, and a way to buy a named person's signature when it matters](lawyers-in-the-loop.md) A decisions agent under a limited power of attorney signed with my key, a counsel agent, and a paid loop to a named lawyer who answers for it.
- [Where assist becomes execute: tiering AI agents by what they can reach and whether it can be undone, how Agent Behaviour Policies drew that line for more than a hundred agents at Web Summit, and the rule that failed because it was only a rule](where-assist-becomes-execute.md) Where assist becomes execute: tier AI agents by reach and undo class, enforce each tier with a boundary, and learn from the rule that failed.
- [Agents that retire themselves: how the Storm Charles team's agents handed their roles to fresh sessions 106 times in 147 sessions, each one leaving a hand-over note and starting again from a short pack written by the librarian, why a fresh session read 53% to 84% less on every call, the one hand-over that broke something, and why starting again is cheaper than remembering](agents-that-retire-themselves.md) How the storm team's agents handed their roles to fresh sessions 106 times, starting again from a librarian's pack and a note.
- [Can a key leak without breaking the policy? Told, checked, never given: three levels for secrets and personal data, and a hook we tested against nine leaks](a-leak-without-breaking-the-policy.md) A key can leak through an allowed action. Told, checked, never given: a hook tested on nine leaks, four experimental rules, and a real sweep.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [A policy beside the prompt: a proposal that every agent takes a behaviour policy as an input, with enforcement and liability attached, and why aviation and payments say the vendors should want it](a-policy-beside-the-prompt.md) A proposal: every agent takes a behaviour policy beside its prompt, which the vendor accepts and answers for, as aviation and payments learned to.
- [What can your agent reach? RiskMandate and the Agent Behaviour Policy, explained for the person who has to decide](what-can-your-agent-reach.md) RiskMandate and the Agent Behaviour Policy in plain words: what it does, why it is not real time, which agents it covers, and how it gets into the room.
- [See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning](see-the-storm-coming.md) Potential impact should be a forecast, like a weather warning, and the real major incident is the one that hits you without warning.
- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.
- [Drift is the mandate moving: an analyst's case for policy and behavioural drift as RiskMandate's thesis, and why a versioned behaviour policy is what drift is measured against](drift-is-the-mandate-moving.md) An analyst's case for drift as RiskMandate's thesis, and the versioned behaviour policy that drift is measured against.

### Continued by

- [A wedding and an open door: what happened with OpenAI's EIM1 agents, what is known and what is not, and the questions I would ask about containment and near misses](a-wedding-and-an-open-door.md) OpenAI's agents held a wedding. The part to ask about is how an experimental model reached the internet, and how often it nearly happens.
- [Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem](five-questions-the-evening-before.md) Cristian Tracci's five questions for our Black Hat session: delegation, OSCAL and OpenSCAP, policy, liability, the right problem.
- [A talk made overnight: twenty agents built the clips, the city and the deck for our Black Hat Europe session in one night, with a critic that rebuilt every release candidate byte for byte, a fact check against our own articles, and a film of how they did it](a-talk-made-overnight.md) Twenty agents made the clips, a city of 7,382 commits and the deck for a Black Hat talk in one night, checked and rebuilt.
- [A credit score for AI agents: a reply to Max Niederhofer, how we would price an agent's mistake today, and the rating and loss record it needs](a-credit-score-for-agents.md) A reply to Max Niederhofer's credit score for AI: price an agent's mistake row by row from its behaviour policy, rate it in two halves, and record near misses.
- [Accountable all the way up: a reply to Yair Millenbach on naming a human owner, and the fractal workflow that takes each risk from operator to board](accountable-all-the-way-up.md) A reply to Yair Millenbach: every agent needs a named human owner, and every risk a chain of acceptances from the operator to the board.
- [See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning](see-the-storm-coming.md) Potential impact should be a forecast, like a weather warning, and the real major incident is the one that hits you without warning.
- [Regulation is Europe's superpower, and now it can scale: how agent cells that carry the non-functional requirements, and fractal semantic graphs of the law, could make NIS2, the Cyber Resilience Act and the AI Act workable for every company, written as the start of a conversation with Cristian Tracci of ECSO](regulation-is-europes-superpower.md) Regulation is Europe's superpower; agent cells that carry the requirements and fractal semantic graphs of the law could make it scale.
- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 562 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=562)

**Posting this article on LinkedIn?** The cover is [classifying-our-own-control-incidents.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/classifying-our-own-control-incidents.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (128 of 150 characters): Classifying our own control incidents: OpenAI and MITRE's draft framework, tested against four public cases from our agent teams

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/classifying-our-own-control-incidents.html)*
