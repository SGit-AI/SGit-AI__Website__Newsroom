# Three doors to the same data: a website, a chat and an app, one record in your own Google Drive, and the QR handshake that lets Claude or ChatGPT in, sgit.ai

> A lot of people think chat will do everything and websites will go away. I don't find that. With the CRM I use three ways into the same data: the website, Claude, and an iOS app, all through the vault. I want the same for my health and padel data, which lives in my own Google Drive. After a game I should be able to tell Claude or ChatGPT how it went, have it write that into my Drive, and see it on the website. The handshake is already built. The agent shows its public key as a QR code, I scan it on the website, check the fingerprint, and the browser wraps my data key to the agent's key and signs the grant. It was reviewed and attested in the health check's API, and it is switched off on the live health site until I decide to turn it on. This memo describes the pattern, what exists, the four gaps between that and the after-game workflow, and the order I would close them in.

*Source: <https://newsroom.sgit.ai/articles/three-doors-to-the-same-data.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Three doors to the same data: a website, a chat and an app, one record in your own Google Drive, and the QR handshake that lets Claude or ChatGPT in

# Three doors to the same data: a website, a chat and an app, one record in your own Google Drive, and the QR handshake that lets Claude or ChatGPT in

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-18 · [article v1.0.0](versions/three-doors-to-the-same-data.md) · [newsroom v0.14.365](https://newsroom.sgit.ai/admin/versions.html) · data-ownershipgoogle-driveagentsclaudechatgptencryptionqr-codessovereign-websiteshealthpadeluxarticle

***Abstract:** A lot of people think chat will do everything and websites will go away. I don't find that. With the CRM I use three ways into the same data: the website, Claude, and an iOS app, all through the vault. I want the same for my health and padel data, which lives in my own Google Drive. After a game I should be able to tell Claude or ChatGPT how it went, have it write that into my Drive, and see it on the website. The handshake is already built. The agent shows its public key as a QR code, I scan it on the website, check the fingerprint, and the browser wraps my data key to the agent's key and signs the grant. It was reviewed and attested in the health check's API, and it is switched off on the live health site until I decide to turn it on. This memo describes the pattern, what exists, the four gaps between that and the after-game workflow, and the order I would close them in.*

## In short

- **Chat will not replace websites.** I use three doors into the same data: the website, an LLM, and an app.
- **The data stays in my own Google Drive,** encrypted, and every door reads the same record.
- **The handshake exists.** The agent shows its public key as a QR code; the website wraps my data key to it and signs the grant.
- **It is built, reviewed and switched off.** It shipped in the health check's API; the live health site keeps it off until I decide.
- **Four gaps remain:** turning it on, Drive's per-app file access, finding the data, and revocation without key rotation.
- **Go to where the user is.** Sometimes that is a page, sometimes a chat after a game, sometimes a phone.
Three doors into one room: a browser, a chat and a phone, one record behind them. Made with Nano Banana 3.

## Different doors for different moments

There is a view that chat will do everything and we will no longer need websites. That is not how I work. In the CRM I have three ways to the same data: the website, Claude, and an iOS app, and all three go through the SGit vault. I wrote about why the CRM needed its own app in [a CRM for us and for our agents](a-crm-for-us-and-our-agents.md). Each door suits a different moment.

- **The website** is where I look at things: a timeline, a chart, a table, a form with the right fields.
- **The chat** is where I talk. After a game of padel I want to say what happened, what worked, what hurt, and have it recorded without opening a form.
- **The app** is what is in my pocket, with the camera and the microphone.

The point is not which door is right. It is that they all open onto the same record, so nothing I say in one is lost to the others. That is a better experience for the user: you go to where they are.

One record in your own Google Drive, three doors: the website, an LLM session and an app.

## What the handshake does

My health data does not sit on our servers. The health sites keep it in the person's own Google Drive: a spreadsheet in My Drive whose answers are encrypted cell by cell, and the key that opens them in the app's own data folder in Drive. Google describes that folder as "a special hidden folder that your app can use to store application-specific data", one that "is only accessible by your app".

So how does Claude or ChatGPT get in? The same way we have been using QR codes for keys since [a secret is a QR code](a-secret-is-a-qr-code.md):

- **1. The agent makes a key.** In its session it generates a key pair and shows the public half as a QR code or a short text, with a fingerprint.
- **2. I scan it on the website.** On a "Give an agent access" page, I scan or paste the key and check that the fingerprint matches what the agent shows.
- **3. The browser wraps my data key to it.** The page wraps the data key to the agent's public key (ECDH P-256, HKDF, AES-GCM), signs the grant with my own key, and adds it to a signed list of grants.
- **4. The agent opens the grant.** It unwraps the data key with its private key and can read and write the encrypted entries in my Drive.

Nothing passes through a server of ours. The agent's private key stays in its session, and my data key travels only wrapped to the key I approved.

The agent shows its key, the person checks the fingerprint, the browser wraps the data key and signs.

## What is already built

I thought we had wired this in, and I was not sure it worked. Checking the code answers both.

- **It is built.** Agent access shipped as phase one in version 0.4 of the health check's API, in a module that turns an agent's public key into a signed grant. Its release note records a code review and an attestation by our security scanning agent.
- **It is switched off on the live site.** The health site's settings never turn it on: its notes say it stays off until I decide, and a test refuses it.
- **The data it would open is there.** The health sites already store check-ins and a separate record of where it hurts, encrypted, in the person's own Drive.

So the honest answer is that it is designed, built and reviewed, and has never been used with my real data. That is the next step.

## Four gaps before the after-game workflow

Here is the workflow I want. I finish a game, open a Claude or ChatGPT session that already holds a grant, and talk: the score, the shot I made for the first time, the elbow that still hurts a bit, the exercise someone recommended. The agent writes it into my Drive. That evening the website shows it on my timeline. Four things stand between that and today.

- **1. Turn it on, for one person first.** Agent access is off by design. The first place to turn it on is my own data, on a site where I am the only user, such as the padel tracker described in [the companion brief](more-you-understand-the-more-you-enjoy.md).
- **2. Drive lets each app see only its own files.** The sites ask Google for the narrow `drive.file` scope, which covers files "that you open with an app or that the user shares with an app". A file written by Claude's or ChatGPT's own Drive connection is not automatically one the website can open, and the reverse can also hold: the Drive connector I use in Claude sessions warns that Drive may refuse changes to a file the connector did not make. The way through is an agreed handover file. Each agent writes its entries into a file of its own, and the website is given that file once, through Google's picker, then reads it on every visit. That is the same idea as [an inbox only your agents can write to](an-inbox-only-your-agents-can-write-to.md).
- **3. The agent has to find the data.** The website keeps its pointers in the hidden app folder, which other apps cannot read. The grant needs to say where the spreadsheet is, or the agent has to find it by its title.
- **4. Revoking does not yet take a key back.** The code is explicit that marking a grant revoked "does not take back a key already given: only rotating the data key does". Rotation is listed as later. Until it exists, a grant should go to a session I trust and keep.
After the game: talk it through, and it lands in the record the website shows. Made with Nano Banana 3.

## The order I would build it in

- **First, my own padel data.** One person, one site, data I am happy to test with. Turn on agent access there.
- **Then the handover file.** One file per agent in my Drive, picked once on the website, and the website merges it into the timeline.
- **Then the two LLMs.** The same grant flow in a Claude session and in a ChatGPT session, each with its own key and its own name in the list of grants, so I can see who wrote what.
- **Then rotation,** so that revoking a grant really closes the door.
- **Then the app,** the third door, reading the same file the way the CRM app reads its vault.

None of this needs a server of ours. That is the property I care about: the data is mine, in my own Drive, and each door is a way in, not a place the data is moved to.

## What this does not claim

- **Agent access has not been used with real data.** It is built and reviewed, and switched off on the live site.
- **The cross-app limits are from Google's documentation and our own connector's notes.** How each LLM's Drive connection behaves with a file another app made has not been tested end to end.
- **ChatGPT and Claude change how their Drive connections work.** What they can read and write should be checked when this is built.
- **The CRM's three doors use the vault, not Google Drive.** The pattern is the same; the storage is different.

## Sources

Checked on 18 December 2026.

- Google, Store application-specific data (the application data folder): [developers.google.com](https://developers.google.com/workspace/drive/api/guides/appdata)
- Google, Choose Google Drive API scopes (`drive.file`): [developers.google.com](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)
- The health site and how it works: [health.sovereignweb.site](https://health.sovereignweb.site/how-it-works/)
- The health check API's agent access module and release note (version 0.4), read in the sites' source on 18 December 2026.
- Earlier articles: [a secret is a QR code](a-secret-is-a-qr-code.md), [a key for every person](a-key-for-every-person.md), [an inbox only your agents can write to](an-inbox-only-your-agents-can-write-to.md), [a CRM for us and for our agents](a-crm-for-us-and-our-agents.md).

## Threads

Vaults & methodSite & engineeringAgents & policy[This article as a graph →](graphs.md#three-doors-to-the-same-data)

### Builds on

- [A CRM for us and for our agents: why the next stage is a CRM of our own, built on vaults with an iOS app, why we will build it by using it first for our own team and our own fleet of agents, how the open-source and agentic CRMs compare, and the two teams it needs, one that builds it and one that uses it](a-crm-for-us-and-our-agents.md) Our next stage is a CRM of our own, on vaults with an iOS app, for us and our agents. Twenty leads the field; agents propose, people send.
- [A secret is a QR code and a link to a public key: the workflow the QR experiment opens, who else already does this, and a format to share](a-secret-is-a-qr-code.md) Send a QR code and a link to a public key: the workflow the QR experiment opens, who already does this, and a format to share.
- [The more you understand, the more you enjoy: why I love padel, why getting better means going back to basics, and a brief for a padel journal of my own](more-you-understand-the-more-you-enjoy.md) Many more shots, good games at every level, and getting better by going back to basics: why padel works, and a brief for a journal I own.
- [An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it](an-inbox-only-your-agents-can-write-to.md) A conductor publishes one append lane per agent, each token sealed to that agent's key: a private channel built from public material.
- [A key for every person: how each person's conductor issues them a key for the team's site, seals what is for them, and how a signed message turns the public web into a channel the agents can trust](a-key-for-every-person.md) How each person's conductor issues them a key for the team's site: sealed to you, signed by you, and a lane the agents can trust.

### Continued by

- [Poppy and Mizal: a debrief on the Personal Agent Protocol that lets your agent find a publisher and sign in with your permission, the company helping newsrooms use it, and where our work fits](poppy-and-mizal.md) Poppy lets your agent find a publisher, sign in on its page and get only the access you choose. A debrief, and six ways our work could fit.
- [The more you understand, the more you enjoy: why I love padel, why getting better means going back to basics, and a brief for a padel journal of my own](more-you-understand-the-more-you-enjoy.md) Many more shots, good games at every level, and getting better by going back to basics: why padel works, and a brief for a journal I own.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 703 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=703)

**Posting this article on LinkedIn?** The cover is [three-doors-to-the-same-data.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/three-doors-to-the-same-data.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (137 of 150 characters): Three doors to the same data: a website, a chat and an app, one record in your own Google Drive, and the QR handshake that lets an LLM in

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/three-doors-to-the-same-data.html)*
