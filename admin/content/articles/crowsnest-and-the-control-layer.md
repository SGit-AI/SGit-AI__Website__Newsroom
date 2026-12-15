---
title: Crowsnest and the control layer: a debrief on a security contract engine that sits outside the agent, turns policies into checks with evidence, maps them to fifteen frameworks and runs in the customer's own estate, and four places where we could try it with our agents
date: 2026-12-15
author: Dinis Cruz
author_url: about/index.html
summary: Today I was briefed by Robert Erenberg-Andersen, founder and CEO of Crowsnest. My reading of what they do is that they work on the control layer. That is the thing outside the agent that takes a policy, such as one of our Agent Behaviour Policies, and checks that it is still valid and still being kept. It tracks decisions and helps make them. Their own pages call it a security contract engine: you write a contract in plain language, a framework template or code; it connects to your systems through APIs, webhooks or agents; and it checks every contract on every change and keeps the evidence. It maps that evidence to fifteen frameworks, from ISO 27001 and DORA to NIST and NIS2, and every plan runs on the customer's own infrastructure with an on-prem AI model. There is no SaaS. Two ideas in it matter for us. The first is enforcement as code, which we have been building ourselves in a secure harness, hooks and a sidecar repository, and would rather not maintain alone. The second is mapping actions to standards, so that doing a thing shows which controls it meets. Their code is not open yet, so I propose we build an open digital twin of part of their platform as one of our deliveries. I also propose four first use cases from our own agents: the publishing gate, the licences of our powerful agents, agents changing the pipeline that checks them, and recording my yes.
version: v0.14.335
license: https://creativecommons.org/licenses/by/4.0/
tags: crowsnest, control-layer, enforcement-as-code, policy-as-code, compliance, standards-mapping, agent-behaviour-policy, licence-to-operate, digital-twin, debrief, article
status: published
---

!shot cn-layer.webp | images/ | The control layer: outside the agent and its harness, turning policies into checks, evidence and decisions. | figure

!shot cn-hf-layer.webp | images/ | The crow's nest over the harness: contracts, checks, evidence and decisions. Made with Nano Banana 3. | concept

## In short {#in-short}

- **The briefing.** Robert Erenberg-Andersen, founder and CEO of Crowsnest, walked me through their product today.
- **The control layer.** Crowsnest works outside the agent. It takes a policy, checks it is still valid and still kept, tracks decisions and helps make them.
- **A security contract engine.** Write a contract in plain language, a framework template or code. Crowsnest checks it on every change and keeps the evidence.
- **Fifteen frameworks.** The evidence maps to ISO 27001, DORA, PCI DSS, SOC 2, NIST, NIS2 and more.
- **In the customer's estate.** Every plan runs on customer-deployed infrastructure, with an on-prem AI model. There is no SaaS.
- **Enforcement as code.** It is what we have been building ourselves. We would rather not maintain all of it alone.
- **A digital twin.** Their code is not open yet, so we build an open simulation of part of the platform as one of our deliveries.
- **Four use cases to start.** The publishing gate, licences for powerful agents, agents changing their own checks, and recording my yes.
- **Early days.** A first conversation, public pages and our own work. No agreement yet.

## The briefing {#briefing}

I was with Robert Erenberg-Andersen, founder and CEO of Crowsnest, and asked him to brief me on what they build. Their [about page](https://www.crowsnestsecurity.com/about) describes him as a former US Marine Corps cyber operator who led global security at Red Hat and held senior security roles at Maersk and at a large European financial institution. His co-founder and CTO, Hillay Amir, was deputy for cyber security in EMEA at Red Hat.

My understanding after we talked: they act on the **control layer**. That is the entity that works outside the agent. It takes, for example, one of our behaviour policies, and:
- lets the agent operate under it;
- makes sure the policy is still valid and still being kept;
- tracks the decisions made under it;
- also helps make those decisions.

The control layer is the piece we keep pointing at and have been building in parts. So the job of this article is to map what they do, where it meets what we have built, and propose where to start working together.

## What Crowsnest is, from its own pages {#what}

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

## Where the control layer sits {#layer}

There are three places a rule about an agent can be kept:

| Where | What keeps the rule | How strong |
|---|---|---|
| Inside the agent | The prompt and the policy it reads; the agent keeps the rule if it chooses to | Weakest |
| In the harness around it | Hooks, sandboxes, kernel rules, CI checks: enforcement close to each action | Stronger |
| In the control layer | Something outside both that holds the policy, checks the harness is doing its job, keeps the evidence, and knows who decided what | What auditors and boards ask about |

We learned this the hard way:
- In [Are hooks the sweet spot?](/articles/are-hooks-the-sweet-spot.html) I measured this site's own writing session. It had eleven rules, and only one was kept by something other than the agent.
- In [Where a check runs](/articles/where-a-check-runs.html) the rule became: a test the agent runs itself is "a setting the agent could skip".

The control layer is how you stop relying on the agent's good will, and also on the harness's.

## Enforcement as code, and what we have built {#harness}

Crowsnest is moving into enforcement as code: the contract is the code, and it is checked against the real system on every change. We have done a fair amount of the same, and it is worth listing, because it shows how a technology and a company should divide the work:

- **[SHarness](/articles/introducing-sharness.html),** our secure harness. A behaviour policy enforced by the Linux kernel for every process an agent starts, outside the agent's own environment.
- **[Hooks](/articles/are-hooks-the-sweet-spot.html)** that block some tool calls as they happen.
- **[The sidecar repository](/articles/the-sidecar-repository.html).** A second repository no agent can write to, holding the policies and approvals, and checking every release against them.
- **[Cedar](/articles/cedar-and-the-policy-vault.html)** as the policy language to adopt rather than compete with. Five of our rules compiled to Cedar and tested.
- **[Proven controls](/articles/proven-controls-for-agents.html).** Every control is tested with a deliberately non-compliant change that must fail.
- **[Every rule needs a control](/articles/every-rule-needs-a-control.html).** Our behaviour-policy rules mapped one by one to the control that keeps them.

Here is the honest part. We do not want to be maintaining all of this harness. Every one of these pieces is code we wrote, that agents can change, and that someone has to keep running. In [The rules of the game](/articles/the-rules-of-the-game.html) we counted 62 of 227 commits touching the workflow, the validator, the tests or the build scripts.

That is why companies like Crowsnest exist. Our part is to write the policy, in the open, as an Agent Behaviour Policy. Their part is to run the enforcement and the evidence reliably, inside the customer's estate. The policy is the interface between us.

## From an action to a standard {#standards}

!shot cn-map.webp | images/ | One action, one contract, the controls it meets, and the frameworks those controls belong to. | figure

!shot cn-hf-map.webp | images/ | An action to a standard as a rail map: release, contract, controls, frameworks. Made with Nano Banana 3. | concept

The second idea I like is mapping. Crowsnest maps each check to the controls of the frameworks it supports, and Robert described going further: maps and graphs of standards, so that when an action is taken you can say which parts of which standards it meets. If you do this, you comply with X, Y and Z, and here is the evidence.

That connects directly to work we have published:
- **[Four frameworks, one agent](/articles/four-frameworks-one-agent.html)** read the OECD classification, NIST AI RMF, Japan's guidelines and the EU AI Act side by side, as a graph.
- **[Your agent's logs are a self-report](/articles/your-agents-logs-are-a-self-report.html)** mapped this site's agent to ISO 42001 Annex A and NIST AI RMF.
- **[Proven controls for agents](/articles/proven-controls-for-agents.html)** quotes the idea that one control can answer several frameworks at once, "no screenshots".

Two things to add on our side:
- **AI-specific frameworks.** Crowsnest's public list is security frameworks. The AI-specific ones are missing from it: the EU AI Act, ISO 42001, NIST AI RMF and the OWASP Top 10 for Agentic Applications. Our graphs already cover some of these.
- **Customisation.** The mapping has to be customised to each customer. One bank's reading of a DORA requirement is not another's, and the customer's own policies sit above any framework. So the mapping should be a graph the customer can edit and version, not a fixed table. That is how our graphs work: data in a vault, open to change, with the history kept.

## On-prem, and an MVP {#onprem}

Crowsnest deploys on premises. That makes a lot of sense: the customers who need this, banks, logistics, defence, will want it inside their own estate. Their pricing page confirms it for every plan, and their CTO's rule is that only proofs and alerts leave.

They do not have a SaaS offering. We do not need one either to connect the dots. Everything we do is open source, our state lives in encrypted vaults, and our sites are static. That is enough for an MVP that anyone can run.

## A digital twin of the control layer {#twin}

!shot cn-twin.webp | images/ | An open twin of part of the control layer, built from public pages and the briefing, ready to swap for the real thing. | figure

!shot cn-hf-twin.webp | images/ | The open twin beside the on-prem engine, the same four plugs in each. Made with Nano Banana 3. | concept

Crowsnest is not open source yet. So I propose we build a digital twin: an open simulation of part of their platform, made from their public pages and what Robert told us. It would be one of the Factory deliveries, like the ones in [The cell borrows its experts](/articles/the-cell-borrows-its-experts.html). We have built twins before: of AWS in [AWS from the vault](/articles/aws-from-the-vault.html), and of an invented retailer and bank.

The twin would have four parts:

1. **Contracts.** A small set written three ways: plain language, a framework template, and code. Versioned in a vault.
2. **An evaluator.** It runs each contract against our real repositories and agents on every change: push, release, licence, post.
3. **An evidence log.** One signed record per check: pass or fail, the commit, the contract, the control. Kept like our licence ledger.
4. **A framework graph.** Contracts linked to controls, and controls to frameworks, editable per customer, starting from the ISO 27001 and DORA controls Crowsnest lists and the AI frameworks we have mapped.

The rule for the twin: same shape as the real thing, so that where Crowsnest can be deployed, it replaces the twin without changing the contracts. Where the twin guesses, it says so.

## Four use cases to start {#use-cases}

!shot cn-uses.webp | images/ | Four first use cases from our own agents, each with a contract, where it is checked and the evidence it leaves. | figure

!shot cn-hf-uses.webp | images/ | The four use cases as scenes: gate, live licence, locked checks, recorded yes. Made with Nano Banana 3. | concept

Each of these is real, runs today, and has a weak spot that a control layer outside the agent would fix.

1. **The publishing gate.**
   - **Today:** this site is released by an agent. The validator refuses an unsigned commit, a changed one or a second writer ([One writer, one key](/articles/one-writer-one-key.html)), and a leak scan runs before every commit. But much of this runs in the writer's own session ([How a memo becomes a release](/articles/how-a-memo-becomes-a-release.html)).
   - **Contract:** no release without a signed writer commit, a clean leak scan, passing tests and no private names.
   - **Checked:** outside the session, on every release.
   - **Evidence:** a record per release, mapped to change management and secure development controls.
2. **Licences for our powerful agents.**
   - **Today:** some of our agents have a lot of power: a maestro starts and stops sessions, and a licence agent decides who may work. Their licences have conditions, "can reach but may not do" lists, budgets and a halt line, kept in a ledger ([The licence agent](/articles/the-licence-agent.html)).
   - **Contract:** each licence condition, evaluated on every change the agent makes, not once at the start of a session.
   - **Checked:** in the control layer. This is the real-time licence I proposed after [Skydive](/articles/skydive-and-real-time-licences.html).
   - **Evidence:** the ledger, now with proof that conditions held.
3. **Agents changing the checks that judge them.**
   - **Today:** our agents can edit the workflow, the validator and the tests that check them, and they have ([The rules of the game](/articles/the-rules-of-the-game.html)).
   - **Contract:** a change to the pipeline, the validator or the tests needs a recorded human yes, and runs with the old checks first.
   - **Checked:** in CI. This is Crowsnest's SDLC module, aimed at an agentic SDLC.
   - **Evidence:** a record per commit that touches a check.
4. **Recording my yes.**
   - **Today:** posting, outreach, spending and publishing need my yes. A decisions agent already issues "only my verbatim answers" under a limited power of attorney ([Lawyers in the loop](/articles/lawyers-in-the-loop.html)).
   - **Contract:** no post, payment or outreach without a recorded, signed yes that matches the action.
   - **Checked:** before the action.
   - **Evidence:** the decision and the action, linked. This is Crowsnest helping to make decisions as well as tracking them.

## How we could work together {#collab}

The split I would propose:

- **From us, in the open:** the policies (Agent Behaviour Policies and Licences to Operate), the twin, the framework graphs, and the use cases above, with our real data where it is not private.
- **From Crowsnest:** the contract engine, the evaluation inside the customer's estate, the evidence and its proofs, and the framework mappings they already maintain.
- **The common ground:** a contract format both sides can read. They already accept code and templates. If an Agent Behaviour Policy can be compiled into a Crowsnest contract, every customer who writes one gets enforcement and evidence for free.

First steps:
1. Robert reviews this map and corrects what I have wrong.
2. We pick one use case, the publishing gate is the smallest, and write its contracts both ways.
3. We build the twin around it and publish it, open source.

## What this does not claim {#limits}

- **We have not used Crowsnest.** This is a debrief of one conversation and their public pages.
- **Some features are from the briefing, not their pages.** That covers the agent-specific control layer, decision tracking and help, and graphs of standards per action.
- **The contract language is not public.** Their pages say natural language, framework templates or code, but name no format.
- **Their open-source repository is a placeholder** so far.
- **No partnership is agreed.** Nothing here starts without both sides saying yes.
- **Prices are from their page today** and may change.

## Where this comes from {#sources}

A voice memo of mine on 15 December 2026, recorded during the briefing with Robert Erenberg-Andersen of Crowsnest, who was there when I recorded it. Written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine.

The facts about Crowsnest are from its [site](https://www.crowsnestsecurity.com/), [about page](https://www.crowsnestsecurity.com/about), [pricing](https://www.crowsnestsecurity.com/pricing), [AI and SDLC page](https://www.crowsnestsecurity.com/solutions/ai-sdlc-security-validations), [blog](https://www.crowsnestsecurity.com/blog/the-fridge-was-set-to-cold) and [GitHub](https://github.com/crowsnest-security), read on 15 December 2026. Our own work is linked inline. The illustrations were made with Google's Nano Banana 3 through OpenRouter, from our own figures, and every word in them was checked against those figures.
