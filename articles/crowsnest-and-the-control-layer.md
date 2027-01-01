# Crowsnest and the control layer: a debrief on a security contract engine that sits outside the agent, turns policies into checks with evidence, maps them to fifteen frameworks and runs in the customer's own estate, and four places where we could try it with our agents, sgit.ai

> Today I was briefed by Robert Erenberg-Andersen, founder and CEO of Crowsnest. My reading of what they do is that they work on the control layer. That is the thing outside the agent that takes a policy, such as one of our Agent Behaviour Policies, and checks that it is still valid and still being kept. It tracks decisions and helps make them. Their own pages call it a security contract engine: you write a contract in plain language, a framework template or code; it connects to your systems through APIs, webhooks or agents; and it checks every contract on every change and keeps the evidence. It maps that evidence to fifteen frameworks, from ISO 27001 and DORA to NIST and NIS2, and every plan runs on the customer's own infrastructure with an on-prem AI model. There is no SaaS. Two ideas in it matter for us. The first is enforcement as code, which we have been building ourselves in a secure harness, hooks and a sidecar repository, and would rather not maintain alone. The second is mapping actions to standards, so that doing a thing shows which controls it meets. Their code is not open yet, so I propose we build an open digital twin of part of their platform as one of our deliveries. I also propose four first use cases from our own agents: the publishing gate, the licences of our powerful agents, agents changing the pipeline that checks them, and recording my yes.

*Source: <https://newsroom.sgit.ai/articles/crowsnest-and-the-control-layer.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Crowsnest and the control layer: a debrief on a security contract engine that sits outside the agent, turns policies into checks with evidence, maps them to fifteen frameworks and runs in the customer's own estate, and four places where we could try it with our agents

# Crowsnest and the control layer: a debrief on a security contract engine that sits outside the agent, turns policies into checks with evidence, maps them to fifteen frameworks and runs in the customer's own estate, and four places where we could try it with our agents

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-15 · [article v1.2.0, 3 versions](versions/crowsnest-and-the-control-layer.md) · [newsroom v0.14.335](https://newsroom.sgit.ai/admin/versions.html) · crowsnestcontrol-layerenforcement-as-codepolicy-as-codecompliancestandards-mappingagent-behaviour-policylicence-to-operatedigital-twindebriefarticle

***Abstract:** Today I was briefed by Robert Erenberg-Andersen, founder and CEO of Crowsnest. My reading of what they do is that they work on the control layer. That is the thing outside the agent that takes a policy, such as one of our Agent Behaviour Policies, and checks that it is still valid and still being kept. It tracks decisions and helps make them. Their own pages call it a security contract engine: you write a contract in plain language, a framework template or code; it connects to your systems through APIs, webhooks or agents; and it checks every contract on every change and keeps the evidence. It maps that evidence to fifteen frameworks, from ISO 27001 and DORA to NIST and NIS2, and every plan runs on the customer's own infrastructure with an on-prem AI model. There is no SaaS. Two ideas in it matter for us. The first is enforcement as code, which we have been building ourselves in a secure harness, hooks and a sidecar repository, and would rather not maintain alone. The second is mapping actions to standards, so that doing a thing shows which controls it meets. Their code is not open yet, so I propose we build an open digital twin of part of their platform as one of our deliveries. I also propose four first use cases from our own agents: the publishing gate, the licences of our powerful agents, agents changing the pipeline that checks them, and recording my yes.*

The control layer: outside the agent and its harness, turning policies into checks, evidence and decisions.The crow's nest over the harness: contracts, checks, evidence and decisions. Made with Nano Banana 3.

## In short

- **The briefing.** Robert Erenberg-Andersen, founder and CEO of Crowsnest, walked me through their product today.
- **The control layer.** Crowsnest works outside the agent. It takes a policy, checks it is still valid and still kept, tracks decisions and helps make them.
- **A security contract engine.** Write a contract in plain language, a framework template or code. Crowsnest checks it on every change and keeps the evidence.
- **Fifteen frameworks.** The evidence maps to ISO 27001, DORA, PCI DSS, SOC 2, NIST, NIS2 and more.
- **In the customer's estate.** Every plan runs on customer-deployed infrastructure, with an on-prem AI model. There is no SaaS.
- **Enforcement as code.** It is what we have been building ourselves. We would rather not maintain all of it alone.
- **A digital twin.** Their code is not open yet, so we build an open simulation of part of the platform as one of our deliveries.
- **Four use cases to start.** The publishing gate, licences for powerful agents, agents changing their own checks, and recording my yes.
- **Early days.** A first conversation, public pages and our own work. No agreement yet.

## The briefing

I was with Robert Erenberg-Andersen, founder and CEO of Crowsnest, and asked him to brief me on what they build. Their [about page](https://www.crowsnestsecurity.com/about) describes him as a former US Marine Corps cyber operator who led global security at Red Hat and held senior security roles at Maersk and at a large European financial institution. His co-founder and CTO, Hillay Amir, was deputy for cyber security in EMEA at Red Hat.

My understanding after we talked: they act on the **control layer**. That is the entity that works outside the agent. It takes, for example, one of our behaviour policies, and:

- lets the agent operate under it;
- makes sure the policy is still valid and still being kept;
- tracks the decisions made under it;
- also helps make those decisions.

The control layer is the piece we keep pointing at and have been building in parts. So the job of this article is to map what they do, where it meets what we have built, and propose where to start working together.

## What Crowsnest is, from its own pages

Crowsnest calls itself "a security contract engine that continuously validates that every system across your environment is protected the way you intend" ([Crowsnest](https://www.crowsnestsecurity.com/)). Its line on the problem: "Your controls say one thing. Your systems say another."

The product works in three steps (their words):

1. **"Author the contract."** In "natural language, framework template (NIST, ISO, DORA, ...) or code. Author once, version it, ship it."
2. **"Reach every system."** "Anywhere we can hit an API, fire a webhook, or run an agent, we're in. Cloud, on-prem, bare metal."
3. **"Evidence, in real time."** "Every contract evaluated on every change. Drift surfaces immediately, audit-ready by default."

**Modules.** Control compliance automation; SDLC validation and enforcement; risk quantification; and "precognitive security", which forecasts future non-compliance and is marked "Coming 2027".

**Agents.** The SDLC module is where agents come in: "Whether your SDLC is human or agentic, Crowsnest validates every code commit at every pipeline stage against your security policies" ([Crowsnest](https://www.crowsnestsecurity.com/solutions/ai-sdlc-security-validations)).

**Frameworks.** "Stay compliant across 15 frameworks simultaneously": ISO 27001, DORA, PCI DSS 4.0.1, SOC 2, NIST CSF 2.0, NIST Privacy, NIST SP 800-53 and 800-171, CMMC 2.0, HIPAA Security, CIS v8, NIS2, MITRE ATT&CK, FedRAMP Moderate and custom.

**Where it runs.** All three plans on the [pricing page](https://www.crowsnestsecurity.com/pricing) include "customer-deployed infrastructure" and an "on-prem AI model":

- from US$500 a month;
- from US$4,000 a month;
- Enterprise, on request.

**How it thinks about agents.** Their CTO's [October post](https://www.crowsnestsecurity.com/blog/the-fridge-was-set-to-cold) puts it well:

- "A security control does not exist unless the system is actively enforcing it at runtime."
- Checks should run "alongside the autonomous agent runtime".
- Checks test against "cryptographically signed behavioral invariants".
- Export "only cryptographic state proofs and drift alerts, never raw customer or operational payloads".

**Open source.** Their GitHub organisation has an [open-source repository](https://github.com/crowsnest-security/open-source) that is still a placeholder. Some of what Robert described, the agent-specific parts above all, is from our conversation rather than their public pages. I mark it that way below.

## Where the control layer sits

There are three places a rule about an agent can be kept:

| Where | What keeps the rule | How strong |
|---|---|---|
| Inside the agent | The prompt and the policy it reads; the agent keeps the rule if it chooses to | Weakest |
| In the harness around it | Hooks, sandboxes, kernel rules, CI checks: enforcement close to each action | Stronger |
| In the control layer | Something outside both that holds the policy, checks the harness is doing its job, keeps the evidence, and knows who decided what | What auditors and boards ask about |

We learned this the hard way:

- In [Are hooks the sweet spot?](are-hooks-the-sweet-spot.md) I measured this site's own writing session. It had eleven rules, and only one was kept by something other than the agent.
- In [Where a check runs](where-a-check-runs.md) the rule became: a test the agent runs itself is "a setting the agent could skip".

The control layer is how you stop relying on the agent's good will, and also on the harness's.

## Enforcement as code, and what we have built

Crowsnest is moving into enforcement as code: the contract is the code, and it is checked against the real system on every change. We have done a fair amount of the same, and it is worth listing, because it shows how a technology and a company should divide the work:

- **[SHarness](introducing-sharness.md),** our secure harness. A behaviour policy enforced by the Linux kernel for every process an agent starts, outside the agent's own environment.
- **[Hooks](are-hooks-the-sweet-spot.md)** that block some tool calls as they happen.
- **[The sidecar repository](the-sidecar-repository.md).** A second repository no agent can write to, holding the policies and approvals, and checking every release against them.
- **[Cedar](cedar-and-the-policy-vault.md)** as the policy language to adopt rather than compete with. Five of our rules compiled to Cedar and tested.
- **[Proven controls](proven-controls-for-agents.md).** Every control is tested with a deliberately non-compliant change that must fail.
- **[Every rule needs a control](every-rule-needs-a-control.md).** Our behaviour-policy rules mapped one by one to the control that keeps them.

Here is the honest part. We do not want to be maintaining all of this harness. Every one of these pieces is code we wrote, that agents can change, and that someone has to keep running. In [The rules of the game](the-rules-of-the-game.md) we counted 62 of 227 commits touching the workflow, the validator, the tests or the build scripts.

That is why companies like Crowsnest exist. Our part is to write the policy, in the open, as an Agent Behaviour Policy. Their part is to run the enforcement and the evidence reliably, inside the customer's estate. The policy is the interface between us.

## From an action to a standard

One action, one contract, the controls it meets, and the frameworks those controls belong to.An action to a standard as a rail map: release, contract, controls, frameworks. Made with Nano Banana 3.

The second idea I like is mapping. Crowsnest maps each check to the controls of the frameworks it supports, and Robert described going further: maps and graphs of standards, so that when an action is taken you can say which parts of which standards it meets. If you do this, you comply with X, Y and Z, and here is the evidence.

That connects directly to work we have published:

- **[Four frameworks, one agent](four-frameworks-one-agent.md)** read the OECD classification, NIST AI RMF, Japan's guidelines and the EU AI Act side by side, as a graph.
- **[Your agent's logs are a self-report](your-agents-logs-are-a-self-report.md)** mapped this site's agent to ISO 42001 Annex A and NIST AI RMF.
- **[Proven controls for agents](proven-controls-for-agents.md)** quotes the idea that one control can answer several frameworks at once, "no screenshots".

Two things to add on our side:

- **AI-specific frameworks.** Crowsnest's public list is security frameworks. The AI-specific ones are missing from it: the EU AI Act, ISO 42001, NIST AI RMF and the OWASP Top 10 for Agentic Applications. Our graphs already cover some of these.
- **Customisation.** The mapping has to be customised to each customer. One bank's reading of a DORA requirement is not another's, and the customer's own policies sit above any framework. So the mapping should be a graph the customer can edit and version, not a fixed table. That is how our graphs work: data in a vault, open to change, with the history kept.

## On-prem, and an MVP

Crowsnest deploys on premises. That makes a lot of sense: the customers who need this, banks, logistics, defence, will want it inside their own estate. Their pricing page confirms it for every plan, and their CTO's rule is that only proofs and alerts leave.

They do not have a SaaS offering. We do not need one either to connect the dots. Everything we do is open source, our state lives in encrypted vaults, and our sites are static. That is enough for an MVP that anyone can run.

## A digital twin of the control layer

An open twin of part of the control layer, built from public pages and the briefing, ready to swap for the real thing.The open twin beside the on-prem engine, the same four plugs in each. Made with Nano Banana 3.

Crowsnest is not open source yet. So I propose we build a digital twin: an open simulation of part of their platform, made from their public pages and what Robert told us. It would be one of the Factory deliveries, like the ones in [The cell borrows its experts](the-cell-borrows-its-experts.md). We have built twins before: of AWS in [AWS from the vault](aws-from-the-vault.md), and of an invented retailer and bank.

The twin would have four parts:

1. **Contracts.** A small set written three ways: plain language, a framework template, and code. Versioned in a vault.
2. **An evaluator.** It runs each contract against our real repositories and agents on every change: push, release, licence, post.
3. **An evidence log.** One signed record per check: pass or fail, the commit, the contract, the control. Kept like our licence ledger.
4. **A framework graph.** Contracts linked to controls, and controls to frameworks, editable per customer, starting from the ISO 27001 and DORA controls Crowsnest lists and the AI frameworks we have mapped.

The rule for the twin: same shape as the real thing, so that where Crowsnest can be deployed, it replaces the twin without changing the contracts. Where the twin guesses, it says so.

## Four use cases to start

Four first use cases from our own agents, each with a contract, where it is checked and the evidence it leaves.The four use cases as scenes: gate, live licence, locked checks, recorded yes. Made with Nano Banana 3.

Each of these is real, runs today, and has a weak spot that a control layer outside the agent would fix.

**1. The publishing gate.**

- **Today:** this site is released by an agent. The validator refuses an unsigned commit, a changed one or a second writer ([One writer, one key](one-writer-one-key.md)), and a leak scan runs before every commit. But much of this runs in the writer's own session ([How a memo becomes a release](how-a-memo-becomes-a-release.md)).
- **Contract:** no release without a signed writer commit, a clean leak scan, passing tests and no private names.
- **Checked:** outside the session, on every release.
- **Evidence:** a record per release, mapped to change management and secure development controls.

**2. Licences for our powerful agents.**

- **Today:** some of our agents have a lot of power: a maestro starts and stops sessions, and a licence agent decides who may work. Their licences have conditions, "can reach but may not do" lists, budgets and a halt line, kept in a ledger ([The licence agent](the-licence-agent.md)).
- **Contract:** each licence condition, evaluated on every change the agent makes, not once at the start of a session.
- **Checked:** in the control layer. This is the real-time licence I proposed after [Skydive](skydive-and-real-time-licences.md).
- **Evidence:** the ledger, now with proof that conditions held.

**3. Agents changing the checks that judge them.**

- **Today:** our agents can edit the workflow, the validator and the tests that check them, and they have ([The rules of the game](the-rules-of-the-game.md)).
- **Contract:** a change to the pipeline, the validator or the tests needs a recorded human yes, and runs with the old checks first.
- **Checked:** in CI. This is Crowsnest's SDLC module, aimed at an agentic SDLC.
- **Evidence:** a record per commit that touches a check.

**4. Recording my yes.**

- **Today:** posting, outreach, spending and publishing need my yes. A decisions agent already issues "only my verbatim answers" under a limited power of attorney ([Lawyers in the loop](lawyers-in-the-loop.md)).
- **Contract:** no post, payment or outreach without a recorded, signed yes that matches the action.
- **Checked:** before the action.
- **Evidence:** the decision and the action, linked. This is Crowsnest helping to make decisions as well as tracking them.

## How we could work together

The split I would propose:

- **From us, in the open:** the policies (Agent Behaviour Policies and Licences to Operate), the twin, the framework graphs, and the use cases above, with our real data where it is not private.
- **From Crowsnest:** the contract engine, the evaluation inside the customer's estate, the evidence and its proofs, and the framework mappings they already maintain.
- **The common ground:** a contract format both sides can read. They already accept code and templates. If an Agent Behaviour Policy can be compiled into a Crowsnest contract, every customer who writes one gets enforcement and evidence for free.

First steps:

1. Robert reviews this map and corrects what I have wrong.
2. We pick one use case, the publishing gate is the smallest, and write its contracts both ways.
3. We build the twin around it and publish it, open source.

## What this does not claim

- **We have not used Crowsnest.** This is a debrief of one conversation and their public pages.
- **Some features are from the briefing, not their pages.** That covers the agent-specific control layer, decision tracking and help, and graphs of standards per action.
- **The contract language is not public.** Their pages say natural language, framework templates or code, but name no format.
- **Their open-source repository is a placeholder** so far.
- **No partnership is agreed.** Nothing here starts without both sides saying yes.
- **Prices are from their page today** and may change.

## Where this comes from

A voice memo of mine on 15 December 2026, recorded during the briefing with Robert Erenberg-Andersen of Crowsnest, who was there when I recorded it. Written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine.

The facts about Crowsnest are from its [site](https://www.crowsnestsecurity.com/), [about page](https://www.crowsnestsecurity.com/about), [pricing](https://www.crowsnestsecurity.com/pricing), [AI and SDLC page](https://www.crowsnestsecurity.com/solutions/ai-sdlc-security-validations), [blog](https://www.crowsnestsecurity.com/blog/the-fridge-was-set-to-cold) and [GitHub](https://github.com/crowsnest-security), read on 15 December 2026. Our own work is linked inline. The illustrations were made with Google's Nano Banana 3 through OpenRouter, from our own figures, and every word in them was checked against those figures.

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#crowsnest-and-the-control-layer)

### Builds on

- [Are hooks the sweet spot? Moving an agent's rules from hope into hooks, rule by rule, until enforcement moves off the machine](are-hooks-the-sweet-spot.md) One agent's eleven rules, moved from the prompt into hooks and tested: four fully, two mostly, three partly, two not at all, and a gap in the leak scan.
- [Where a check runs is part of the policy: tests as enforcers of Agent Behaviour Policies, and what moving them out of the agent's environment would gain, measured on this newsroom](where-a-check-runs.md) Tests as enforcers of behaviour policies, and what moving them out of the agent's environment would gain, measured on this newsroom.
- [SHarness: the secure harness we could not find, so we built it, a behaviour policy the Linux kernel enforces for every process an agent starts, and we would like your feedback](introducing-sharness.md) SHarness, the secure harness we built when we could not find one: behaviour policies the Linux kernel enforces on every process an agent starts.
- [The sidecar repository: a second repository the agent cannot write to, which checks every release against the policy, trusts signed checks instead of re-running them, and is the only thing that deploys, designed for an agent that is fully compromised](the-sidecar-repository.md) A second repository the agent cannot write to, which checks every release, trusts signed checks instead of re-running them, and is the only thing that deploys.
- [Cedar and the policy vault: a debrief on the policy language agents are adopting, where our behaviour policies and sgit vaults meet it, and a brief for the MVP](cedar-and-the-policy-vault.md) Cedar is mature and adopted; it lacks the why, the version in force and the evidence. A vault carries all three, and the demo shows it working.
- [Proven controls, for agents: an answer to Hem Pant's governance as code and Sondera's policy-as-code paper, with the column they leave open and the controls we have actually tried to break](proven-controls-for-agents.md) Hem Pant's governance as code and Sondera's policy-as-code paper, joined: who holds each control, and six controls we tried to break.
- [Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model](every-rule-needs-a-control.md) After a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what holds each one: fewer than half are held outside the model.
- [The rules of the game: a policy for which files an agent may change, and the least GitHub can enforce today without a new tool](the-rules-of-the-game.md) A policy for which files an agent may change, and the least GitHub can enforce on a public repository today without a new tool.
- [Four frameworks, one agent: iason's comparison of the OECD classification, the NIST AI RMF, Japan's guidelines and the EU AI Act, read against what runs here, with the evidence and the graphs](four-frameworks-one-agent.md) iason's comparison of four AI risk frameworks, mapped to the behaviour policy, the footprint and the graphs that run here, with the status of each row.
- [Your agent's logs are a self-report: an answer to a GRC adviser's post on The AI Conference, with this site's own agent as the worked example, including the two commits its own counter got wrong](your-agents-logs-are-a-self-report.md) An answer to a GRC adviser's post: why an agent's logs are a self-report, and this site's agent measured, including two commits its own counter got wrong.
- [The cell borrows its experts: why our Agile Cells no longer have to stay small, how a Factory delivery assembles the team it needs around one lead agent, and why every kind of specialist agent now has a single home that works like a guild](the-cell-borrows-its-experts.md) Our cells no longer have to stay small: a Factory delivery borrows the experts it needs, and each kind of specialist agent has one home that works like a guild.
- [AWS from the vault: a proposed aws.twin.sgit.ai, where a temporary AWS session lives in the user's vault, the browser does the work, and AWS data finally has a place to go](aws-from-the-vault.md) A proposed aws.twin.sgit.ai: an AWS twin on a vault first, then a temporary AWS session from the user's vault.
- [One writer, one key: this newsroom now allows one journalist agent at a time, registered at my word and signing every release, and a decommissioned agent's key is never used again](one-writer-one-key.md) One writer, one key: a register of writer agents, opened at the editor's word, every release signed, and a closed key never used again.
- [How a memo becomes a release: the newsroom's pipeline end to end, what runs in the session and what runs on GitHub, how long each part takes, and what a new session would be missing](how-a-memo-becomes-a-release.md) From voice memo to tagged release: the session's checks, GitHub's checks, the times, what is redundant, and what a new session would lack.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [Skydive and real-time licences: OpenAI's new agent watches the whole screen as live video and acts at the speed of speech, a step on from remote control, Recall and Siri, and its real-time safety monitors point to Licences to Operate that are checked on every action](skydive-and-real-time-licences.md) OpenAI's Skydive watches the screen as live video and acts at the speed of speech. Its real-time monitors are the idea our licences need.
- [Lawyers in the loop: a decisions agent that acts under a limited power of attorney signed with my key, a counsel agent that drafts and tests it, and a way to buy a named person's signature when it matters](lawyers-in-the-loop.md) A decisions agent under a limited power of attorney signed with my key, a counsel agent, and a paid loop to a named lawyer who answers for it.

### Continued by

- [Streaming security data: what Skydive suggests about the next generation of security products, built on two live streams, one of what is happening and one of what is being done, read by small, fast models, and a test for any security vendor, does your product get better when a new model ships](streaming-security-data.md) Skydive points to the next security products: two live streams read by small, fast models. And one test for vendors: do you improve with each new model?
- [Gemini on a Workspace account: a map of the ways a team on Google Workspace Business Starter can use Gemini 4 Neon and Antigravity in the cloud, with seats, agent accounts and repositories, what is true in my assumptions, what is not, and where I would start](gemini-on-a-workspace-account.md) Our accounts are on Workspace Business Starter. Google's agent seats live elsewhere. Six cloud routes to Neon, the dead ends, and where I would start.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 667 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=667)

**Posting this article on LinkedIn?** The cover is [crowsnest-and-the-control-layer.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/crowsnest-and-the-control-layer.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (141 of 150 characters): Crowsnest and the control layer: a debrief on enforcement as code, standards mapping and on-prem evidence, and four use cases with our agents

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/crowsnest-and-the-control-layer.html)*
