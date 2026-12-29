---
title: A new home for SGit Send: a prototype of the main pages, what to say first, and when to charge
date: 2026-12-29
author: Dinis Cruz
author_url: /about/index.html
summary: SGit Send does a lot more than it did in February, and its home page still starts with a file, a folder or a password. So we made a prototype of a new one, with five pages that you can press. It starts with one idea, send it as a picture, and the rest comes after. It also says how we could charge: free when it runs in your browser, and as you use it when it uses our server.
version: v0.15.10
license: https://creativecommons.org/licenses/by/4.0/
tags: sgit-send, positioning, home-page, prototype, ux, pricing, pay-as-you-go, agents, briefings, google-drive, open-source, article
status: published
---

!shot nh-home.webp | images/ | The first part of the proposed home page. The people and the files are made up. | medium | figure

## In short {#in-short}

- **There is a second version.** We looked at this one with the map next to it, and [changed it on the same day](/articles/the-map-became-the-home-page.html).
- **[Press it yourself](https://newsroom.sgit.ai/demos/new-send/index.html).** Five pages, wide or as a phone. It is a design, and it sends nothing.
- **Say one thing first: send it as a picture.** It is what people see, and we didn't find another tool that starts there.
- **Five jobs, one box:** files, a secret, a letter, a briefing, or a signature.
- **Five words in the menu:** Send, Open, People, Agents, Prices.
- **Free when it runs in your browser.** You pay as you use it when it is on our server. Who opens never pays.
- **This is a proposal,** and the prices of each action are still to be decided.

## Why change it? {#why}

[The first article](/articles/seven-circles-and-one-picture.html) has seven circles, and we have something in each. That is good for a map, and bad for a home page. Nobody wakes up and wants provenance.

Today the page says "Send a file, a folder or a password, encrypted". It is clear, and it is what WeTransfer and many others could also say. What we do now is not in it: that it can be for one person, that it can explain itself, that an agent can use it, and that you can answer.

## What do we say first? {#first}

We looked at four ways to begin:

- **"Encrypted".** It is true, and all of the serious ones say it. People expect it, and they don't choose for it.
- **"For agents".** This is where I think we have the strong story, and few people do it. But somebody who comes to send a photo would think that it isn't for them.
- **"Things that can be checked".** This is the right name for the whole. It needs a second sentence to explain it.
- **"Send it as a picture".** You see it, you understand what to do, and you can use it in any chat. It is also where the seven circles meet, even if each picture has only some of them today.

So the picture goes first, and then the page tells the rest in this order: what you can do, your agent can do it too, it is yours, and what it costs.

For people who build with agents, the page for agents is the home page. That is the link to send them.

## The home page {#home}

- **The box comes first.** It works on the page, with no account. Five tabs change what you put in, and the rest stays the same.
- **One question:** who can open it? Whoever has the picture, or one person.
- **Then the other side.** Many people come because somebody sent them a picture, so "Open what I got" is the second thing.
- **The three pictures** show a briefing, a secret and a signed document, so you see that it isn't only for files.
- **Each job says if it is live.** Files, secrets and letters are there today. Signing is on trial on this site, and briefings on SGit Send are planned.

## The other pages {#pages}

!shot nh-pages.webp | images/ | Open, People, Agents and Prices. | 1600 | figure

**Open.** The front of the picture is on one side, and what is inside on the other. It answers four questions: who is it from, is it whole, is it safe to look at, and can I keep it? If it is a briefing, it starts with what it needs from you, and your answer goes back. This would be [the official viewer](/articles/the-debrief-in-a-picture.html).

**People.** I would not call it Keys. A key is how it works, and Rui is who I want to write to. You swap pictures once and compare one number. My identities are here too, and I can see who I am on each page, at the top.

**Agents.** Three sentences to copy, and then the code. The first line is what I want people to remember: one agent hands it over, and the other one can check it.

**Prices.** One page, three boxes, and a list of what we don't charge for.

The rest of today's site doesn't go away. The articles, the use cases, the drawings and the page with what works today are in the lower part, for who wants to read more.

!shot nh-phone.webp | images/ | The same pages on a phone. | 1600 | figure

## How should we charge? {#charge}

My rule would be: **you pay when we do the work.**

A picture is made in your browser and opened in theirs. That costs us close to nothing, and it should be free, for people and for agents. With your own Google Drive it is the same. So a lot of what we have can be used for free, without a limit in time.

Our server is different. We looked at what it costs:

!shot nh-cost.webp | images/ | List prices of Amazon S3 in London, for one gigabyte. | 1600 | figure

To keep one gigabyte for a week costs less than one cent. Each time that somebody downloads it costs nine cents. So a price for each month would charge for the wrong thing. What makes sense is a price for the size, with a number of downloads in it.

- **1. Free.** Open, pictures, your own Drive, keys, letters, signatures, and the code.
- **2. As you use it.** Files on our server, vaults, and agents that use them. You add £5 by card, and you see the price before you send. Nothing renews. It is [the same meter as on this site](https://newsroom.sgit.ai/meter/index.html), and it is being connected to SGit Send now.
- **3. For companies.** Your name on it, your own storage, your people and who vouches for them, and somebody to call.

**What we should not charge for** is safety. A signature check or a stronger lock is not an extra. And the person who opens didn't choose us, so they never pay.

For comparison, on 29 December 2026: Proton Drive Plus is [$3.99 a month](https://proton.me/drive/pricing) when you pay for a year, and the Personal plan of Docusign is [$11 a month](https://ecom.docusign.com/plans-and-pricing/esignature), with five envelopes. Those are for every month, also when you send nothing.

## What happens below zero? {#open}

On this site, when your balance goes below zero, [nothing stops](/articles/the-top-up-came-after-the-value.html). I like that, and here it works, because one more reader costs close to nothing.

A server with large files is not the same. Ten people who download one gigabyte cost us 90 cents, and somebody who wants to abuse it can do that all day. Firefox Send was closed after it was [used to send malware](https://blog.mozilla.org/blog/2020/09/17/update-on-firefox-send-and-firefox-notes/).

So here I decided to do both. Below zero, new uploads to our server stop until you top up. Everything that is free goes on, and what you already sent can still be opened.

## What this does not claim {#limits}

- **It is a prototype.** The box doesn't send, and the people in it are made up.
- **We did not show it to users yet.** "Send it as a picture" is an idea to test, and it can be wrong.
- **The free limits are the ones of today,** 20 MB in a picture and 100 MB with Google Drive, and they can change.
- **There is no price for each action yet.** The £5 is what the newsroom uses for a top-up.
- **The costs are list prices,** without requests, tax, support or the work of the people.
- **Some parts are planned:** briefings in SGit Send, keys that end, vouching, and payment.

## Sources {#sources}

- My voice call and my message of 29 December 2026.
- SGit Send, [the home page](https://send.sgit.ai/), [prices](https://send.sgit.ai/use/pricing/) and [what exists](https://send.sgit.ai/about/reality/), version 0.2.48.
- The plan to pay after the value, in [issue 82 of SGit Send](https://sovereignwebsite.github.io/Issues__Send/issues/send-82/).
- Amazon Web Services, [S3 pricing](https://aws.amazon.com/s3/pricing/), region London, read on 29 December 2026.
- Proton Drive, [pricing](https://proton.me/drive/pricing), and Docusign, [plans](https://ecom.docusign.com/plans-and-pricing/esignature), read on 29 December 2026.
- Mozilla, [on Firefox Send](https://blog.mozilla.org/blog/2020/09/17/update-on-firefox-send-and-firefox-notes/).
- The prototype: [try it](https://newsroom.sgit.ai/demos/new-send/index.html).

The code is under Apache 2.0, and the text and pictures are under CC BY 4.0.
