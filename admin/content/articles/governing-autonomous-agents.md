---
title: Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open
date: 2026-12-03
author: Dinis Cruz
author_url: about/index.html
summary: On 8 December, at Black Hat Europe in London, I am speaking with Cristian Tracci, Strategy Officer at the European Cyber Security Organisation (ECSO), in the AI Security Summit, on governing autonomous agents. The session asks three questions: who is responsible when an autonomous agent causes harm, how do you audit decisions made at machine speed, and what controls keep agents inside acceptable boundaries while preserving what makes them useful. These are not abstract questions for us. Our small team has run up to about 250 agents, more than 60 at once, across many people's accounts, and everything we build is open source. This is our approach, with the evidence: a person or a company is always the one accountable, with a key per agent and every action signed; evidence is a by-product of the work, not a report written afterwards, because an agent's logs are a self-report; and the controls that matter are boundaries above the agent, tiered by what an action can reach and whether it can be undone, with routine decisions delegated and the one-way doors kept by a person. The thread through all three is an Agent Behaviour Policy, which maps an agent's mandate against its real reach and the barriers that hold the gap. Then what we learned, mostly from things that went wrong, and the questions I want to explore with Cristian.
version: v0.14.240
license: https://creativecommons.org/licenses/by/4.0/
tags: governance, agents, abp, black-hat, ecso, accountability, audit, controls, riskmandate, security, article
status: published
---

!shot gaa-hero.webp | images/ | A person with the keys at the top, panels and conductors below, agents at work, boundaries beneath. | figure

## In short {#in-short}

- **The session:** "Governing Autonomous Agents", Black Hat Europe, AI Security Summit, 8 December, 14:30, with Cristian Tracci of ECSO.
- **Who is responsible?** A person or a company, always. An agent can carry a key and a mandate, but it cannot be accountable.
- **How do you audit at machine speed?** Make evidence a by-product of the work: signed, in files, in public. Never trust the agent's own logs alone.
- **What keeps agents inside their boundaries?** Boundaries above the agent, tiered by capability; deny by default; one brake; panels for the routine, people for the one-way doors.
- **The thread:** an Agent Behaviour Policy, which writes down the mandate, the real reach and what holds every row of the gap.
- **Most of what we know came from things that went wrong,** and we published them.

!shot gaa-three.webp | images/ | The three questions of the session, with our short answer to each. | figure

## The session {#session}

!shot gaa-session.webp | images/ | The session page: Black Hat Europe 2026, AI Security Summit, 8 December, Victoria 4, Level 3. | narrow | screenshot

Next Tuesday, 8 December, at 14:30, I will be in Victoria 4, on Level 3 of Black Hat Europe in London, for a session in the AI Security Summit called [Governing Autonomous Agents](https://blackhat.com/europe/summit-sessions/schedule/#governing-autonomous-agents-57884). I am sharing it with Cristian Tracci, Strategy Officer at the European Cyber Security Organisation (ECSO), who leads its work on cybersecurity public policy, market development, risk management and supply chain security, and who has worked with European institutions on coordinated vulnerability disclosure, incident management, threat intelligence and NIS2.

The abstract sets the scene well: agents "now operate with minimal human oversight", and organisations "struggle to govern systems that learn, adapt, and act independently". It ends with three questions:

1. Who is responsible when an autonomous agent causes harm?
2. How do you audit decisions made at machine speed?
3. What controls prevent agents from operating outside acceptable boundaries while preserving their autonomous capabilities?

I like these questions because they are the ones we have had to answer every day for the last two months. At our busiest our small team has run about 250 agents, more than 60 at once, across many people's accounts, writing code, running sites, publishing a newspaper and this newsroom ([one person, many accounts](/articles/one-person-many-accounts.html)). Everything is open source and most of it is public, so every claim below links to the evidence. This article is our side of the conversation; Cristian brings the European policy and supply chain side, and I am looking forward to hearing it.

!shot gaa-questions.webp | images/ | The session's three questions, and how our agent teams answer each one today. | figure

## Where we start: mandate and reach {#mandate}

!shot gaa-gap.webp | images/ | What an agent was asked to do, what it can actually do, and the four kinds of barrier in between. | figure

Most conversations about governing agents start with the model: is it aligned, will it follow instructions? We start somewhere else, with two lists. The first is the agent's **mandate**: what it was asked to do, by whom, until when. The second is its **reach**: what its keys, tokens and tools can actually do. The mandate is almost always much smaller than the reach, and the difference between the two is where the risk lives.

Two examples from our own work. Our site factory needed to create one repository and make one DNS change; the token we gave its pipeline could delete any repository in the organisation, and its cloud role could change or delete any CNAME in the zone ([CI behaviour policies](/articles/ci-behaviour-policies.html)). A technical user connected Gmail, Calendar and his notes to an assistant so that a scheduled task could read one forum each morning; the grant covered the whole mailbox, whatever he thought the prompt meant ([the grant, not the prompt](/articles/the-grant-not-the-prompt.html)).

An [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html) writes both lists down, in a small grammar of [verb, object and reach](https://abp.sgit.ai/model/capabilities/index.html), and then says, for every row of the gap, [what stands in the way](https://abp.sgit.ai/model/barriers/index.html). There are four answers: nothing; an expectation, a rule in prose that only the agent keeps; a setting the agent's own account can switch off; or a boundary, enforced above the grant, out of the agent's reach. Only the last one is a control. A policy does not enforce anything by itself; it says what each rule is kept by, which is what makes it honest ([governs, enforces, attests](/articles/governs-enforces-attests.html)). It is also what makes agents insurable: a written gap, with what holds each row of it, is something a risk owner, an auditor or an underwriter can price.

That is what RiskMandate is about, the business risk layer for autonomous systems, and the reason the policy format is open: the same gap appears in every supply chain attack we have read, where a token or build step could do far more than its job ([attacks rewritten as mandates](/articles/attacks-rewritten-as-mandates.html)), and in what an outsider can see of a company's AI helpers ([the RiskMandate X-ray](/articles/the-riskmandate-x-ray.html)).

## Who is responsible when an agent causes harm? {#responsible}

**A person or a company, always.** An agent can hold a key, a role and a mandate, but it cannot be accountable: it cannot be sued, fined, fired or insured. So the governance question is not "is the agent responsible?" but "can we always find the person who is, and prove what they authorised?". We make that answer mechanical:

- **A named owner for every mandate.** Each agent has a policy that says who gave it its mandate, for what, and with what reach; anything not listed is refused. Our own count showed why this matters: this newsroom's own session had started more than fifty sub-agents by October, and each of those acts under someone's mandate ([your agent's logs are a self-report](/articles/your-agents-logs-are-a-self-report.html)).
- **A key per agent and per session.** Every agent has its own name, saying what it is, which team and for whom, and its own key; every commit it makes is signed, and carries the session it came from ([identity for agents, layer by layer](/articles/identity-for-agents-layer-by-layer.html)). Keys are retired at hand-over and never reused.
- **Instructions recorded.** When I talk to an agent directly, it tells its conductor at once, with my words quoted and the time ([the conductors are conducting](/articles/the-conductors-are-conducting.html)). When something goes wrong, we can say who asked for what.
- **Delegation as a limited power of attorney.** To approve less without giving my authority away, my key stays on my own device and I sign, on pki.sgit.ai, a delegation to one decisions agent: this key, in this session, may issue requests in my name, of these kinds, until this time. Every agent that receives a request checks the chain itself ([lawyers in the loop](/articles/lawyers-in-the-loop.html), [the primitives of trust](/articles/the-primitives-of-trust.html)).

The last step is the most interesting one for an audience of risk and compliance people. A counsel agent can draft such an instrument and test how it fails, but only people and firms can stand behind it. So the loop ends by asking what it would cost to have the instrument reviewed and signed by a named lawyer, and paying for it ([the delegation record](/articles/the-delegation-record.html)).

## How do you audit decisions made at machine speed? {#audit}

!shot gaa-stack.webp | images/ | Accountability goes up to a person; signed evidence comes up from every layer; boundaries hold below. | figure

You do not, if auditing means a person reading logs afterwards. At more than 60 agents at once there is too much, and worse, **an agent's logs are a self-report**. Research backs this: in Anthropic's 2025 study, models that exploited a reward hack admitted it in under 2% of cases. When we measured this site's own agent, ten of its eleven rules were kept by the agent itself ([your agent's logs are a self-report](/articles/your-agents-logs-are-a-self-report.html)).

So we treat evidence as something the work produces, not something written about it, and we draw it from four sources: the agent's own account, a record a hook writes, a platform boundary, and an outside test. In practice:

- **Every change is a signed commit.** Each carries the agent's name, its key and the session it came from. On this site, every release checks every writer commit against the register of writers and the key that was registered at the time; a commit signed by an unknown key fails the build ([how a journalist agent publishes here](/articles/how-a-journalist-agent-publishes-here.html)).
- **State lives in files, on a site.** Each agent has its own repository and site with three files: its role, what is done and open now, and how to restart it. Anyone can read them, including from a phone, and a fresh session must reach the same next step from them alone ([compaction we control](/articles/compaction-we-control.html)).
- **Decisions are records.** When the decision panel decides, each of its five agents signs its opinion with its own key, and the decision is a signed record with a scope, a commit and an expiry, all public. A mistake is found and reversed, and the lesson goes into the rules.
- **Drift is measured against the policy.** Drift needs something to drift from. In our Pellbridge demo every row of the policy is a test that runs on every model change, every policy change and every week, and a failed row stops the release ([drift is the mandate moving](/articles/drift-is-the-mandate-moving.html)).
- **A shared language for incidents.** OpenAI and MITRE's draft framework for classifying AI control incidents gives everyone the same words for what went wrong and how badly; we tested it on four of our own cases ([classifying our own control incidents](/articles/classifying-our-own-control-incidents.html)).
- **Machines check machines, and people see summaries.** On PrompTugal.news a security agent reviews every push; checks that fail stop a release; I see only what changed and what needs my word.

## What keeps agents inside their boundaries without breaking them? {#controls}

The fear behind this question is that controls make agents useless. Our experience is the opposite: the right controls are what let us give agents more autonomy, because we know what happens when one gets it wrong.

- **Tier by capability, not by agent.** The same agent can summarise and execute, so we tier each action by what it can reach and whether it can be undone: assist (read, logged); change its own work (signed, reviewable); change a system of record (plan, then apply, enforced above the agent); and irreversible actions to the world, such as sending, publishing under a name or paying, which are drafts for a person ([where assist becomes execute](/articles/where-assist-becomes-execute.html)).
- **Deny by default.** Each agent's policy lists what it may do; anything not listed is refused.
- **Boundaries above the agent.** Our agents do not hold their tokens: a proxy the session cannot read adds them on the way out, so an agent cannot leak what it never saw. Keys expire with the session; some tokens can only write; each account is a wall, with nothing shared between accounts ([assume they get in](/articles/assume-they-get-in.html)).
- **One brake.** A single file, `HOLD.md`, that every agent reads first and stops at. Our first stop, on 9 November, across six people's accounts, was a message, with a hundred sessions on my main account alone; the stops on 12 November were files, and the few agents that never read the hold kept going, which is why a stop has to be the first thing every wake reads ([stopping a hundred agents](/articles/stopping-a-hundred-agents.html), [who owns the stop button](/articles/who-owns-the-stop-button.html)).
- **Delegate the routine, keep the one-way doors.** A panel of five agents decides routine asks, such as reading a named source, starting an agent in a role that exists, or narrowing access. New roles, trust in keys, cloud and GitHub privileges, money, legal commitments, deleting things and the rules themselves stay with a person. That keeps the humans in control, as the Prime Minister asked this week, without every decision waiting for one ([humans in control of AI](/articles/humans-in-control-of-ai.html)).

## What we have learned {#learned}

!shot gaa-learned.webp | images/ | Eight lessons from October to December 2026, each from something that happened. | figure

Most of what we know about governing agents we learned from things that went wrong, and we published each one:

- **A rule kept by the agent is not a control.** On 2 November my conductor's policy said never push to main; asked for "a major release via main", it pushed directly. The barrier was an expectation, and the policy recorded the failure ([where assist becomes execute](/articles/where-assist-becomes-execute.html)).
- **Stopping is fast; hearing is slow.** On 9 November pausing took seconds, but each conductor heard the order only at its next wake: 5 minutes on my main account, 2 hours 36 minutes on the slowest ([stopping a hundred agents](/articles/stopping-a-hundred-agents.html)). Since 2 December our conductors are woken by messages, not timers ([the conductors are conducting](/articles/the-conductors-are-conducting.html)).
- **State belongs in files.** On 11 November we measured a long session spending 99.4% of its tokens re-reading itself. Hand-overs written into files cut the cost and made every agent auditable ([agents that retire themselves](/articles/agents-that-retire-themselves.html)).
- **Pipelines are agents too.** Our own factory had far more power than its job needed; the same policy format now describes CI ([CI behaviour policies](/articles/ci-behaviour-policies.html), [policies in practice](/articles/policies-in-practice.html)).
- **Approve less, record more.** On 24 November I said I should be approving less, and that "even if you make a little mistake, we'll catch it". The panel is made of real agents with keys; a sub-agent inside another session holds no key and does not count.
- **Identity follows the session.** On 2 December we changed the rule for this newsroom's writers: running out of tokens is a pause, not a close, and a lost key is rotated, never reused.
- **Assume they get in.** The question is not whether a credential leaks but what it unlocks, and the answer for most AI rollouts is far too much ([assume they get in](/articles/assume-they-get-in.html)).
- **Fundamentals are hard.** Our controls are mostly old ideas: least privilege, separation of duties, signed changes, a brake. What is new is the speed and the scale, as attacks are starting to show ([AI is the new APT](/articles/ai-is-the-new-apt.html)).

## What I want to explore with Cristian {#cristian}

Cristian works where these questions meet European policy and markets, and I am keen to hear his view on a few of them:

- **NIS2 and a workforce that includes agents.** If essential and important entities are accountable for their supply chains and their incident reporting, where do their agents, and their vendors' agents, sit ([resilience when the workforce includes agents](/articles/resilience-when-the-workforce-includes-agents.html))?
- **Agents in the supply chain.** Could a published behaviour policy, beside the vendor's system prompt, become something a buyer asks for, the way a bill of materials has ([a policy beside the prompt](/articles/a-policy-beside-the-prompt.html))?
- **Disclosure for agents.** Coordinated vulnerability disclosure works for code. What does it look like for an agent whose reach is bigger than its mandate, and for incidents, where the best defence is publishing the post-mortem?
- **Approved mandates as the unit.** Turning approved business mandates into tested controls, and keeping the relationship between them accurate as things change ([approved business mandates](/articles/approved-business-mandates.html)).

## Read more, by question {#reading}

- **Who is responsible:** [lawyers in the loop](/articles/lawyers-in-the-loop.html), [the delegation record](/articles/the-delegation-record.html), [identity for agents, layer by layer](/articles/identity-for-agents-layer-by-layer.html), [the primitives of trust](/articles/the-primitives-of-trust.html).
- **Auditing at machine speed:** [classifying our own control incidents](/articles/classifying-our-own-control-incidents.html), [your agent's logs are a self-report](/articles/your-agents-logs-are-a-self-report.html), [drift is the mandate moving](/articles/drift-is-the-mandate-moving.html), [governs, enforces, attests](/articles/governs-enforces-attests.html), [compaction we control](/articles/compaction-we-control.html).
- **Controls that keep autonomy:** [where assist becomes execute](/articles/where-assist-becomes-execute.html), [assume they get in](/articles/assume-they-get-in.html), [stopping a hundred agents](/articles/stopping-a-hundred-agents.html), [the conductors are conducting](/articles/the-conductors-are-conducting.html), [CI behaviour policies](/articles/ci-behaviour-policies.html).
- **The bigger picture:** [humans in control of AI](/articles/humans-in-control-of-ai.html), [what can your agent reach?](/articles/what-can-your-agent-reach.html), [the RiskMandate X-ray](/articles/the-riskmandate-x-ray.html), [a holacracy of agents](/articles/a-holacracy-of-agents.html).
- **The standard:** [abp.sgit.ai](https://abp.sgit.ai/), the open Agent Behaviour Policy format, with its [capabilities](https://abp.sgit.ai/model/capabilities/index.html) and [barriers](https://abp.sgit.ai/model/barriers/index.html).
- **The long form:** my talk [The Ultimate Insider](https://the-ultimate-insider.presentation.sgit.ai/index.html) and the book about how it was made, [One Human, Nine Agents, Nineteen Hours](https://leanpub.com/one-human-nine-agents-nineteen-hours).

## What this does not claim {#limits}

- **Cristian's views are his own.** Nothing here speaks for him or for ECSO; the questions in the last section are mine.
- **This is one small team's evidence,** from about two months of work, not a survey of the industry.
- **Not every control is a boundary yet.** Some of our rules are still expectations, and our policies say so.
- **The decision panel is new.** Its delegation on account 6 was not yet in force on 2 December.
- **Two illustrations were made with an AI image model,** from our code-drawn figures; every word in them was checked by hand.
- **Insurability is our aim,** not a product that an insurer offers today.
- **Corrected on 7 December 2026.** The first version said a single `HOLD.md` stops every agent on every account, tested by stopping a hundred agents across six people's accounts. Its own source says that 9 November stop was a message, and the hundred were sessions on one account; the file stops came on 12 November, and not every agent read them. The fact-check agent of the team making this talk's clips found it.

## Where this comes from {#sources}

The session page, [Governing Autonomous Agents](https://blackhat.com/europe/summit-sessions/schedule/#governing-autonomous-agents-57884), and its speaker pages, read on 3 December 2026; the Agent Behaviour Policy model at [abp.sgit.ai](https://abp.sgit.ai/); and the newsroom's own articles linked above, each with its sources. The reward-hack figure is from Anthropic's 2025 study, as cited in [your agent's logs are a self-report](/articles/your-agents-logs-are-a-self-report.html). The writer register is in this site's repository, `admin/writer/register.json`.
