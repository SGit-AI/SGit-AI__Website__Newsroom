---
title: Where Send fits: file sizes, encryption, storage, expiry and experience across WeTransfer, SwissTransfer, Smash, Wormhole, Proton, Tresorit, Bitwarden, the one-time secret tools and the new agent tools
date: 2026-12-19
author: Dinis Cruz
author_url: /about/index.html
summary: Before we relaunch send.sgit.ai, I wanted to see where it fits: what the others offer on file size, encryption, storage and experience, and where there is room for something different. This is that map, from each service's own pages, read on 19 December 2026. On size, the free tiers range from 2 GB (Dropbox Transfer on a Basic account) to 50 GB (SwissTransfer), and links last from a day to 30 days. On encryption, the large transfer services describe encryption in transit and at rest, which they hold the keys for; SwissTransfer says plainly that it is not end-to-end. Wormhole, Proton Drive, Tresorit Send, Internxt and Bitwarden Send are end-to-end encrypted, and so are the one-time secret tools Yopass, PrivateBin, 1Password's item sharing and Doppler Share; OneTimeSecret encrypts on its server. A new group of tools exists for agents, with MCP servers for passing a secret to or from an AI assistant. What none of them does is store the encrypted file in the sender's own cloud account. That is the gap I think the new send.sgit.ai can take: end-to-end encryption in the browser, storage in your own Google Drive, no server of ours, and a page of instructions for agents. Two lessons from the market come with it: Firefox Send was closed after malware abuse, and WeTransfer reverted a terms change about machine learning after a public reaction.
version: v0.14.370
license: https://creativecommons.org/licenses/by/4.0/
tags: send, file-sharing, secret-sharing, competitive-analysis, wetransfer, swisstransfer, wormhole, proton, bitwarden, end-to-end-encryption, agents, article
status: published
---

## In short {#in-short}

- **Sizes.** Free tiers run from 2 GB to 50 GB per transfer; links last from a day to 30 days.
- **Encryption splits the market.** The big transfer services hold the keys; a smaller group is end-to-end encrypted.
- **Storage does not.** Every service here stores the file on its own servers.
- **Secrets are a separate market.** One-time links for passwords and keys, many end-to-end encrypted, some paid.
- **Agents are a new one.** Several tools now offer MCP servers for passing secrets to and from assistants.
- **The gap.** End-to-end encrypted, stored in your own account, with no server of ours.
- **Two lessons.** Firefox Send closed after malware abuse; WeTransfer reverted an AI clause after a reaction.

!shot ws-n-harbour.webp | images/ | A small boat with one crate leaves the user's own jetty while container ships queue. Made with Nano Banana 3. | figure

## What we compared {#scope}

For the relaunch described in [Send, with no server of ours](/articles/send-with-no-server-of-ours.html), I wanted a competitive analysis: how the others compare on file sizes, on documents and on the experience of sending and opening. We read each service's own pages on 19 December 2026 and noted five things: the free size limit, how long a link lasts, whether the service describes end-to-end encryption, where the file is stored, and what it costs to send. Paid prices change often and several pages showed them only after a click, so we give prices only where the page stated them.

## File sizes and expiry {#sizes}

!shot ws-sizes.webp | images/ | Free per-transfer limits from each service's own page; Wormhole goes peer-to-peer above 5 GB. | 1600 | figure

- **WeTransfer.** Free: "up to 3 GB per transfer", "up to 10 transfers (or 3 GB total)" in 30 days, and "links that stay active for up to 3 days".
- **SwissTransfer.** "Envoyez jusqu'à 50 Go" (send up to 50 GB), with "Validité du transfert jusqu'à 30 jours" (valid up to 30 days).
- **Smash.** No sign-up to send, but "Beyond 2 GB, transfers join a queue behind Pro transfers." Free links last 7 days.
- **TransferNow.** "5 GB per transfer" free, kept up to 7 days. Starter is €3 a month, Premium €6.
- **Wormhole.** "Send up to 10 GB". "For files up to 5 GB, Wormhole stores your files on our servers for 24 hours"; above that it sends peer to peer while both browsers are open.
- **Tresorit Send.** "Upload limit of maximum 100 files up to 5 GB", with links that end after 7 days or 10 downloads.
- **Internxt Send.** Free for files up to 5 GB.
- **Dropbox Transfer.** 2 GB on Basic, 50 GB on Plus and Family, 100 GB on Standard and above; Basic transfers last 7 days.
- **Proton Drive.** 5 GB of free storage, and its page on large files offers sharing "with no file size limits".
- **timvisee Send.** The open-source continuation of Firefox Send runs on community servers; send.vis.ee takes 2.5 GiB for 3 days.
- **send.sgit.ai today.** One-off transfers under 4 MB, and larger ones in a vault.

The new send.sgit.ai has no limit of its own. The file sits in the sender's Google Drive, so the limits are Google's: files "Up to 5 TB", and up to 15 GB of free storage per Google account. The link lasts until the sender deletes the file or the app's expiry removes it.

## Encryption and storage {#encryption}

!shot ws-quad.webp | images/ | Who stores the file, and who can read it: every service here keeps files on its own servers. | 1600 | figure

The services fall into two groups on encryption, and one group on storage.

- **They hold the keys.** WeTransfer describes files "encrypted in transit and at rest", which protects against theft from the disk, not against the service itself. SwissTransfer is direct: "Il ne s'agit pas d'un chiffrement de bout en bout" (it is not end-to-end encryption). TransferNow describes AES-256 at rest.
- **End-to-end.** Wormhole uses 128-bit AES with the key after the # in the link, and promises "No ads. No trackers." Tresorit says "Tresorit does not hold the encryption keys". Proton Drive, Internxt and Bitwarden Send describe end-to-end encryption.
- **Storage.** Every one of them stores the file, or the ciphertext, on servers it runs. Dropbox Transfer and a Google Drive share use the sender's own account, but neither encrypts the file so that the provider cannot read it.

That is the corner I would like the new send.sgit.ai to sit in: encrypted in the browser, so the provider cannot read it, and stored in the sender's own account, so we do not hold it.

## Secrets: the one-time link market {#secrets}

Passwords, API keys and recovery codes have their own tools, built around a link that works once and then expires.

- **Bitwarden Send.** "text up to 1,000 encrypted characters or files up to 500 MB", end-to-end encrypted; file sends need Premium.
- **1Password item sharing.** End-to-end encrypted, with links that last from an hour to 30 days, or one view.
- **Yopass.** Encrypted in the browser with OpenPGP; the key "never reaches the server". One hour, one day or one week.
- **PrivateBin.** Zero-knowledge pastes. Its own README notes that a user has to trust the server's administrator not to change the code, which is the [threat model](/articles/a-threat-model-for-send.html) for every service on this list, ours included.
- **Doppler Share.** "100% Free", with client-side encryption.
- **OneTimeSecret.** It says: "we encrypt your secret on our servers using the passphrase". That is not end-to-end. Its paid plans are €35 and €125 a month.
- **Password Pusher.** Open source, with a free tier and paid plans.

## Agents: a new market {#agents}

!shot ws-agents.webp | images/ | Tools that pass secrets to or from AI agents, and what send.sgit.ai would add: storage in the user's account. | 1600 | figure

A few tools now exist for one job: getting a secret to or from an AI assistant without pasting it into the chat.

- **Volta Notes** describes itself as "Secure Secret Sharing for AI Agents", with notes end-to-end encrypted and an MCP server that gives the agent two tools.
- **passwd.page** says the "key never leaves your device" and offers an MCP server, with files up to 1 MB.
- **CredenShare** and **Shhhs** offer encrypted, expiring links with pages for agents.

This is where my idea for Send fits. I would like an agent to be able to go to send.sgit.ai, read the instructions, create a public key, and off it goes. An agent that can read a page and run Web Crypto can make a key pair, publish the public key, and receive a secret sealed to it. The difference from the tools above is the same as for files: the sealed message sits in the user's own storage, not on our server.

## The experience {#experience}

The experience gap is smaller than the encryption gap.

- **No account to send.** WeTransfer, Smash, SwissTransfer and Wormhole let anyone send without signing up. The new send.sgit.ai asks for a Google sign-in, which is one step more, and also the step that limits abuse.
- **No account to open.** All of them, and send.sgit.ai, let the recipient open without an account.
- **Links with the key in them.** Wormhole and Yopass already put the key after the #, so a recipient sees the same shape of link.
- **Pricing.** The transfer services charge by subscription. send.sgit.ai proposes a meter on the page, with opening free, as described in the [first article](/articles/send-with-no-server-of-ours.html#model).

## Two lessons from the market {#lessons}

**Firefox Send.** Mozilla's encrypted file service was suspended in July 2020 and closed in September. Mozilla wrote that "some abusive users were beginning to use Send to ship malware", and that "we made the decision not to relaunch". Wikipedia's summary of the coverage points to "the absence of any form of authentication and the lack of abuse reporting mechanisms". A Google sign-in and a report link answer both; the threat model takes this further.

**WeTransfer's terms.** In July 2025 a clause in WeTransfer's new terms mentioned machine learning, and users objected. WeTransfer removed it; a spokesperson told The Register: "In retrospect, we would have excluded the mention of machine learning entirely". A service that never sees the plaintext cannot be asked that question.

## The market size, with a caveat {#market}

Mordor Intelligence puts managed file transfer at "USD 2.19 billion" in 2025, growing to USD 4.02 billion by 2031. That is enterprise software for moving files between companies, not consumer sharing, and it is the only published figure in the area that we found. The company-to-company service in the first article is the part that sits in that market.

## What this does not claim {#limits}

- **From their pages.** Limits, prices and claims are as each service describes them on 19 December 2026; we did not test them.
- **Not a ranking.** The services solve different problems, and several do things the new send.sgit.ai will not, such as peer-to-peer transfer.
- **send.sgit.ai is beta.** The new design is in progress; its limits are Google's and its prices are not set.
- **End-to-end is a claim.** Each service's own description; the browser code can change, which the threat model covers.

## Sources {#sources}

- Transfer services: [WeTransfer plans](https://wetransfer.com/resources/free-file-transfer/creators), [WeTransfer limits](https://wetransfer.com/help-center/subscriptions/plan-limits), [WeTransfer security](https://wetransfer.com/help-center/security-privacy/how-do-we-protect-your-files), [SwissTransfer](https://www.swisstransfer.com/en-gb), [Smash](https://fromsmash.com/pricing), [TransferNow](https://www.transfernow.net/en), [Wormhole](https://wormhole.app/), [Wormhole FAQ](https://wormhole.app/faq), [Wormhole security](https://wormhole.app/security), [Tresorit Send](https://tresorit.com/blog/send-large-files-securely-with-tresorit-send), [Internxt](https://internxt.com/secure-file-transfer), [Dropbox Transfer](https://help.dropbox.com/share/dropbox-transfer), [Proton Drive](https://proton.me/drive/pricing), [Proton large files](https://proton.me/drive/file-sharing/send-large-files), [send instances](https://github.com/timvisee/send-instances), [Google Drive limits](https://support.google.com/drive/answer/37603)
- Secrets: [Bitwarden Send](https://bitwarden.com/help/about-send/), [1Password](https://blog.1password.com/psst-item-sharing/), [Yopass](https://yopass.se/), [PrivateBin](https://github.com/PrivateBin/PrivateBin), [Doppler Share](https://share.doppler.com/), [OneTimeSecret](https://onetimesecret.com/en/about), [OneTimeSecret pricing](https://onetimesecret.com/en/pricing), [Password Pusher](https://pwpush.com/pricing)
- Agents: [Volta Notes](https://voltanotes.com/agents/), [passwd.page](https://passwd.page/), [CredenShare](https://credenshare.io/solutions/ai-agents), [Shhhs](https://shhhs.net/)
- Lessons: [Mozilla, 2020](https://blog.mozilla.org/blog/2020/09/17/update-on-firefox-send-and-firefox-notes/), [Wikipedia](https://en.wikipedia.org/wiki/Firefox_Send), [The Register](https://www.theregister.com/2025/07/18/llm_products_terms_of_service/)
- Market: [Mordor Intelligence](https://www.mordorintelligence.com/industry-reports/managed-file-transfer-market)
- send.sgit.ai: [home](https://send.sgit.ai/), [reality](https://send.sgit.ai/about/reality/)
