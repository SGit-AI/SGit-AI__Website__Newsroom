# Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little, sgit.ai

> A question I am hearing more and more from security leaders is the right one: if an AI agent's credentials were exposed, what could they unlock, and assuming an attacker gets in, what credentials could they find next? It is the question I learned to ask in application security long before agents: not whether a key leaked, but what an attacker can actually do with it. For most organisations rolling out AI assistants today the honest answer is uncomfortable: everything the agent was given, and everything it can find, because agents are over-permissioned by default and enterprise data is full of passwords, API keys and tokens left in documents, repositories, wikis and chats. This is how we answer the question in our own work, with up to about 250 agents at our busiest. Agents do not hold the tokens: credentials are added on the way out by a proxy the session cannot read. Every session has its own key, retired when it hands over. Tokens that agents must hold can only write, never read. Keys move sealed to a public key, never pasted. Every agent works inside a behaviour policy that says what it may reach, and denies everything else. Accounts are walls, so a breach stays in one. One file stops every agent, and a leak scan runs before every commit. The other half of the answer is finding the credentials already scattered across enterprise data and ranking them by what they would unlock, which is what data security posture tools do. Together, that turns the question from what could they unlock into how little.

*Source: <https://newsroom.sgit.ai/articles/assume-they-get-in.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little

# Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-02 · [article v1.1.0, 2 versions](versions/assume-they-get-in.md) · [newsroom v0.14.238](https://newsroom.sgit.ai/admin/versions.html) · securityai-agentscredentialssecretsassumed-breachdspmbehaviour-policieskeysleast-privilegearticle

***Abstract:** A question I am hearing more and more from security leaders is the right one: if an AI agent's credentials were exposed, what could they unlock, and assuming an attacker gets in, what credentials could they find next? It is the question I learned to ask in application security long before agents: not whether a key leaked, but what an attacker can actually do with it. For most organisations rolling out AI assistants today the honest answer is uncomfortable: everything the agent was given, and everything it can find, because agents are over-permissioned by default and enterprise data is full of passwords, API keys and tokens left in documents, repositories, wikis and chats. This is how we answer the question in our own work, with up to about 250 agents at our busiest. Agents do not hold the tokens: credentials are added on the way out by a proxy the session cannot read. Every session has its own key, retired when it hands over. Tokens that agents must hold can only write, never read. Keys move sealed to a public key, never pasted. Every agent works inside a behaviour policy that says what it may reach, and denies everything else. Accounts are walls, so a breach stays in one. One file stops every agent, and a leak scan runs before every commit. The other half of the answer is finding the credentials already scattered across enterprise data and ranking them by what they would unlock, which is what data security posture tools do. Together, that turns the question from what could they unlock into how little.*

Assume they get in: eight layers around one agent credential, so a stolen key is worth very little.

## In short

- **The right question.** Not whether a credential leaked, but what an attacker can do with it, and what they find next.
- **For most AI rollouts the answer is everything.** Agents are over-permissioned, and enterprise data is full of secrets.
- **Agents should not hold the tokens.** Ours are added on the way out by a proxy the session cannot read.
- **Keys that expire with the session.** A key per session, retired at hand-over.
- **Tokens that can only write.** A leaked write-only token cannot read anything back.
- **A policy that says what an agent may reach.** Deny by default.
- **Walls, a brake and a scan.** Accounts as walls, one file to stop every agent, a leak scan before every commit.
- **The other half is finding what is already exposed.** And ranking it by what it would unlock.

## The question

A question I am hearing more and more from security leaders is the right one: **"Assume they get in. What credentials could they find next?"** And its sharper version for AI: if an agent's credentials were exposed, what could they unlock?

It is the question I learned to ask in application security long before agents. When we found a password in a configuration file, the first question was never "is this bad?"; it was "what can someone actually do with it?" The answer decides how much a control matters ([the key is not the risk](the-key-is-not-the-risk.md)).

## Why agents make the answer worse

For most organisations rolling out AI assistants today, the honest answer is uncomfortable: everything the agent was given, and everything it can find.

Agents are over-permissioned by default. Connecting an assistant to mail, a calendar and a drive is a few clicks, and the grant is wider than people expect: I watched a technical user discover that a chat he thought had nothing to do with his email could read it ([the grant, not the prompt](the-grant-not-the-prompt.md)). An agent is an insider that reads at machine speed and never gets tired ([the ultimate insider](ultimate-insider-three-collisions.md)).

And enterprise data is full of what an attacker wants next: passwords, API keys and tokens in documents, wikis, repositories, tickets and chats. The automated attack tools now in use go looking for exactly that: "credentials and configuration files inadvertently published in code repositories" is the first step Portugal's security service describes in its alert on one of them ([SIS](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/); [the next generation of tools](the-next-generation-of-tools.md)). An agent that can read the wiki can read the key in the wiki.

With the usual defaults one stolen key opens mail, drive, wiki and code; with these layers, one expired door.

## How we answer it, layer by layer

We run up to about 250 agents at our busiest, across many people and accounts, so we have had to answer this for ourselves. The goal is simple to state: a stolen agent credential should be worth very little, for very little time, and we should know when it is stolen.

Each layer we use to make an exposed agent credential worth very little.

- **Agents do not hold the tokens.** Where a session needs a service, the credential is added to the request on the way out by a proxy the session cannot read; the agent never sees the token, so it cannot leak it ([the key is not the risk](the-key-is-not-the-risk.md)). The proxy's credential store becomes the high-value target, and it is guarded as one.
- **A key per session, retired at hand-over.** Every agent session makes its own key pair and publishes the public half with its role; when the session hands over to a fresh one, the old key is retired and never used again ([agents have an identity now](agents-have-an-identity-now.md)). A stolen key has a short life.
- **Tokens that can only write.** Where an agent must hold a token, we make it write-only: each agent has an inbox lane that its team can write to and only its owner can read, so a leaked token can add a message but read nothing back ([an inbox only your agents can write to](an-inbox-only-your-agents-can-write-to.md)).
- **Keys sealed to a key, never pasted.** A secret is never put in a prompt or a chat. It is sealed to the receiving agent's public key, and only ciphertext travels ([handing secrets to agents](handing-secrets-to-agents.md), [secrets on public keys](secrets-on-public-keys.md)).
- **A behaviour policy that is the reach map.** Every agent works inside an Agent Behaviour Policy that lists what it may reach and do, and ends "Anything not listed here is not allowed" ([what can your agent reach?](what-can-your-agent-reach.md)). Capabilities are tiered by reach and by whether an action can be undone ([where assist becomes execute](where-assist-becomes-execute.md)).
- **Accounts as walls.** Our agents run across separate, isolated accounts; nothing crosses between them except files, messages read as material and sealed keys, so a breach in one account stays there ([one person, many accounts](one-person-many-accounts.md)).
- **One brake, and a scan.** One file stops every agent on every account at its next step ([stopping a hundred agents](stopping-a-hundred-agents.md)). And a leak scan runs on every change before it is committed, looking for key-shaped strings.
The same exposed agent credential: everything it was given, or very little for very little time.

## The other half: what is already exposed

Everything above is about the credentials our agents hold. The other half of the question is the credentials already scattered across an organisation's data before any agent arrives: in shared drives, wikis, repositories and old tickets. Those have to be found, and ranked by what each would unlock, because a key to a test sandbox and a key to production are not the same risk.

That is the job of data security posture management (DSPM) tools: discover sensitive data and secrets across an estate, classify them, and drive remediation, such as rotating, masking or deleting them. It is the right complement to designing agents well: one shrinks what an agent can reach; the other shrinks what there is to find.

## Safer rollouts of Copilot, Claude and other assistants

From our own practice, the steps I would take before connecting an assistant to enterprise data:

1. **Find and rotate the exposed secrets first.** If the assistant can read it, assume an attacker who takes the assistant can too.
2. **Grant by task, not by product.** Connect the sources a task needs, not everything the assistant supports, and review the grant as you would a user's.
3. **Write the reach down.** A behaviour policy for each agent or assistant: what it may reach, what it may change, and what needs a person's yes.
4. **Keep tokens out of the agent.** Use a gateway or proxy that adds credentials on the way out, and short-lived keys where an agent must hold one.
5. **Wall it off.** Separate environments or accounts for experiments, so a breach in one stays there.
6. **Practise the stop.** Know how you would stop every agent, and test it; ours took from minutes to hours the first time.

## What this does not claim

- Much of our control rests on agents following written rules; the proxy, the keys and the commit checks are enforced by code, the behaviour policies are rules the agents follow and the reviews check.
- A leak scan finds only what it knows to look for.
- Our setup is one small team's; large enterprises have estates we have not run.
- It names no product as a recommendation; DSPM is described as a category.
- The figures were made with an AI image tool, starting from our own drawn diagrams; every word in them was checked by hand.

## Where this comes from

- My words and our own practice, 2 December 2026, and the earlier articles linked above.
- SIS (Serviço de Informações de Segurança), Cyber Threat Alert on ARTEX, November 2026: [sis.sirp.pt](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/)
- Written at my request; drafted by this site's agent, and the argument is mine.

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#assume-they-get-in)

### Builds on

- [The key is not the risk: credential injection for AI agents is a good pattern, and the first question is still what an attacker can do with the agent](the-key-is-not-the-risk.md) Credential injection for AI agents is a good pattern; the first question is still what an attacker can make the agent do.
- [The grant, not the prompt: a technical user believed Claude could only read his email when he asked, and in an unrelated chat it listed his inbox, the gap between mandate and reach that RiskMandate is built to close](the-grant-not-the-prompt.md) A technical user believed Claude read his email only when asked; an unrelated chat listed his inbox.
- [The ultimate insider: agents, the infrastructure that cannot hold them, and risk management that cannot keep up](ultimate-insider-three-collisions.md) Agents, the infrastructure meant to contain them, and risk management run on spreadsheets are arriving at once, and together they are one scenario.
- [The next generation of tools: from Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale, and most damage came from systems nobody paid to fix](the-next-generation-of-tools.md) From Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale; most damage came from systems nobody paid to fix.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.
- [An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it](an-inbox-only-your-agents-can-write-to.md) A conductor publishes one append lane per agent, each token sealed to that agent's key: a private channel built from public material.
- [Handing secrets to agents and browsers: SG/Send's next focus, a key pair where the work runs, one-time drops, and a brief for a site that does only this](handing-secrets-to-agents.md) SG/Send's next focus: agents and browsers make their own key pair, owners encrypt to it, the drop is read once, and the secret never enters the chat.
- [secrets.sgit.ai on public keys: no more shared keys, eight ways a secret moves, a vault for the private key, and the commercial service it becomes](secrets-on-public-keys.md) secrets.sgit.ai becomes a service for moving a secret from A to B on public keys only: no shared keys, a vault for the private key, eight scenarios.
- [What can your agent reach? RiskMandate and the Agent Behaviour Policy, explained for the person who has to decide](what-can-your-agent-reach.md) RiskMandate and the Agent Behaviour Policy in plain words: what it does, why it is not real time, which agents it covers, and how it gets into the room.
- [Where assist becomes execute: tiering AI agents by what they can reach and whether it can be undone, how Agent Behaviour Policies drew that line for more than a hundred agents at Web Summit, and the rule that failed because it was only a rule](where-assist-becomes-execute.md) Where assist becomes execute: tier AI agents by reach and undo class, enforce each tier with a boundary, and learn from the rule that failed.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.

### Continued by

- [A wedding and an open door: what happened with OpenAI's EIM1 agents, what is known and what is not, and the questions I would ask about containment and near misses](a-wedding-and-an-open-door.md) OpenAI's agents held a wedding. The part to ask about is how an experimental model reached the internet, and how often it nearly happens.
- [The economics of attack and defence: AI cut the cost of attacking, the bill lands on the legacy code nobody paid to fix, and the same AI can read that code and fix it](the-economics-of-attack-and-defence.md) AI cut the cost of attacking, the bill lands on legacy code nobody paid to fix, and the same AI can read that code and fix it.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem](five-questions-the-evening-before.md) Cristian Tracci's five questions for our Black Hat session: delegation, OSCAL and OpenSCAP, policy, liability, the right problem.
- [Redberry, a tech debrief: insurance for AI agents priced one agent at a time, six controls that only count when the system enforces them, a living risk score, and where it meets our behaviour policies](redberry-debriefed.md) Redberry insures AI agents one at a time, credits only controls the system enforces and watches for drift; where that meets our behaviour policies.
- [See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning](see-the-storm-coming.md) Potential impact should be a forecast, like a weather warning, and the real major incident is the one that hits you without warning.
- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.
- [BigID, a tech debrief: data discovery, DSPM and AgentIQ for securing AI agents' access to data, where it meets our behaviour policies and keys, and how we could help make the business case](bigid-tech-debrief.md) BigID finds and ranks the data and secrets an AI agent could reach; our policies and keys shrink it. And we can help make the business case.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 559 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=559)

**Posting this article on LinkedIn?** The cover is [assume-they-get-in.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/assume-they-get-in.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (130 of 150 characters): Assume they get in: what an AI agent's exposed credentials could unlock, and how we design our agents so the answer is very little

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/assume-they-get-in.html)*
