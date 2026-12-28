---
title: RiskMandate and Mend.io: a brief on what Mend does for agentic security, eight ideas to work on together, the case for it inside Mend, and a four-phase proof of concept that adds the mandate to Mend's view of what agents can reach
date: 2026-12-17
author: Dinis Cruz
author_url: about/index.html
summary: Mend.io is an application security company, formerly WhiteSource, with SCA, SAST, containers and Renovate, which has built a strong set of AI and agentic security features: agent discovery with their tools and MCP servers, an AI inventory, agent configuration risk, red teaming and runtime guardrails. It can see and test what agents can reach. RiskMandate adds the question Mend can ask its customers: what do you want this agent to do? This brief maps the two, proposes eight ideas and a loop, makes the case for it inside Mend, and plans a proof of concept that we build.
version: v0.14.358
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

!shot md-s-history.webp | images/ | From WhiteSource in 2011 to Mend AI: an AppSec company now working on agents. | narrow | side

I met Mend at Black Hat, and we have been talking since about agentic security, our use cases and our behaviour policies. What makes Mend interesting is where it comes from. It is a traditional application security company, with years of security reviews and scanning behind it, now going deep into agents. That pedigree matters when the question is whether an agent's reach is real.

Mend also already has a platform that gives its customers a lot of visibility on what agents are doing. So the question we discussed was where we add value. The answer is a question: what do you want the agents to do, and what do you want the people to do? What is the mandate?

## What Mend does {#mend}

From its own pages and documentation, read on 17 December 2026:

!frames md-what.webp, nb-mend-what.webp | images/ | What Mend does: the software you write and the AI you build; frame 2 is illustrated, made with Nano Banana 3. | figure

In one sentence: Mend tells a company what its code and its agents can do, and what can go wrong with that. The top half of the picture is the application security it grew up with; the bottom half is the AI security it is building now, as a pipeline from finding an agent to guarding it at runtime.

- **The company.** Founded as WhiteSource in 2011, renamed Mend in May 2022. At the rename it reported "over 1,000 customers including more than 25% of the Fortune 100".
- **Three products today:** Mend AppSec, Mend AI and Mend Renovate.
- **Application security:** software composition analysis, static analysis, container reachability (from its 2023 purchase of Atom Security), and Renovate for keeping dependencies current. Its DAST page says "Invicti extends coverage into runtime with DAST and API security", from a partnership announced in 2024.

!shot md-s-config.webp | images/ | The files that set an agent up, which Mend reads; the mandate is the question we add. | narrow | side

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

!shot md-s-delta.webp | images/ | Reach minus mandate is the delta; red teaming confirms it. | narrow | side

That is where the two fit. The customer states the mandate. Mend measures the reach. The [Agent Behaviour Policy](/articles/what-can-your-agent-reach.html) subtracts one from the other, and the delta is what the agent can do that nobody asked for. Mend's red teaming can confirm whether each row of the delta is real, which turns a theoretical risk into evidence. Then a named owner decides, as the [RiskMandate partners page](https://riskmandate.ai/partners.html) puts it, on a time-bound accept, fund or fix.

!shot nb-mend-delta.webp | images/ | The gap is the risk: reach, mandate and the delta between them. Made with Nano Banana 3. | figure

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

!frames md-spectrum.webp, nb-mend-spectrum.webp | images/ | One set of policies and evidence, from the board to the agent; frame 2 made with Nano Banana 3. | figure

- **The board** reads a register of licensed agents, and the risks accepted, with owners and dates.
- **The CISO** reads the delta per agent, its barrier, and who owns each decision.
- **AppSec** reads Mend's findings, each beside the mandate it breaks.
- **Developers** read the settings and hooks in their repository, and what they should hold.
- **The agent** reads its own behaviour policy and licence, as files.

## How the vaults would work with Mend's teams {#vaults}

An SGit vault is an encrypted, versioned folder. Everything is encrypted before it leaves a laptop or an agent, so the server that stores it cannot read it. Access is a key, not an account: a read key, a write key, an append-only lane, or a signing key. That makes it a good fit for a vendor and a customer who need to share findings without either one handing the other a login.

!frames md-vaults.webp, nb-mend-vault.webp | images/ | One vault per engagement, a key per team; frame 2 is illustrated, made with Nano Banana 3. | figure

The proposal is one vault per customer engagement:

- **Mend's research and red team** write findings and tests into it.
- **Mend's customer success** writes the monthly report into the same history, so the report and the evidence never drift apart.
- **A Mend sales engineer** reads the delta to scope the next conversation, with a read key and nothing more.
- **The customer's board and CISO** read the register of licensed agents and sign the licences.
- **The customer's AppSec team** decides each delta row: fix, fund or accept, with an owner and a date.
- **The customer's agents** read their own policy and licence as files, and append evidence to a lane they cannot rewrite.

Mend's internal teams can run it themselves. It is a command-line tool and a folder, it works from a CI pipeline ([SGit in a CI pipeline](/articles/sgit-in-a-ci-pipeline.html)), a secret can be handed to an agent without anyone seeing it ([handing secrets to agents](/articles/handing-secrets-to-agents.html)), and an agent with no push access can still send its work back in a vault ([patches in a vault](/articles/patches-in-a-vault.html)). The roles in the picture are illustrative; Mend would map them to its own teams.

!frames md-round-1.webp, md-round-2.webp, md-round-3.webp, md-round-4.webp, md-round-5.webp | images/ | One round of the vault in five steps: scan, mandate, delta, red team, licence. Press play, or step through. | figure

## What we have already built {#built}

Mend has seen little of our work, so here is some of it, in four pictures. Each tile comes from an article on this site.

!shot md-c-redteam.webp | images/ | Red teaming and security reviews by agents: chat-only agent tests, a 96-run matrix, risk graphs and reviews. | figure

**Red teaming and security reviews.** We red-teamed [an agent that may only chat](/articles/an-agent-that-may-only-chat.html) across 96 headless runs and eight modes, and our agents keep an application security section with trust zones and a risk graph that starts from a CVE. Reviews are done by agents other than the author, and a fix travels through security before it lands.

!shot md-c-licence.webp | images/ | Behaviour policies, licences, the licence simulation, SHarness and the X-ray we have built. | figure

**Policies, licences and enforcement.** [Application Behaviour Policies](/articles/application-behaviour-policies.html) with grant, mandate, delta and barrier per row; [the licence agent](/articles/the-licence-agent.html) that issues a Licence to Operate only after four signed reviews; [SHarness](/articles/introducing-sharness.html), which enforces a policy by hash inside a Linux kernel in a browser tab; and [the RiskMandate X-ray](/articles/the-riskmandate-x-ray.html), which shows reach, ask and gap for a company.

!shot md-c-vaults.webp | images/ | SGit vaults: a vault opened read-only, one hash away, CI through a vault, secrets and patches in vaults. | figure

**SGit vaults.** Delivery the server cannot read: [a vault opened](/articles/the-vault-opened.html) read-only in the browser, [everything one hash away](/articles/sgit-is-a-standard.html), and vaults as the channel between CI stages, agents and accounts.

!shot md-c-teams.webp | images/ | Agent teams that sign, review and hand over: the tree, mission control, repos and signed runs. | figure

**Agent teams.** Our own agents work in teams with a maestro, conductors and watchers ([agent teams and ours](/articles/agent-teams-and-ours.html)); every commit is signed, every run is recorded, and [an observatory](/articles/an-observatory-for-our-agents.html) shows which agents touched which repositories. This is the setting in which the policies and licences above were made and tested.

## The case for it, inside Mend {#case}

Our contacts at Mend will have to make this case to their colleagues, so here it is, written to make that easier.

!shot md-case.webp | images/ | The case inside Mend: what it adds to the sale, what it costs, and the risks. | figure

!shot md-s-owner.webp | images/ | An illustrative delta row: a finding with an owner and a date becomes a decision. | narrow | side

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

!frames md-phase-0.webp, md-phase-1.webp, md-phase-2.webp, md-phase-3.webp | images/ | The proof of concept phase by phase; press play, or step through. Each phase ends at a stop point. | figure

**Phase 0, now, with no access.** A digital twin built from Mend's public documentation and its OpenAPI spec, seeded with our own agents' CLAUDE.md files, settings and skills. Out: a policy, a delta and a licence for our own estate, in the shape Mend's data would take.

**Phase 1, with sandbox accounts.** Mend AI scans two of our public repositories that already carry agent configuration. We read its inventory and configuration findings by API. Out: a policy and a delta per agent, from Mend's own data.

**Phase 2, red teaming.** Delta rows turned into red-team tests, run from Mend's CLI, with each result attached as evidence to its row. Out: which barriers hold, and which do not.

!shot nb-mend-redteam.webp | images/ | Red teaming confirms the delta, and a person marks each row fix, fund or accept. Made with Nano Banana 3. | figure

**Phase 3, licence and delivery.** The never rows as guardrail rules; a Licence to Operate issued with Mend's evidence; everything delivered in an SGit vault. Out: one licensed agent, end to end.

!shot nb-mend-licence.webp | images/ | Licensed to work: the signed licence, the ledger and the vault. Made with Nano Banana 3. | figure

!shot md-s-ask.webp | images/ | What we would ask Mend for: sandbox accounts, API access, one engineer and a yes. | narrow | side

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
