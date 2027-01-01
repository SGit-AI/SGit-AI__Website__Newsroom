# Where Send fits: file sizes, encryption, storage, expiry and experience across WeTransfer, SwissTransfer, Smash, Wormhole, Proton, Tresorit, Bitwarden, the one-time secret tools and the new agent tools, sgit.ai

> Before we relaunch send.sgit.ai, I wanted to see where it fits: what the others offer on file size, encryption, storage and experience, and where there is room for something different. This is that map, from each service's own pages, read on 19 December 2026, starting with what we already have: SG/Send, live at send.sgraph.ai since February, already sends many files and whole folders, up to 10 GB, with a gallery, a folder view and secrets, and keeps files in vaults. What it does not do yet is keep the ciphertext off our servers. On size, the free tiers range from 2 GB (Dropbox Transfer on a Basic account) to 50 GB (SwissTransfer), and links last from a day to 30 days. On encryption, the large transfer services describe encryption in transit and at rest, which they hold the keys for; SwissTransfer says plainly that it is not end-to-end. Wormhole, Proton Drive, Tresorit Send, Internxt and Bitwarden Send are end-to-end encrypted, and so are the one-time secret tools Yopass, PrivateBin, 1Password's item sharing and Doppler Share; OneTimeSecret encrypts on its server. A new group of tools exists for agents, with MCP servers for passing a secret to or from an AI assistant. What none of them does is store the encrypted file in the sender's own cloud account. That is the gap I think the new send.sgit.ai can take: end-to-end encryption in the browser, storage in your own Google Drive, no server of ours, and a page of instructions for agents. Two lessons from the market come with it: Firefox Send was closed after malware abuse, and WeTransfer reverted a terms change about machine learning after a public reaction.

*Source: <https://newsroom.sgit.ai/articles/where-send-fits.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Where Send fits: file sizes, encryption, storage, expiry and experience across WeTransfer, SwissTransfer, Smash, Wormhole, Proton, Tresorit, Bitwarden, the one-time secret tools and the new agent tools

# Where Send fits: file sizes, encryption, storage, expiry and experience across WeTransfer, SwissTransfer, Smash, Wormhole, Proton, Tresorit, Bitwarden, the one-time secret tools and the new agent tools

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-19 · [article v1.4.0, 6 versions](versions/where-send-fits.md) · [newsroom v0.15.2](https://newsroom.sgit.ai/admin/versions.html) · sendfile-sharingsecret-sharingcompetitive-analysiswetransferswisstransferwormholeprotonbitwardenend-to-end-encryptionagentsarticle

***Abstract:** Before we relaunch send.sgit.ai, I wanted to see where it fits: what the others offer on file size, encryption, storage and experience, and where there is room for something different. This is that map, from each service's own pages, read on 19 December 2026, starting with what we already have: SG/Send, live at send.sgraph.ai since February, already sends many files and whole folders, up to 10 GB, with a gallery, a folder view and secrets, and keeps files in vaults. What it does not do yet is keep the ciphertext off our servers. On size, the free tiers range from 2 GB (Dropbox Transfer on a Basic account) to 50 GB (SwissTransfer), and links last from a day to 30 days. On encryption, the large transfer services describe encryption in transit and at rest, which they hold the keys for; SwissTransfer says plainly that it is not end-to-end. Wormhole, Proton Drive, Tresorit Send, Internxt and Bitwarden Send are end-to-end encrypted, and so are the one-time secret tools Yopass, PrivateBin, 1Password's item sharing and Doppler Share; OneTimeSecret encrypts on its server. A new group of tools exists for agents, with MCP servers for passing a secret to or from an AI assistant. What none of them does is store the encrypted file in the sender's own cloud account. That is the gap I think the new send.sgit.ai can take: end-to-end encryption in the browser, storage in your own Google Drive, no server of ours, and a page of instructions for agents. Two lessons from the market come with it: Firefox Send was closed after malware abuse, and WeTransfer reverted a terms change about machine learning after a public reaction.*

**How it should feel to use.** [Send it to somebody](send-it-to-somebody.md) has the design that I would choose, and a working prototype.

## In short

- **What we have today.** SG/Send sends many files and whole folders, up to 10 GB, with folder and gallery views, secrets and vaults.
- **Sizes.** Free tiers run from 2 GB to 50 GB per transfer; links last from a day to 30 days.
- **Encryption splits the market.** The big transfer services hold the keys; a smaller group is end-to-end encrypted.
- **Storage does not.** Every service here stores the file on its own servers.
- **Secrets are a separate market.** One-time links for passwords and keys, many end-to-end encrypted, some paid.
- **Agents are a new one.** Several tools now offer MCP servers for passing secrets to and from assistants.
- **The gap.** End-to-end encrypted, stored in your own account, with no server of ours.
- **Two lessons.** Firefox Send closed after malware abuse; WeTransfer reverted an AI clause after a reaction.
A small boat with one crate leaves the user's own jetty while container ships queue. Made with Nano Banana 3.

## What we compared

For the relaunch described in [Send, with no server of ours](send-with-no-server-of-ours.md), I wanted a competitive analysis: how the others compare on file sizes, on documents and on the experience of sending and opening. We read each service's own pages on 19 December 2026 and noted five things: the free size limit, how long a link lasts, whether the service describes end-to-end encryption, where the file is stored, and what it costs to send. Paid prices change often and several pages showed them only after a click, so we give prices only where the page stated them.

## What SGit Send already does

Before comparing, I would like to be clear about what we already have, because the relaunch builds on it rather than starting again. SG/Send went live at send.sgraph.ai in February 2026, and its development version at dev.send.sgraph.ai shows where it has got to. It is a lot more than a one-file service.

SG/Send today: folders and 10 GB files, three ways to open, secrets, vaults; the ciphertext is on our servers.

**Sending.**

- **Many files and whole folders.** Drop a folder and the browser reads the whole tree and packs it into one zip before encrypting, with a choice of compression and whether to keep empty or hidden folders.
- **Large files.** Up to 5 MB goes up in one request. Above that the browser uploads the encrypted file in parts, five at a time, straight to storage, up to 10 GB per transfer in the interface.
- **Encrypted in the browser.** AES-256-GCM, with the file name and details inside the ciphertext. The key never leaves the device.
- **Three ways to share.** A short token the recipient types on the site, with the key sent separately; one link with the key in it; or the link and the key through two different channels.
- **Secrets as well as files.** The newer share page has a secret tab: a piece of text with a limit on views and an expiry of an hour, a day, a week or none, and a link to destroy it.

**Opening.**

- **Three ways to see what was sent.** A folder view with inline preview, a gallery with thumbnails, or a plain download. The sender chooses; for folders the folder view is the default.
- **No account and no cookies.** The recipient opens a link or types a token; there are no cookies and no tracking.
- **Seventeen locales** in the v0.3 interface.

**Keeping.**

- **Vaults.** vault.sgraph.ai opens a vault in the browser: many files, versioned, editable, with HTML apps that run inside the vault and an AI chat beside it. sgit clones the same vault from the command line.
- **Your own copy.** The code is open source under Apache 2.0, and the service runs as a container image as well as on AWS Lambda.

So the comparison below is not starting from zero. On size, folders, the ways to open and encryption, SG/Send already sits with the end-to-end services. Where it is like all of them is storage: today the ciphertext sits on servers we run, and sending needs an access token during the beta. That is the part the relaunch changes. send.sgit.ai, the newer front end on the same server and link format, does not carry folders, large uploads, the gallery, secrets or the locales yet; its own page lists them as proposed.

## File sizes and expiry

Per-transfer limits from each service's own page; SG/Send's 10 GB needs a beta access token.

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
- **SG/Send today.** Up to 10 GB per transfer, files or whole folders, with a beta access token.
- **send.sgit.ai today.** One-off transfers under 4 MB, and larger ones in a vault.

The new send.sgit.ai has no limit of its own. The file sits in the sender's Google Drive, so the limits are Google's: files "Up to 5 TB", and up to 15 GB of free storage per Google account. The link lasts until the sender deletes the file or the app's expiry removes it.

## Encryption and storage

Who stores the file, and who can read it: SG/Send today sits with the end-to-end services.

The services fall into two groups on encryption, and one group on storage.

- **They hold the keys.** WeTransfer describes files "encrypted in transit and at rest", which protects against theft from the disk, not against the service itself. SwissTransfer is direct: "Il ne s'agit pas d'un chiffrement de bout en bout" (it is not end-to-end encryption). TransferNow describes AES-256 at rest.
- **End-to-end.** Wormhole uses 128-bit AES with the key after the # in the link, and promises "No ads. No trackers." Tresorit says "Tresorit does not hold the encryption keys". Proton Drive, Internxt and Bitwarden Send describe end-to-end encryption.
- **Storage.** Every one of them stores the file, or the ciphertext, on servers it runs, and so does SG/Send today. Dropbox Transfer and a Google Drive share use the sender's own account, but neither encrypts the file so that the provider cannot read it.

That is the corner I would like the new send.sgit.ai to sit in: encrypted in the browser, so the provider cannot read it, and stored in the sender's own account, so we do not hold it.

## Secrets: the one-time link market

Passwords, API keys and recovery codes have their own tools, built around a link that works once and then expires.

- **Bitwarden Send.** "text up to 1,000 encrypted characters or files up to 500 MB", end-to-end encrypted; file sends need Premium.
- **1Password item sharing.** End-to-end encrypted, with links that last from an hour to 30 days, or one view.
- **Yopass.** Encrypted in the browser with OpenPGP; the key "never reaches the server". One hour, one day or one week.
- **PrivateBin.** Zero-knowledge pastes. Its own README notes that a user has to trust the server's administrator not to change the code, which is the [threat model](a-threat-model-for-send.md) for every service on this list, ours included.
- **Doppler Share.** "100% Free", with client-side encryption.
- **OneTimeSecret.** It says: "we encrypt your secret on our servers using the passphrase". That is not end-to-end. Its paid plans are €35 and €125 a month.
- **Password Pusher.** Open source, with a free tier and paid plans.

## Agents: a new market

Tools that pass secrets to or from AI agents, and what send.sgit.ai would add: storage in the user's account.

A few tools now exist for one job: getting a secret to or from an AI assistant without pasting it into the chat.

- **Volta Notes** describes itself as "Secure Secret Sharing for AI Agents", with notes end-to-end encrypted and an MCP server that gives the agent two tools.
- **passwd.page** says the "key never leaves your device" and offers an MCP server, with files up to 1 MB.
- **CredenShare** and **Shhhs** offer encrypted, expiring links with pages for agents.

This is where my idea for SGit Send fits. I would like an agent to be able to go to send.sgit.ai, read the instructions, create a public key, and off it goes. An agent that can read a page and run Web Crypto can make a key pair, publish the public key, and receive a secret sealed to it. The difference from the tools above is the same as for files: the sealed message sits in the user's own storage, not on our server.

## The experience

The experience gap is smaller than the encryption gap.

- **Folders and how they open.** SG/Send already lets the sender choose how a folder arrives: browsable with previews, as a gallery, or as one zip.
- **No account to send.** WeTransfer, Smash, SwissTransfer and Wormhole let anyone send without signing up. The new send.sgit.ai asks for a Google sign-in, which is one step more, and also the step that limits abuse.
- **No account to open.** All of them, and send.sgit.ai, let the recipient open without an account.
- **Links with the key in them.** Wormhole and Yopass already put the key after the #, so a recipient sees the same shape of link.
- **Pricing.** The transfer services charge by subscription. send.sgit.ai proposes a meter on the page, with opening free, as described in the [first article](send-with-no-server-of-ours.md#model).

## Two lessons from the market

**Firefox Send.** Mozilla's encrypted file service was suspended in July 2020 and closed in September. Mozilla wrote that "some abusive users were beginning to use Send to ship malware", and that "we made the decision not to relaunch". Wikipedia's summary of the coverage points to "the absence of any form of authentication and the lack of abuse reporting mechanisms". A Google sign-in and a report link answer both; the threat model takes this further.

**WeTransfer's terms.** In July 2025 a clause in WeTransfer's new terms mentioned machine learning, and users objected. WeTransfer removed it; a spokesperson told The Register: "In retrospect, we would have excluded the mention of machine learning entirely". A service that never sees the plaintext cannot be asked that question.

## The market size, with a caveat

Mordor Intelligence puts managed file transfer at "USD 2.19 billion" in 2025, growing to USD 4.02 billion by 2031. That is enterprise software for moving files between companies, not consumer sharing, and it is the only published figure in the area that we found. The company-to-company service in the first article is the part that sits in that market.

## What this does not claim

- **From their pages.** Limits, prices and claims are as each service describes them on 19 December 2026; we did not test them.
- **Not a ranking.** The services solve different problems, and several do things the new send.sgit.ai will not, such as peer-to-peer transfer.
- **send.sgit.ai is beta.** The new design is in progress; its limits are Google's and its prices are not set.
- **End-to-end is a claim.** Each service's own description; the browser code can change, which the threat model covers.

## Sources

- Transfer services: [WeTransfer plans](https://wetransfer.com/resources/free-file-transfer/creators), [WeTransfer limits](https://wetransfer.com/help-center/subscriptions/plan-limits), [WeTransfer security](https://wetransfer.com/help-center/security-privacy/how-do-we-protect-your-files), [SwissTransfer](https://www.swisstransfer.com/en-gb), [Smash](https://fromsmash.com/pricing), [TransferNow](https://www.transfernow.net/en), [Wormhole](https://wormhole.app/), [Wormhole FAQ](https://wormhole.app/faq), [Wormhole security](https://wormhole.app/security), [Tresorit Send](https://tresorit.com/blog/send-large-files-securely-with-tresorit-send), [Internxt](https://internxt.com/secure-file-transfer), [Dropbox Transfer](https://help.dropbox.com/share/dropbox-transfer), [Proton Drive](https://proton.me/drive/pricing), [Proton large files](https://proton.me/drive/file-sharing/send-large-files), [send instances](https://github.com/timvisee/send-instances), [Google Drive limits](https://support.google.com/drive/answer/37603)
- Secrets: [Bitwarden Send](https://bitwarden.com/help/about-send/), [1Password](https://blog.1password.com/psst-item-sharing/), [Yopass](https://yopass.se/), [PrivateBin](https://github.com/PrivateBin/PrivateBin), [Doppler Share](https://share.doppler.com/), [OneTimeSecret](https://onetimesecret.com/en/about), [OneTimeSecret pricing](https://onetimesecret.com/en/pricing), [Password Pusher](https://pwpush.com/pricing)
- Agents: [Volta Notes](https://voltanotes.com/agents/), [passwd.page](https://passwd.page/), [CredenShare](https://credenshare.io/solutions/ai-agents), [Shhhs](https://shhhs.net/)
- Lessons: [Mozilla, 2020](https://blog.mozilla.org/blog/2020/09/17/update-on-firefox-send-and-firefox-notes/), [Wikipedia](https://en.wikipedia.org/wiki/Firefox_Send), [The Register](https://www.theregister.com/2025/07/18/llm_products_terms_of_service/)
- Market: [Mordor Intelligence](https://www.mordorintelligence.com/industry-reports/managed-file-transfer-market)
- send.sgit.ai: [home](https://send.sgit.ai/), [reality](https://send.sgit.ai/about/reality/), [from send.sgraph.ai](https://send.sgit.ai/learn/from-sgraph/)
- SG/Send: [live service](https://send.sgraph.ai/en-gb/), [development version](https://dev.send.sgraph.ai/en-gb/) and its [upload constants](https://dev.send.sgraph.ai/_common/js/components/send-upload/upload-constants.js), [vault browser](https://vault.sgraph.ai/en-gb/), [reality file](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/dev/team/roles/librarian/reality/index.md), read on 20 December 2026

## Threads

Startups & strategyNews & evidence[This article as a graph →](graphs.md#where-send-fits)

### Builds on

- [Send it to somebody: which design of send.sgit.ai I would choose, why it does not connect yet, and a working prototype with the other person in it](send-it-to-somebody.md) We compete on usability, and every page of SGit Send shows one person. A prototype with both, where one answer connects them.
- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.
- [A threat model for Send: when there is no server and no data of ours, the thing to protect is the code the browser runs, plus the token, the key in the link, the abuse problem and a few encrypted statistics](a-threat-model-for-send.md) With no server and no data of ours, the risks move to the code the browser runs, the token in the page, the key in the link and abuse.

### Continued by

- [Seven circles and one picture: where SGit Send sits now, who is good at each part, and what we already shipped](seven-circles-and-one-picture.md) Send, keys, origin, approve, explains itself, agents, open: a map of seven areas, who is good at each one, and the part that we have in all of them.
- [Send it to somebody: which design of send.sgit.ai I would choose, why it does not connect yet, and a working prototype with the other person in it](send-it-to-somebody.md) We compete on usability, and every page of SGit Send shows one person. A prototype with both, where one answer connects them.
- [Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know](move-the-qr-code-not-the-key.md) Take the key out of the # in SGit Send's links: give people the site and a QR code, sealed to their public key, as pki.sgit.ai already does.
- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 713 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=713)

**Posting this article on LinkedIn?** The cover is [where-send-fits.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/where-send-fits.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (133 of 150 characters): Where Send fits: file sizes, encryption and storage across WeTransfer, SwissTransfer, Wormhole, Proton, Bitwarden and the agent tools

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/where-send-fits.html)*
