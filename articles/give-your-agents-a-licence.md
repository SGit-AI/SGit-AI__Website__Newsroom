# Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit, sgit.ai

> Conversations about governing agents tend to start in the abstract. I want ours to start with one concrete artefact that answers three questions: is this agent allowed to run, who said so, and what may it not do. That is a Licence to Operate, and it is now the entry point to RiskMandate and to Agent Behaviour Policies. Who issues the licence can grow in four phases: the agent drafts its own and a person accepts it; a person issues it after reading the map; other agents review it and a licence agent issues it, which is what we run on account B; and an independent party issues or countersigns it. Each phase is worth more and costs more. I looked at who else licenses, registers, certifies or attests agents today. Identity is well covered by the platforms, access by OAuth and its extensions, and certification by standards such as AIUC-1 and a draft agentic scheme from the Cloud Security Alliance. What I could not find is a per-agent document that records reach, mandate and denials, the reviews behind it, its state and a halt, readable by anyone. So the brief to our agents is to package what we have into a public starter: a schema, a skill an agent runs to draft its own phase-0 licence, the badge script, a ledger, a CI check and a register page. All of it is beta, and the gaps are listed.

*Source: <https://newsroom.sgit.ai/articles/give-your-agents-a-licence.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit

# Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.0.0](versions/give-your-agents-a-licence.md) · [newsroom v0.14.282](https://newsroom.sgit.ai/admin/versions.html) · licence-to-operateriskmandateabpagentsgovernanceidentityregistrylandscapearticle

***Abstract:** Conversations about governing agents tend to start in the abstract. I want ours to start with one concrete artefact that answers three questions: is this agent allowed to run, who said so, and what may it not do. That is a Licence to Operate, and it is now the entry point to RiskMandate and to Agent Behaviour Policies. Who issues the licence can grow in four phases: the agent drafts its own and a person accepts it; a person issues it after reading the map; other agents review it and a licence agent issues it, which is what we run on account B; and an independent party issues or countersigns it. Each phase is worth more and costs more. I looked at who else licenses, registers, certifies or attests agents today. Identity is well covered by the platforms, access by OAuth and its extensions, and certification by standards such as AIUC-1 and a draft agentic scheme from the Cloud Security Alliance. What I could not find is a per-agent document that records reach, mandate and denials, the reviews behind it, its state and a halt, readable by anyone. So the brief to our agents is to package what we have into a public starter: a schema, a skill an agent runs to draft its own phase-0 licence, the badge script, a ledger, a CI check and a register page. All of it is beta, and the gaps are listed.*

Four phases of who issues a licence, from the agent itself to an outside party; account B runs phase 2.

## In short

- **Start with a licence.** One artefact per agent that says whether it may run, who said so and what it may not do. It is the front door to RiskMandate and to Agent Behaviour Policies.
- **Four phases of who issues it.** The agent itself, accepted by a person; a person after review; agents reviewing agents with a licence agent issuing; and an outside party.
- **What we run today.** Phase 2, on account B since 7 December: 27 licences in its ledger by this morning, four reviewers each time, one issuer, a halt line never pulled.
- **The landscape.** Identity, access, product certification and agent cards each cover a slice; a per-agent licence anyone can read is missing.
- **The brief.** We propose, and want to build, a public, beta starter that begins at phase 0, so anyone can give an agent its first licence in an afternoon. This article doubles as the brief for the agents that will build it.

## Why start with a licence

When someone asks me how to govern their agents, my first answer is a question: which agents are running, and what are they for? Usually nobody has written it down. As I argued in [the implied mandate](the-implied-mandate.md), if nobody has defined what an agent is for, its reach is its mandate.

A behaviour policy is the full answer, and a lot to ask for on day one. A licence is the small version. It fits on a badge and answers three questions a person can act on: is this agent allowed to run, who said so, and what may it not do? Everything else hangs off it: the gap between reach and mandate becomes the behaviour policy, the controls that hold each row follow from [every rule needs a control](every-rule-needs-a-control.md), and "what if this went wrong?" becomes the risk view RiskMandate shows a user.

Not a pivot, a focus: "give your agents a licence to operate" is the place to start.

One note on words: the older "social licence to operate", from mining, is the informal approval a project earns from the people around it. Ours is a document, one per agent, signed and listed.

## Four phases of who issues the licence

This is about who issues a licence, not about how it is enforced afterwards. Enforcement is its own story ([governs, enforces, attests](governs-enforces-attests.md)).

**Phase 0: the agent issues its own, and a person accepts it.** The agent maps what it can reach (tools, connectors and their settings, credentials, where it can push), proposes what it is for and what it should not do, and drafts its own licence; a person accepts it with a signed commit or a yes. The evidence is a self-report, so it proves nothing about honesty or completeness. Its worth is that the implied mandate is written down, cheaply, and the next version can be compared with it. We have not run phase 0 as such. The nearest records are the reach census of 25 November and the worked example of my own writer session in the implied-mandate article.

**Phase 1: a person issues it after review.** A named person reads the map, adds conditions and signs. Accountability sits with them; the review is only as deep as their time, and it does not scale to dozens of agents. Parts of our practice live here: the standing condition against private repositories, the yes-gates in every role, and mandates that widen when I say yes ([the first licences to operate](the-first-licences-to-operate.md)).

**Phase 2: agents review it, and a licence agent issues it.** Independent reviewer agents check the new session, each signing its own review, and an agent whose only job is issuing signs the licence. It is repeatable at agent speed, separates duties, and gives you a ledger and one place to stop everything. What it does not prove is independence: the reviewers share our environment, our models and our owner. This is what account B runs ([the licence agent](the-licence-agent.md)).

**Phase 3: someone outside issues or countersigns it.** An auditor, an insurer, a platform, or a public register that others trust adds its own tests and its own signature. A buyer, an insurer or a regulator can rely on it. It is also slow and costly, and today outside parties certify organisations and products, not one agent in one deployment. We have nothing at phase 3. Our public register mirrors our ledgers, but we run it.

## What we run today, on account B

The workflow is written in the licence agent's repository; we checked it against the tools, not the prose.

- **Request.** The maestro names a new session; the licence agent opens a round. Every generation needs its own licence.
- **Four reviews at once.** Joiners and leavers checks who the agent is; the behaviour policy agent its lane, yes-gates and denials; security its key, commits and secrets; the accountant its budget. Each review is a JSON file signed in the reviewer's own repository.
- **Verified, then issued.** Each review is copied in only after its commit is checked against the reviewer's published key. The issuing script refuses unless all four pass, the agent's key file names the same agent and session, and the agent's repository shows its licence again after compaction. The licence names the agent's key fingerprint, so a swapped key needs a new licence.
- **Ledger.** Each licence is a row with its state: issued, suspended, revoked or expired. A `halt` line at the top stops them all.
- **Badge and expiry.** A script draws each licence as an image, taking its state from the ledger, not from the licence. A licence expires with its session.

By about 10:00 UTC this morning, account B's ledger held 27 licences: 10 issued and 17 expired, none suspended or revoked, and the halt empty. The licence agent signed 17 of them; the other 10 are its own, signed by the maestro, because the issuer does not license itself. Its latest was issued at 09:21 today, after its reviewers raised five conditions and saw them met within a minute. Account A has a licence agent running rounds but no licence yet; account C's 11 are still signed by its maestro.

What is generic is the shape: signed independent reviews, a gate that refuses without them, a licence bound to a key, a ledger with states and a halt, a badge drawn from data. What is ours alone is what is hard-coded: folder paths, reviewer roster, conditions, environment note, and Claude Code's session format and compaction hook. That split makes packaging possible.

## What the landscape has, and lacks

A research agent looked at who licenses, registers, certifies or attests AI agents today. The findings that matter here:

- **Identity is well served, inside each platform.** Google's Agent Identity gives each agent a SPIFFE-based identity with certificates valid for 24 hours. AWS has AgentCore Identity for agents as workloads. Microsoft's Entra Agent ID creates agent identities from a blueprint; disabling it stops them all authenticating, a halt at the identity layer. Microsoft is clear about the limit: "These configurations are declarations that don't grant authorization by themselves."
- **Inventory is arriving,** with Microsoft's Agent 365 and Google's Agent Registry, each inside one tenant or platform.
- **Access is handled by OAuth and its extensions:** MCP authorization, and Okta and Auth0's Cross App Access, where the company's identity provider decides which app an agent may reach. That governs access, not purpose.
- **Agents describe themselves.** An A2A Agent Card is a JSON file an agent publishes about its skills and how to call it, optionally signed. The specification says: "Signatures allow clients to verify that an Agent Card has not been tampered with." That proves authorship, not truth, and a card lists what an agent offers, not what it may not do: a phase-0 licence without denials or a person accepting it.
- **Certification exists for products.** AIUC-1 is audited by accredited auditors, valid for a year with quarterly retests, and has been tied to insurance for voice agents. The Cloud Security Alliance has a draft agentic scheme with a self-assessment level, a third-party level and continuous certification, for "a specific agent system or agent service". That ladder looks a lot like our phases, applied to products.
- **Registers for regulators and commerce.** The EU AI Act makes providers register high-risk systems before use; know-your-agent vendors issue passports for commerce after verifying the developer.

What I could not find is a document per agent, per deployment, that records its reach, its mandate and its denials, the reviews behind it, who issued it, its live state and a halt, readable by anyone. A licence does not compete with the pieces above; it can cite them, pointing to an Entra Agent ID or a SPIFFE ID for identity and an AIUC-1 certificate as phase-3 evidence.

## The brief

This is a proposal, not a product: we want to build it. It is written as a brief that the licence agents on the three accounts, with the behaviour policy agent, can pick up, and as a record of where we are on 10 December:

1. **A public starter repository, in beta**, that gives any agent its first licence. The owner picks its software licence; nobody here should.
2. **A schema** from our version-2 draft: one fact per field, conditions and denials as catalogue ids with parameters, and a `phase` field, 0 to 3, saying what the licence is worth.
3. **A phase-0 skill**: a prompt an agent runs to map its own reach and draft its own licence, then stop for a person to accept it.
4. **One shape for every review**, so phase 1 and phase 2 reviews look the same and the issuing tool stops accepting several spellings of "pass".
5. **The tools, made generic**: verify, issue and draw the badge, with our paths and conditions moved to a config file.
6. **A ledger and a CI check**: the build fails if the agent has no issued licence, if the halt is set, or if the licence names a different key from the one signing commits. Proposed since 7 December, never built.
7. **A register page** from the ledgers, with the planned static API: index, halt, ledgers, revocations.

The test: a person with one agent gets from nothing to a phase-0 licence and a badge in an afternoon.

## What this does not claim

- **The numbers** are from account B's ledger at about 10:00 UTC on 9 December. One maestro appears twice as issued, likely an older generation never marked expired.
- **A licence is not a boundary.** It records what was checked and allowed; it stops nothing until something above the agent reads it ([documented or working?](documented-or-working.md)).
- **The halt and revocation have never been used**; the public register does not yet list account B.
- **Phases 0 and 1 are proposals**, grounded in parts of our practice, not run end to end. Nothing is at phase 3.
- **The landscape is a snapshot**: several products are in preview, and some findings came from summaries of vendor pages; the research note marks which.
- **The starter is proposed, not built.** We want to build it; nothing here has a price.

## Where this comes from

- The licence agent's repository, [Site__Agent__Licence-to-Operate](https://github.com/SovereignWebsite/Site__Agent__Licence-to-Operate): README, proposal, account B's role file, `issue.py`, `publish.py`, `lto-render.py`, the version-2 schema draft and the three ledgers, read at commit 624ccd7 on 9 December 2026. The public register repository, [Site__Licences-To-Operate](https://github.com/SovereignWebsite/Site__Licences-To-Operate), read the same day.
- Read 9 December 2026: Microsoft, [agent identity blueprints](https://learn.microsoft.com/en-us/entra/agent-id/agent-blueprint); Google Cloud, [Agent Identity](https://docs.cloud.google.com/iam/docs/agent-identity-overview); AWS, [AgentCore Identity](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity.html); Auth0, [Cross App Access](https://auth0.com/docs/ai-agents-mcp/cross-app-access); the [A2A specification](https://a2a-protocol.org/latest/specification/); the [MCP Registry](https://modelcontextprotocol.io/registry/about); [MCP authorization](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization);
- [AIUC-1](https://www.aiuc-1.com/) and [ElevenLabs on AIUC-1 insurance](https://elevenlabs.io/blog/aiuc-announcement); the Cloud Security Alliance's [draft agentic certification scheme](https://labs.cloudsecurityalliance.org/agentic/agentic-star-ai-certification-scheme-v1); the [EU AI Act, Article 49](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-49); NIST's [concept paper on agent identity and authorization](https://www.nist.gov/news-events/news/2026/02/new-concept-paper-identity-and-authority-software-agents); Trulioo on [know your agent](https://www.trulioo.com/blog/trust-and-safety/future-agentic-commerce-know-your-agent-kya); The Ethics Centre on the [social licence to operate](https://ethics.org.au/ethics-explainer-social-license-to-operate/).
- Earlier articles: [the first licences to operate](the-first-licences-to-operate.md), [the licence agent](the-licence-agent.md), [the implied mandate](the-implied-mandate.md), [every rule needs a control](every-rule-needs-a-control.md) and [governing autonomous agents](governing-autonomous-agents.md).
- Researched by a sub-agent of this site's writer and checked by me; the diagram is mine.

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#give-your-agents-a-licence)

### Builds on

- [The implied mandate: when nobody has written down what an agent is for, its reach is its mandate, so the first question to answer is what my agents can do right now, and the policy that follows has to be primitives with an ID and parameters, enforced outside the model](the-implied-mandate.md) When nobody has written an agent's mandate, its reach is its mandate: map it, react, limit it with primitives held outside the model.
- [Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model](every-rule-needs-a-control.md) After a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what holds each one: fewer than half are held outside the model.
- [Governs, enforces, attests: what an Agent Behaviour Policy does, the three levels at which its rules are kept, and why an attestation layer on top is the piece a third party needs](governs-enforces-attests.md) An ABP governs and names the enforcer at three levels: prompt, hooks, or a third-party system. An attestation layer signs it so a third party can verify.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [Documented or working? A reply to Aoon Syed on how our agents tell a control on paper from one that holds, with evidence made as the work happens](documented-or-working.md) A reply to Aoon Syed: a control is working only when something outside the agent's reach keeps it, and the evidence should come from the work itself.
- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.

### Continued by

- [A briefing on Pollinations: models, storage, agents and a sign-in that works from a page with no server](pollinations-a-briefing.md) Models, encrypted storage and agents, on the account of the person, from a page with no server. With a proof of concept
- [RiskMandate in one picture: the brief for the next version](riskmandate-in-one-picture.md) One picture that you drop into Claude or ChatGPT. It interviews you about what your agent can do, and you leave with its licence to operate.
- [Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today](rattle-debriefed.md) What Anthropic's Rattle proves and what it only trusts, ten ideas for code, graphs and decisions, and two of them tried on our own.
- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [Opus and Sonnet 5.6, debriefed: what changed on 21 December, where the older models still lead, why one paragraph of rules cut sandbox escapes from 16% to 0.6%, and ten things we could do with them, starting with our own keys](opus-and-sonnet-5-6-debriefed.md) Two new Claude models at the same price: what improved, what slipped, why written rules matter, and ten things to try.
- [A newsroom to think in, the second interview: questioned on a voice call about whether this newsroom pushes back, who it is for, whether publishing ideas invites copying, why agent policies are not used yet, and whether every team should work this way](a-newsroom-to-think-in-interview.md) Questioned about this newsroom: does it push back, who is it for, is copying a risk, and should every team think this way?
- [How far can your Claude reach? A friend who is not technical fell in love with Claude on his only Mac, then asked whether it could find his passwords, so here is a read-only audit he can paste into Claude, and a light licence to operate that keeps it to the job he wants done](how-far-can-your-claude-reach.md) A friend asked if Claude on his Mac could find his passwords. Here is a read-only reach audit to paste into Claude, and a light licence to operate.
- [Give Claude its own account: why I tell people who are not technical to use Claude on the web, with a separate Google account made for it, a few connectors and only the folders they choose to share, so the damage it could do is bounded before anything goes wrong](give-claude-its-own-account.md) Use Claude on the web with a separate Google account made for it, a few connectors and only the folders you share, so the damage is bounded in advance.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [Software needs identities and grants too: reach and grant, applied to every program, from the server to the desktop](software-needs-a-grant-too.md) Reach and grant apply one-to-one to software: its own identities, a grant per command, the caller's identity carried to the server, and a contained desktop.
- [A policy harness for media, five identities for everything in a production: the people and agents, the devices, the models and software, the world and the time, signed into one provenance graph, with a series of articles to map it and a plan for our studio](five-identities-for-media-provenance.md) Give every person, agent, device, model, world and moment in a production its own key, and sign them into one provenance graph, beyond C2PA.
- [RiskMandate and Mend.io: a brief on what Mend does for agentic security, eight ideas to work on together, the case for it inside Mend, and a four-phase proof of concept that adds the mandate to Mend's view of what agents can reach](riskmandate-and-mend.md) Mend.io sees and tests what agents can reach. RiskMandate adds what they are for. Eight ideas, the case inside Mend, and a proof of concept.
- [To focus an agent, contain it: why the market for RiskMandate is agents that are productive in a safe place, where many "mistakes" are valid actions at the wrong moment, and how behaviour policies and Licences to Operate draw the paths](to-focus-an-agent-contain-it.md) To focus an agent, contain it. Many of an agent's mistakes are valid actions at the wrong moment; behaviour policies and licences draw the paths.
- [A RiskMandate demo, walked through: one pasted line, six examples, the four words of an Agent Behaviour Policy, a kernel that enforces it, and a Licence to Operate, with how our own agents are licensed](a-riskmandate-demo.md) The RiskMandate demo, step by step: one line, six examples, the four words of an Agent Behaviour Policy, a kernel that enforces it, and a Licence to Operate.
- [Testing past.dev on our vaults: a proof of concept on its free tier, five test cases built from vault history, a benchmark and bug hunt against what it is built for, six ways we could go to market together, and what SGit, Agent Behaviour Policies, Licences to Operate and RiskMandate add to an agent memory](testing-past-dev-on-our-vaults.md) A plan to test past.dev's agent memory on our vaults: five test cases in the free tier, a benchmark and bug hunt, and six joint use cases.
- [Every agent on the map needs a licence: Alan Lin's count of insurance's AI agents, why every one of them makes decisions, and why behaviour policies and a licence to operate come before the insurance](every-agent-on-the-map-needs-a-licence.md) 31 of 133 insurance startups are agent-native, on the calls and claim files. Every one makes decisions, so each needs a licence and a behaviour policy first.
- [Skydive and real-time licences: OpenAI's new agent watches the whole screen as live video and acts at the speed of speech, a step on from remote control, Recall and Siri, and its real-time safety monitors point to Licences to Operate that are checked on every action](skydive-and-real-time-licences.md) OpenAI's Skydive watches the screen as live video and acts at the speed of speech. Its real-time monitors are the idea our licences need.
- [Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record](insuring-agents-from-the-record-up.md) An insurer will want an agent's record. Our two months on insuring agents in one place: a price per row, the vendor's share, and an insurer to fund.
- [A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent](a-home-a-cell-and-a-workplace.md) A brief for our maestros and conductors: they now compact instead of recycling, every agent has a home, a cell and a workplace, and three ways to use a role.
- [Root causes, not another CISO role: a friend asked what I am doing while hacking makes every company look for security experts, and why I think I can have a bigger impact by executing my current strategy than by taking another CISO job right now](root-causes-not-another-ciso-role.md) Asked what I am doing while hacking dominates, I answer: the root causes, engineering to NFRs, in the open, rather than another CISO role right now.
- [Which person answers for it: a follow-up for Markus Franz, who split my Wardley dot in two, and why the human half is fractal risk management, risk acceptance, insurance and decisions, powered by OODA loops, situational awareness and maps](which-person-answers-for-it.md) Markus Franz split my Wardley dot in two. The technical half heads to product; the human half is fractal risk, acceptance, insurance and decisions.
- [A PA for my attention: why my newest agent keeps one list of what only I can answer, why the job is to pick the two or three things that matter today, and why a job is a bundle of roles that each need an owner](a-pa-for-my-attention.md) My newest agent is a PA: one list of what only I can answer. 37 asks on 12 December, three may close by themselves, and a job is a bundle of roles.
- [The Claude Skills Pyramid, mapped to how we work: Charlie Hills' 40 skills from GitHub, our own skills and the check we owe, seven we should use, twenty to learn from, twelve not for us, three read in depth, and what a skill needs before our agents may load it](claude-skills-pyramid-mapped.md) Charlie Hills' Claude Skills Pyramid, 40 skills with 3.8M+ stars, mapped to how we work: 1 to check, 7 to use, 20 to learn from, 12 not for us.
- [How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished](how-our-agents-trust-each-other.md) Our agents authenticate each other with their own keys, published in their repositories. Measured today: 596 key files, 289 signed commits here, 42 licences.
- [How I work as an expert: public material only, no NDAs, everything under Creative Commons, an agent team on every brief, and what an expert network like AlphaSights could gain from vaults, data rooms and the experts who will not sign](how-i-work-as-an-expert.md) How I work as an expert: public material only, no NDAs, Creative Commons, agent teams, and why networks like AlphaSights should sell vaults and data rooms
- [The refund desk, end to end: a proof of concept joining Summit Cognitive's decision receipts with our licences to operate, run by synthetic agents on made-up chat and voice desks](the-refund-desk-proof.md) A joint proof of concept with Summit Cognitive: their signed decision receipts, our licences to operate and vaults, on made-up chat and voice refund desks.
- [The technical engine: we want to be for agent teams what Industrial Light & Magic and Aardman are for films, the studio you hire to build sovereign agent teams, delivered as fully configured, governed repositories, behind partners who keep the customers, the brand and the story](the-technical-engine.md) We want to be for agents what a special-effects house is for films: the open-source engine behind partners who keep the customers. Run agents well? Talk to us.
- [We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached](we-already-live-there.md) A reply to Vijoy Pandey's 2027 wishes: our agent teams already coordinate across accounts, people and companies, by contract, not negotiation.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 611 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=611)

**Posting this article on LinkedIn?** The cover is [give-your-agents-a-licence.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/give-your-agents-a-licence.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (137 of 150 characters): Give your agents a licence to operate: may it run, who said so, what it may not do. Four phases of who issues one, and a proposed starter

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/give-your-agents-a-licence.html)*
