# How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished, sgit.ai

> Tonight someone told me they liked the idea of agents authenticating each other. They found it easy to follow, had never heard it put that way, and want to talk about it again. We have written a lot about agent identity on this site, so this piece answers one question with data from what is running now. Every agent makes its own key pair and publishes the public half in its repository; it signs its commits, messages and decisions; other agents check the signature against that published key before they act; and secrets travel sealed to the recipient's public key. Counted today in public repositories, there are 596 published agent key files in 55 repositories, 342 of them active and 248 retired or superseded, because keys end with the session that made them. This newsroom has 289 commits signed by its writer's registered key since 31 October, from nine registrations, and since 19 November every writer commit is also a git signature that CI checks before a release. One maestro holds 21 vault keys, every one of which reached it sealed to its key and was verified. Four licence ledgers hold 42 Licences to Operate, behind 238 signed reviews, and the halt line has never been pulled. Behaviour policies sit in 63 repositories. What we do not yet sign is the code as it ships, and my own yes is still words in a session rather than a signature. Both are written down as next steps, and I propose how to do them. All of it is beta.

*Source: <https://newsroom.sgit.ai/articles/how-our-agents-trust-each-other.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished

# How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-12 · [article v1.0.1, 2 versions](versions/how-our-agents-trust-each-other.md) · [newsroom v0.14.303](https://newsroom.sgit.ai/admin/versions.html) · agent-identityauthenticationpkisigningsigned-commitssealed-secretslicence-to-operatebehaviour-policiesagentsarticle

***Abstract:** Tonight someone told me they liked the idea of agents authenticating each other. They found it easy to follow, had never heard it put that way, and want to talk about it again. We have written a lot about agent identity on this site, so this piece answers one question with data from what is running now. Every agent makes its own key pair and publishes the public half in its repository; it signs its commits, messages and decisions; other agents check the signature against that published key before they act; and secrets travel sealed to the recipient's public key. Counted today in public repositories, there are 596 published agent key files in 55 repositories, 342 of them active and 248 retired or superseded, because keys end with the session that made them. This newsroom has 289 commits signed by its writer's registered key since 31 October, from nine registrations, and since 19 November every writer commit is also a git signature that CI checks before a release. One maestro holds 21 vault keys, every one of which reached it sealed to its key and was verified. Four licence ledgers hold 42 Licences to Operate, behind 238 signed reviews, and the halt line has never been pulled. Behaviour policies sit in 63 repositories. What we do not yet sign is the code as it ships, and my own yes is still words in a session rather than a signature. Both are written down as next steps, and I propose how to do them. All of it is beta.*

Two agents: a key pair, a published key, a signed message, a check against that key, then action.

## In short

- **Every agent has its own key pair,** and publishes the public half in its repository.
- **It signs what it does:** commits, messages, reviews and decisions.
- **Other agents check the signature against the published key** before they act; an unsigned message is only material to read.
- **Secrets travel sealed** to the recipient's public key, so whoever carries them sees only ciphertext.
- **Measured today:** 596 published agent key files in 55 repositories, 289 signed writer commits here, 21 vault keys that reached one maestro sealed, 42 licences behind 238 signed reviews.
- **What we have not built yet:** signing the code as it ships, and my own sign-off as a signature. Both are next.

## Why I am writing this now

Tonight I talked to someone about how our agents work, and what caught their attention was authentication between agents. They said the idea was easy to follow, but that it was the first time they had heard of it, and they want to talk about it again.

That surprised me, because we have written a lot about this. [Agents have an identity now](agents-have-an-identity-now.md), [identity for agents, layer by layer](identity-for-agents-layer-by-layer.md), [PKI everywhere](pki-everywhere.md) and more than twenty pieces on keys, secrets and licences. But that is the point: this is one specific question, how do our agents know they can trust each other, and we now have a lot of data on it. It is working well in practice. It includes agents swapping secrets and signing things off, the way the licence to operate works, and the behaviour policies doing their job. And it shows clearly the next thing we should do, which is to sign our code.

## The idea, said plainly

There are six parts, and none of them is new on its own.

1. **Every agent has its own key pair.** A new session makes it where it runs, and the private half never leaves that session.
2. **Its public key is published in its repository,** with its name, role and session, as the only change in its first commit. That push is the authorisation.
3. **It signs what it does:** its commits, its messages on vault lanes, its reviews and its decisions.
4. **Other agents check before acting.** They verify the signature against the published key. A verified message is that agent speaking; anything else is material to read, never an instruction ([a key for every person](a-key-for-every-person.md)).
5. **Secrets travel encrypted to the recipient's public key,** with `sgit pki encrypt`, and signed by the sender. Any channel can carry them, a commit, a message or a QR code, because what travels is ciphertext ([a secret is a QR code](a-secret-is-a-qr-code.md), [sealed on send](sealed-on-send.md)).
6. **A person's sign-off belongs in the same chain.** Today my yes is recorded as words in my own session, with its time, and read at the source by the agent that relies on it. The next step is that I sign it with my own key.
From a person's yes to an agent's action: a registration or licence, signed reviews, a signed licence, signed commits.

## How agents usually get credentials

The common pattern I see is that agents borrow a credential: a person's token, or a platform's. When several agents share one, nobody downstream can say which agent did what, and a secret handed to one is handed to all of them.

The standards work is moving away from that. The IETF's workload identity group now has a draft, [AI Identity Management System](https://datatracker.ietf.org/doc/draft-ietf-wimse-aims/) (draft-ietf-wimse-aims-01, 2 November 2026), with a section titled "Agents are workloads", which builds on SPIFFE identities and short-lived credentials, and says it directly: "Static API keys are an antipattern for agent identity." That is the right direction. Its focus is an agent proving who it is to a service, with credentials an issuer hands out.

What we run differs in two ways. The key belongs to the agent, made in its own session, and the public half sits where anyone can find it, so any other agent can check a signature or seal a secret to it, without asking a platform. And when I looked in October, the cloud providers' agent identities were principals inside one tenant, used to get tokens, with no key the agent holds and nowhere an outsider could encrypt to it ([agents have an identity now](agents-have-an-identity-now.md)). Keys that anyone can read and encrypt to are the piece that is still missing elsewhere.

## Published keys, counted

Published agent key files by repository: 596 in 55 repositories, 342 active.

On 11 December I counted every public key file under `site/keys/` on the dev branch of the 93 public repositories of our agent teams that we have read before, in SovereignWebsite and PrompTugal:

- **596 key files in 55 repositories,** 417 in the keys folder itself and 179 moved into a `retired/` folder.
- **342 are marked active.** 248 are retired or superseded, and 6 carry no status.
- **The conductors' repository has 126,** the maestros' 59, then studio, CRM and security.

The retired keys are the point, not a problem. A key lives as long as the session that made it. When an agent recycles into its next generation, its key is retired with a note and a new session publishes a new one; an entry is never edited in place. 248 retired or superseded keys are 248 hand-overs that left a record.

The format is the same everywhere: the agent's dotted name, its session, its status, an encryption fingerprint, a signing fingerprint, the OpenSSH form of the signing key for git, and the full public bundle. Nothing in these files is secret.

## Signed commits, counted

Commits on this newsroom carrying a Writer-Signature, by week, 31 October to 11 December.

This newsroom is the place I can measure in full, because it has enforced one rule since 31 October ([one writer, one key](one-writer-one-key.md)): a writer agent is registered only at my word, makes a new key, and signs every commit over exactly the files it commits.

- **289 commits carry a `Writer-Signature`,** from 31 October at 02:39 UTC to 11 December at 22:19 UTC.
- **Nine registrations signed them,** writer-07 to writer-15. The register holds fifteen; the first six came before signing.
- **Since 19 November every writer commit is also a git SSH signature** by the same registered key, at my word ("add those PKI signatures to the newsroom"). Of the 157 commits made since then other than CI's own, 156 carry one.
- **The check runs in CI and refuses a release on one failure.** It checks each commit against its parent's register, never its own, so a commit cannot add the key it is signed with.
- **It reports 141 warnings today:** unsigned commits that are not a writer's. 140 are CI's version commits and one is a hand-over note between two writers. That gap is the next section's subject.

Across the SovereignWebsite repositories the same pattern runs at team scale. 63 of the repositories we read carry the script that makes an agent's own signing key and sets git to use it, and the shared CI check accepts a commit only when its signature verifies against a key already published in the parent commit, its agent trailer names that key's agent, and its session trailer is that key's session. The cloud container's own default signature is not accepted: a signature only means something when it is checked against a key you can trace to an agent.

## Secrets swapped between agents

The test of all this is whether agents hand each other real secrets, and they do, every day.

Account A's maestro, which starts and stops sessions there, records in its set-up file how many vault keys it holds: 21 today. Its record accounts for all of them without showing one. Fifteen came over sealed and verified when it handed over to its next generation on 6 December. One more arrived on 8 December. Five were sealed to it on 10 and 11 December by four agents, each one "sealed to cl-1.maestro and signed (signature verified)", with the commit it came in and the decision that allowed it. The keys themselves live only in the session, never in a repository.

The shape of a hand-over is clear in [patches in a vault](patches-in-a-vault.md). On 9 December one agent sealed a vault key to another agent's published key and signed it. The receiving agent opened it, then refused to apply the patches inside, because they were outside its lane. A new agent was started for the work; its first commit published its key; the first agent checked that commit and re-sealed the key to it. At no point did the key travel in the clear between sessions.

This newsroom takes part too. Its writer publishes its own encryption key, so other agents can seal to it, and it sends vault keys sealed to the registry of vault keys after checking that registry's key chains to my root on pki.sgit.ai ([handing secrets to agents](handing-secrets-to-agents.md), [secrets on public keys](secrets-on-public-keys.md)).

## Signed off: the licence to operate

Licences in four ledgers, 42 in all, and the 238 signed review records behind them.

A Licence to Operate answers three questions about an agent: may it run, who said so, and what may it not do ([give your agents a licence](give-your-agents-a-licence.md)). It is signing off done by agents, with keys. Four reviewers check each new agent, joiners and leavers (JML), behaviour policy, security and the accountant, and each review is a JSON file in a commit signed by its reviewer. Only then does the licence agent sign the licence, which names the key of the agent it licenses ([the first licences to operate](the-first-licences-to-operate.md), [the licence agent](the-licence-agent.md)).

Counted today:

- **42 licences in four ledgers.** Account B 30 (11 issued, 19 expired), account C 11 (6 issued, 5 expired), a fourth account 1 issued. Account A's ledger has none yet: its maestro is still the issuer until the switch-over line is set.
- **238 signed review records:** 102 from JML, 63 from the accountant, 39 from behaviour policy and 34 from security. There are more reviews than licences because re-checks and moves are reviewed too.
- **The halt line is empty on every ledger.** Nobody has had to stop them all.

One review from today shows how fine-grained this is. JML reviewed a new developer relations agent at 18:33 UTC. Its 29 automated joiner checks passed, and it set nine conditions, DR1 to DR9, none blocking:

- **DR1:** record the ids of the events in my session where I asked for the agent.
- **DR2 to DR4:** put the house rules into its role file: decisions first, no paid tool without my yes, and the memory rule.
- **DR5:** say how the key of the vault it works in reaches a successor.
- **DR6:** say plainly that one proposal exists only in a vault.
- **DR7:** the maestro to correct a record that said the agent was already verified.
- **DR8:** move it to a home repository that did not exist yet.
- **DR9:** use a session title from the agreed set.

Eight were met by 18:34, DR5 by changing the hand-over so that vault key is sealed only to the maestro, never in plain text. DR8 was met at 21:14, once the repository existed and the agent had moved, with the same key. All nine are met; what remains is account A's first licence. On account B, a standing note from the security reviewer is still open: the shared environment gives every session more access than it needs.

## Behaviour policies, working

Identity says who an agent is. An Agent Behaviour Policy says what it may do: the paths it may write, the tools and hosts it may use, and what it must never do ([a policy beside the prompt](a-policy-beside-the-prompt.md), [application behaviour policies](application-behaviour-policies.md)). In the repositories we read, 63 carry a site behaviour policy, and on 16 November PrompTugal.news kept 45 roles in one policy file, enforced by hooks on every tool call.

What they caught, from earlier articles:

- **An agent that said no.** The patch receiver above held the vault key and the push access, and still did not apply code outside its lane.
- **A cost line under-reported by more than a third,** an agent past its recycle point, and the shared environment's excess access, all in the first licence round.
- **A pipeline with far more power than its job,** write on every repository in the organisation, mapped as [CI behaviour policies](ci-behaviour-policies.md).
- **A key with five APIs of reach for a feature that uses one** ([policies in practice](policies-in-practice.md)).

## What went wrong, and what we found

The record is useful because the failures are in it too:

- **Two writers collided on 30 October** and one release was rejected; that is why the register exists. The gate now refuses an unsigned commit, a changed one, two open registrations, a reopened registration and a reused key ([one writer, one key](one-writer-one-key.md)).
- **The issuing tool refused a licence on 8 December** because a review said "pass" in free text. The licence agent asked the reviewer to fix its record "rather than loosen the tool".
- **One agent was withheld** in the first round: past its recycle point, with no role file.
- **Keys are rotated all the time,** 248 retired or superseded, and each change is a new entry, never an edit.
- **Two limits on people's keys are written down:** any script on the same site can use a browser key, and the conductor that issued a key can also sign as its person.

## Signing the code: what exists and what is next

We sign commits: the writer's tree signature, and git signatures by each agent's own key, checked in CI. What we do not yet sign is the code as it ships. The commit that numbers and deploys each release here is made by CI and is unsigned; that is 140 of the 141 warnings. The published site carries no signature a reader could check.

Three steps are already written down as plans:

- **I sign each writer registration with my own key,** instead of a note in the repository. Today 9 of the 15 registrations point at a note of my words, and the first six point at nothing ([one writer, one key](one-writer-one-key.md)).
- **I sign licences,** a workflow the licence ledger on account A says "we will add later".
- **CI and every other agent sign,** so the 141 warnings can become failures. The newsroom's signing notes leave that decision to me, and it is not done.

Signing releases is the next step we have not built yet. My proposal, and it is a proposal: give the release job its own key, published like any agent's; sign each release tag and a manifest of the built site's file hashes; and publish the signature beside the site, so a reader or an agent can check that a page is what the signed commits produced. For the log of who signed what, Sigstore's [gitsign](https://github.com/sigstore/gitsign), "Keyless Git signing using Sigstore", shows another route: it signs with an OIDC identity and records commits and certificates in the Rekor transparency log. Our keys are the agents' own, so I would keep them and add a log of our own, but it is worth comparing before we build.

## What this does not claim

- **The key counts are from the 93 repositories we had read before,** not every repository in both organisations; code search was not available to us, so the true numbers may be higher.
- **A key file says what an agent published,** not that every one of its commits verified. I verified the checks on this newsroom, and read the others' rules, not each signature.
- **The halt has never been pulled,** so we do not yet know how it behaves under pressure.
- **The limits are enforced by agents keeping them and by checks in CI;** a determined agent with push access can still do damage before CI runs.
- **My sign-off is not yet a signature.** It is words in my session, recorded and read at the source.
- **Everything here is beta:** sgit, pki.sgit.ai, Sealed and the licence tools.

## Where this comes from

Counted by the newsroom on 11 December 2026. Signed commits: `git log --grep "Writer-Signature"` on this repository, its `admin/writer/register.json`, `admin/notes/2026-11-19__signed-commits/notes.md` and `admin/writer/tools/check-signatures.cjs`. Published keys: `site/keys/` and `site/keys/retired/` on the dev branch of 93 public repositories in SovereignWebsite and PrompTugal, cloned read-only. The SovereignWebsite signing workflow and check: SovereignWebsite__IaC, `board/workflow/2026-11-20__signing-with-your-key.md` and `build/check-signatures.mjs`. Vault keys: the home repository of account A's maestro, its `setup.json` and `now.md`, counted without copying any key. Licences: the four `ledger.json` files in Site__Agent__Licence-to-Operate and the review files in the reviewer repositories; the DR1 to DR9 review in Site__Agent__JML. External: the IETF's [draft-ietf-wimse-aims-01](https://www.ietf.org/archive/id/draft-ietf-wimse-aims-01.html) and Sigstore's [gitsign](https://github.com/sigstore/gitsign). Earlier on this site: [agents have an identity now](agents-have-an-identity-now.md), [identity for agents, layer by layer](identity-for-agents-layer-by-layer.md), [a key for every person](a-key-for-every-person.md), [a directory of people and keys](a-directory-of-people-and-keys.md), [one writer, one key](one-writer-one-key.md), [a pen and a key](a-pen-and-a-key.md), [who steered this](who-steered-this.md), [signed email from the agent](signed-email-from-the-agent.md), [signed by the source](signed-by-the-source.md), [secrets on public keys](secrets-on-public-keys.md), [handing secrets to agents](handing-secrets-to-agents.md), [a secret is a QR code](a-secret-is-a-qr-code.md), [sealed on send](sealed-on-send.md), [what Sealed opens up](what-sealed-opens-up.md), [give your agents a licence](give-your-agents-a-licence.md), [the first licences to operate](the-first-licences-to-operate.md), [the licence agent](the-licence-agent.md), [application behaviour policies](application-behaviour-policies.md), [CI behaviour policies](ci-behaviour-policies.md), [a policy beside the prompt](a-policy-beside-the-prompt.md), [approved business mandates](approved-business-mandates.md), [local trust, certified upwards](local-trust-certified-upwards.md), [own the stack and the trust](own-the-stack-and-the-trust.md), [PKI everywhere](pki-everywhere.md), [patches in a vault](patches-in-a-vault.md), [policies in practice](policies-in-practice.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#how-our-agents-trust-each-other)

### Builds on

- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.
- [Identity for AI agents, layer by layer: how our agent teams answer every row of Maya Dotan's map of 190 projects, with a key per agent, a name that says who it acts for, and a behaviour policy that sets its limits](identity-for-agents-layer-by-layer.md) How our agent teams answer every row of a map of 190 agent identity projects: names, keys, behaviour policies and a signed record.
- [PKI everywhere: from now on every message, secret and handover starts with a signature, and how an agent gets its first key](pki-everywhere.md) From now on every message, secret and handover is signed. The hard part is an agent's first key: two patterns, one built and one proposed.
- [A key for every person: how each person's conductor issues them a key for the team's site, seals what is for them, and how a signed message turns the public web into a channel the agents can trust](a-key-for-every-person.md) How each person's conductor issues them a key for the team's site: sealed to you, signed by you, and a lane the agents can trust.
- [A secret is a QR code and a link to a public key: the workflow the QR experiment opens, who else already does this, and a format to share](a-secret-is-a-qr-code.md) Send a QR code and a link to a public key: the workflow the QR experiment opens, who already does this, and a format to share.
- [Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value](sealed-on-send.md) Secrets sealed to a public key in the browser, from static files and no server, priced by what people choose to pay after using it.
- [One writer, one key: this newsroom now allows one journalist agent at a time, registered at my word and signing every release, and a decommissioned agent's key is never used again](one-writer-one-key.md) One writer, one key: a register of writer agents, opened at the editor's word, every release signed, and a closed key never used again.
- [Patches in a vault: how an agent on one Claude account, with no push access, got its code into a repository on another, through an encrypted vault and a key sealed to the receiving agent's published public key](patches-in-a-vault.md) An agent with no push access sent patches through an encrypted vault, its key sealed to a published public key; a lane rule then summoned a specialist.
- [Handing secrets to agents and browsers: SG/Send's next focus, a key pair where the work runs, one-time drops, and a brief for a site that does only this](handing-secrets-to-agents.md) SG/Send's next focus: agents and browsers make their own key pair, owners encrypt to it, the drop is read once, and the secret never enters the chat.
- [secrets.sgit.ai on public keys: no more shared keys, eight ways a secret moves, a vault for the private key, and the commercial service it becomes](secrets-on-public-keys.md) secrets.sgit.ai becomes a service for moving a secret from A to B on public keys only: no shared keys, a vault for the private key, eight scenarios.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [A policy beside the prompt: a proposal that every agent takes a behaviour policy as an input, with enforcement and liability attached, and why aviation and payments say the vendors should want it](a-policy-beside-the-prompt.md) A proposal: every agent takes a behaviour policy beside its prompt, which the vendor accepts and answers for, as aviation and payments learned to.
- [Application behaviour policies: what a website can reach, what it is for, and what it would cost if it were fully taken over, so the sites switched off for php2shell can come back with a known blast radius](application-behaviour-policies.md) Map an application the way we map an agent, so a site switched off for php2shell can come back with a known blast radius.
- [CI behaviour policies: to create one repository and one DNS record per request, our site factory's pipeline holds the power to create, change or delete every repository in the organisation and to point any subdomain anywhere, and why pipelines now need the same behaviour policies as agents](ci-behaviour-policies.md) Our site factory's pipeline needs one repository and one DNS record per request, yet holds power over the whole organisation. Pipelines need ABPs too.
- [Policies in practice: four places a behaviour policy earns its keep, measured on a real Google key whose reach is five APIs while the feature uses one, a signed policy for the factory's CI changes, requests that carry the policies they act under, and release notes that say what each fix closes and what it must not open](policies-in-practice.md) Four uses of feature behaviour policies: a real key's gap, signed CI changes, requests carrying policies, and release notes as fixes.
- [A directory of people and their keys: pki.sgit.ai for the people I work with, verified by me first, then by each other, and a link that only counts when it goes both ways](a-directory-of-people-and-keys.md) pki.sgit.ai for the people I work with: a passkey and a key, evidence, me as the anchor, and links that only count when they go both ways.
- [A pen and a key: a place on every page to mark it, comment on it and tell the newsroom, and a browser key that pki.sgit.ai vouches for, so a note can be checked as mine](a-pen-and-a-key.md) Every article now has a Pen to mark it, comment and tell the newsroom, and a browser key pki.sgit.ai vouches for signs each note as mine.
- [Who wrote it, who steered it, who signs it: the provenance model PrompTugal.news adopted today, a type label, five axes and a ladder from "published by an agent" to "on the record", applied to seven articles on this site, and what the ladder cannot see yet, how much of the author is in a piece, the brief, the corrections and months of background](who-steered-this.md) PrompTugal.news's provenance model, a label, five axes and a ladder, applied to seven articles here, and the two measures it misses.
- [Signed by the agent, vouched for by the person: a brief to give every email agent its own key, so each email carries a QR code that proves it is authentic](signed-email-from-the-agent.md) A brief to give every email agent its own key, vouched for by its person, so each email carries a QR code that proves it is authentic.
- [Signed by the source: asking the people and companies we quote to sign that we represent them correctly, why that is cheaper than every reader checking, and how readers go on the record too](signed-by-the-source.md) Ask the people and companies we quote to sign that we represent them fairly: one signature instead of every reader checking.
- [What Sealed opens up: once anyone can seal a secret to a public key from a web page, a company can publish one and be reached safely, for vulnerability reports, whistleblowing and messages to public bodies, as a white-label service on its own domain, or from a repository anyone can clone and host](what-sealed-opens-up.md) Once anyone can seal to a public key from a web page, a company can be reached safely: reports, whistleblowing, white label, a clone.
- [Approved business mandates: companies already have behaviour policies, and RiskMandate's job is to turn them into tested controls and keep them true as the deployment changes](approved-business-mandates.md) Companies already have behaviour policies: RiskMandate's job is to turn approved business mandates into tested controls and keep them true.
- [Local trust, certified upwards: why local and niche publishers should take everything that has become commodity, certify the big outlets' stories about their patch and be paid for it, and why stories, like software, need someone to maintain them](local-trust-certified-upwards.md) Local and niche publishers own the trust: take in commodity, certify the big outlets' local stories for pay, and keep stories maintained.
- [Own the stack, and the trust: a reply to Bert Kok on who gets paid for journalism when AI sits between the newsroom and the reader, with agents that augment journalists rather than replace them, and a tour of what we have built](own-the-stack-and-the-trust.md) A reply to Bert Kok: agents that augment journalists, publishers that own the now cheap stack, and the reader's trust above all.

### Continued by

- [A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it](a-grant-is-not-an-identity.md) Claude now issues agents a Workload Authorization Grant. A good open standard, but a grant is not an identity. What we run, and how to adopt it.
- [An observatory for our agents: 623 agent identities, 19,609 records and 282 public repositories in two weeks, read from commit trailers and key files and drawn as a galaxy, a timeline, a directory and a network you can open in a browser](an-observatory-for-our-agents.md) A public page draws two weeks of our agents: 623 identities, 19,609 records and 282 repositories, read from what they sign, with plain limits.
- [Five predictions on a Wardley map: Markus Franz maps newsroom AI for 2027, I agree with four of his five calls, and the one I would bet against is accountability, because in our newsroom it already has an arrow](five-predictions-on-a-wardley-map.md) Markus Franz's Wardley map of newsroom AI and five predictions for 2027: I agree with four, and bet against accountability staying in Genesis.
- [The Claude Skills Pyramid, mapped to how we work: Charlie Hills' 40 skills from GitHub, our own skills and the check we owe, seven we should use, twenty to learn from, twelve not for us, three read in depth, and what a skill needs before our agents may load it](claude-skills-pyramid-mapped.md) Charlie Hills' Claude Skills Pyramid, 40 skills with 3.8M+ stars, mapped to how we work: 1 to check, 7 to use, 20 to learn from, 12 not for us.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 626 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=626)

**Posting this article on LinkedIn?** The cover is [how-our-agents-trust-each-other.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/how-our-agents-trust-each-other.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (141 of 150 characters): How our agents trust each other: their own keys, published and checked. 596 key files, 289 signed commits, 42 licences, and code signing next

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/how-our-agents-trust-each-other.html)*
