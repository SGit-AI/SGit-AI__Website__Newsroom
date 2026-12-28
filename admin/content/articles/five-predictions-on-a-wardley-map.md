---
title: Five predictions on a Wardley map: Markus Franz maps newsroom AI for 2027, I agree with four of his five calls, and the one I would bet against is accountability, because in our newsroom it already has an arrow
date: 2026-12-13
author: Dinis Cruz
author_url: about/index.html
summary: Markus Franz, who leads the incubator lab at ippen.ai, drew a Wardley map of newsroom AI and made five predictions for 2027 from it. Drafting, tool calling, compute and MCP are commodities you pay for per use; permissions, trust calibration and agent identity sit in Genesis, where nobody sells them finished; and an editor reading every story is the mature practice, which is exactly why it holds. His five calls: review gives way format by format, correction rate gets counted, the first beat agents are built by hand, long-horizon judgment stays scarce, and plumbing and drafts become things you buy. He ends by asking which of the five you would bet against. I agree with four, with notes from what we run. The one I would bet against is the dot he left without an arrow: agent identity and accountability. In this newsroom every agent has its own key, every commit is signed and checked before a release, and today that check refused one of our own releases until the key was properly registered. Accountability is moving right faster than his map shows.
version: v0.14.315
license: https://creativecommons.org/licenses/by/4.0/
tags: wardley-maps, predictions-2027, newsroom, agents, accountability, identity, markus-franz, article
status: published
---

!shot wardley-five-calls.webp | images/ | Markus Franz's five predictions for 2027, and my call on each: four I agree with, one I would bet against. | concept

## In short {#in-short}

- **Markus Franz mapped newsroom AI** on a Wardley map and made five predictions for 2027.
- **The bottom right is bought:** drafting, tool calling, compute and MCP, paid for per use.
- **The top left is handmade:** permissions, trust calibration, agent identity and accountability.
- **I agree with four of his five calls,** and our newsroom is evidence for three of them.
- **The one I would bet against:** that accountability stays a dot with no arrow.
- **In our newsroom it already moves:** a key per agent, signed commits, a check that refuses a release.
- **Two maps of my own, and our earlier ones:** his map with one dot moved, paid by the read, and a collage.

## The map {#map}

Markus Franz, who leads the incubator lab at ippen.ai, published a ten-slide carousel this week: "A Wardley map of newsroom AI. Five predictions for 2027. What newsroom AI has solved, and what it has not." I have replied to him before, on [who hands out the work](/articles/who-hands-out-the-work.html) in an editorial team of agents, and I like this one even more, because a map makes you commit to where things are.

A [Wardley map](https://learnwardleymapping.com/) places each component of a value chain on an axis of evolution, from Genesis through Custom-built and Product to Commodity, so that you can see what to build, what to buy and what is about to move. Markus is careful to say that "positions are assessments, not measurements".

His map has three regions that matter:

- **Commoditised infrastructure:** "Drafting, tool calling and compute. You pay per use." MCP, "the standard plug to wire feeds, archive and data, already sits in Commodity and moves further right."
- **Coordination lags capability:** "Nobody sells these finished." Permissions ("draft yes, publish no"), trust calibration through the correction rate, permanent agents owning beats, escalation by exception, and agent identity and accountability, which "has two lines in and no arrow".
- **The mature practice:** "Reading every story is the mature practice." Per-story human review sits on the right, as a product, while the feedback loop via live signals that would replace it sits on the left, handmade. "The arrow to the feedback loop runs backwards, from bought to handmade. That is why the bar holds."

## Five calls {#calls}

1. **Review gives way, format by format.** For high-volume formats, sampling plus live signals; sign-off by a named editor stays.
2. **Correction rate gets counted.** Newsrooms count corrections per agent; a shared way of counting does not arrive in 2027.
3. **The first beat agents are built by hand.** Each house builds its own; who answers for them stays open. His advice: "Name the person before the beat."
4. **Long-horizon judgment stays scarce.** Nobody offers it reliably as a commodity in 2027, and where it appears it costs a premium.
5. **Plumbing and drafts become things you buy.** Connectors become something you plug in, and shared drafts a product you pick. "Stop building connectors. Move those people to the left side of the map."

## Where I agree {#agree}

**Review gives way, format by format.** Yes, and the interesting word is format. In this newsroom nothing goes out without a person who owns it, but what that person reads has changed. Long pieces get my pen on paper, which agents then turn into decisions, as in [143 notes in a day](/articles/a-pen-on-a-release-candidate.html). Releases get a gate of tests and checks that no person could run by hand. The signal replaces the reading where the signal is good enough, and not before.

**Correction rate gets counted.** Yes, and per agent is right, because a newsroom of agents is only accountable if every change can be traced to who made it. Here every writer change carries the agent that made it in a signed commit, so counting corrections per agent is a query, not a project. I also agree that there will not be a shared way of counting in 2027; [a credit score for agents](/articles/a-credit-score-for-agents.html) needs a loss record nobody has yet.

**Long-horizon judgment stays scarce.** Yes. What our agents do well runs in hours and days; what runs for weeks still needs a person holding the thread. That is why I keep saying [hire people to lead the agents](/articles/hire-people-to-lead-the-agents.html).

**Plumbing becomes things you buy.** Yes, with one condition: buy it open. Connectors should be commodities, but a newsroom that rents its plumbing from one vendor has moved its lock-in, not removed it. Open source and [no lock-in](/articles/no-lock-in.html) are what make the commodity safe to depend on.

## The one I would bet against {#against}

Markus asks which of the five you would bet against. Mine is the dot underneath prediction 3: agent identity and accountability, "two lines in and no arrow". I think it already has an arrow, and it points right.

Here is what runs in this newsroom today:

- **A key for every agent.** Every agent makes its own key pair and publishes the public half. Counted on 12 December in public repositories: 596 published agent key files in 55 repositories, 342 of them active, as described in [how our agents trust each other](/articles/how-our-agents-trust-each-other.html).
- **A register of who may write.** This site has one writer at a time, in a register that has seen 15 registrations, 11 of them closed. Every writer commit is signed with the registered key and carries the session that made it.
- **A check that refuses.** Before CI releases anything, it checks every writer commit against the key in its parent's register. Today that check refused one of our own releases, because I had rotated a lost key inside the same commit as the work. We landed the rotation on its own, on my word, and the release went out later the same day. That is accountability doing its job, not a slide.
- **A licence before work.** Before an agent may work on our teams, other agents review it and the maestro signs a [Licence to Operate](/articles/the-first-licences-to-operate.html).

None of this is sold finished, so Markus is right that it is not a commodity. But it is not Genesis either. It is custom-built, open source, running, and getting cheaper to copy every week. And it matters for his own advice: "Name the person before the beat" works well when the beat agent has a name, a key and a record of everything it signed.

## Two maps of my own {#my-maps}

Markus replied to my comment on his post that he "found Wardley Mapping particularly helpful in separating what AI can already do from what newsrooms still need to figure out". I use maps the same way, all the time: they shaped [the strategy for PrompTugal.news](/articles/promptugal-strategy.html) and my view of where publishing and journalism are going. So here are two of my own, drawn for this reply.

!shot wardley-moved.webp | images/ | His map, simplified, with one dot moved: accountability leaves Genesis for custom-built, heading to product. | wardley-map

The first map keeps his components where he placed them and moves one. Agent identity and accountability leaves Genesis, where he drew it with no arrow, and sits in custom-built with an arrow towards product, for the reasons above. Two of his arrows stay: MCP moving further into commodity, and per-story review running backwards towards the feedback loop. What changes is what stands under the beat agents: once each one has a key and a record, permissions and trust calibration rest on something that already exists.

!shot wardley-paid.webp | images/ | Paid by the read: what the reader pays for on the left, what we buy on the right, accountability between. | wardley-map

The second map is the business I care about: a newsroom that sells one story at a time, [paid by the read](/articles/paid-by-the-read.html), with a meter that runs in the reader's browser. The reader wants a story they can trust and pay for once. That depends on a signed story with its sources, a named editor who signs it off, and the first record of the event, which is scarce and where the value moves, as I argued in [why pay for news](/articles/why-pay-for-news.html). Search, feeds, AI answers, drafting, hosting and compute are commodities we buy. The meter and accountability are custom-built today, and both move towards product. Revenue share to sources sits in Genesis: nobody runs it at scale yet, and [paying the sources](/articles/paying-the-sources.html) is the piece I want to see move first.

## Our other maps {#other-maps}

!shot wardley-collage.webp | images/ | Six earlier Wardley maps from this site, on news, publishing, buying and building. | collage

Maps have been part of how this newsroom thinks from the start. The ones on news, publishing and paying, and a few close to them:

- [Why would anyone pay for news that is free?](/articles/why-pay-for-news.html): value moves to the first record of the event.
- [A newsroom for decisions](/articles/newsroom-for-decisions.html): inside a company, the record and translation stay custom.
- [When the customer becomes the commodity](/articles/when-the-customer-becomes-the-commodity.html): where your reader sits on your map.
- [Decide, then buy](/articles/decide-then-buy.html): the decision on the custom side, the purchase on the commodity side.
- [Who will fix your mess?](/articles/who-will-fix-your-mess.html): the handover from explorers to villagers to town planners.
- [The site factory works](/articles/the-site-factory-works.html): a website is now a commit.
- [Code is a liability, until it is not](/articles/liability-or-asset-on-the-map.html): where code turns from liability to asset on the evolution axis.
- [Nieman Lab's 2027 predictions, mapped](/articles/predictions-2027-mapped.html): 103 predictions for journalism worked into graphs, a companion to this piece.
- [Why I love Wardley maps](https://sgit.ai/articles/why-i-love-wardley-maps.html), on sgit.ai.

## Why it matters for newsrooms {#why}

If accountability stays in Genesis, his prediction 1 stalls: nobody stops reading every line of a format until they can say which agent wrote it, who approved that agent and what it has got wrong before. Identity is what lets review give way safely. So I would move that dot right and draw the arrow, and I would bet that by December 2027 at least some newsrooms treat agent identity as a product they pick rather than something they build.

He says he will redraw the map in December 2027 and score himself. I will check this article against it then.

## What this does not claim {#limits}

- **The quotes are from Markus Franz's carousel** as published on 13 December 2026; the summary of his map is mine.
- **Our numbers describe our own teams,** not the industry; 596 key files were counted on 12 December 2026.
- **The bet is a view,** not a measurement, in the same spirit as his map.
- **Both new maps are my reading;** the first simplifies his and keeps his positions, except for one dot.
- **Nothing here is a product for sale;** every service named on this site is beta.

## Where this comes from {#sources}

Markus Franz, "A Wardley map of newsroom AI: Five predictions for 2027", ten slides published by ippen.ai on LinkedIn, read on 13 December 2026, and his reply to my comment on it the same evening. Wardley Mapping by Simon Wardley; an introduction at [learnwardleymapping.com](https://learnwardleymapping.com/). This site's writer register (`admin/writer/register.json`) and CI signature check (`admin/build/writer_register.js`), read on 13 December 2026; [How our agents trust each other](/articles/how-our-agents-trust-each-other.html) for the key counts.
