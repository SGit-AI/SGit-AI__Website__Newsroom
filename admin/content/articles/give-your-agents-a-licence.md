---
title: Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit
date: 2026-12-10
author: Dinis Cruz
author_url: about/index.html
summary: Conversations about governing agents tend to start in the abstract. I want ours to start with one concrete artefact that answers three questions: is this agent allowed to run, who said so, and what may it not do. That is a Licence to Operate, and it is now the entry point to RiskMandate and to Agent Behaviour Policies. Who issues the licence can grow in four phases: the agent drafts its own and a person accepts it; a person issues it after reading the map; other agents review it and a licence agent issues it, which is what we run on account B; and an independent party issues or countersigns it. Each phase is worth more and costs more. I looked at who else licenses, registers, certifies or attests agents today. Identity is well covered by the platforms, access by OAuth and its extensions, and certification by standards such as AIUC-1 and a draft agentic scheme from the Cloud Security Alliance. What I could not find is a per-agent document that records reach, mandate and denials, the reviews behind it, its state and a halt, readable by anyone. So the brief to our agents is to package what we have into a public starter: a schema, a skill an agent runs to draft its own phase-0 licence, the badge script, a ledger, a CI check and a register page. All of it is beta, and the gaps are listed.
version: v0.14.282
license: https://creativecommons.org/licenses/by/4.0/
tags: licence-to-operate, riskmandate, abp, agents, governance, identity, registry, landscape, article
status: published
---

!shot lz-phases.webp | images/ | Four phases of who issues a licence, from the agent itself to an outside party; account B runs phase 2. | figure

## In short {#in-short}

- **Start with a licence.** One artefact per agent that says whether it may run, who said so and what it may not do. It is the front door to RiskMandate and to Agent Behaviour Policies.
- **Four phases of who issues it.** The agent itself, accepted by a person; a person after review; agents reviewing agents with a licence agent issuing; and an outside party.
- **What we run today.** Phase 2, on account B since 7 December: 27 licences in its ledger by this morning, four reviewers each time, one issuer, a halt line never pulled.
- **The landscape.** Identity, access, product certification and agent cards each cover a slice; a per-agent licence anyone can read is missing.
- **The brief.** We propose, and want to build, a public, beta starter that begins at phase 0, so anyone can give an agent its first licence in an afternoon. This article doubles as the brief for the agents that will build it.

## Why start with a licence {#why}

When someone asks me how to govern their agents, my first answer is a question: which agents are running, and what are they for? Usually nobody has written it down. As I argued in [the implied mandate](/articles/the-implied-mandate.html), if nobody has defined what an agent is for, its reach is its mandate.

A behaviour policy is the full answer, and a lot to ask for on day one. A licence is the small version. It fits on a badge and answers three questions a person can act on: is this agent allowed to run, who said so, and what may it not do? Everything else hangs off it: the gap between reach and mandate becomes the behaviour policy, the controls that hold each row follow from [every rule needs a control](/articles/every-rule-needs-a-control.html), and "what if this went wrong?" becomes the risk view RiskMandate shows a user.

Not a pivot, a focus: "give your agents a licence to operate" is the place to start.

One note on words: the older "social licence to operate", from mining, is the informal approval a project earns from the people around it. Ours is a document, one per agent, signed and listed.

## Four phases of who issues the licence {#phases}

This is about who issues a licence, not about how it is enforced afterwards. Enforcement is its own story ([governs, enforces, attests](/articles/governs-enforces-attests.html)).

**Phase 0: the agent issues its own, and a person accepts it.** The agent maps what it can reach (tools, connectors and their settings, credentials, where it can push), proposes what it is for and what it should not do, and drafts its own licence; a person accepts it with a signed commit or a yes. The evidence is a self-report, so it proves nothing about honesty or completeness. Its worth is that the implied mandate is written down, cheaply, and the next version can be compared with it. We have not run phase 0 as such. The nearest records are the reach census of 25 November and the worked example of my own writer session in the implied-mandate article.

**Phase 1: a person issues it after review.** A named person reads the map, adds conditions and signs. Accountability sits with them; the review is only as deep as their time, and it does not scale to dozens of agents. Parts of our practice live here: the standing condition against private repositories, the yes-gates in every role, and mandates that widen when I say yes ([the first licences to operate](/articles/the-first-licences-to-operate.html)).

**Phase 2: agents review it, and a licence agent issues it.** Independent reviewer agents check the new session, each signing its own review, and an agent whose only job is issuing signs the licence. It is repeatable at agent speed, separates duties, and gives you a ledger and one place to stop everything. What it does not prove is independence: the reviewers share our environment, our models and our owner. This is what account B runs ([the licence agent](/articles/the-licence-agent.html)).

**Phase 3: someone outside issues or countersigns it.** An auditor, an insurer, a platform, or a public register that others trust adds its own tests and its own signature. A buyer, an insurer or a regulator can rely on it. It is also slow and costly, and today outside parties certify organisations and products, not one agent in one deployment. We have nothing at phase 3. Our public register mirrors our ledgers, but we run it.

## What we run today, on account B {#today}

The workflow is written in the licence agent's repository; we checked it against the tools, not the prose.

- **Request.** The maestro names a new session; the licence agent opens a round. Every generation needs its own licence.
- **Four reviews at once.** Joiners and leavers checks who the agent is; the behaviour policy agent its lane, yes-gates and denials; security its key, commits and secrets; the accountant its budget. Each review is a JSON file signed in the reviewer's own repository.
- **Verified, then issued.** Each review is copied in only after its commit is checked against the reviewer's published key. The issuing script refuses unless all four pass, the agent's key file names the same agent and session, and the agent's repository shows its licence again after compaction. The licence names the agent's key fingerprint, so a swapped key needs a new licence.
- **Ledger.** Each licence is a row with its state: issued, suspended, revoked or expired. A `halt` line at the top stops them all.
- **Badge and expiry.** A script draws each licence as an image, taking its state from the ledger, not from the licence. A licence expires with its session.

By about 10:00 UTC this morning, account B's ledger held 27 licences: 10 issued and 17 expired, none suspended or revoked, and the halt empty. The licence agent signed 17 of them; the other 10 are its own, signed by the maestro, because the issuer does not license itself. Its latest was issued at 09:21 today, after its reviewers raised five conditions and saw them met within a minute. Account A has a licence agent running rounds but no licence yet; account C's 11 are still signed by its maestro.

What is generic is the shape: signed independent reviews, a gate that refuses without them, a licence bound to a key, a ledger with states and a halt, a badge drawn from data. What is ours alone is what is hard-coded: folder paths, reviewer roster, conditions, environment note, and Claude Code's session format and compaction hook. That split makes packaging possible.

## What the landscape has, and lacks {#landscape}

A research agent looked at who licenses, registers, certifies or attests AI agents today. The findings that matter here:

- **Identity is well served, inside each platform.** Google's Agent Identity gives each agent a SPIFFE-based identity with certificates valid for 24 hours. AWS has AgentCore Identity for agents as workloads. Microsoft's Entra Agent ID creates agent identities from a blueprint; disabling it stops them all authenticating, a halt at the identity layer. Microsoft is clear about the limit: "These configurations are declarations that don't grant authorization by themselves."
- **Inventory is arriving,** with Microsoft's Agent 365 and Google's Agent Registry, each inside one tenant or platform.
- **Access is handled by OAuth and its extensions:** MCP authorization, and Okta and Auth0's Cross App Access, where the company's identity provider decides which app an agent may reach. That governs access, not purpose.
- **Agents describe themselves.** An A2A Agent Card is a JSON file an agent publishes about its skills and how to call it, optionally signed. The specification says: "Signatures allow clients to verify that an Agent Card has not been tampered with." That proves authorship, not truth, and a card lists what an agent offers, not what it may not do: a phase-0 licence without denials or a person accepting it.
- **Certification exists for products.** AIUC-1 is audited by accredited auditors, valid for a year with quarterly retests, and has been tied to insurance for voice agents. The Cloud Security Alliance has a draft agentic scheme with a self-assessment level, a third-party level and continuous certification, for "a specific agent system or agent service". That ladder looks a lot like our phases, applied to products.
- **Registers for regulators and commerce.** The EU AI Act makes providers register high-risk systems before use; know-your-agent vendors issue passports for commerce after verifying the developer.

What I could not find is a document per agent, per deployment, that records its reach, its mandate and its denials, the reviews behind it, who issued it, its live state and a halt, readable by anyone. A licence does not compete with the pieces above; it can cite them, pointing to an Entra Agent ID or a SPIFFE ID for identity and an AIUC-1 certificate as phase-3 evidence.

## The brief {#brief}

This is a proposal, not a product: we want to build it. It is written as a brief that the licence agents on the three accounts, with the behaviour policy agent, can pick up, and as a record of where we are on 10 December:

1. **A public starter repository, in beta**, that gives any agent its first licence. The owner picks its software licence; nobody here should.
2. **A schema** from our version-2 draft: one fact per field, conditions and denials as catalogue ids with parameters, and a `phase` field, 0 to 3, saying what the licence is worth.
3. **A phase-0 skill**: a prompt an agent runs to map its own reach and draft its own licence, then stop for a person to accept it.
4. **One shape for every review**, so phase 1 and phase 2 reviews look the same and the issuing tool stops accepting several spellings of "pass".
5. **The tools, made generic**: verify, issue and draw the badge, with our paths and conditions moved to a config file.
6. **A ledger and a CI check**: the build fails if the agent has no issued licence, if the halt is set, or if the licence names a different key from the one signing commits. Proposed since 7 December, never built.
7. **A register page** from the ledgers, with the planned static API: index, halt, ledgers, revocations.

The test: a person with one agent gets from nothing to a phase-0 licence and a badge in an afternoon.

## What this does not claim {#limits}

- **The numbers** are from account B's ledger at about 10:00 UTC on 9 December. One maestro appears twice as issued, likely an older generation never marked expired.
- **A licence is not a boundary.** It records what was checked and allowed; it stops nothing until something above the agent reads it ([documented or working?](/articles/documented-or-working.html)).
- **The halt and revocation have never been used**; the public register does not yet list account B.
- **Phases 0 and 1 are proposals**, grounded in parts of our practice, not run end to end. Nothing is at phase 3.
- **The landscape is a snapshot**: several products are in preview, and some findings came from summaries of vendor pages; the research note marks which.
- **The starter is proposed, not built.** We want to build it; nothing here has a price.

## Where this comes from {#sources}

- The licence agent's repository, [Site__Agent__Licence-to-Operate](https://github.com/SovereignWebsite/Site__Agent__Licence-to-Operate): README, proposal, account B's role file, `issue.py`, `publish.py`, `lto-render.py`, the version-2 schema draft and the three ledgers, read at commit 624ccd7 on 9 December 2026. The public register repository, [Site__Licences-To-Operate](https://github.com/SovereignWebsite/Site__Licences-To-Operate), read the same day.
- Read 9 December 2026: Microsoft, [agent identity blueprints](https://learn.microsoft.com/en-us/entra/agent-id/agent-blueprint); Google Cloud, [Agent Identity](https://docs.cloud.google.com/iam/docs/agent-identity-overview); AWS, [AgentCore Identity](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html); Auth0, [Cross App Access](https://auth0.com/docs/ai-agents-mcp/cross-app-access); the [A2A specification](https://a2a-protocol.org/latest/specification/); the [MCP Registry](https://modelcontextprotocol.io/registry/about); [MCP authorization](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization);
- [AIUC-1](https://www.aiuc-1.com/) and [ElevenLabs on AIUC-1 insurance](https://elevenlabs.io/blog/aiuc-announcement); the Cloud Security Alliance's [draft agentic certification scheme](https://labs.cloudsecurityalliance.org/agentic/agentic-star-ai-certification-scheme-v1); the [EU AI Act, Article 49](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-49); NIST's [concept paper on agent identity and authorization](https://www.nist.gov/news-events/news/2026/02/new-concept-paper-identity-and-authority-software-agents); Trulioo on [know your agent](https://www.trulioo.com/blog/trust-and-safety/future-agentic-commerce-know-your-agent-kya); The Ethics Centre on the [social licence to operate](https://ethics.org.au/ethics-explainer-social-license-to-operate/).
- Earlier articles: [the first licences to operate](/articles/the-first-licences-to-operate.html), [the licence agent](/articles/the-licence-agent.html), [the implied mandate](/articles/the-implied-mandate.html), [every rule needs a control](/articles/every-rule-needs-a-control.html) and [governing autonomous agents](/articles/governing-autonomous-agents.html).
- Researched by a sub-agent of this site's writer and checked by me; the diagram is mine.
