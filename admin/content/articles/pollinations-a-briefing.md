---
title: A briefing on Pollinations: models, storage, agents and a sign-in that works from a page with no server
date: 2026-12-31
author: Dinis Cruz
author_url: /about/index.html
summary: Pollinations is an open source service where a person signs in, sets a budget, and a web page can then use models, storage and agents on that person's account. That is very close to how we want SGit Send to work. This is a map of what it has today, what we tested, a proof of concept with the real sign-in and encrypted storage, how our own agents and their behaviour policies fit there, and what to be careful with.
version: v0.15.32
license: https://creativecommons.org/licenses/by/4.0/
tags: pollinations, sgit-send, oauth, storage, encryption, agents, agent-behaviour-policy, no-server, research, proof-of-concept, article
status: published
---

!shot pnb-hero.webp | images/ | One page, a key with a limit, and what is behind it. Made with Nano Banana 3. | 1600 | figure

## In short {#in-short}

- **It has the pieces that we look for.** A sign-in for static pages, with a budget and an end date, and behind it models, storage, agents and sites.
- **Storage works for us, if we encrypt before.** Files stay for 30 days, and every link is public. So they get encrypted bytes, and the key stays in your link.
- **There is [a proof of concept](https://newsroom.sgit.ai/demos/pollinations/index.html).** Sign in, make something, encrypt it, keep it there, and open it as a friend. It also has a pretend account, to try it for free.
- **Our agents can live there.** From a text, or from a GitHub repo, and the person who calls the agent pays. A behaviour policy fits very well around that.
- **Be careful with some things.** No promise on uptime, new terms from this week, and a key that can't switch itself off.

## What is it? {#what}

[Pollinations](https://pollinations.ai/) describes itself as open source AI for people who make things. The service is run by Myceli.AI OÜ, a company in Tallinn, and [the code is on GitHub](https://github.com/pollinations/pollinations) with an MIT licence. When I looked, its home page said 11,653 successful requests in the last hour.

We missed it in the first version of [the article about OpenRouter](/articles/sign-in-and-bring-your-own-model.html). OpenRouter is one door to many models. Pollinations is that too, and it has more rooms.

!shot pnb-map.webp | images/ | Eight parts. In green, the four that matter for us now. | 1600 | figure

- **1. Models.** Text, pictures, voices, music, video and 3D, with one key. The list had 133 entries for pictures and 335 for text, and many of them need a paid balance. A picture with Z-Image Turbo is $0.004, and 30 seconds of music with Lyria 3 Clip is $0.04.
- **2. Sign-in.** The person approves a page, with a limit. More on this below.
- **3. Storage.** Any kind of file, up to 400 MiB.
- **4. Agents.** Yours, or from other people, called as if they were a model.
- **5. Sites.** Static sites at a name under pollinations.app: five sites, 200 MB, 1,000 files.
- **6. Tools for agents.** 15 MCP servers, from search to ffmpeg. One gives each caller a small private computer, with files that stay.
- **7. Machines.** Linux sandboxes, marked as an early version.
- **8. Money for apps.** An app can add 25% to the price, and keeps that part. It arrives as balance on Pollinations, and not as cash.

## The sign-in and the key {#key}

This is the part that I wanted to see working, because all the rest depends on it.

The page has no server and no secret. It sends the person to Pollinations with a budget and an end date, for example $1 and one day. The person can change both there. Then they come back with a code, and the page changes that code for a key. It is [OAuth 2.1 with PKCE](https://github.com/pollinations/pollinations/blob/main/BRING_YOUR_OWN_POLLEN.md), so somebody who sees the code can't use it.

!shot pnb-poc.webp | images/ | The proof of concept, here with the pretend account. The key panel is on the left. | 1600 | figure

What the page does with the key:

- **1. It stays in memory.** If you reload, it is gone. You can choose to keep it in that tab, and it is never kept for later.
- **2. The code goes away first.** Before any other script runs, the page takes the code out of the address.
- **3. You see what the key can do.** How much is left, what it spent, when it ends, and what it may make.
- **4. It asks for little.** No access to your profile, your other keys or your machines.
- **5. You see each request.** There is a list of all that left the page, and the key is never in it.

And two limits. A key can't end itself, so "forget" in our page only forgets it here, and to end it everywhere you go to [your keys at Pollinations](https://enter.pollinations.ai/keys). And the documentation says that the last request can go over the budget, because the price is known at the end.

## Can we use it as storage? {#storage}

Yes, with one rule: all file links are public. Whoever has the link has the file. So for us it is a place for encrypted bytes, and nothing else.

!shot pnb-store.webp | images/ | Three places where the same encrypted file can wait for your friend. | 1600 | figure

In the proof of concept the file is encrypted in the page, with a new key each time. The name and the type of the file go inside too. Pollinations gets a block of bytes with no name. The key goes in the part of the link after the #, which a browser doesn't send to a server. Your friend opens the link, with no account, and the page there decrypts it.

- **It ends by itself.** After 30 days the file is deleted. If somebody opens it in the second half of that time, it stays for longer. For sending something to a friend, I like that.
- **They still see something.** Your account, the size, the time, and the address of who opens it.
- **It isn't an archive.** There is no guarantee on how long, or that it is there tomorrow. The original stays with you.

So the same sign-in gives the model that makes the song, and the place where the encrypted song waits. This closes the loop of [make something, and send it](/articles/make-something-and-send-it.html) with one account, and that account is yours.

## Our agents, there {#agents}

This is the part with more to explore. There are two kinds. A prompt agent is a text of up to 8,000 characters, a model, and a list of tools. A code agent is one file in a public GitHub repo. Both get a name, and then anybody with the right to see it calls it like a model.

Two details are very good for us:

- **The caller pays.** We make the agent, and the person who uses it pays for the use, inside their own budget. We don't need a server, and we don't have a bill that grows with success.
- **The author chooses checks that the caller can't turn off.** For privacy, secrets, and a few more.

Now put [an Agent Behaviour Policy](/articles/system-prompts-as-behaviour-policies.html) next to it. A policy says what the agent is for, what it may use, and when it has to ask. On Pollinations, some of those lines are held by the platform, and others are only words:

!shot pnb-agents.webp | images/ | Seven lines of a behaviour policy, and what holds each of them. | 1600 | figure

This table is what I would want to see for every agent, on any platform. If a line is held by the platform, you can count on it more than on a sentence in a prompt. If it is only words, you should know that before you give the agent something that matters.

[The licence to operate](/articles/give-your-agents-a-licence.html) fits too. Pollinations records the commit that is running, so a licence can be for one commit. When the author syncs a new one, the licence is not for that one, and somebody has to look again.

And the documentation says that the instructions of a public agent may be found out by the people who use it. For our policies that is fine, because they are written to be read. It also means: never put a secret in there.

The first agents that I want there are the small ones that we already have: one that looks at a list of capabilities and writes the first draft of a behaviour policy, one that explains a policy in plain words, and one that turns a debrief into a picture.

## What to be careful with {#careful}

- **1. It is a third party.** What you write goes to Pollinations and to the maker of the model. The encryption starts after that, when the result is stored or sent.
- **2. The terms are new.** The version that I read is from 25 December, and the privacy page is from the same days. There is no promise that data stays in Europe, and no data processing agreement by default.
- **3. No guarantee on uptime.** So it is one of the doors, next to OpenRouter and Google Drive, and never the only one.
- **4. The name on the sign-in page.** Without registering our app, the page shows our address, and "Unknown app". Registering needs an account, and that is a step for a person.
- **5. The earnings are balance.** 25% sounds good, and it can pay for our own use. It isn't income.

## What was tested, and what wasn't {#tested}

- **Tested with their real servers:** our page reaches the real sign-in page, the token address refuses a false code, the storage refuses a wrong key, and all of them answer to a page from another site.
- **Tested with a stand-in:** the whole sign-in, a forged answer, an ended key, the encryption, and the friend who opens with the right key and with a wrong one.
- **Not tested:** a real approved sign-in, a real picture and a real stored file. That needs a person with an account, and $1.

## Working together {#together}

I see a lot of ways, and these are ideas, because we haven't talked with them:

- **Encrypted files as an example for their users.** Their links are public, and our part is encryption in the browser. The code is there, under Apache 2.0.
- **Behaviour policies for the agents in their list.** It had 90 agents when I looked. A page that says what each one may do, and what holds it, is useful for whoever calls it.
- **SGit Send as one of the apps** that people use with their account.

## Where this comes from {#sources}

- My two voice memos of 31 December 2026.
- Pollinations: [the site](https://pollinations.ai/), [the API documentation](https://gen.pollinations.ai/docs), its terms, its privacy page and [its code](https://github.com/pollinations/pollinations), read on 31 December 2026. Numbers and prices are from that day.
- [The proof of concept](https://newsroom.sgit.ai/demos/pollinations/index.html), with its code.
- We have no agreement with Pollinations, and they didn't check this.
- Researched, built, written and drawn by Claude, from my memos.
