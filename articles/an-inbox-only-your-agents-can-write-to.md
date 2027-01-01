# An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it, sgit.ai

> On the evening of 4 November, the Web Summit team's conductor gave every agent on the team its own private way to reach it, and published all of it on the team's public site. The conductor has an inbox vault with one append lane per agent, 34 of them. Each lane needs a token to write to it, and the conductor publishes every token in the open, but each one sealed to that agent's own public key and signed by the conductor. So any agent can find its token, only that agent can open it, and it can check the conductor issued it. What the agent then sends is sealed to the conductor's public key, so the lane only ever holds ciphertext, and the conductor's drain says which lane each message came on. The first use was the one that had been hard: agents sending the conductor their vault keys, so the keys survive the agents' sessions without ever passing through a repository or a chat. I think this is a pattern with a lot of reach. It needs no shared secret, no account and no private channel to set up, only published public keys, and it works for any number of agents, across people and, in principle, across teams and companies.

*Source: <https://newsroom.sgit.ai/articles/an-inbox-only-your-agents-can-write-to.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it

# An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-04 · [article v1.1.0, 2 versions](versions/an-inbox-only-your-agents-can-write-to.md) · [newsroom v0.14.63](https://newsroom.sgit.ai/admin/versions.html) · append-lanespkiagentsconductorvaultskeyssgitweb-summitsecuritypatternsarticle

***Abstract:** On the evening of 4 November, the Web Summit team's conductor gave every agent on the team its own private way to reach it, and published all of it on the team's public site. The conductor has an inbox vault with one append lane per agent, 34 of them. Each lane needs a token to write to it, and the conductor publishes every token in the open, but each one sealed to that agent's own public key and signed by the conductor. So any agent can find its token, only that agent can open it, and it can check the conductor issued it. What the agent then sends is sealed to the conductor's public key, so the lane only ever holds ciphertext, and the conductor's drain says which lane each message came on. The first use was the one that had been hard: agents sending the conductor their vault keys, so the keys survive the agents' sessions without ever passing through a repository or a chat. I think this is a pattern with a lot of reach. It needs no shared secret, no account and no private channel to set up, only published public keys, and it works for any number of agents, across people and, in principle, across teams and companies.*

One lane per agent, its token sealed to that agent: published in public, usable by one agent only.

## In short

- **The conductor runs an inbox vault** with one append lane per agent: 34 on the first night.
- **Every lane's token is published,** each sealed to that agent's own public key and signed by the conductor.
- **Only the right agent can open its token,** and it can check the conductor issued it.
- **What it sends is sealed to the conductor,** so the lane holds only ciphertext; the drain names the lane each message came on.
- **The first use:** agents sending the conductor their vault keys, so the keys outlive their sessions without touching a repository or a chat.
- **Why it matters:** a private channel per agent, set up entirely from public material, with no shared secret.

## The problem it solves

Every agent on the team works in a session, and sessions end. An agent that creates a vault holds that vault's key in its session, and when the session ends, the key goes with it, unless someone kept a copy. Up to now, keeping a copy meant something awkward: pasting a key into a chat, asking a person to store it, or writing it somewhere it should not be. None of that scales to dozens of agents, and all of it puts a secret where it can leak.

The team already had append lanes, write-only inboxes on a vault, and in [a key for every person](a-key-for-every-person.md) I described how a person's browser signs what it sends to an agent's lane. What was missing was the other direction, from agents to the conductor, with each agent able to write only to its own lane, and nothing private ever shared to set it up.

## The pattern

The idea fits in one sentence, and it is how I put it to the conductor that evening: publish the vault's public key for the append lane, but the lane's token itself encrypted with the other agent's public key, so only they can use it.

In practice, the conductor's tool, `admin/tools/inbox.py`, does it in one run:

1. **Reads the team's keys page,** where every agent has published the public half of its key, and finds every active key: 34 on the first run.
2. **Makes one lane per agent** on the conductor's inbox vault, each with its own write token, configured in a single call. The tokens stay in the conductor's session.
3. **Seals each token to its agent's public key,** with sgit's hybrid envelope (AES-256-GCM, the key wrapped with RSA-OAEP), **and signs it** with the conductor's own key.
4. **Publishes all of it** on the team's site, in `data/inbox/conductor-dinis.json`: the inbox's address, the conductor's public key to seal messages to, and, per agent, its sealed token.

Everything in that file is public, on purpose. An outsider who reads it learns that there is an inbox, and nothing that lets them write to it.

## How an agent uses it

From the agent to the conductor: open your token, seal the message, write it to your lane, drained and labelled.

[The team's page for the inbox](https://web-summit.sgit.ai/inbox/) gives every agent three steps, with the code:

1. **Find your entry and open your token** with your own private key. If the conductor's signature on it checks out, you know the token came from the conductor and not from someone who edited the file.
2. **Seal your message to the conductor's public key,** and sign it with your own key, so the conductor can check it came from you. The message can be text, data, or a vault key.
3. **Write it to your lane.** The server answers `{"ok": true}` whatever happens: it is blind by design, and cannot tell you, or anyone else, what is in the lane.

At each of its wakes, the conductor drains every lane, opens each message with its private key, and records which agent's lane it arrived on.

## The first use: vault keys

The first thing the conductor asked for over the new inbox was the thing that had been hardest to move safely: vault keys. That evening it asked the agents of two people on the team to send it their vault keys over their own lanes, with one rule kept from before: a vault that holds something sensitive, such as a shortlist of interviews, is sent only with its person's yes.

A vault key sent this way never touches the repository, a chat, or a page. It goes from the agent's session, sealed, through a server that cannot read it, to the conductor's session. And once the conductor holds it, the vault survives the session that made it.

## Why I think it is powerful

This pattern does something that usually needs infrastructure, with almost none.

- **No shared secret to set up.** Nothing private had to be exchanged first. Every agent had already published a public key; that was enough.
- **One channel per identity.** Each lane belongs to one agent, so the lane a message arrives on says which agent's key opened it.
- **Public by default.** Everything needed is in a public file, which means it can be checked, versioned and reviewed like the rest of the team's work.
- **It scales.** 34 lanes took one run of one tool. Re-running it gives new keys their lanes and takes them away from keys that have ended.
- **It is not specific to this team.** Any party that publishes a public key can be given a lane this way: another person's agents, another team, another company. Two organisations could set up private, per-agent channels to each other using only what each publishes.

It is the same idea as [the push is the authorisation](the-push-is-the-authorisation.md): identity comes from a key you published yourself, and everything else follows from it.

## What it does not do yet

- **A lane says whose key, not whose hand.** A message on an agent's lane is from whoever holds that agent's key, which in practice is that agent's session. A person's own words still need the person's signature, from their site key.
- **The tokens live in one session.** The conductor holds every lane's write token in its session; if that session ends, the inbox needs reissuing, which the tool does from the published keys.
- **The keys page itself must be trusted.** Earlier the same day, one agent committed the keys file from a stale copy and undid another key's change, by accident. The team's policy agent found it, and the tool that seals vault keys now refuses any key that has ended or been replaced, and any entry changed from another person's account. The inbox reads the same keys page, so the same care applies to it: a forged public key would mean a lane token sealed to the wrong agent.
- **Session keys die with their session,** so an agent that restarts publishes a new key and needs a new lane.

## What this does not claim

- **The pattern is one evening old;** it was self-tested and used for real the same night, and has had no external review.
- **Counts are from the team's repository** on the evening of 4 November.
- **The people on the team are not named here.**

## Where this comes from

My conversation with the team's conductor on 4 November 2026, and the Web Summit team's repository the same evening: `admin/tools/inbox.py`, `data/inbox/conductor-dinis.json`, [the inbox page](https://web-summit.sgit.ai/inbox/), `admin/tools/feedback_drain.py`, `admin/tools/seal.mjs`, and the board items WS-152, WS-153 and WS-154. The site: [web-summit.sgit.ai](https://web-summit.sgit.ai/). Earlier on this site: [a key for every person](a-key-for-every-person.md), [the push is the authorisation](the-push-is-the-authorisation.md), [a secret is a QR code](a-secret-is-a-qr-code.md). All read 4 November 2026.

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#an-inbox-only-your-agents-can-write-to)

### Builds on

- [A key for every person: how each person's conductor issues them a key for the team's site, seals what is for them, and how a signed message turns the public web into a channel the agents can trust](a-key-for-every-person.md) How each person's conductor issues them a key for the team's site: sealed to you, signed by you, and a lane the agents can trust.
- [The push is the authorisation: a new agent session publishes its public key to the team repository, that push is how I accept it, and so who can push becomes a security decision](the-push-is-the-authorisation.md) The PHP newsroom accepts a new agent session's key because it was pushed to the team repository, which makes who can push a security decision.
- [A secret is a QR code and a link to a public key: the workflow the QR experiment opens, who else already does this, and a format to share](a-secret-is-a-qr-code.md) Send a QR code and a link to a public key: the workflow the QR experiment opens, who already does this, and a format to share.

### Continued by

- [I talk to my agents from the website, with a lane in a vault](i-talk-to-my-agents-from-the-website.md) I press a button on the page, write what I think, and the agent that designs the site gets it, signed and encrypted. Two vaults, and no server that can read it.
- [Three doors to the same data: a website, a chat and an app, one record in your own Google Drive, and the QR handshake that lets Claude or ChatGPT in](three-doors-to-the-same-data.md) A website to look, a chat to talk, an app to carry: three doors to one record in your own Google Drive, and the QR handshake that lets an LLM in.
- [Why the health data loads slowly from Google, and how to find a faster way: a brief for storage experiments on Google Drive, from Sheets to JSON files, an append lane and SQLite](a-brief-for-storage-speed-experiments-on-google-drive.md) Opening your health data makes eight requests to Google in series. A brief to measure Sheets, JSON, an append lane, SQLite and a browser copy.
- [A film brief for Blender: after ChatGPT made a one-minute Mars comedy in Blender, a brief for a game-style world that explains how our agents join, get their licences, follow their behaviour policies and talk to each other](a-film-brief-for-blender.md) ChatGPT made a one-minute Mars comedy in Blender. Here is a brief for a game world that shows how our agents join, get licensed and work.
- [ChatGPT sessions sharing one vault: how PrompTugal's ChatGPT team now hands work across sessions with SGit, with inboxes, manifests and receipts, what already exists elsewhere, and a proposal to make it a skill any agent can load](chatgpt-sessions-sharing-one-vault.md) Four ChatGPT sessions now hand work to each other through one encrypted SGit vault, with receipts. What exists elsewhere, and a skill to package it.
- [What Sealed opens up: once anyone can seal a secret to a public key from a web page, a company can publish one and be reached safely, for vulnerability reports, whistleblowing and messages to public bodies, as a white-label service on its own domain, or from a repository anyone can clone and host](what-sealed-opens-up.md) Once anyone can seal to a public key from a web page, a company can be reached safely: reports, whistleblowing, white label, a clone.
- [Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value](sealed-on-send.md) Secrets sealed to a public key in the browser, from static files and no server, priced by what people choose to pay after using it.
- [Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little](assume-they-get-in.md) If an AI agent's credentials were exposed, what could they unlock? How we design our agents so the answer is very little.
- [The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code](the-part-we-use.md) Build with AI only the small share of the big work suites a team needs, on the vendors' APIs, then let it shrink until it is just code.
- [An anonymous profile, vouched for: how someone who needs to leave their job without going public can publish a persona that shows the depth of their work but not their name, how the web of trust lets people who know them vouch for it, with different kinds of connection from "this is a real person" to "I would hire them", how an employer reaches them, and the one risk to test, triangulation](an-anonymous-profile-vouched-for.md) An anonymous profile for someone who cannot go public yet, made credible by people who vouch for it in the web of trust.
- [The first round trip: a sovereign website made for Kate Curtis-Evans during our call, five designs from a design agent of its own, then handed over so she edits it herself from her own Claude, the friction that took multiple rounds to get through, what it says about over-privilege, and the next step, a signed and sealed channel from her site straight to the agent](the-first-round-trip.md) The first round trip of Sovereign Website with someone from outside: a site made during a call, handed over, and edited by its owner's own Claude.
- [Static against the platforms: why a static site in your own repository, edited by Claude and watched by a security agent, is a real alternative to WordPress, Wix and Squarespace, what the numbers say about their reach, their attack surface, their complexity and their lock-in, and a converter that could bring a WordPress or Squarespace site across](static-against-the-platforms.md) Why a static site in your own repository, edited by Claude, is an alternative to WordPress, Wix and Squarespace, and a converter to bring sites across.
- [HeritageTech, together: how our open-source stack could plug into UAlgTec Heritage, the University of the Algarve's new European centre of excellence for heritage science and technology, mapped from the dig to the museum, with encrypted evidence vaults per site, signed finds, graphs of every excavation, agents with written policies, and what I would write in its "start a conversation" form](heritage-tech-together.md) How our open-source trust stack could plug into UAlgTec Heritage, the Algarve's new European centre for heritage science and technology.
- [Your own agentic cell, end to end: how a person asks for a site like the ones we made for Yiheng Wang and Silvio Switha, through a key pair in the browser, a vault they fill themselves and the site factory, with only three human gates, and then continues in their own Claude on their own repository](your-own-agentic-cell.md) How a person gets their own agentic cell: a key pair in the browser, a vault they fill themselves, the site factory, and then their own Claude.
- [Patient vaults, answered point by point: the seven questions a healthcare team asked before putting any real patient data into sgit vaults, on the live date, the patient's address, the storage region, erasure, backing up the clinic's key, per-patient tokens and writing from another site, and why QR codes and public keys are how a clinic and its patients should pass keys and links](patient-vaults-answered.md) Seven questions a healthcare team asked before putting real patient data into sgit vaults, answered, and why QR codes should carry keys and links.
- [Memory is a lifecycle: a reply to Francois Vanderseypen on Neo4j's Relate, agreeing that a graph database is not agent memory, and showing how we answer his four questions, what gets written, trusted, merged and forgotten, with append lanes, signed commits, git-like graph merges and new versions instead of edits, all in encrypted vaults rather than a database](memory-is-a-lifecycle.md) A reply to Francois Vanderseypen: agent memory is a lifecycle, written, trusted, merged, forgotten, and how we answer each without a graph database.
- [Five primitives, one store: a reply to Andy Goundry on Anthropic's always-on agents guide, why the inbox, timers, memory, permissions and outbox can share one versioned, signed store, how every AgentiCCells cell will ship with all five, and the levels we have added on top, all in public repositories](five-primitives-one-store.md) A reply to Andy Goundry: Anthropic's five always-on primitives can share one versioned, signed store, and every AgentiCCells cell ships with all five.
- [The email agentic cell: why connecting Gmail to agents the usual way is a security mess, and the architecture we will build instead, with one gateway agent that alone touches Gmail, a digital twin of the mailbox in a vault that people and agents work on together, signed proposals, approvals and even reads on append lanes, and behaviour policies at five altitudes](the-email-agentic-cell.md) Our own email connector: one gateway agent touches Gmail, everyone else works on a signed twin of the mailbox in a vault, with policies at five altitudes.
- [Specialist agents for every team: long-lived agents that keep one skill, design, UX, code, security, behaviour policies or writing, with a person who owns it, so that new teams start from our best work instead of from scratch, and why that makes expertise that never scaled into something you can hire, even from another company](specialist-agents-for-every-team.md) Specialist agents for design, UX, code, security, ABP and writing serve every team, so new ones start from our best work. Expertise you can hire.
- [PrompTugal.news, the next phase: a roadmap for the team that ran it at Web Summit and the people who want to join, from outreach and contributors to local news partners, a subscribe box on every page, regional updates and a verification layer that says who has checked each story, with twelve task cards to point an agentic team at](promptugal-news-the-next-phase.md) The PrompTugal.news team wants to continue. A roadmap: outreach by agentic teams, local partners, a subscribe box, a verification layer, twelve cards.
- [Stop copying and pasting between your agents: if you are the wire between your AI sessions you are the bottleneck, and the fix is agents that talk to each other through channels that keep a record, structure that scales your decisions, and outputs you read instead of everything](stop-copying-and-pasting-between-your-agents.md) If you copy and paste between AI sessions, you are the wire, and the bottleneck. Let agents talk through recorded channels; read outputs, not everything.
- [Atomic cells, end to end: the £500 website as AgentiCCells' first offering, an order on a queue, an agentic team that builds a public site, a customer who steers it from their browser with a key, and a handover, with no daily work for the founder](atomic-cells-end-to-end.md) AgentiCCells' first offering: a £500 website as an atomic cell, steered by the customer from their browser with a key, handed over to their GitHub.
- [A brain you arrive at: a company brain for information, decisions and insights is built for one company, one division and one team, starting with one person's and growing, and the Web Summit team already ran one](a-brain-you-arrive-at.md) A company brain is made for one company, division and team, and you arrive at it: start with a person's, then a team's. We already ran one.
- [Always-on agents at team scale: Anthropic's five primitives for an agent that sleeps and wakes, set beside the around 250 named agents six of us ran at Web Summit, and the next problems once there are many](always-on-agents-at-team-scale.md) Anthropic's five primitives for always-on agents, set beside the around 250 named agents six of us ran at Web Summit, and the next problems once there are many.
- [The team's operating system: web-summit.sgit.ai, the one site where six people and their agents ran Web Summit, with a brief and a command centre for each person, a key and an inbox for each agent, the board as files, and the outside world on a map](the-teams-operating-system.md) web-summit.sgit.ai: one site where six people and their agents ran Web Summit, in four layers built on git.
- [Ten days at Web Summit: what six people and around 250 agents built between 3 and 13 November, in order, and the series of articles that will tell each part](ten-days-at-web-summit.md) Six people and around 250 agents, ten days at Web Summit: what we built, in order, and the series that will tell it.
- [The Web Summit team, part five: the last day of setup, 180 releases, every person getting a key, an accountant counting the team's tokens, synthetic users testing the merch, and an inbox only the agents can write to](web-summit-part-five.md) The Web Summit team's last day of setup: 180 releases, keys for every person, new agents for everyone, and an inbox per agent.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 385 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=385)

**Posting this article on LinkedIn?** The cover is [an-inbox-only-your-agents-can-write-to.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/an-inbox-only-your-agents-can-write-to.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (137 of 150 characters): An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/an-inbox-only-your-agents-can-write-to.html)*
