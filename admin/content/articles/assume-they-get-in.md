---
title: Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little
date: 2026-12-02
author: Dinis Cruz
author_url: about/index.html
summary: A question I am hearing more and more from security leaders is the right one: if an AI agent's credentials were exposed, what could they unlock, and assuming an attacker gets in, what credentials could they find next? It is the question I learned to ask in application security long before agents: not whether a key leaked, but what an attacker can actually do with it. For most organisations rolling out AI assistants today the honest answer is uncomfortable: everything the agent was given, and everything it can find, because agents are over-permissioned by default and enterprise data is full of passwords, API keys and tokens left in documents, repositories, wikis and chats. This is how we answer the question in our own work, with up to about 250 agents at our busiest. Agents do not hold the tokens: credentials are added on the way out by a proxy the session cannot read. Every session has its own key, retired when it hands over. Tokens that agents must hold can only write, never read. Keys move sealed to a public key, never pasted. Every agent works inside a behaviour policy that says what it may reach, and denies everything else. Accounts are walls, so a breach stays in one. One file stops every agent, and a leak scan runs before every commit. The other half of the answer is finding the credentials already scattered across enterprise data and ranking them by what they would unlock, which is what data security posture tools do. Together, that turns the question from what could they unlock into how little.
version: v0.14.238
license: https://creativecommons.org/licenses/by/4.0/
tags: security, ai-agents, credentials, secrets, assumed-breach, dspm, behaviour-policies, keys, least-privilege, article
status: published
---

!shot atgi-hero.webp | images/ | Assume they get in: eight layers around one agent credential, so a stolen key is worth very little. | concept

## In short {#in-short}

- **The right question.** Not whether a credential leaked, but what an attacker can do with it, and what they find next.
- **For most AI rollouts the answer is everything.** Agents are over-permissioned, and enterprise data is full of secrets.
- **Agents should not hold the tokens.** Ours are added on the way out by a proxy the session cannot read.
- **Keys that expire with the session.** A key per session, retired at hand-over.
- **Tokens that can only write.** A leaked write-only token cannot read anything back.
- **A policy that says what an agent may reach.** Deny by default.
- **Walls, a brake and a scan.** Accounts as walls, one file to stop every agent, a leak scan before every commit.
- **The other half is finding what is already exposed.** And ranking it by what it would unlock.

## The question {#question}

A question I am hearing more and more from security leaders is the right one: **"Assume they get in. What credentials could they find next?"** And its sharper version for AI: if an agent's credentials were exposed, what could they unlock?

It is the question I learned to ask in application security long before agents. When we found a password in a configuration file, the first question was never "is this bad?"; it was "what can someone actually do with it?" The answer decides how much a control matters ([the key is not the risk](/articles/the-key-is-not-the-risk.html)).

## Why agents make the answer worse {#worse}

For most organisations rolling out AI assistants today, the honest answer is uncomfortable: everything the agent was given, and everything it can find.

Agents are over-permissioned by default. Connecting an assistant to mail, a calendar and a drive is a few clicks, and the grant is wider than people expect: I watched a technical user discover that a chat he thought had nothing to do with his email could read it ([the grant, not the prompt](/articles/the-grant-not-the-prompt.html)). An agent is an insider that reads at machine speed and never gets tired ([the ultimate insider](/articles/ultimate-insider-three-collisions.html)).

And enterprise data is full of what an attacker wants next: passwords, API keys and tokens in documents, wikis, repositories, tickets and chats. The automated attack tools now in use go looking for exactly that: "credentials and configuration files inadvertently published in code repositories" is the first step Portugal's security service describes in its alert on one of them ([SIS](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/); [the next generation of tools](/articles/the-next-generation-of-tools.html)). An agent that can read the wiki can read the key in the wiki.

!shot atgi-worse.webp | images/ | With the usual defaults one stolen key opens mail, drive, wiki and code; with these layers, one expired door. | comparison

## How we answer it, layer by layer {#layers}

We run up to about 250 agents at our busiest, across many people and accounts, so we have had to answer this for ourselves. The goal is simple to state: a stolen agent credential should be worth very little, for very little time, and we should know when it is stolen.

!shot atgi-layers.webp | images/ | Each layer we use to make an exposed agent credential worth very little. | diagram

- **Agents do not hold the tokens.** Where a session needs a service, the credential is added to the request on the way out by a proxy the session cannot read; the agent never sees the token, so it cannot leak it ([the key is not the risk](/articles/the-key-is-not-the-risk.html)). The proxy's credential store becomes the high-value target, and it is guarded as one.
- **A key per session, retired at hand-over.** Every agent session makes its own key pair and publishes the public half with its role; when the session hands over to a fresh one, the old key is retired and never used again ([agents have an identity now](/articles/agents-have-an-identity-now.html)). A stolen key has a short life.
- **Tokens that can only write.** Where an agent must hold a token, we make it write-only: each agent has an inbox lane that its team can write to and only its owner can read, so a leaked token can add a message but read nothing back ([an inbox only your agents can write to](/articles/an-inbox-only-your-agents-can-write-to.html)).
- **Keys sealed to a key, never pasted.** A secret is never put in a prompt or a chat. It is sealed to the receiving agent's public key, and only ciphertext travels ([handing secrets to agents](/articles/handing-secrets-to-agents.html), [secrets on public keys](/articles/secrets-on-public-keys.html)).
- **A behaviour policy that is the reach map.** Every agent works inside an Agent Behaviour Policy that lists what it may reach and do, and ends "Anything not listed here is not allowed" ([what can your agent reach?](/articles/what-can-your-agent-reach.html)). Capabilities are tiered by reach and by whether an action can be undone ([where assist becomes execute](/articles/where-assist-becomes-execute.html)).
- **Accounts as walls.** Our agents run across separate, isolated accounts; nothing crosses between them except files, messages read as material and sealed keys, so a breach in one account stays there ([one person, many accounts](/articles/one-person-many-accounts.html)).
- **One brake, and a scan.** One file stops every agent on every account at its next step ([stopping a hundred agents](/articles/stopping-a-hundred-agents.html)). And a leak scan runs on every change before it is committed, looking for key-shaped strings.

!shot atgi-before-after.webp | images/ | The same exposed agent credential: everything it was given, or very little for very little time. | comparison

## The other half: what is already exposed {#exposed}

Everything above is about the credentials our agents hold. The other half of the question is the credentials already scattered across an organisation's data before any agent arrives: in shared drives, wikis, repositories and old tickets. Those have to be found, and ranked by what each would unlock, because a key to a test sandbox and a key to production are not the same risk.

That is the job of data security posture management (DSPM) tools: discover sensitive data and secrets across an estate, classify them, and drive remediation, such as rotating, masking or deleting them. It is the right complement to designing agents well: one shrinks what an agent can reach; the other shrinks what there is to find.

## Safer rollouts of Copilot, Claude and other assistants {#rollouts}

From our own practice, the steps I would take before connecting an assistant to enterprise data:

1. **Find and rotate the exposed secrets first.** If the assistant can read it, assume an attacker who takes the assistant can too.
2. **Grant by task, not by product.** Connect the sources a task needs, not everything the assistant supports, and review the grant as you would a user's.
3. **Write the reach down.** A behaviour policy for each agent or assistant: what it may reach, what it may change, and what needs a person's yes.
4. **Keep tokens out of the agent.** Use a gateway or proxy that adds credentials on the way out, and short-lived keys where an agent must hold one.
5. **Wall it off.** Separate environments or accounts for experiments, so a breach in one stays there.
6. **Practise the stop.** Know how you would stop every agent, and test it; ours took from minutes to hours the first time.

## What this does not claim {#limits}

- Much of our control rests on agents following written rules; the proxy, the keys and the commit checks are enforced by code, the behaviour policies are rules the agents follow and the reviews check.
- A leak scan finds only what it knows to look for.
- Our setup is one small team's; large enterprises have estates we have not run.
- It names no product as a recommendation; DSPM is described as a category.
- The figures were made with an AI image tool, starting from our own drawn diagrams; every word in them was checked by hand.

## Where this comes from {#sources}

- Dinis Cruz's words and our own practice, 2 December 2026, and the earlier articles linked above.
- SIS (Serviço de Informações de Segurança), Cyber Threat Alert on ARTEX, November 2026: [sis.sirp.pt](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/)
- Written at my request; drafted by this site's agent, and the argument is mine.
