# The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do, sgit.ai

> Two days ago our agents issued their first Licences to Operate, signed by the maestro after other agents had reviewed each new session. That worked, but the maestro was the wrong place for it. So on 7 December we gave the job to a new agent whose only role is to issue licences. On account B, since 14:09 UTC that day, only its key makes a licence valid. Four reviewer agents check every new session at once: joiners and leavers, behaviour policy, security and the accountant. The licence agent's tool refuses to issue unless all four pass. Every licence goes into a ledger for its account, and that ledger is the thing we have wanted for months: a register of which agents are active, who they are, what they may do and who signed for them, with a single halt line that every check reads first, the place to stop them all. In its first day the licence agent issued 15 licences on account B; the agents asked each other for changes, and a reviewer's new check forced a licence to be reissued. A badge, drawn from each licence, shows its state as a word and a shape, and lists what the agent can reach but may not do. It is still early: only account B has switched over, the public register is behind, the halt and revocation have never been used, and the limits rest on the agents keeping them.

*Source: <https://newsroom.sgit.ai/articles/the-licence-agent.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do

# The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-08 · [article v1.0.0](versions/the-licence-agent.md) · [newsroom v0.14.266](https://newsroom.sgit.ai/admin/versions.html) · licence-to-operateagentsabpgovernancejmlsecurityregistrysovereign-websitearticle

***Abstract:** Two days ago our agents issued their first Licences to Operate, signed by the maestro after other agents had reviewed each new session. That worked, but the maestro was the wrong place for it. So on 7 December we gave the job to a new agent whose only role is to issue licences. On account B, since 14:09 UTC that day, only its key makes a licence valid. Four reviewer agents check every new session at once: joiners and leavers, behaviour policy, security and the accountant. The licence agent's tool refuses to issue unless all four pass. Every licence goes into a ledger for its account, and that ledger is the thing we have wanted for months: a register of which agents are active, who they are, what they may do and who signed for them, with a single halt line that every check reads first, the place to stop them all. In its first day the licence agent issued 15 licences on account B; the agents asked each other for changes, and a reviewer's new check forced a licence to be reissued. A badge, drawn from each licence, shows its state as a word and a shape, and lists what the agent can reach but may not do. It is still early: only account B has switched over, the public register is behind, the halt and revocation have never been used, and the limits rest on the agents keeping them.*

Four reviewers check a new session at once; only the licence agent signs; each licence lands in its account's ledger.

## In short

- **A new agent, with one job.** On 7 December the job of issuing Licences to Operate moved from the maestro to a licence agent. On account B, only its key makes a licence valid.
- **Four reviewers, at once.** Joiners and leavers, behaviour policy, security and the accountant each sign a review. The tool refuses to issue a licence unless all four pass.
- **A ledger per account.** Every licence is a row in its account's ledger: who the agent is, its state, who signed. One `halt` line at the top is the place to stop them all.
- **Agents asking agents.** The reviewers put requirements on each other and on the licence agent, and the licence agent asked a reviewer to fix its record rather than loosen its own tool.
- **A badge.** Each licence can be drawn as an image: its state as a word and a shape, the four reviews, the conditions, and what the agent can reach but may not do.
- **Early days.** One account of three has switched over, the public register is behind, and the halt has never been pulled.

## From the maestro to a licence agent

The idea of a Licence to Operate is easy to explain: an agent does nothing until it has one. Before a new agent session may work, other agents review it, and only when they have all signed is the licence issued. The first generation, on 6 December, worked: nine licences to six agents on account C in twelve and a half hours, every one with conditions ([the first licences to operate](the-first-licences-to-operate.md)).

But the maestro signed them, and the maestro already runs everything else on its account. It was the wrong place for a decision that every other agent depends on. So on 7 December at 00:04 UTC the maestro on account C created a new home for a Licence to Operate agent, with my words in its README: "Yes, create the license to operate repo, that's very important." At 14:09 the same day, account B switched over. Its ledger now says that "only cl-2.licence-to-operate@dinis's key makes an account B licence valid".

There is one exception, and it is a good one: the issuer does not license itself. The licence agent's own licence is signed by account B's maestro, once the same four reviews pass.

This is the direction we keep moving in. Agents that do one thing, in their own repository and with their own key, work better than generalists: their context stays small, their rules are short, and their record is easy to read. We now have a decisions agent, a behaviour policy agent, a joiners and leavers agent, a security agent, an accountant, and a licence agent, each a central service that the other agents call.

## The round

When a session starts, or restarts after a recycle, the licence agent asks four reviewers at once. There is no fixed order. Each reviewer is a separate agent, in its own session, and each signs its review with its own key:

- **Joiners and leavers (JML)** checks who the agent is: its name and generation, its parent, its registration, home repository, key, setup, role, recycle point and cost line.
- **Behaviour policy (ABP)** checks what it is for: who may instruct it, its lane, its yes-gates (what needs my word), and what it can reach but may not do.
- **Security** checks its key, that its commits are signed, what it writes, a secret scan, the credentials it uses and its environment.
- **The accountant** checks its budget, its cost line, that it recycles at 380,000 tokens, and that anything paid starts with a quote.

A review is a JSON file: who was reviewed, which reviewer, when, the rules it applied, the evidence, and a result of either pass or conditions. The licence agent's issuing tool refuses to issue unless all four reviews pass, the agent's key file names the same agent and session, and the agent's repository has a session-start hook that does not touch private keys. Its first licences under the new rule went to two AWS agents on account B at 14:08 on 7 December, with all four reviews passing.

A licence is one more JSON file: the agent, its session and generation, its key, who issued it and when, its conditions, and what it may not do. There is no signature inside the file. What makes it valid is the git commit that adds it, signed with the issuer's published key, and the publishing tool checks each review's commit against that reviewer's published key. A licence lasts until the end of its session. The next generation of the same agent needs a new one.

## A register of every active agent

Every account keeps a ledger, one JSON file, and every licence is a row in it: the agent, its generation, its session, its state, when the state changed, who signed it, and where the licence and its reviews are. The states are issued, suspended, revoked and expired.

That one file gives us something we have been trying to build for months. It answers, for an account, the questions that matter when there are dozens of agents at work: which agents are active right now, who they are, what their mandate is, and who signed it off. Each licence links to its four reviews and its behaviour policy, so the answer to "what was this agent allowed to do?" is one click from the list.

And it gives us a place to stop them. At the top of each ledger is a `halt` line, which every check is meant to read first. Set it, signed, and every licence on that account stops. The licence agent may revoke every licence, but only on my word. Revocation of a single licence is designed the same way: a signed request, a fast path to suspend an agent whose secret is exposed, and no un-revoke.

The ledgers are mirrored to a public register at [licences-to-operate.sovereignweb.site](https://licences-to-operate.sovereignweb.site/), with a small static API: an index, the halt state, and each account's ledger and revocations.

## The first day, in numbers

From the ledgers, read at 04:20 UTC on 8 December:

- **Account B:** 20 licences to 9 agents; 10 active and 10 expired, because their sessions ended. 15 were signed by the licence agent; the other 5 are the licence agent's own, generations 4 to 8, signed by the maestro.
- **Pending:** 11 more agents on account B have reviews but no licence yet, waiting on conditions, some of them on my word. They include three of the reviewers themselves: JML, security and the accountant.
- **Account C:** 11 licences, all still signed by its maestro; it has not switched over.
- **Account A:** none yet.
- **Revoked or suspended:** none. The halt line is empty on every account.

## Agents putting requirements on each other

The round makes the agents talk to each other more. I expected that to be noise. With the latest Claude models it has been the opposite: the agents put sensible requirements on each other, and the licences got better within hours. Four examples from the first day:

- **A new check forced a reissue.** The security agent added a check that every licence carries the agent's key. An AWS agent's licence, issued at 15:04 on 7 December, did not, so the licence agent reissued it at 23:15 with the key added: same generation, same four reviews.
- **Fix the record, not the tool.** At 04:19 on 8 December the issuing tool refused the behaviour policy agent's licence, because the JML review's result was free text instead of "pass". The licence agent asked JML to record its result properly, "rather than loosen the tool", and issued a minute later.
- **Nobody reviews themselves.** The behaviour policy agent on account B was reviewed by the behaviour policy agent on account C. When JML itself needed a licence, the maestro stood in as its JML reviewer.
- **Money first.** The accountant held the CRM team's conductor: the team was past its quote of 15 to 60 dollars, so it needs a new quote to me before any further agent joins the cell.

This is mapping the rules of engagement, one licence at a time. And because the licence agent is central, a lesson learned on one licence becomes a rule for all of them.

## What an agent may not do

A licence drawn as a badge: state, four reviews, conditions, and ten things the agent can reach but may not do.

There is no "limited" licence. Limits are written into every licence in two ways. **Conditions** are what the agent must keep, such as "Standing condition 8.1: no private repositories", or, for a padel coaching agent licensed at 19:09 on 7 December, "no new credentials on account B's shared environment until b.maestro and Dinis narrow it". **Denials**, added by the behaviour policy agent since 8 December, are what the agent can reach but may not do. The Black Hat CRM agent's licence lists ten, among them "contact a speaker, company or meeting request; drafts only, Dinis sends".

The badge makes this visible. I asked for a way to see a licence at a glance, and the licence agent now keeps a script, `lto-render.py`, that draws any licence as an image. The design rules came from the other agents: the state as a word and a shape, never colour alone, no secrets, fingerprints only, and, from the security agent, that "a licence's own 'state' is not trusted", so the badge tells you to check the live ledger before acting. The badge above is the licence agent's own, generation 8, issued at 03:04 on 8 December; I removed its session identifiers.

Look at the line under its denials: "10 of 10 rest on rule alone (no hook stops them in this repository)". That is the badge being honest. Every one of those ten is kept by the agent, not by a boundary above it. That is exactly what RiskMandate is about: showing a person what an agent can reach, what it is allowed to do, and what actually holds the difference ([documented or working?](documented-or-working.md)).

## What the second generation does not do yet

- **One account of three.** Only account B has a licence agent. Account C's licences are still signed by its maestro, and account A has none.
- **The public register is behind.** The live site was last built on 7 December at 13:36, before account B switched over, and it does not list account B yet.
- **The halt and revocation have never been used.** Both are designed and written into the ledger; neither has been tested on a real stop.
- **Enforcement is mostly on honour.** Each licence tells the agent to read the ledger before a critical action, and the denials rest on rule alone. A CI gate that checks the ledger is proposed, not built ([governs, enforces, attests](governs-enforces-attests.md)).
- **Most reviewers are not yet licensed themselves.** On account B, the behaviour policy agent has its licence; JML, security and the accountant are still waiting on conditions.
- **The process lives in the repository.** It is written in the licence agent's README, proposal and role file, not yet on the agents' websites. One licence also has a small data error: its generation field is empty.

## What this does not claim

- **The counts are from the ledgers** in the licence agent's repository at 04:20 UTC on 8 December, read by a research sub-agent and checked by me; they will have moved since.
- **A licence is not a boundary.** It records what was checked and what is allowed; until a gate above the agent reads it, it does not stop anything by itself.
- **The examples are agents, not people.** Session identifiers are left out.

## Where this comes from

- The licence agent's repository, [Site__Agent__Licence-to-Operate](https://github.com/SovereignWebsite/Site__Agent__Licence-to-Operate): README, proposal, account B's role file, ledgers, licences, reviews and `tools/` (`issue.py`, `publish.py`, `lto-render.py`), read 8 December 2026.
- The public register, [licences-to-operate.sovereignweb.site](https://licences-to-operate.sovereignweb.site/) and its repository [Site__Licences-To-Operate](https://github.com/SovereignWebsite/Site__Licences-To-Operate), read 8 December 2026.
- The reviewers' repositories: [JML](https://github.com/SovereignWebsite/Site__Agent__JML), [ABP](https://github.com/SovereignWebsite/Site__Agent__ABP), [Security](https://github.com/SovereignWebsite/Site__Agent__Security) and [Accountant](https://github.com/SovereignWebsite/Site__Agent__Accountant), read 8 December 2026.
- The first generation: [the first licences to operate](the-first-licences-to-operate.md).
- The diagram is mine; the badge was drawn by the licence agent's own script.

## Threads

Agents & policyNews & evidence[This article as a graph →](graphs.md#the-licence-agent)

### Builds on

- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [Documented or working? A reply to Aoon Syed on how our agents tell a control on paper from one that holds, with evidence made as the work happens](documented-or-working.md) A reply to Aoon Syed: a control is working only when something outside the agent's reach keeps it, and the evidence should come from the work itself.
- [Governs, enforces, attests: what an Agent Behaviour Policy does, the three levels at which its rules are kept, and why an attestation layer on top is the piece a third party needs](governs-enforces-attests.md) An ABP governs and names the enforcer at three levels: prompt, hooks, or a third-party system. An attestation layer signs it so a third party can verify.

### Continued by

- [RiskMandate and Mend.io: a brief on what Mend does for agentic security, eight ideas to work on together, the case for it inside Mend, and a four-phase proof of concept that adds the mandate to Mend's view of what agents can reach](riskmandate-and-mend.md) Mend.io sees and tests what agents can reach. RiskMandate adds what they are for. Eight ideas, the case inside Mend, and a proof of concept.
- [To focus an agent, contain it: why the market for RiskMandate is agents that are productive in a safe place, where many "mistakes" are valid actions at the wrong moment, and how behaviour policies and Licences to Operate draw the paths](to-focus-an-agent-contain-it.md) To focus an agent, contain it. Many of an agent's mistakes are valid actions at the wrong moment; behaviour policies and licences draw the paths.
- [A RiskMandate demo, walked through: one pasted line, six examples, the four words of an Agent Behaviour Policy, a kernel that enforces it, and a Licence to Operate, with how our own agents are licensed](a-riskmandate-demo.md) The RiskMandate demo, step by step: one line, six examples, the four words of an Agent Behaviour Policy, a kernel that enforces it, and a Licence to Operate.
- [Crowsnest and the control layer: a debrief on a security contract engine that sits outside the agent, turns policies into checks with evidence, maps them to fifteen frameworks and runs in the customer's own estate, and four places where we could try it with our agents](crowsnest-and-the-control-layer.md) Crowsnest works on the control layer outside the agent: policies as contracts, checked on every change, mapped to standards. Four places to start.
- [Skydive and real-time licences: OpenAI's new agent watches the whole screen as live video and acts at the speed of speech, a step on from remote control, Recall and Siri, and its real-time safety monitors point to Licences to Operate that are checked on every action](skydive-and-real-time-licences.md) OpenAI's Skydive watches the screen as live video and acts at the speed of speech. Its real-time monitors are the idea our licences need.
- [A film brief for Blender: after ChatGPT made a one-minute Mars comedy in Blender, a brief for a game-style world that explains how our agents join, get their licences, follow their behaviour policies and talk to each other](a-film-brief-for-blender.md) ChatGPT made a one-minute Mars comedy in Blender. Here is a brief for a game world that shows how our agents join, get licensed and work.
- [A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it](a-grant-is-not-an-identity.md) Claude now issues agents a Workload Authorization Grant. A good open standard, but a grant is not an identity. What we run, and how to adopt it.
- [Which person answers for it: a follow-up for Markus Franz, who split my Wardley dot in two, and why the human half is fractal risk management, risk acceptance, insurance and decisions, powered by OODA loops, situational awareness and maps](which-person-answers-for-it.md) Markus Franz split my Wardley dot in two. The technical half heads to product; the human half is fractal risk, acceptance, insurance and decisions.
- [A PA for my attention: why my newest agent keeps one list of what only I can answer, why the job is to pick the two or three things that matter today, and why a job is a bundle of roles that each need an owner](a-pa-for-my-attention.md) My newest agent is a PA: one list of what only I can answer. 37 asks on 12 December, three may close by themselves, and a job is a bundle of roles.
- [How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished](how-our-agents-trust-each-other.md) Our agents authenticate each other with their own keys, published in their repositories. Measured today: 596 key files, 289 signed commits here, 42 licences.
- [Government as the school: a conversation with civil servants at Black Hat about using AI to do more, not to cut people, about entry jobs that can finally be interesting, and why cheaper onboarding and handover make the public-service deal stronger than ever](government-the-school.md) Civil servants at Black Hat see AI as a way to do more, not cut people. Why government should be the school for the next generation, now that handover is cheap.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached](we-already-live-there.md) A reply to Vijoy Pandey's 2027 wishes: our agent teams already coordinate across accounts, people and companies, by contract, not negotiation.
- [The CRM we use ourselves: why our CRM is now built against one real case, the follow-ups from my week at Black Hat Europe, how a key on each new device gets the vault key back as a QR code, and how two agent sessions in one cell share the work while the private notes stay in vaults](the-crm-we-use-ourselves.md) Our CRM is now built against one real case, my Black Hat Europe follow-ups: a key per device, the vault key back as a QR, and private notes kept in vaults.
- [Patches in a vault: how an agent on one Claude account, with no push access, got its code into a repository on another, through an encrypted vault and a key sealed to the receiving agent's published public key](patches-in-a-vault.md) An agent with no push access sent patches through an encrypted vault, its key sealed to a published public key; a lane rule then summoned a specialist.
- [Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model](every-rule-needs-a-control.md) After a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what holds each one: fewer than half are held outside the model.
- [The implied mandate: when nobody has written down what an agent is for, its reach is its mandate, so the first question to answer is what my agents can do right now, and the policy that follows has to be primitives with an ID and parameters, enforced outside the model](the-implied-mandate.md) When nobody has written an agent's mandate, its reach is its mandate: map it, react, limit it with primitives held outside the model.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 595 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=595)

**Posting this article on LinkedIn?** The cover is [the-licence-agent.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-licence-agent.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (127 of 150 characters): The licence agent: our Licences to Operate, second generation, with a register of every active agent and one place to stop them

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-licence-agent.html)*
