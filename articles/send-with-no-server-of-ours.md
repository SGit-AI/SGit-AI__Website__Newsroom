# Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend, sgit.ai

> We are about to relaunch send.sgit.ai, and the refactor changes what it is. Today it uploads encrypted files to a server, with access tokens issued by hand. The new version has no infrastructure of ours at all. The pages are static. You sign in with Google; your browser encrypts the file or the secret; it is stored in your own Google Drive, in a folder only the app can see or in files the app created; and Drive shares the link. The data never touches us, we have no backend and no database, and scaling means serving static pages. We already do this on My Knee Score, with Google's two narrow Drive permissions. On that pattern we can offer six services: send a file, share a secret, message a person, agent to agent, a drop box, and company to company, with public keys where they add something. The business model is the newsroom's: a meter on the page, each use a few pence, opening always free, and a top-up when it feels fair. Simplicity is the priority, because what we need now is usage, so this does not require sgit, which stays for many files and versions. And because agents read instructions, every service gets a page written for them, so that an assistant asked how to send a file or a secret safely can recommend us. This is the first of four articles; the others map the storage providers we could connect, the competition, and the threat model.

*Source: <https://newsroom.sgit.ai/articles/send-with-no-server-of-ours.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend

# Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-19 · [article v1.1.0, 2 versions](versions/send-with-no-server-of-ours.md) · [newsroom v0.14.370](https://newsroom.sgit.ai/admin/versions.html) · sendfile-sharingsecret-sharingpkistatic-sitessovereign-webgoogle-driveoauthbusiness-modelusage-based-pricingagentsarticle

***Abstract:** We are about to relaunch send.sgit.ai, and the refactor changes what it is. Today it uploads encrypted files to a server, with access tokens issued by hand. The new version has no infrastructure of ours at all. The pages are static. You sign in with Google; your browser encrypts the file or the secret; it is stored in your own Google Drive, in a folder only the app can see or in files the app created; and Drive shares the link. The data never touches us, we have no backend and no database, and scaling means serving static pages. We already do this on My Knee Score, with Google's two narrow Drive permissions. On that pattern we can offer six services: send a file, share a secret, message a person, agent to agent, a drop box, and company to company, with public keys where they add something. The business model is the newsroom's: a meter on the page, each use a few pence, opening always free, and a top-up when it feels fair. Simplicity is the priority, because what we need now is usage, so this does not require sgit, which stays for many files and versions. And because agents read instructions, every service gets a page written for them, so that an assistant asked how to send a file or a secret safely can recommend us. This is the first of four articles; the others map the storage providers we could connect, the competition, and the threat model.*

## In short

- **No server of ours.** Static pages, your browser and your own Google account. The data never touches us.
- **Already working.** My Knee Score stores encrypted data in the person's Drive with two narrow permissions.
- **Six services on one pattern.** Send a file, share a secret, message a person, agent to agent, a drop box, company to company.
- **Public keys where they help.** Seal to a person or an agent's key, so only they can open it.
- **Charged per use.** A meter on the page, a few pence a use, opening free, top up when it feels fair.
- **Plain first.** No sgit needed. The priority is usage and users.
- **Written for agents too.** Every service gets instructions an agent can follow, so assistants can recommend us.
- **First of four.** Then: storage providers, the competition, and the threat model.
A sealed envelope leaves the sender's own cloud cabinet; the shop hands out instructions. Made with Nano Banana 3.

## What send.sgit.ai is today

send.sgit.ai went live in October. Its own pages describe it: "The file is encrypted here, in your browser, with its name inside the ciphertext. The server gets bytes it cannot read." It works, and it has a server. Uploads go to an API we run. Sending needs an access token, which during the beta is issued by hand. One-off transfers are under 4 MB; larger ones go into a vault.

That is a good start for a security product and a poor start for usage. Every new sender needs us before they can send anything.

## The refactor: no infrastructure of ours

The new version takes us out of the path.

Your browser encrypts, your Google account stores and shares, a static host serves pages; we see one encrypted stat.

- **The pages are static.** They can be served from GitHub Pages, a CDN, a Docker container or your own AWS account. Nothing on them is specific to us.
- **You sign in with Google.** That gives the browser a login and permission to use two narrow parts of your Drive.
- **Your browser encrypts.** The file, or the secret, is encrypted before it leaves the device.
- **Your Drive stores it.** Keys and settings go in the app's own hidden folder; encrypted files go in files the app created. The app cannot see the rest of your Drive.
- **Drive shares it.** With anyone who has the link, or with one person. The decryption key travels after the # in the link, which browsers do not send to servers.
- **We see one thing.** A small usage stat, the country and the page, encrypted to us. No cookies, no tracking, no accounts of ours.

That is the part of this design I keep coming back to. We have no backend and we have no data; the data never even touches us.

## We already do this

This is not a new idea for us. [Google as the data store](google-as-the-data-store.md) describes the pattern on My Knee Score: Google sign-in, the app's hidden folder for keys and settings, and a file the app creates for the answers. It asks for `drive.appdata` and `drive.file`, two Drive scopes Google treats as non-sensitive, and [what My Knee Score can see](what-my-knee-score-can-see-in-your-google-account.md) explains, for people who are not technical, why that is all it can reach.

send.sgit.ai uses the same two scopes. A file you send is a file the app created; a key you keep is in the app's folder. Sharing is Drive's own sharing.

## Six services on one pattern

Six services on one pattern: encrypt in the browser, store in the user's account, share a link.

- **Send a file.** Drop it, it is encrypted, stored in your Drive, and you get a link with the key in it, or a link and a key sent separately.
- **Share a secret.** A password, an API key, a recovery code. Sealed, opened once, then gone from your Drive.
- **Message a person.** Sealed to their public key, so only they can open it, whatever channel carries the link.
- **Agent to agent.** Two agents that need to share a secret go to send.sgit.ai, read the instructions, make a key pair each, and exchange.
- **A drop box.** Publish your public key; anyone can send you a file sealed to it, and only you can read it.
- **Company to company.** Each side keeps its own storage and its own keys; nothing sits on a third party's server in between.

These overlap with what [Sealed, on send.sgit.ai](sealed-on-send.md) proposed for secrets: each browser makes a key pair, keeps the private half where script cannot copy it out, and publishes the public half as a QR code or on [pki.sgit.ai](https://pki.sgit.ai/). What changes is where the ciphertext lives: in the sender's Drive, not on our server.

## Public keys, where they add something

For a file shared by link, the basic flow needs no keys to manage: the key is in the link. Public keys matter when the link might travel through a place you do not trust, or when you want to send to someone who is not there.

- **Seal to a person.** Their public key, from a QR code or pki.sgit.ai, means the link is useless to anyone else.
- **Seal to an agent.** An agent publishes a key; another agent, or a person, seals to it. This is how our own agents already pass secrets.
- **Sign what you send.** The recipient can check it came from your key.

The aim is to make this ordinary. A person should be able to send a sealed file as easily as an open one.

Two small robots hand over a locked box, with a public padlock pinned on the board behind. Made with Nano Banana 3.

## Written for agents

Agents read instructions, and more and more people ask an assistant how to do things. If someone asks Claude or ChatGPT how to send a file or a secret safely, we want the answer to include send.sgit.ai, with steps the assistant can follow.

- **A page per task.** Send a file, share a secret, make a key, open a sealed message: each with steps an agent can follow, in plain text and markdown.
- **A page per agent.** Claude, ChatGPT, Gemini and others differ in what they can run; instructions per agent keep each one accurate.
- **llms.txt.** send.sgit.ai already publishes one, and a markdown twin of every page.
- **Kept current.** Instructions that drift are worse than none, so synthetic users, as in [synthetic users are QA](synthetic-users-are-qa.md), walk them on every release.

Traffic from agents is traffic. Agents that use the service, and recommend it, are how a small team gets usage.

## Charged per use, after the value

Sign in, start with credit, pay a few pence a use, opening always free, top up when it feels fair.

The business model is the one this newsroom already runs, described in [paying after the value](paying-after-the-value.md) and [the top-up came after the value](the-top-up-came-after-the-value.md).

- **A meter on the page.** Each send or seal adds a few pence; the balance and its history are shown in the browser.
- **Opening is free.** The recipient did not choose us and never pays or signs up.
- **Nothing is blocked.** When the balance runs low, the page asks; a top-up is a payment on Stripe's own page.
- **Google sign-in as the limit.** A free start is tied to a real Google account, which makes it harder to abuse than an anonymous form. Google itself polices bulk and fake accounts.
- **Our costs are low.** We serve static pages. We pay for no storage and no file bandwidth, because Google stores and serves the files, within the user's own quota.

That last point changes the economics. File-transfer services generally pay for storage and bandwidth for every user, including the free ones. Here, the price is about the value of the service, not the cost of the infrastructure.

## Send first, sgit later

The new Send is one plain flow for usage; sgit stays for many files, versions and teams.

This version deliberately leaves sgit out. sgit is powerful for many files, versions and teams, and it brings vault keys, read keys and a command line. That is a lot to ask of someone who wants to send one file. What we need now is usage and users, so Send has one flow: sign in, drop, share.

sgit is still there for the jobs that need it, and a person who outgrows Send can move to it.

## The series

This is the first of four articles on the relaunch.

- **[Storage you sign in with](storage-you-sign-in-with.md).** Which other providers let a browser app sign in, store and share a file with no server of ours.
- **[Where Send fits](where-send-fits.md).** A competitive analysis: file sizes, encryption, price and experience.
- **[A threat model for Send](a-threat-model-for-send.md).** Security and privacy, when the only thing to protect is the code.

## What this does not claim

- **This is a design.** The relaunch is in progress; the reality page on send.sgit.ai will say what is shipped.
- **Every service is beta.** Prices are not set; the pence above are the newsroom's pattern, not a price list.
- **Google is a dependency.** The data is the user's, but Google's limits, outages and policies apply. Other providers are the subject of the next article.
- **No tracking does not mean no data.** We collect a country and a page, encrypted.

## Sources

- send.sgit.ai: [home](https://send.sgit.ai/), [the commercial model](https://send.sgit.ai/use/pricing/), [for agents](https://send.sgit.ai/use/agents/), [reality](https://send.sgit.ai/about/reality/), read on 19 December 2026
- Our earlier articles: [Google as the data store](google-as-the-data-store.md), [what My Knee Score can see](what-my-knee-score-can-see-in-your-google-account.md), [Sealed, on send.sgit.ai](sealed-on-send.md), [paying after the value](paying-after-the-value.md), [the top-up came after the value](the-top-up-came-after-the-value.md), [synthetic users are QA](synthetic-users-are-qa.md), [sending three gigabytes](sending-three-gigabytes.md)
- Google: [app data folder](https://developers.google.com/workspace/drive/api/guides/appdata), [Drive scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)

## Threads

Startups & strategySite & engineeringAgents & policy[This article as a graph →](graphs.md#send-with-no-server-of-ours)

### Builds on

- [Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now](google-as-the-data-store.md) Google as the data store: sign in with Google, keep data in the person's own Drive, run no backend, and state the limits plainly.
- [What My Knee Score can see in your Google account, and why Google rates it non-sensitive: sign-in, OAuth and two narrow Drive permissions, explained](what-my-knee-score-can-see-in-your-google-account.md) Saving a knee score asks Google for two narrow Drive permissions, both non-sensitive. What they reach, what they cannot, and how to take them back.
- [Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value](sealed-on-send.md) Secrets sealed to a public key in the browser, from static files and no server, priced by what people choose to pay after using it.
- [Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours](synthetic-users-are-qa.md) Synthetic users are QA acting as the user: they catch bugs, replay known ones, check the docs, and each carries a signed key so we know its traffic.
- [Paying after the value: why a balance that can go negative feels different from a subscription, the psychology behind it, and the experiment this newsroom is running](paying-after-the-value.md) Most purchases are bets on future value; a reading balance that can go negative asks for payment when the value is already in view.
- [The top-up came after the value: I read 308 pages on my phone, went 27p below zero, and only then paid £5, which is the whole point of a meter that never blocks](the-top-up-came-after-the-value.md) I read 308 pages on my phone, went 27p below zero with nothing blocked, and only then topped up £5. The payment came after the value.
- [Storage you sign in with: which cloud providers let a browser app log in, store an encrypted file in the user's own account and create a share link, with no server of ours, and what each one allows](storage-you-sign-in-with.md) Google Drive, OneDrive and Dropbox let a web page sign in, store and share with no server of ours; Box, GitHub, pCloud and Nextcloud each have a blocker.
- [Where Send fits: file sizes, encryption, storage, expiry and experience across WeTransfer, SwissTransfer, Smash, Wormhole, Proton, Tresorit, Bitwarden, the one-time secret tools and the new agent tools](where-send-fits.md) Free transfers run from 2 GB to 50 GB, the big services hold the keys, and none stores the file in your own account: the gap the new SGit Send takes.
- [A threat model for Send: when there is no server and no data of ours, the thing to protect is the code the browser runs, plus the token, the key in the link, the abuse problem and a few encrypted statistics](a-threat-model-for-send.md) With no server and no data of ours, the risks move to the code the browser runs, the token in the page, the key in the link and abuse.
- [Sending three gigabytes: how a video I could not send from Black Hat became a large file lab in the SGit Vaults iOS app, twelve proofs of concept in under sixteen hours, and a 634 MB copy made on the phone, encrypted there and opened by an agent](sending-three-gigabytes.md) I could not send a 3 GB video from my phone. In under sixteen hours our agent built twelve POCs, and a 480p copy went encrypted over 5G to an agent.

### Continued by

- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work
- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [Send it to somebody: which design of send.sgit.ai I would choose, why it does not connect yet, and a working prototype with the other person in it](send-it-to-somebody.md) We compete on usability, and every page of SGit Send shows one person. A prototype with both, where one answer connects them.
- [Where Send fits: file sizes, encryption, storage, expiry and experience across WeTransfer, SwissTransfer, Smash, Wormhole, Proton, Tresorit, Bitwarden, the one-time secret tools and the new agent tools](where-send-fits.md) Free transfers run from 2 GB to 50 GB, the big services hold the keys, and none stores the file in your own account: the gap the new SGit Send takes.
- [Storage you sign in with: which cloud providers let a browser app log in, store an encrypted file in the user's own account and create a share link, with no server of ours, and what each one allows](storage-you-sign-in-with.md) Google Drive, OneDrive and Dropbox let a web page sign in, store and share with no server of ours; Box, GitHub, pCloud and Nextcloud each have a blocker.
- [A threat model for Send: when there is no server and no data of ours, the thing to protect is the code the browser runs, plus the token, the key in the link, the abuse problem and a few encrypted statistics](a-threat-model-for-send.md) With no server and no data of ours, the risks move to the code the browser runs, the token in the page, the key in the link and abuse.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 711 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=711)

**Posting this article on LinkedIn?** The cover is [send-with-no-server-of-ours.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/send-with-no-server-of-ours.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (123 of 150 characters): Send, with no server of ours: files and secrets encrypted in your browser, stored in your own Google Drive, charged per use

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/send-with-no-server-of-ours.html)*
