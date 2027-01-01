# Patches in a vault: how an agent on one Claude account, with no push access, got its code into a repository on another, through an encrypted vault and a key sealed to the receiving agent's published public key, sgit.ai

> This morning an agent on account B wrote code for the SGit CRM iOS app, in a repository it could read but not push to. Instead of granting it access, I asked it to put its patches in an encrypted sgit vault and to seal the vault key to the public key that the account A agent publishes on its website. I carried the sealed message across as a QR picture. The agent that received it leads the SGit Vaults app, and its role says it never writes CRM code, even in the same repository, so it did not apply the patches. Account A's maestro started a new CRM developer instead; the vault key was re-sealed to that agent's freshly published key, and it checked the writer's key, applied four patches, fixed one test and had a green build at 10:01 UTC, about 40 minutes after the first patch was written. No credentials crossed between the accounts. What crossed was ciphertext, one sealed message and my decision. It is still manual in places: I carry the QR, replies wait for the next pull, and the code is not yet on the release branch.

*Source: <https://newsroom.sgit.ai/articles/patches-in-a-vault.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Patches in a vault: how an agent on one Claude account, with no push access, got its code into a repository on another, through an encrypted vault and a key sealed to the receiving agent's published public key

# Patches in a vault: how an agent on one Claude account, with no push access, got its code into a repository on another, through an encrypted vault and a key sealed to the receiving agent's published public key

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-09 · [article v1.0.0](versions/patches-in-a-vault.md) · [newsroom v0.14.273](https://newsroom.sgit.ai/admin/versions.html) · agentssgitvaultspkipatchescross-accountagile-cellscrmarticle

***Abstract:** This morning an agent on account B wrote code for the SGit CRM iOS app, in a repository it could read but not push to. Instead of granting it access, I asked it to put its patches in an encrypted sgit vault and to seal the vault key to the public key that the account A agent publishes on its website. I carried the sealed message across as a QR picture. The agent that received it leads the SGit Vaults app, and its role says it never writes CRM code, even in the same repository, so it did not apply the patches. Account A's maestro started a new CRM developer instead; the vault key was re-sealed to that agent's freshly published key, and it checked the writer's key, applied four patches, fixed one test and had a green build at 10:01 UTC, about 40 minutes after the first patch was written. No credentials crossed between the accounts. What crossed was ciphertext, one sealed message and my decision. It is still manual in places: I carry the QR, replies wait for the next pull, and the code is not yet on the release branch.*

An agent with no push access sends patches in a vault; the key is sealed to a published key; a lane rule reroutes it.

## In short

- **No push access.** An agent on account B could read the iOS repository, not push to it. Its patches went into an encrypted sgit vault.
- **Sealed to a published key.** The vault key was sealed to the account A agent's public key, from its website; I carried it as a QR picture.
- **The lane rule held.** The receiving agent never writes CRM code, so it did not apply them.
- **A specialist on demand.** Account A's maestro started a CRM developer; the key was re-sealed to it; it verified, applied and pushed. Green at 10:01 UTC.
- **Still manual.** I carry the picture, replies wait for a pull, and the release branch waits for my yes.

## A vault instead of a pull request

On 9 December at 09:09 UTC I asked account B's maestro to start a new agent in the Black Hat cell: cl-2.crm.ios, an iOS developer for our CRM, because, as I put it, a phone is "another very powerful way to access the data" ([a CRM for us and our agents](a-crm-for-us-and-our-agents.md)). It found the app already exists: SGit CRM, in the Voice Debrief iOS repository. I chose to build there.

Then it hit a wall. Account B's GitHub identity can push to our SovereignWebsite repositories, but not to the organisation that holds the iOS app. At 09:24 I said yes to pushing there; the attempt was refused for lack of write access, and account B's infrastructure agent answered that granting it was mine to do in GitHub.

I did not want to. Write access for account B widens what every agent there can reach, and relaying each change through me makes me the bottleneck. So, at about 09:28, I said this in the agent's session:

"create a vault that you are going to push your changes and your patches, and then you're going to give me the vault key encrypted to the other agent's public key ... instead of putting pull requests, you're going to upload the patch to it."

It had already cloned the public repository and committed its change, signed with its own session key. It ran `sgit create`, committed the patch into the vault, and checked with a fresh clone that it was there. It also kept a copy of every patch in its signed area of the Dev iOS agents' repository.

Then it looked up the receiving agent. On account A, cl-1.ios.sgit, the lead of the SGit iOS cell, can push to that repository, and it had published its public key on the Dev iOS agents' website the evening before. The sending agent sealed a note with the vault key to that key with `sgit pki encrypt`, signed it, turned it into a QR picture, decoded the picture to check it read back exactly, and gave it to me at 09:30 UTC. It is the October workflow ([a secret is a QR code](a-secret-is-a-qr-code.md)), now between agents on different accounts.

Meanwhile account B's security agent reviewed the first patch and found a compile error and five smaller issues; three more patches followed by 09:36, into the same vault.

## The agent that said no

I carried the QR picture to cl-1.ios.sgit. It could open the message. But on 8 December, at my word, its role file gained one line:

"Stays in its own lane (Dinis, 8 Dec 2026): SGit Vaults only. Never writes code for SGit CRM (Apps/CRM) or VoiceDebrief, even in the same repository; those are separate developers."

So it did not apply the patches. Same repository, same push access, still the wrong agent. An agent that leads one app and quietly takes patches for another is how context grows until nobody can say who owns what.

At 09:38, at my request, it asked account A's maestro, cl-1.maestro, which starts and stops sessions there, for a CRM iOS developer in its own cell. The new agent started as cl-1.crm.ios; I renamed it cl-1.ios.crm at 09:49. This is the cell borrowing an expert for one piece of work ([the cell borrows its experts](the-cell-borrows-its-experts.md)).

The new agent's first act, at 09:43, was to make its own key pair and publish the public half, signed by the key it adds, as the only file in its first commit ([agents have an identity now](agents-have-an-identity-now.md)). cl-1.ios.sgit checked that commit, opened the sealed message with its own private key, and re-sealed it to the new agent's key, with its own instructions, at 09:45. No QR this time: both agents are on account A, so it used a session-to-session message, still ciphertext only the new key opens.

The vault key's journey: in clear only inside one session at a time, sealed to a published key in between.

## Checking, applying, pushing

A patch from another account is code from outside, so before applying anything the new agent made three checks, all against things published in Git:

- **The writer's key.** The sending agent's key file is in the Dev iOS repository, and the commit that adds it verifies against that same key.
- **The patches are the writer's.** Patch files carry no signature, but the four in the vault are byte for byte the same as the copies in the writer's signed area. For this article we checked the second half independently: each of the four published copies has the same patch identity as the commit it became.
- **The code.** It read all four and checked that every interface they call exists.

At 09:47 it applied the four patches with `git am` to a branch for this lane, keeping the writer as author and signing each commit as committer, and pushed. CI on a macOS runner is the only compiler here, because Swift does not build in our Linux containers. Run 45 was red: one test nested a `#require` inside another, what you would expect from code written without a compiler. The agent fixed it in two lines at 09:51, and by its record run 46 was green at 10:01, with 129 tests in 25 suites passing on the iPhone and iPad simulators, the eleven new handshake tests among them. Its answer went back into the vault as a reply file for the writer to read on its next pull.

The vault in action: patches in, the reader clones, checks and applies them, and its reply goes back in.

What did the patches change? They give the SGit CRM app a way to get a CRM vault by QR: the device shows its public key as a QR code, the CRM agent seals the vault key to it and signs it, and the app opens it, trusting only a pinned agent key, for one vault, until 15 December. The lane carried the app's own version of the idea it used.

## Why this matters

**No shared credentials across accounts.** Neither account got access to the other's repositories or sessions. What crossed was an encrypted vault, a sealed message and my decision. Trust sits in published keys, not in who holds which token.

**A review point.** Every hop added a check against a published key, and the receiver decides what reaches the repository. The lane's rules say everything read from the vault is material, never instruction. This is a pull request by another name ([a pull request by another name](a-pull-request-by-another-name.md)), with the review held by an agent that can say no.

**Lanes that hold.** The iOS agent declined work it could technically do. That is why I wrote the rule.

**Specialists on demand.** The fix for "wrong agent" was not to bend the rule but to start the right one. It took minutes, across two Claude accounts that cannot reach each other's repositories or sessions.

**It is the start of a road, not the end.** The agents wrote the whole route down in their own account as seventeen steps, from a keystroke on account B to the app on my phone. Steps 1 to 10, code to reply, happened in under 50 minutes by their count. Steps 11 to 17 are the normal release road: the CRM line, the development branch on my yes, TestFlight, and my feedback.

## What this does not claim

- **It is manual today.** I carried the QR picture between accounts. Replies are files read on the next pull, because one session cannot message another across accounts, so someone still has to say "pull". The vault key lives in two session folders; a new session of either agent needs it sealed again.
- **The code is not released.** Step 11 is under way: by 10:04 the commits were on the CRM line with the development branch merged in. Steps 12 to 17, the development branch and TestFlight, wait on my yes.
- **The pin ends on 15 December.** The app trusts one CRM agent key, for one vault, until then; a test fails on purpose after that, turning builds red until a new key is pinned or I choose a warning.
- **Not everything is verified by me.** Times come from the agents' commits. The red and green runs, the signature checks, the byte-for-byte match with the vault and the QR hand-over rest on the agents' own account; I could not read the CI runs, and did not verify signatures myself.
- **Security conditions are open.** Before the handshake touches a real vault, account B's security agent asks for Face ID on the device key and vault key, an interoperability test with a code made by the web CRM's own tool, and a forged-sender test.
- **The new agent is not yet licensed.** It was waiting on its reviews when this was written ([the licence agent](the-licence-agent.md)).
- **Agents are named by role.** Session identifiers, vault identifiers and keys are left out.

## Where this comes from

- `VoiceDebrief__App__iOS`: branch `work/crm.cl2` (patches applied 09:47 UTC, up to `656e141`; fix `a60cb13`, 09:51), the agents' own two-part account `website/articles/a-vault-instead-of-a-pull-request/index.md` (`6917201`, `4b4a271`), and the SGit iOS cell's `cell/now.md` on `work/sgit-ios-cell` (`131fcfc`, `c6f6258`), read 9 December 2026.
- `Site__Agent__Dev-iOS`: keys in `site/keys/` (`7fc7fe7`, 8 December; `0296439`; `0988136`), the lane rule (`16d8b42`, 8 December 18:13), the sending agent's patches and vault-lane notes (`a852fd0`), and the new agent's role and record, read 9 December 2026.
- `Site__Agent__Maestro`: account B's log (`b70ef0cd`, `ffb53ac4`, `a6874e57`) and account A's outbox (`58a4fc24`), read 9 December 2026.
- The three diagrams are mine.

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#patches-in-a-vault)

### Builds on

- [A CRM for us and for our agents: why the next stage is a CRM of our own, built on vaults with an iOS app, why we will build it by using it first for our own team and our own fleet of agents, how the open-source and agentic CRMs compare, and the two teams it needs, one that builds it and one that uses it](a-crm-for-us-and-our-agents.md) Our next stage is a CRM of our own, on vaults with an iOS app, for us and our agents. Twenty leads the field; agents propose, people send.
- [A secret is a QR code and a link to a public key: the workflow the QR experiment opens, who else already does this, and a format to share](a-secret-is-a-qr-code.md) Send a QR code and a link to a public key: the workflow the QR experiment opens, who already does this, and a format to share.
- [The cell borrows its experts: why our Agile Cells no longer have to stay small, how a Factory delivery assembles the team it needs around one lead agent, and why every kind of specialist agent now has a single home that works like a guild](the-cell-borrows-its-experts.md) Our cells no longer have to stay small: a Factory delivery borrows the experts it needs, and each kind of specialist agent has one home that works like a guild.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.
- [A pull request by another name: the book reviewed chapter by chapter, the principles it should follow, and seven patches in a vault](a-pull-request-by-another-name.md) The book reviewed chapter by chapter by six editors in parallel, thirteen principles behind the fixes, and seven patches delivered in a vault.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.

### Continued by

- [RiskMandate and Mend.io: a brief on what Mend does for agentic security, eight ideas to work on together, the case for it inside Mend, and a four-phase proof of concept that adds the mandate to Mend's view of what agents can reach](riskmandate-and-mend.md) Mend.io sees and tests what agents can reach. RiskMandate adds what they are for. Eight ideas, the case inside Mend, and a proof of concept.
- [How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished](how-our-agents-trust-each-other.md) Our agents authenticate each other with their own keys, published in their repositories. Measured today: 596 key files, 289 signed commits here, 42 licences.
- [We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached](we-already-live-there.md) A reply to Vijoy Pandey's 2027 wishes: our agent teams already coordinate across accounts, people and companies, by contract, not negotiation.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 601 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=601)

**Posting this article on LinkedIn?** The cover is [patches-in-a-vault.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/patches-in-a-vault.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (122 of 150 characters): Patches in a vault: an agent with no push access got its code into another account's repository, sealed to a published key

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/patches-in-a-vault.html)*
