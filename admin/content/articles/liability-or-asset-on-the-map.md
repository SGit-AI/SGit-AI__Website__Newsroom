---
title: Liability or asset depends on where the code sits on the map: an answer to Jon Ayre's question, on John Crickett's code is a liability, through explorers, villagers and town planners
date: 2026-11-28
author: Dinis Cruz
author_url: about/index.html
summary: John Crickett posted that everyone seems to have forgotten that code is a liability, not an asset, and that producing thousands of lines you did not read is something to worry about. Ben Dickson shared it on LinkedIn, and I added a short comment, that the liability versus asset line depends on where that code is on the Wardley map's evolution scale, explorer, villager or town planner. Jon Ayre asked the right question: does it, how so? This is the answer. The same line of code is a different thing at each stage. For an explorer it is a probe, built to find out what is needed; nobody depends on it, its liability is small as long as it is thrown away, and its asset is what it teaches, the working prototype being the best brief anyone has written. For a villager it is a product people rely on, and here John is entirely right: every line has to be tested, secured and maintained, the least code wins, and the asset is the solution, not the lines. For a town planner it is infrastructure that everything else is built on, and there the code itself becomes the asset, because it is read, certified and shared by many, while the unneeded line becomes the worst liability of all, because its blast radius is everyone. So the liability is not in the volume of code. It is in code that sits in the wrong place on the map, above all an explorer's prototype put in line with no handover, and in owning code for something you could consume as a commodity. AI makes the distinction more important, not less: explorer code is now almost free to write, and villager and town planner code is not.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: wardley-maps, explorers, villagers, town-planners, software-engineering, explorer-coding, minimal-code, reply, article
status: published
---

!shot la-crickett-post.webp | images/ | John Crickett's post, "code is a liability, not an asset", as Ben Dickson shared it on LinkedIn. | medium | aside

## In short {#in-short}

- **John Crickett is right about most code.** Code someone depends on has to be tested, secured and maintained, and the least code wins.
- **But not about all of it.** Whether code is a liability or an asset depends on where it sits on the Wardley map.
- **Explorer code is a probe.** Nobody depends on it; it is a small liability if thrown away, and its asset is what it teaches.
- **Villager code is a product.** Here every line is a liability, and the asset is the solution, as John says.
- **Town planner code is infrastructure.** Shared by many and owned by a team, the code itself is the asset; the unneeded line is the worst liability of all.
- **The danger is code in the wrong place.** An explorer's prototype put in line with no handover, or commodity code you own instead of rent.
- **AI makes this matter more.** Explorer code is now almost free to write; villager and town planner code is not.

## The thread {#thread}

John Crickett posted that "Everyone seems to have forgotten that code is a liability, not an asset", that "producing thousands of lines of code you didn't read isn't something to celebrate. It's something to worry about!", and that "Every line of code needs to be tested, secured, and maintained." His last line: "The asset is the solution, not the code." Ben Dickson shared it on LinkedIn on 28 November 2026: "This is so true. With AI, anyone can ship thousands of lines of code in minutes."

I added a short comment, from the work we have been doing on [explorer coding](/articles/explorer-coding.html) and on who should own what code:

!shot la-dinis-comment.webp | images/ | My comment: the liability versus asset line depends on where the code is on the Wardley evolution scale. | screenshot

And Jon Ayre, who leads the strategic advisory practice at Equal Experts, asked exactly the question a comment like that deserves:

!shot la-jon-ayre-question.webp | images/ | Jon Ayre's reply under my comment: "Does it. How so?" | screenshot

A comment is too short for the answer, so here it is.

## Three kinds of people, three kinds of code {#three}

Simon Wardley's point, in [How to organise yourself](https://blog.gardeviance.org/2023/12/how-to-organise-yourself-dangerous-path.html), is that "as things evolve then the characteristics of such things also changes", and so "the manner in which we manage and deal with those things must also change as it evolves". How you build "a totally novel and new concept that has never been done before" is "radically different from how you manage, purchase, finance and build a highly industrialised commodity". He names three attitudes for the three parts of the journey. Explorers "explore never-before-discovered concepts, the uncharted land"; "They show you wonder but they fail a lot." Villagers "turn the prototype into a product, make it manufacturable, listen to customers and turn it profitable." Town planners "take something and industrialise it taking advantage of economies of scale", and "They build the services that explorers build upon."

If the way you manage, buy and build a thing changes as it evolves, then so does what its code is. That is my answer to Jon in one sentence: a line of code is not a liability or an asset in itself; it is one or the other depending on who depends on it, and that is set by where it sits on the map.

!shot la-map.webp | images/ | The same code at three stages: what it is, who depends on it, its liability, its asset, and what AI changes. | diagram

## Explorer code: a probe, not a product {#explorer}

An explorer's code is an experiment. Its job is to find out what is needed, and most of it should not survive. In [explorer coding](/articles/explorer-coding.html) I argued that this is the best thing to happen to software since the spreadsheet: everyone with a need can now explore it by building, and what they build is a better brief than any document.

At this stage, thousands of lines you did not read are not something to worry about. Nobody depends on them except the explorer. If the probe is wrong, you throw it away and generate another. Reading every line would be the waste: what you read is the result, what the thing does, and whether it answers the need. The liability is real but small, and it stays small for as long as the code stays where it is. The asset is not the code. It is what the code taught you, and the working prototype is the clearest statement of what the solution should be that anyone will ever write.

## Villager code: John is right {#villager}

The moment other people start to depend on the code, everything changes, and here John is entirely right. A product has users who expect it to work tomorrow, so every line now has to be tested, secured and maintained, whether or not it adds value. That is the villagers' work: they take what the explorer found and make it something people can rely on, and the best way to do that is usually to write less code, not more. In [villager services for explorer coders](/articles/villager-services-for-explorer-coders.html) that is the business: take what was explored, keep what it does, and rebuild what is under it so that it can be released, locked down, reviewed and tested.

Here "The asset is the solution, not the code" is exactly right. Users pay for what the product does. The lines are what it costs.

## Town planner code: where the code becomes the asset {#town-planner}

At the commodity end something interesting happens. Code that is industrialised, read, certified and shared by thousands of products is an asset in its own right. Nobody would call the Linux kernel, a good TLS library or the code behind S3 a liability for the world that runs on it: its cost is carried once, by a team that answers for it, and its value is shared by everyone above it. That is why, for [mission-critical code](/articles/town-planners-for-mission-critical-code.html), I argued that every line should be read, certified and tested by a team of experienced engineers, and why the further towards commodity, the fewer agents in line and the more deterministic the code.

But the liability does not disappear here. It concentrates. A line that no user needed, inside something everyone uses, has the biggest blast radius there is. Log4j would look up a name over the network because a message string asked it to; in [the code you do not ship](/articles/the-code-you-do-not-ship.html) I argued that the future of software is the minimal viable code path, and measured it on our own tool: 428 of 1,500 files in sgit and its dependencies ran for one real use case. So at the town planner end the needed code is the asset, and every unneeded line is the worst liability on the map.

## Where the liability actually bites {#bites}

So the liability is not in the volume of code. It is in code that sits in the wrong place on the map, and in the handovers between stages.

!shot la-moves.webp | images/ | Where the liability bites: explorer code in line, unneeded commodity code, owning what you could rent. | diagram

- **Explorer code put in line.** A prototype nobody read becomes something people depend on, with no handover to villagers. This is the case John is worried about, and he is right to be. The fix is not to stop exploring. It is to hand over on purpose before anyone depends on it.
- **Unneeded code at the commodity end.** The feature nobody asked for, in the component everybody uses.
- **Owning what you could rent.** Writing and keeping code for something that is already a commodity or a utility. The cheapest liability is the code you never own, consumed as an [ephemeral town planner service](/articles/ephemeral-town-planner-services.html), and the code you do own on a platform needs [a line in every project's budget](/articles/maintaining-the-core-platforms.html) to maintain it.
- **The handover, done on purpose.** Wardley's own mechanism is that villagers "declare they are taking over some project run by explorers", and town planners take over from villagers in turn. He calls it "a mechanism of theft". Each takeover is a chance to rewrite and to reduce.

## What AI changes {#ai}

Ben is right that with AI anyone can ship thousands of lines in minutes. That is exactly why the map matters more now, not less. Explorer code is almost free to produce, so we should produce a lot of it, throw most of it away, and keep what it taught us. Villager and town planner code costs what it always cost to maintain, so the discipline John describes matters more than ever there, and AI should be used to shrink that code, map what it reaches and test it, not to grow it. Using AI the same way at every stage is the mistake, whichever way round it is made.

So, Jon: yes, it depends. Code is a liability wherever someone depends on it and nobody answers for it; it is a cheap probe where nobody depends on it yet; and it becomes an asset where many depend on it and a team answers for it. The map tells you which one you are looking at.

## What this does not claim {#limits}

- **It answers a short thread, not a paper.** John's post, Ben's share and Jon's question are quoted from my screenshots of LinkedIn on 28 November 2026; none of them has seen this answer.
- **The stages are attitudes, not certifications.** Where a piece of code sits on the map is a judgement, and it moves over time.
- **"Small, if it is thrown away" is a condition.** Explorer code that is kept, connected to real data or exposed to others is no longer only a probe.
- **The 428 of 1,500 files is one measurement,** of one use case of one tool, from [the code you do not ship](/articles/the-code-you-do-not-ship.html).

If you are mapping where your own code sits, and who answers for it, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from {#sources}

My request of 28 November 2026, with a screenshot of the thread, kept under `admin/notes/2026-11-28__writer-13/` in this site's repository, written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. The three screenshots are crops of mine from LinkedIn on 28 November 2026: John Crickett's post as Ben Dickson shared it, my comment, and Jon Ayre's reply; the quotes are as they appear there. Simon Wardley's words are from [How to organise yourself: the dangerous path to Explorer, Villager and Town Planners](https://blog.gardeviance.org/2023/12/how-to-organise-yourself-dangerous-path.html) on his blog, 7 December 2023, read on 28 November 2026. On this site: [explorer coding](/articles/explorer-coding.html), [villager services for explorer coders](/articles/villager-services-for-explorer-coders.html), [town planners for mission-critical code](/articles/town-planners-for-mission-critical-code.html), [ephemeral town planner services](/articles/ephemeral-town-planner-services.html), [the code you do not ship](/articles/the-code-you-do-not-ship.html) and [maintaining the core platforms](/articles/maintaining-the-core-platforms.html).
