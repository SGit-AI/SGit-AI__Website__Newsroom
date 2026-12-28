---
title: Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend
date: 2026-12-19
author: Dinis Cruz
author_url: /about/index.html
summary: We are about to relaunch send.sgit.ai, and the refactor changes what it is. Today it uploads encrypted files to a server, with access tokens issued by hand. The new version has no infrastructure of ours at all. The pages are static. You sign in with Google; your browser encrypts the file or the secret; it is stored in your own Google Drive, in a folder only the app can see or in files the app created; and Drive shares the link. The data never touches us, we have no backend and no database, and scaling means serving static pages. We already do this on My Knee Score, with Google's two narrow Drive permissions. On that pattern we can offer six services: send a file, share a secret, message a person, agent to agent, a drop box, and company to company, with public keys where they add something. The business model is the newsroom's: a meter on the page, each use a few pence, opening always free, and a top-up when it feels fair. Simplicity is the priority, because what we need now is usage, so this does not require sgit, which stays for many files and versions. And because agents read instructions, every service gets a page written for them, so that an assistant asked how to send a file or a secret safely can recommend us. This is the first of four articles; the others map the storage providers we could connect, the competition, and the threat model.
version: v0.14.370
license: https://creativecommons.org/licenses/by/4.0/
tags: send, file-sharing, secret-sharing, pki, static-sites, sovereign-web, google-drive, oauth, business-model, usage-based-pricing, agents, article
status: published
---

## In short {#in-short}

- **No server of ours.** Static pages, your browser and your own Google account. The data never touches us.
- **Already working.** My Knee Score stores encrypted data in the person's Drive with two narrow permissions.
- **Six services on one pattern.** Send a file, share a secret, message a person, agent to agent, a drop box, company to company.
- **Public keys where they help.** Seal to a person or an agent's key, so only they can open it.
- **Charged per use.** A meter on the page, a few pence a use, opening free, top up when it feels fair.
- **Plain first.** No sgit needed. The priority is usage and users.
- **Written for agents too.** Every service gets instructions an agent can follow, so assistants can recommend us.
- **First of four.** Then: storage providers, the competition, and the threat model.

!shot sn-n-cabinet.webp | images/ | A sealed envelope leaves the sender's own cloud cabinet; the shop hands out instructions. Made with Nano Banana 3. | figure

## What send.sgit.ai is today {#today}

send.sgit.ai went live in October. Its own pages describe it: "The file is encrypted here, in your browser, with its name inside the ciphertext. The server gets bytes it cannot read." It works, and it has a server. Uploads go to an API we run. Sending needs an access token, which during the beta is issued by hand. One-off transfers are under 4 MB; larger ones go into a vault.

That is a good start for a security product and a poor start for usage. Every new sender needs us before they can send anything.

## The refactor: no infrastructure of ours {#refactor}

The new version takes us out of the path.

!shot sn-arch.webp | images/ | Your browser encrypts, your Google account stores and shares, a static host serves pages; we see one encrypted stat. | 1600 | figure

- **The pages are static.** They can be served from GitHub Pages, a CDN, a Docker container or your own AWS account. Nothing on them is specific to us.
- **You sign in with Google.** That gives the browser a login and permission to use two narrow parts of your Drive.
- **Your browser encrypts.** The file, or the secret, is encrypted before it leaves the device.
- **Your Drive stores it.** Keys and settings go in the app's own hidden folder; encrypted files go in files the app created. The app cannot see the rest of your Drive.
- **Drive shares it.** With anyone who has the link, or with one person. The decryption key travels after the # in the link, which browsers do not send to servers.
- **We see one thing.** A small usage stat, the country and the page, encrypted to us. No cookies, no tracking, no accounts of ours.

That is the part of this design I keep coming back to. We have no backend and we have no data; the data never even touches us.

## We already do this {#knee}

This is not a new idea for us. [Google as the data store](/articles/google-as-the-data-store.html) describes the pattern on My Knee Score: Google sign-in, the app's hidden folder for keys and settings, and a file the app creates for the answers. It asks for `drive.appdata` and `drive.file`, two Drive scopes Google treats as non-sensitive, and [what My Knee Score can see](/articles/what-my-knee-score-can-see-in-your-google-account.html) explains, for people who are not technical, why that is all it can reach.

send.sgit.ai uses the same two scopes. A file you send is a file the app created; a key you keep is in the app's folder. Sharing is Drive's own sharing.

## Six services on one pattern {#services}

!shot sn-services.webp | images/ | Six services on one pattern: encrypt in the browser, store in the user's account, share a link. | 1600 | figure

- **Send a file.** Drop it, it is encrypted, stored in your Drive, and you get a link with the key in it, or a link and a key sent separately.
- **Share a secret.** A password, an API key, a recovery code. Sealed, opened once, then gone from your Drive.
- **Message a person.** Sealed to their public key, so only they can open it, whatever channel carries the link.
- **Agent to agent.** Two agents that need to share a secret go to send.sgit.ai, read the instructions, make a key pair each, and exchange.
- **A drop box.** Publish your public key; anyone can send you a file sealed to it, and only you can read it.
- **Company to company.** Each side keeps its own storage and its own keys; nothing sits on a third party's server in between.

These overlap with what [Sealed, on send.sgit.ai](/articles/sealed-on-send.html) proposed for secrets: each browser makes a key pair, keeps the private half where script cannot copy it out, and publishes the public half as a QR code or on [pki.sgit.ai](https://pki.sgit.ai/). What changes is where the ciphertext lives: in the sender's Drive, not on our server.

## Public keys, where they add something {#pki}

For a file shared by link, the basic flow needs no keys to manage: the key is in the link. Public keys matter when the link might travel through a place you do not trust, or when you want to send to someone who is not there.

- **Seal to a person.** Their public key, from a QR code or pki.sgit.ai, means the link is useless to anyone else.
- **Seal to an agent.** An agent publishes a key; another agent, or a person, seals to it. This is how our own agents already pass secrets.
- **Sign what you send.** The recipient can check it came from your key.

The aim is to make this ordinary. A person should be able to send a sealed file as easily as an open one.

!shot sn-n-agents.webp | images/ | Two small robots hand over a locked box, with a public padlock pinned on the board behind. Made with Nano Banana 3. | figure

## Written for agents {#agents}

Agents read instructions, and more and more people ask an assistant how to do things. If someone asks Claude or ChatGPT how to send a file or a secret safely, we want the answer to include send.sgit.ai, with steps the assistant can follow.

- **A page per task.** Send a file, share a secret, make a key, open a sealed message: each with steps an agent can follow, in plain text and markdown.
- **A page per agent.** Claude, ChatGPT, Gemini and others differ in what they can run; instructions per agent keep each one accurate.
- **llms.txt.** send.sgit.ai already publishes one, and a markdown twin of every page.
- **Kept current.** Instructions that drift are worse than none, so synthetic users, as in [synthetic users are QA](/articles/synthetic-users-are-qa.html), walk them on every release.

Traffic from agents is traffic. Agents that use the service, and recommend it, are how a small team gets usage.

## Charged per use, after the value {#model}

!shot sn-meter.webp | images/ | Sign in, start with credit, pay a few pence a use, opening always free, top up when it feels fair. | 1600 | figure

The business model is the one this newsroom already runs, described in [paying after the value](/articles/paying-after-the-value.html) and [the top-up came after the value](/articles/the-top-up-came-after-the-value.html).

- **A meter on the page.** Each send or seal adds a few pence; the balance and its history are shown in the browser.
- **Opening is free.** The recipient did not choose us and never pays or signs up.
- **Nothing is blocked.** When the balance runs low, the page asks; a top-up is a payment on Stripe's own page.
- **Google sign-in as the limit.** A free start is tied to a real Google account, which makes it harder to abuse than an anonymous form. Google itself polices bulk and fake accounts.
- **Our costs are low.** We serve static pages. We pay for no storage and no file bandwidth, because Google stores and serves the files, within the user's own quota.

That last point changes the economics. File-transfer services generally pay for storage and bandwidth for every user, including the free ones. Here, the price is about the value of the service, not the cost of the infrastructure.

## Send first, sgit later {#sgit}

!shot sn-sgit.webp | images/ | The new Send is one plain flow for usage; sgit stays for many files, versions and teams. | 1600 | figure

This version deliberately leaves sgit out. sgit is powerful for many files, versions and teams, and it brings vault keys, read keys and a command line. That is a lot to ask of someone who wants to send one file. What we need now is usage and users, so Send has one flow: sign in, drop, share.

sgit is still there for the jobs that need it, and a person who outgrows Send can move to it.

## The series {#series}

This is the first of four articles on the relaunch.

- **[Storage you sign in with](/articles/storage-you-sign-in-with.html).** Which other providers let a browser app sign in, store and share a file with no server of ours.
- **[Where Send fits](/articles/where-send-fits.html).** A competitive analysis: file sizes, encryption, price and experience.
- **[A threat model for Send](/articles/a-threat-model-for-send.html).** Security and privacy, when the only thing to protect is the code.

## What this does not claim {#limits}

- **This is a design.** The relaunch is in progress; the reality page on send.sgit.ai will say what is shipped.
- **Every service is beta.** Prices are not set; the pence above are the newsroom's pattern, not a price list.
- **Google is a dependency.** The data is the user's, but Google's limits, outages and policies apply. Other providers are the subject of the next article.
- **No tracking does not mean no data.** We collect a country and a page, encrypted.

## Sources {#sources}

- send.sgit.ai: [home](https://send.sgit.ai/), [the commercial model](https://send.sgit.ai/use/pricing/), [for agents](https://send.sgit.ai/use/agents/), [reality](https://send.sgit.ai/about/reality/), read on 19 December 2026
- Our earlier articles: [Google as the data store](/articles/google-as-the-data-store.html), [what My Knee Score can see](/articles/what-my-knee-score-can-see-in-your-google-account.html), [Sealed, on send.sgit.ai](/articles/sealed-on-send.html), [paying after the value](/articles/paying-after-the-value.html), [the top-up came after the value](/articles/the-top-up-came-after-the-value.html), [synthetic users are QA](/articles/synthetic-users-are-qa.html), [sending three gigabytes](/articles/sending-three-gigabytes.html)
- Google: [app data folder](https://developers.google.com/workspace/drive/api/guides/appdata), [Drive scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)
