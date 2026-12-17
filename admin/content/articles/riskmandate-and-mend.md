---
title: RiskMandate and Mend.io: a brief on what Mend does for agentic security, eight ideas to work on together, the case for it inside Mend, and a four-phase proof of concept that adds the mandate to Mend's view of what agents can reach
date: 2026-12-17
author: Dinis Cruz
author_url: about/index.html
summary: Mend.io is an application security company, formerly WhiteSource, with SCA, SAST, containers and Renovate, which has built a strong set of AI and agentic security features: agent discovery with their tools and MCP servers, an AI inventory, agent configuration risk, red teaming and runtime guardrails. It can see and test what agents can reach. RiskMandate adds the question Mend can ask its customers: what do you want this agent to do? This brief maps the two, proposes eight ideas and a loop, makes the case for it inside Mend, and plans a proof of concept that we build.
version: v0.14.356
license: https://creativecommons.org/licenses/by/4.0/
tags: riskmandate, mend, appsec, agentic-security, partnership, proof-of-concept, licence-to-operate, sgit, vaults, article
status: published
---

## In short {#in-short}

- **Mend.io sees and tests what agents can reach.** Agent discovery, an AI inventory, configuration risk, red teaming and runtime guardrails.
- **RiskMandate adds the mandate.** The question Mend can ask its customers: what do you want this agent to do?
- **Together, the gap becomes a decision.** Reach minus mandate is the delta; Mend's red teaming can confirm it; an owner accepts, funds or fixes it.
- **The Licence to Operate is the record.** Mend is well placed to be the independent party that tests and countersigns.
- **SGit vaults deliver it.** Findings, policies, licences and evidence, encrypted and versioned, with a read key.
- **A proof of concept in four phases.** We build it; phase 0 can start now, from Mend's public docs.

!shot md-map.webp | images/ | Mend.io, RiskMandate and SGit: see and test, own and accept, deliver and keep. | figure

## Why Mend {#why}

I met Mend at Black Hat, and we have been talking since about agentic security, our use cases and our behaviour policies. What makes Mend interesting is where it comes from. It is a traditional application security company, with years of security reviews and scanning behind it, now going deep into agents. That pedigree matters when the question is whether an agent's reach is real.

Mend also already has a platform that gives its customers a lot of visibility on what agents are doing. So the question we discussed was where we add value. The answer is a question: what do you want the agents to do, and what do you want the people to do? What is the mandate?

## What Mend does {#mend}

From its own pages and documentation, read on 17 December 2026:

- **The company.** Founded as WhiteSource in 2011, renamed Mend in May 2022. At the rename it reported "over 1,000 customers including more than 25% of the Fortune 100".
- **Three products today:** Mend AppSec, Mend AI and Mend Renovate.
- **Application security:** software composition analysis, static analysis, container reachability (from its 2023 purchase of Atom Security), and Renovate for keeping dependencies current. Its DAST page says "Invicti extends coverage into runtime with DAST and API security", from a partnership announced in 2024.

Mend AI is where the agentic work is. Its release notes through 2026 add:

- **Agent discovery:** "detection of AI agents and their connected tools and Model Context Protocols (MCPs) within your projects".
- **An AI inventory:** "one row per detected AI entity across models, system prompts, agents", and an AI-BOM.
- **Agent configuration risk,** which reads the files that set an agent up, among them CLAUDE.md, .claude/settings.json, AGENTS.md and SKILL.md.
- **Red teaming,** with tests that can be defined and run from the CLI.
- **Runtime protection:** "an in-app guardrails solution that enforces security and safety for AI inputs and outputs".
- **Governance rules** on model risk, and a hardened system prompt as a remediation.

Its integration surface includes a REST API with an OpenAPI spec, a CLI with `mend ai scan`, and an MCP server of its own for coding agents.

## The question Mend can ask {#question}

Mend can already measure the reach: which agents exist, what tools and MCP servers they connect to, how they are configured. And it can test it, with red teaming. What a scanner cannot answer by itself is what the agent is for.

!shot md-loop.webp | images/ | Eight steps from a customer's answer to an agent that is licensed, enforced and watched. | figure

That is where the two fit. The customer states the mandate. Mend measures the reach. The [Agent Behaviour Policy](/articles/what-can-your-agent-reach.html) subtracts one from the other, and the delta is what the agent can do that nobody asked for. Mend's red teaming can confirm whether each row of the delta is real, which turns a theoretical risk into evidence. Then a named owner decides, as the [RiskMandate partners page](https://riskmandate.ai/partners.html) puts it, on a time-bound accept, fund or fix.

The policy also says why many of the findings are not mistakes in the plain sense: they are valid actions, in the wrong place or at the wrong moment ([To focus an agent, contain it](/articles/to-focus-an-agent-contain-it.html)).

## Eight ideas to work on together {#ideas}

!shot md-ideas.webp | images/ | Eight ideas, each using something Mend already ships and something we already run. | figure

1. **Mandate interview.** For each agent Mend discovers, ask the owner what it is for, and write the answer as the mandate.
2. **Delta report.** Mend's discovered reach, minus the mandate, row by row, with the barrier on each row: none, expectation, setting or boundary.
3. **Red-team the delta.** Each delta row becomes a test case; the result is the evidence that a barrier holds, or does not.
4. **Configuration meets policy.** Mend already reads CLAUDE.md and .claude/settings.json for risk. The policy says what they should hold, so the finding becomes "this setting is not what the mandate needs".
5. **Guardrails from the policy.** The rows the customer marks never, compiled into Mend's runtime guardrail rules.
6. **A licence, countersigned.** A [Licence to Operate](/articles/give-your-agents-a-licence.html) records who allowed an agent, under what terms, until when. Today ours are issued by our own agents. The next phase is someone outside testing and countersigning, and Mend, with its relationships and its tests, is in a good place to do that.
7. **Deliver in a vault.** SGit vaults are a way for Mend to deliver: findings, policies, licences and red-team evidence in one encrypted, versioned vault, with a read key for an auditor or an insurer.
8. **Board to operator.** One set of data, shown to each reader in its own terms.

## From the board to the operator {#spectrum}

Mend has relationships with many companies, and is in a good place to introduce these ideas and walk the whole spectrum we talk about, from the executives to the operators on the ground.

!shot md-spectrum.webp | images/ | One set of policies and evidence, read by the board, the CISO, AppSec, developers and the agent. | figure

- **The board** reads a register of licensed agents, and the risks accepted, with owners and dates.
- **The CISO** reads the delta per agent, its barrier, and who owns each decision.
- **AppSec** reads Mend's findings, each beside the mandate it breaks.
- **Developers** read the settings and hooks in their repository, and what they should hold.
- **The agent** reads its own behaviour policy and licence, as files.

## The case for it, inside Mend {#case}

Our contacts at Mend will have to make this case to their colleagues, so here it is, written to make that easier.

!shot md-case.webp | images/ | The case inside Mend: what it adds to the sale, what it costs, and the risks. | figure

**What it adds:**

- **A question no scanner answers,** what the agent is for, asked by the vendor that already knows what the agent can reach.
- **More use of what Mend already ships.** Discovery, configuration risk, red teaming and guardrails all feed the loop; red teaming and guardrails are in Mend AI's top tier.
- **A finding with an owner and a date** is a decision, not a line in a report.
- **A path to the board,** beside the AppSec and developer relationships Mend has.
- **A record an auditor or insurer can read:** the licence and its evidence.
- **Open source:** RiskMandate's code is Apache 2.0 and its pages and policies CC BY 4.0. Mend can adopt as much or as little as fits, with no lock-in.

**What it costs, and the risks:**

- **The cost** is sandbox accounts and some of an engineer's time. We build the proof of concept.
- **RiskMandate is early,** and every service is in beta.
- **No licence is countersigned anywhere yet,** and no insurer accepts one today.
- **The mitigation** is a proof of concept in phases, each with a stop point.

## A proof of concept {#poc}

As with our other partners, the way to make this concrete is a proof of concept: work out what we can use from Mend's platform, and build an MVP from our side, either against a digital twin or against Mend's APIs.

!shot md-poc.webp | images/ | A proof of concept in four phases; we build the MVP, and phase 0 needs no access. | figure

**Phase 0, now, with no access.** A digital twin built from Mend's public documentation and its OpenAPI spec, seeded with our own agents' CLAUDE.md files, settings and skills. Out: a policy, a delta and a licence for our own estate, in the shape Mend's data would take.

**Phase 1, with sandbox accounts.** Mend AI scans two of our public repositories that already carry agent configuration. We read its inventory and configuration findings by API. Out: a policy and a delta per agent, from Mend's own data.

**Phase 2, red teaming.** Delta rows turned into red-team tests, run from Mend's CLI, with each result attached as evidence to its row. Out: which barriers hold, and which do not.

**Phase 3, licence and delivery.** The never rows as guardrail rules; a Licence to Operate issued with Mend's evidence; everything delivered in an SGit vault. Out: one licensed agent, end to end.

**What we would ask Mend for:** sandbox accounts with Mend AI, API access, one engineer contact, and a yes before we publish any result.

## What this does not claim {#limits}

- **Nothing is agreed.** These are proposals; Mend has not committed to any of them, and no accounts have been given.
- **Nothing is built yet.** Phase 0 is the first step.
- **Mend's facts are from its public pages,** documentation and press releases, read on 17 December 2026. Features in beta or by tier may change.
- **We did not check** whether Mend's API exposes the AI inventory and guardrail events in the form the proof of concept needs; that is a question for phase 1.
- **No one we met is named,** and nothing said in our conversations is quoted.

## Where this comes from {#sources}

- My voice memo of 17 December 2026, after our conversations since Black Hat.
- Mend: [mend.io](https://www.mend.io/), [Mend AI release notes](https://docs.mend.io/platform/latest/mend-ai-release-notes), [AI agents configuration risk](https://docs.mend.io/platform/latest/ai-agents-configuration-risk), [AI red teaming](https://docs.mend.io/platform/latest/mend-ai-red-teaming), [API 3.0](https://docs.mend.io/platform/latest/getting-started-with-mend-api-3-0), [DAST](https://mend.io/dast/), [the 2022 rename](https://www.mend.io/newsroom/whitesource-rebrands-as-mend-introduces-industry-first-automated-remediation-with-the-mend-application-security-platform/) and [the Atom Security purchase](https://www.mend.io/newsroom/mend-io-acquires-atom-security-for-container-level-reachability/).
- RiskMandate: [partners](https://riskmandate.ai/partners.html), [A RiskMandate demo, walked through](/articles/a-riskmandate-demo.html) and [Give your agents a licence](/articles/give-your-agents-a-licence.html).
- Earlier partner briefs: [RiskMandate and Kosmoy](/articles/riskmandate-and-kosmoy.html).
