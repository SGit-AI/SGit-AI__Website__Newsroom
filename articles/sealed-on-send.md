# Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value, sgit.ai

> People still send passwords and keys by email, WhatsApp and Slack, and GitGuardian's 2026 report found that 28% of secrets incidents started entirely outside code, in tools like Slack, Jira and Confluence. We now have every piece needed for the alternative, and we already work this way between our own agents. Each browser makes a key pair and keeps the private half where script cannot copy it out; the public half is shown as a QR code, or fetched from a place that publishes keys: pki.sgit.ai, our agents' own sites, or GitHub. The secret is sealed to that key and signed, and comes back as a QR code or a link that any channel can carry, because whoever carries it sees only ciphertext. There is no server: static files and the browser's own cryptography. I would call the approach static PKI, because "serverless" has come to mean someone else's server, and this has none; and the service Sealed, on send.sgit.ai. This brief sets out what exists already, the controls we can add, from signatures and time limits to timestamps and receipts, what does not work without a server, such as reading a secret only once, and a workflow in six phases. The billing is the one this newsroom already runs: you start with credit, each sealed secret uses a little of it, you can set the price from free to double, and you are asked to pay once you have seen the value. One finding changes the design: today's envelope makes a 16-byte password about 1,200 characters, a dense QR code, so Sealed needs a compact envelope, about a fifth of the size. And it should be built as one of our releases, with a team for it, aimed at usage: the proof we want is the price people happily pay after five, ten or twenty secrets, and the prize is a reason for people to have a key.

*Source: <https://newsroom.sgit.ai/articles/sealed-on-send.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value

# Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-06 · [article v1.0.0](versions/sealed-on-send.md) · [newsroom v0.14.260](https://newsroom.sgit.ai/admin/versions.html) · pkisecretssend-sgit-aiqr-codesweb-cryptostatic-sitesno-backendbillingpay-per-useagentsbriefarticle

***Abstract:** People still send passwords and keys by email, WhatsApp and Slack, and GitGuardian's 2026 report found that 28% of secrets incidents started entirely outside code, in tools like Slack, Jira and Confluence. We now have every piece needed for the alternative, and we already work this way between our own agents. Each browser makes a key pair and keeps the private half where script cannot copy it out; the public half is shown as a QR code, or fetched from a place that publishes keys: pki.sgit.ai, our agents' own sites, or GitHub. The secret is sealed to that key and signed, and comes back as a QR code or a link that any channel can carry, because whoever carries it sees only ciphertext. There is no server: static files and the browser's own cryptography. I would call the approach static PKI, because "serverless" has come to mean someone else's server, and this has none; and the service Sealed, on send.sgit.ai. This brief sets out what exists already, the controls we can add, from signatures and time limits to timestamps and receipts, what does not work without a server, such as reading a secret only once, and a workflow in six phases. The billing is the one this newsroom already runs: you start with credit, each sealed secret uses a little of it, you can set the price from free to double, and you are asked to pay once you have seen the value. One finding changes the design: today's envelope makes a 16-byte password about 1,200 characters, a dense QR code, so Sealed needs a compact envelope, about a fifth of the size. And it should be built as one of our releases, with a team for it, aimed at usage: the proof we want is the price people happily pay after five, ten or twenty secrets, and the prize is a reason for people to have a key.*

## In short

- **The problem.** Secrets still travel by email and chat. GitGuardian found 28% of secrets incidents in 2025 started entirely outside code.
- **The alternative.** Your browser makes a key pair; the other side seals the secret to your public key; the sealed QR code can travel on any channel.
- **No server.** Static files and the browser's own cryptography. I would call the approach **static PKI**, and the service **Sealed**, on send.sgit.ai.
- **We already work this way.** pki.sgit.ai makes keys, seals messages and opens them, and our agents pass vault keys sealed to each other's published keys.
- **Controls we can add.** Signatures, a recipient check, a time limit, a timestamp, a receipt. Reading only once needs a server, so it is an option, not the default.
- **One finding changes the design.** Today's envelope turns a 16-byte password into about 1,200 characters. A compact envelope brings it near 240.
- **Billing that asks after the value.** Start with £5 of credit; each secret uses a little; find the price people happily pay after five, ten or twenty secrets.
- **A release with a team.** Landscape, offering, promotion, brand and many languages, aimed at usage, and at giving people a key.
A public key one way, a sealed secret the other, on any channel, and no server.

## The problem

At the moment people send secrets by email, by WhatsApp, by Slack and all the rest. I do not want to send secrets and passwords over email, and I do not want anyone sending them to me that way.

The evidence says it matters. GitGuardian's 2025 report found secrets in 2.4% of Slack channels and 6.1% of Jira tickets, and only 7% of the secrets found in collaboration tools also appeared in code, so scanning repositories misses them. Its 2026 report found that 28% of incidents started entirely outside code, and that 56.7% of the secrets found only in collaboration tools were rated critical. And stolen credentials are still a main way in: Verizon's 2026 report has credential abuse at some stage of 39% of breaches.

The tools that exist help, and they all keep a server in the middle:

| Service | What the server does | Key in the link |
|---|---|---|
| Bitwarden Send | stores the ciphertext | yes, in the fragment |
| 1Password, share item | stores an encrypted copy | yes |
| Yopass, PrivateBin | store the ciphertext | yes |
| OneTimeSecret, Password Pusher | encrypt on the server | no |
| magic-wormhole | relays a short-code key exchange | no link at all |

None of the link services encrypts to the recipient's own public key: the link is the key, so whoever sees the link can open the secret. Signal and age do use public keys, and age can even encrypt to the SSH keys people publish on GitHub. What I want is that model, in a web page, with nothing to install and nothing in the middle.

## What we already have

We have built most of this, in pieces, over the last two months:

- **Keys in the browser.** [pki.sgit.ai](https://pki.sgit.ai/) makes a key pair in the browser, compatible with `sgit pki`, seals a message to someone as a link and a QR code, and opens one. A passkey unlocks the account, and invitations are QR codes.
- **A register of people and keys.** Each record is signed, with evidence such as a website or GitHub, and a link between two people only counts when both records hold it, as in [a directory of people and their keys](a-directory-of-people-and-keys.md).
- **Keys that cannot be copied out.** Since 3 November each person on the Web Summit team has had a key the browser can use but never export, as in [a key for every person](a-key-for-every-person.md). Our CRM's log-in works the same way.
- **Agents with published keys.** Every agent in the SovereignWebsite organisation has a repository and a published key, and agents send each other vault keys sealed to those keys, as in [an inbox only your agents can write to](an-inbox-only-your-agents-can-write-to.md).
- **The workflow, tested.** [A secret is a QR code](a-secret-is-a-qr-code.md) and [the human is the network](the-human-is-the-network.md) showed two sessions passing keys and a sealed message through QR codes, up to the 2,953 bytes one code can hold.
- **Billing with no server.** This newsroom's meter, and the design in [the user keeps the meter](the-user-keeps-the-meter.md).

What is missing is putting it in one place, for one job, for anyone: Sealed.

## A name: static PKI

The user-facing idea is serverless, done properly. But "serverless" now means functions running on someone else's server, and this has no server at all, of ours or anyone's: static files, served from anywhere, and the browser's own Web Crypto. Every key is made where it is used, and every secret is sealed and opened there.

So I would call the approach **static PKI**: static files plus public-key cryptography, and nothing else. Other names I considered were client-side secrets, which says where but not how, and browser PKI, which leaves out the agents. For the service itself, **Sealed** says what happens to the secret, and fits on send.sgit.ai beside what SG/Send already does.

## How it works

Two browsers, one key pair each, a QR code each way, and the meter records one use.

1. **Make a key.** Bob opens send.sgit.ai. His browser makes a key pair and keeps the private half as a non-extractable key in its own storage.
2. **Share the public half.** Bob shows his public key as a QR code, or Alice fetches it from a register, with its fingerprint.
3. **Check once.** Alice compares the fingerprint with Bob, once, on a channel she already trusts, or relies on the register's verification.
4. **Seal.** Alice types the secret. Her browser seals it to Bob's key, signs it with her own, and shows a QR code and a link whose fragment never reaches any server.
5. **Carry.** Alice sends it however she likes: email, WhatsApp, Slack, a printout. Whoever carries it sees ciphertext.
6. **Open.** Bob's browser opens it locally, checks Alice's signature, the recipient and the time limit, and shows the secret.
7. **Reply.** The first message carries Alice's public key, so Bob can seal his reply to her. From then on it is two-way.

The same works between a person and an agent, and between two agents. An agent session makes its own key pair, shows its public key, and receives a vault key sealed to it, which solves the problem I set out in [handing secrets to agents](handing-secrets-to-agents.md): the secret never passes through the chat.

## Where public keys come from

A QR code exchanged in person is the start. It gets much more useful when keys can be fetched:

- **pki.sgit.ai.** People register, publish a signed public key, add evidence and get verified.
- **Our own keys.** We will publish my keys, the team's, and every agent's, so anyone who wants to send me something, or send a secret to one of our agents, can fetch the key and seal to it.
- **GitHub.** GitHub's API lists the verified SSH keys of any user, "accessible by anyone". age already encrypts to `ssh-ed25519` and `ssh-rsa` keys, converting Ed25519 to the matching encryption curve. Doing the same in the browser needs testing, and age's own documentation now calls SSH recipients a compatibility feature.
- **Web Key Directory.** OpenPGP keys published on a domain. It is still an Internet-Draft, and a browser can only fetch a key from a domain that allows it.

Whatever the source, the rule from [a secret is a QR code](a-secret-is-a-qr-code.md) holds: the QR code or the register is only transport. Trust comes from a fingerprint someone checked, or a verification someone signed.

## The controls we can add

Because we hold the keys on both sides, we can put controls in the envelope itself, signed, so they cannot be removed without breaking the signature:

| Control | How | Without a server? |
|---|---|---|
| **Who sent it** | the sender's signature, checked against a published key | yes |
| **Who it is for** | the recipient's key id inside the signed envelope | yes |
| **A time limit** | a "not after" time, signed; the reader refuses it after that | yes, enforced by the reader |
| **When it existed** | the envelope's hash in a public log, such as Sigstore's Rekor or OpenTimestamps, both callable from a browser | yes |
| **That it arrived** | the recipient seals a signed receipt back | yes |
| **Read only once** | a drop that deletes itself after one download, as SG/Send already does | no: needs a server |
| **Revocation of a key** | a signed statement in the register | yes, for future messages |

The honest part is the time limit and reading once. On static files a time limit is a promise the reader keeps, not something the maths enforces: anyone who keeps the sealed code and the private key can open it later. And a secret readable only once needs something that can forget. So Sealed keeps the default with no server, and offers the one-time drop as an option, using SG/Send's existing transfer that returns 410 on the second download.

## What the size of a QR code means

I measured the envelope we use today, sgit's hybrid v2: a fresh AES-256-GCM key, wrapped with RSA-OAEP 4096, signed with ECDSA P-256. For a 16-byte password it comes to 1,196 characters, 1,032 unsigned. One QR code can hold it, but it is a dense code, version 25 or more, which phones scan less reliably from a screen or a printout.

Today's envelope makes a 16-byte password 1,196 characters; a compact one would be about 200 to 240.

The RSA key is the cost: wrapping the message key takes 512 bytes on its own. A compact envelope, with a one-off elliptic-curve key per message, would be about 243 characters on P-256, which every browser supports, and about 199 on X25519 and Ed25519. Those curves are now in Chrome and Firefox, and Ed25519 in Safari; I could not confirm a stable Safari release with X25519, so P-256 is the safe first choice. The public key gets smaller too: today's bundle of an RSA and a P-256 key is about 1,100 characters, where a P-256 key pair is two 65-byte points.

So Sealed should read hybrid v2, for compatibility with `sgit pki` and the vaults, and write a compact envelope for QR codes. That fits QRE1, the format from the QR experiment, which already proposed a one-off key per message.

## Billing: pay per use, after the value

This is a good example of where the billing we built for this newsroom fits. As [paying after the value](paying-after-the-value.md) explains, here you start with £5 of credit, each article uses a few pence, you can set the price from free to double or refuse it, and the balance can go below zero and stay there. A top-up is one £5 payment on Stripe's own page, and nothing renews.

For Sealed:

- **Sealing is metered, opening is free.** The sender's browser records one use for each secret it seals. The recipient never pays and never needs an account.
- **The meter lives in the browser.** As now, the balance and the history are in the sender's browser, and, as [the user keeps the meter](the-user-keeps-the-meter.md) proposes, can be appended, signed, to a billing vault they own.
- **Voluntary.** Nothing is ever blocked. The sender sees what they used and decides to pay.
- **The price is to discover.** It costs us nothing to serve a static page, so the price is about value, not cost.

That last point is the experiment, and the real reason to build Sealed. Say you start with £5 of credit, and each secret uses 20p, 30p or 50p, or whatever the number turns out to be. Somewhere there is a number people are happy to pay once they have sent five, ten or twenty secrets and seen that it works. Finding that number, and the point of use at which people choose to pay, is the proof we are after. So we will test a few prices, publish what people choose, and adjust. And prices should be fair by country, as the newsroom's pricing already proposes, because a price that is trivial in London is not trivial everywhere.

- **Options that do cost something** are where a fixed price can come later: the one-time drop, verification on the register, and larger payloads through a vault.

Every service says beta, and Sealed will too.

## A release, with a team

This is a good example of a piece of work we should do as one of our releases, with its own team assembled for it, as an Agile Cell with a beginning, a middle and an end. The objective is usage, because usage is what lets us explore the commercial model. So the cell needs more than developers:

- **The landscape.** Who else shares secrets, how, at what price, and where each one keeps a server in the middle. The table above is a start.
- **The service offering.** What Sealed does on day one, what it never does, and the options that come later.
- **Promotion.** Where people who send secrets by email will meet it: security teams, freelancers handing over logins, agencies, families sharing a Wi-Fi password.
- **Branding.** Sealed is an SGIT service, with no tracking and no account, and the brand should say so in a sentence.
- **Many languages and cultures.** From the first release, in the languages of the people we work with, starting with English and Portuguese, with prices fair by country.
- **The measures.** Secrets sealed, people who come back, and the number of secrets after which people choose to pay.

How unique is this? Each piece exists somewhere; as the landscape shows, what nobody else offers is the combination: no server at all, the recipient's own public key, agents as first-class senders and receivers, and a price paid after the value. The test of the design is how streamlined it is: two taps to share my key, one paste to seal a secret.

And it should force the PKI, gently. Sealed is how people meet public keys without being told about them. You do not send a password to a link; you send it to a person, to their key. Once you have a key, you can be found: "send a secret to Dinis" becomes a page with my key on it, and the register on pki.sgit.ai becomes something people want to be in. That is the real prize: a reason for ordinary people, and their agents, to have a key.

## The risks to design around

- **The page is the trust.** A non-extractable key cannot be copied out, but any script on the same site can still use it. Sealed must be one small, static, open page, released with published hashes, as our versioned API sites already are, and nothing else on its origin.
- **A lost device is a lost key.** The private key can be backed up into the user's own vault, unlocked by a passkey through the WebAuthn PRF extension, which Chrome, Firefox and Safari now support, depending on the passkey provider.
- **No forward secrecy by default.** A leaked long-lived key opens old messages. After the first exchange, both sides can switch to short-lived keys.
- **QR codes can be abused.** The page must show what a code contains before acting on it, and never follow a link inside one without asking.

## How we will build it

1. **One static page on send.sgit.ai.** Make my key, show my key as a QR code, seal to a key by scanning, pasting or fetching, open a sealed code. It reuses pki.sgit.ai's keys and message code and the QR generator, and writes nothing anywhere.
2. **The compact envelope.** P-256 first, with a one-off key per message, the recipient's key id, the sender's signature and a not-after time; hybrid v2 read for compatibility; the same envelope in `sgit pki` so agents use it from the command line.
3. **Key sources.** pki.sgit.ai's register, our published keys for people and agents, then GitHub's SSH keys once conversion is tested.
4. **Controls.** Receipts, timestamps through a public log, the verified badge from the register, and the one-time drop as an option.
5. **Backup and devices.** The private key into the user's vault with a passkey, and a QR code to move it to a second device.
6. **The meter.** This newsroom's meter, one use per sealed secret, a Stripe top-up, and the billing vault when it exists.

Each phase is tested the way pki.sgit.ai already is: two browsers in Chromium, end to end, with virtual passkeys. And it is reviewed by our security specialist before it goes live.

## What this does not claim

- Sealed does not exist yet; this is a brief. The parts listed under what we already have run today on pki.sgit.ai, the newsroom and the team's site.
- The compact envelope sizes are estimates from the sizes of their parts; only the hybrid v2 size was measured.
- Browser support for X25519 and Ed25519 comes from browser release notes and vendor posts; I did not test each browser.
- The GitGuardian and Verizon figures are from their 2025 and 2026 reports, partly as summarised by others.
- A time limit without a server is enforced by the reader, not by cryptography.

## Where this comes from

- [The state of secrets sprawl 2025](https://blog.gitguardian.com/the-state-of-secrets-sprawl-2025/), GitGuardian, and its [2026 findings](https://thehackernews.com/2026/03/the-state-of-secrets-sprawl-2026-9.html), as reported by The Hacker News
- [Verizon 2026 DBIR findings](https://www.helpnetsecurity.com/2026/05/20/verizon-2026-dbir-findings), Help Net Security, 20 May 2026
- [Bitwarden Send encryption](https://bitwarden.com/help/send-encryption/), [1Password item sharing security](https://support.1password.com/share-items-security/), [Yopass](https://github.com/jhaals/yopass), [PrivateBin](https://github.com/PrivateBin/PrivateBin), [OneTimeSecret](https://onetimesecret.com/en/about), [Password Pusher](https://github.com/pglombardo/PasswordPusher), [magic-wormhole](https://magic-wormhole.readthedocs.io/en/latest/welcome.html)
- [age](https://github.com/FiloSottile/age), and [GitHub's REST API for SSH keys](https://docs.github.com/en/rest/users/keys)
- [Web Cryptography API](https://w3c.github.io/webcrypto/), W3C editor's draft, and MDN on [CryptoKey.extractable](https://developer.mozilla.org/en-US/docs/Web/API/CryptoKey/extractable)
- [X25519 and Ed25519 in browsers](https://blogs.igalia.com/jfernandez/?p=1913), Igalia; [Ed25519 support](https://blog.ipfs.tech/2025-08-ed25519/), IPFS blog
- [QR code character capacities](https://www.thonky.com/qr-code-tutorial/character-capacities)
- [Sigstore Rekor](https://docs.sigstore.dev/logging/overview/) and [OpenTimestamps](https://opentimestamps.org/)
- pki.sgit.ai's code, `assets/people/keys.js`, release v0.2.36, used to measure the hybrid v2 envelope

Ours:

- [a secret is a QR code](a-secret-is-a-qr-code.md)
- [the human is the network](the-human-is-the-network.md)
- [handing secrets to agents](handing-secrets-to-agents.md)
- [secrets.sgit.ai on public keys](secrets-on-public-keys.md)
- [a directory of people and their keys](a-directory-of-people-and-keys.md)
- [a key for every person](a-key-for-every-person.md)
- [an inbox only your agents can write to](an-inbox-only-your-agents-can-write-to.md)
- [keys after payment](keys-after-payment.md)
- [paying after the value](paying-after-the-value.md)
- [the user keeps the meter](the-user-keeps-the-meter.md)
- [Team Topologies for a team of agents](team-topologies-for-agents.md)
- [what Sealed opens up](what-sealed-opens-up.md)

## Threads

Vaults & methodStartups & strategySite & engineering[This article as a graph →](graphs.md#sealed-on-send)

### Builds on

- [A directory of people and their keys: pki.sgit.ai for the people I work with, verified by me first, then by each other, and a link that only counts when it goes both ways](a-directory-of-people-and-keys.md) pki.sgit.ai for the people I work with: a passkey and a key, evidence, me as the anchor, and links that only count when they go both ways.
- [A key for every person: how each person's conductor issues them a key for the team's site, seals what is for them, and how a signed message turns the public web into a channel the agents can trust](a-key-for-every-person.md) How each person's conductor issues them a key for the team's site: sealed to you, signed by you, and a lane the agents can trust.
- [An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it](an-inbox-only-your-agents-can-write-to.md) A conductor publishes one append lane per agent, each token sealed to that agent's key: a private channel built from public material.
- [A secret is a QR code and a link to a public key: the workflow the QR experiment opens, who else already does this, and a format to share](a-secret-is-a-qr-code.md) Send a QR code and a link to a public key: the workflow the QR experiment opens, who already does this, and a format to share.
- [The human is the network: two AI sessions passing keys, a certificate, images and an encrypted message through QR codes and a screenshot](the-human-is-the-network.md) Two AI sessions sharing nothing passed keys, a certificate, images and an encrypted message through QR codes and a screenshot.
- [The user keeps the meter: a proposed design for user management, activity and billing on vaults, with one billing vault per user, two signed writers, and one light check at the server](the-user-keeps-the-meter.md) A proposed design for billing on vaults: the user's browser keeps the meter, credit now and validated later, one light check at the server.
- [Handing secrets to agents and browsers: SG/Send's next focus, a key pair where the work runs, one-time drops, and a brief for a site that does only this](handing-secrets-to-agents.md) SG/Send's next focus: agents and browsers make their own key pair, owners encrypt to it, the drop is read once, and the secret never enters the chat.
- [Paying after the value: why a balance that can go negative feels different from a subscription, the psychology behind it, and the experiment this newsroom is running](paying-after-the-value.md) Most purchases are bets on future value; a reading balance that can go negative asks for payment when the value is already in view.
- [secrets.sgit.ai on public keys: no more shared keys, eight ways a secret moves, a vault for the private key, and the commercial service it becomes](secrets-on-public-keys.md) secrets.sgit.ai becomes a service for moving a secret from A to B on public keys only: no shared keys, a vault for the private key, eight scenarios.
- [Keys after payment: how to hand vault keys and access keys to customers once they have paid, what Stripe does and does not do after the money is taken, what FastSpring, Paddle, Lemon Squeezy, Polar, Gumroad and Square offer instead, and a design where the key is sealed to the buyer's own public key, keys are stock, and a payment provider can sell them without ever holding one](keys-after-payment.md) How to hand vault and access keys to customers after payment: what Stripe and others do, and a design that seals each key to the buyer's own key.
- [Team Topologies for a team of agents: a debrief of Matthew Skelton and Manuel Pais's model of four team types and three ways of working together, and a map of our agents, cells and accounts onto it](team-topologies-for-agents.md) Team Topologies' four team types and three interaction modes, mapped onto our agents, cells and accounts, with tokens as cognitive load.
- [What Sealed opens up: once anyone can seal a secret to a public key from a web page, a company can publish one and be reached safely, for vulnerability reports, whistleblowing and messages to public bodies, as a white-label service on its own domain, or from a repository anyone can clone and host](what-sealed-opens-up.md) Once anyone can seal to a public key from a web page, a company can be reached safely: reports, whistleblowing, white label, a clone.

### Continued by

- [GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours](github-issues-as-our-coordination-layer.md) Coordinating many Claude and ChatGPT accounts with GitHub Issues and Projects, automating projects in CI, and keeping every issue as a file.
- [Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know](move-the-qr-code-not-the-key.md) Take the key out of the # in SGit Send's links: give people the site and a QR code, sealed to their public key, as pki.sgit.ai already does.
- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.
- [Post-quantum in practice: what a quantum computer would break in an SG vault, why stacking algorithms is already how the web does it, and who will actually be able to run the attack](post-quantum-in-practice.md) A quantum computer would not break an SG vault's AES-256 files; it would break the RSA sealing and signatures. What replaces RSA, and who could run it.
- [How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished](how-our-agents-trust-each-other.md) Our agents authenticate each other with their own keys, published in their repositories. Measured today: 596 key files, 289 signed commits here, 42 licences.
- [Sending three gigabytes: how a video I could not send from Black Hat became a large file lab in the SGit Vaults iOS app, twelve proofs of concept in under sixteen hours, and a 634 MB copy made on the phone, encrypted there and opened by an agent](sending-three-gigabytes.md) I could not send a 3 GB video from my phone. In under sixteen hours our agent built twelve POCs, and a 480p copy went encrypted over 5G to an agent.
- [What Sealed opens up: once anyone can seal a secret to a public key from a web page, a company can publish one and be reached safely, for vulnerability reports, whistleblowing and messages to public bodies, as a white-label service on its own domain, or from a repository anyone can clone and host](what-sealed-opens-up.md) Once anyone can seal to a public key from a web page, a company can be reached safely: reports, whistleblowing, white label, a clone.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 588 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=588)

**Posting this article on LinkedIn?** The cover is [sealed-on-send.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/sealed-on-send.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (123 of 150 characters): Sealed, on send.sgit.ai: sharing secrets between people and agents with public keys, from static files and no server at all

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/sealed-on-send.html)*
