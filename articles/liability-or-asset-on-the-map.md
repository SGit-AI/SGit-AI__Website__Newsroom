# Code is a liability, until it is not: an answer to Jon Ayre on John Crickett's post, and the inversion point where code turns from liability to asset, from explorers to town planners, sgit.ai

> John Crickett posted that everyone seems to have forgotten that code is a liability, not an asset, so producing thousands of lines you did not read is something to worry about, not to celebrate. The point behind it is that more code means more liability, and that the flood of vibe-coded software is buying technical debt, not value. I agree, and I said so in a comment on Ben Dickson's share of it, but I added that the liability versus asset line depends on where the code sits on the Wardley map's evolution scale, explorer, villager or town planner. Jon Ayre asked how. This is the answer. Explorer code, the vibe-coded app, is a liability, not an asset. It is a brief: a working brief, the way a spreadsheet was a working model, and nobody should be reading its code, because what matters is what it does. That is amazing, and it is still a liability, and a bigger one the moment it is put into production. Then there is an inversion point. When the code moves to villagers, it starts to be read, used, repeated and given some quality, and the liability starts to turn into an asset. By the time it reaches town planners, with people who read every line, refactor, remove moving parts, keep it simple, effective and reliable, and keep models out of the line, the tables have turned: there is more asset than liability. And the more of the non-functional requirements are met, maintainability, reliability, security, performance and the rest, the less liability there is and the more understanding. And the town planner's work includes removing code: live features and live code that nobody uses are a liability at any stage, which is why what I sell is customised open source with less code and fewer features than the main version. Code is not a liability by nature. Unread, unowned and unused code is.

*Source: <https://newsroom.sgit.ai/articles/liability-or-asset-on-the-map.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Code is a liability, until it is not: an answer to Jon Ayre on John Crickett's post, and the inversion point where code turns from liability to asset, from explorers to town planners

# Code is a liability, until it is not: an answer to Jon Ayre on John Crickett's post, and the inversion point where code turns from liability to asset, from explorers to town planners

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-28 · [article v1.0.0](versions/liability-or-asset-on-the-map.md) · [newsroom v0.14.215](https://newsroom.sgit.ai/admin/versions.html) · wardley-mapsexplorersvillagerstown-plannerssoftware-engineeringexplorer-codingtechnical-debtnfrsreplyarticle

***Abstract:** John Crickett posted that everyone seems to have forgotten that code is a liability, not an asset, so producing thousands of lines you did not read is something to worry about, not to celebrate. The point behind it is that more code means more liability, and that the flood of vibe-coded software is buying technical debt, not value. I agree, and I said so in a comment on Ben Dickson's share of it, but I added that the liability versus asset line depends on where the code sits on the Wardley map's evolution scale, explorer, villager or town planner. Jon Ayre asked how. This is the answer. Explorer code, the vibe-coded app, is a liability, not an asset. It is a brief: a working brief, the way a spreadsheet was a working model, and nobody should be reading its code, because what matters is what it does. That is amazing, and it is still a liability, and a bigger one the moment it is put into production. Then there is an inversion point. When the code moves to villagers, it starts to be read, used, repeated and given some quality, and the liability starts to turn into an asset. By the time it reaches town planners, with people who read every line, refactor, remove moving parts, keep it simple, effective and reliable, and keep models out of the line, the tables have turned: there is more asset than liability. And the more of the non-functional requirements are met, maintainability, reliability, security, performance and the rest, the less liability there is and the more understanding. And the town planner's work includes removing code: live features and live code that nobody uses are a liability at any stage, which is why what I sell is customised open source with less code and fewer features than the main version. Code is not a liability by nature. Unread, unowned and unused code is.*

John Crickett's post, "code is a liability, not an asset", as Ben Dickson shared it on LinkedIn.

## In short

- **John Crickett is right about vibe-coded code.** Thousands of unread lines are a liability, not an asset, and calling them an asset is the mistake.
- **But code is not a liability by nature.** Whether it is one depends on where it sits on the Wardley map.
- **Explorer code is a brief.** A working brief, like a spreadsheet: amazing, unread by design, and a liability, more so if it reaches production.
- **The villager stage is the inversion point.** The code starts to be read, reused and given quality, and the liability starts to turn into an asset.
- **Town planner code has more asset than liability.** Read, refactored, fewer moving parts, no models in line.
- **The non-functional requirements are what turn it.** The more of them that are met, the less liability and the more understanding.
- **Unused code stays a liability.** Live features and live code nobody uses; town planners remove them.
- **That is what I sell.** Customised open source with less code and fewer features than the main version, exactly what a deployed use case needs.

## The thread

John Crickett posted that "Everyone seems to have forgotten that code is a liability, not an asset." His point: "producing thousands of lines of code you didn't read isn't something to celebrate. It's something to worry about!", because "Every line of code needs to be tested, secured, and maintained." His last line: "The asset is the solution, not the code." Ben Dickson shared it on LinkedIn on 28 November 2026: "This is so true. With AI, anyone can ship thousands of lines of code in minutes."

What the post is pushing against is the idea that all the code being produced now, vibe-coded, generated by the thousand lines, is an asset because it exists. It says the opposite: more code is more liability, and this is buying a lot of technical debt. I agreed, and added one thing:

My comment: the liability versus asset line depends on where the code is on the Wardley evolution scale.

Jon Ayre, who leads the strategic advisory practice at Equal Experts, asked exactly the right question:

Jon Ayre's reply under my comment: "Does it. How so?"

A comment is too short for the answer, so here it is.

## Code is a liability, until it is not

Simon Wardley's point, in [How to organise yourself](https://blog.gardeviance.org/2023/12/how-to-organise-yourself-dangerous-path.html), is that "as things evolve then the characteristics of such things also changes", so "the manner in which we manage and deal with those things must also change as it evolves". He names three attitudes for the journey. Explorers "explore never-before-discovered concepts, the uncharted land"; "They show you wonder but they fail a lot." Villagers "turn the prototype into a product, make it manufacturable, listen to customers and turn it profitable." Town planners "take something and industrialise it taking advantage of economies of scale."

My answer to Jon is that code follows the same path, and that somewhere along it the balance turns. At the explorer end, code is a liability, exactly as John says. At the town planner end, done properly, it is an asset. In between there is an inversion point.

Code's balance across the map: a liability for explorers, turning with villagers, an asset for town planners.

## Explorer code: a working brief, and a liability

Explorer code, the vibe-coded app, is a liability, not an asset. I agree with John completely here. It is a brief. Saying it is an asset is like saying I wrote a great brief: it is valuable, but it is not the thing itself.

I think it is amazing. In [explorer coding](explorer-coding.md) I called it the best thing to happen to software since the spreadsheet: everyone with a need can now explore it by building, and what they build is a full, visual, working brief, a better one than any document. But the spreadsheet comparison cuts both ways. You could always argue that a spreadsheet is a liability, not an asset: it runs the business, nobody reviewed its formulas, and it is very risky. Explorer code is the same.

At this level nobody should be reading the code. It is all about execution: what the thing does, and figuring out what you actually want. That is the point of it, and also why it is a liability. The risks are large the way it is used, and they get much bigger the moment someone puts it into production and other people start to depend on it.

## The inversion point: villagers

The table starts to turn when the code moves to villagers. That is where someone starts to look at the code, and where the liability starts to become an asset.

In [villager services for explorer coders](villager-services-for-explorer-coders.md) we described that work: take what the explorer built and release it without changing what it does, in a repository, deployed properly, locked down, reviewed and tested. The code now has users. It is repeatable. It has some quality. It starts to be an asset because people use it and can rely on it, and because somebody now understands it.

## Town planners: more asset than liability

By the time code reaches town planners, the tables have turned. Here you have the people who really should be reading the code, every line of it, as I argued for [mission-critical systems](town-planners-for-mission-critical-code.md): a team of engineers, architects, testers and resilience and security specialists, not a single reviewer. They focus on refactoring, on removing moving parts, on simple, effective, reliable code, well designed and well architected. And models are not in the line. You can use them as much as you like with explorers; at the town planner end they belong around the code, helping people understand it, map it and test it, not writing what ships.

Done properly, that code has more asset than liability. It is understood, it is reliable, it is maintainable, and everything above it can depend on it. The Linux kernel, a good TLS library or the code behind S3 are not liabilities to the world that runs on them.

## Removing code is town planner work

There is one liability that survives all the way to the town planner end, and it is the one the first draft of this answer put its finger on: features that are live that nobody uses, and code that is live that nobody calls. They have to be tested, secured and maintained like everything else, and they add nothing. Log4j would look up a name over the network because a message string asked it to, a capability almost nobody using it needed. In [the code you do not ship](the-code-you-do-not-ship.md) we measured it on our own tool: of 1,500 files in sgit and its dependencies, 428 ran for one real use case, and a tree holding only those passed it.

So one of the main things town planners do is remove: functionality, code, moving parts, until what is left is the minimal code path for the use case. That is where the balance turns furthest towards asset, because every line left is a line someone needs and understands.

It is also what I sell. I sell customised versions of open source software that have less code and fewer features than the main version, because each one has exactly what the customer needs for the use case that is deployed, and nothing else. The main version has to serve everyone, so it carries everyone's features. The customised one carries only the customer's, and someone who knows the component maintains it. Less code, less liability, more asset.

## The non-functional requirements turn the balance

What moves code from one side to the other is not the amount of it. It is the non-functional requirements: maintainability, reliability, security, performance, operability, cost, and how well it is understood. John's own list, tested, secured and maintained, is a list of them.

What turns a liability into an asset at each stage: read, tested, secured, fewer moving parts, no models in line.

So my argument is this: the more non-functional requirements a piece of code meets, the less liability it carries and the more understanding there is of it. Explorer code meets almost none, by design, and it is a liability. Town planner code meets all of them, and it is an asset. The danger is not that people are writing thousands of lines of explorer code. It is when explorer code is treated as if it were town planner code: put into production, depended on, and never handed to the villagers and town planners who would read it, reduce it and make it meet those requirements. Removing what is not needed is one of the most direct ways to meet them.

## So, Jon

Yes, it depends. Code is a liability where nobody reads it, nobody answers for it or nobody uses it, and that is all explorer code, which is fine as long as it is treated as a brief. It turns into an asset as it is read, reduced, tested and owned, and at the town planner end, with every non-functional requirement met, the balance is positive. John is right that the asset is the solution. I would add that, at the far end of the map, well-kept code is part of the solution too.

## What this does not claim

- **It answers a short thread, not a paper.** John's post, Ben's share and Jon's question are quoted from my screenshots of LinkedIn on 28 November 2026; none of them has seen this answer.
- **The curve is an argument, not a measurement.** The inversion point is drawn to show the idea, not plotted from data.
- **The stages are judgements.** Where a piece of code sits on the map is a decision someone makes, and it moves over time.
- **What I sell is described, not audited here.** The customised open source is my business; the one number measured is sgit's 428 of 1,500 files, for one use case.
- **Town planner code can still go wrong.** Code that meets its requirements today can drift, and code nobody maintains goes back towards liability.

If you are deciding which of your code is a brief and which should be an asset, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

My request of 28 November 2026, with a screenshot of the thread, and my notes on what the answer should argue, kept word for word under `admin/notes/2026-11-28__writer-13/` in this site's repository; written by this site's agent in the voice of this site, and the argument and the editorial responsibility are mine. The three screenshots are crops of mine from LinkedIn on 28 November 2026: John Crickett's post as Ben Dickson shared it, my comment, and Jon Ayre's reply; the quotes are as they appear there. Simon Wardley's words are from [How to organise yourself: the dangerous path to Explorer, Villager and Town Planners](https://blog.gardeviance.org/2023/12/how-to-organise-yourself-dangerous-path.html) on his blog, 7 December 2023, read on 28 November 2026. On this site: [explorer coding](explorer-coding.md), [villager services for explorer coders](villager-services-for-explorer-coders.md), [town planners for mission-critical code](town-planners-for-mission-critical-code.md) and [the code you do not ship](the-code-you-do-not-ship.md).

## Threads

Site & engineeringStartups & strategy[This article as a graph →](graphs.md#liability-or-asset-on-the-map)

### Builds on

- [Explorer coding: a better name for what people call vibe coding, what it is good for, and the handover to villagers and town planners before anyone depends on it](explorer-coding.md) Call it explorer coding, not vibe coding: the best thing since the spreadsheet, the best brief there is, and not ready to be in line until villagers take it.
- [Villager services for explorer coders: the founders with ten years of checklists will build the apps, and the business is everything behind them, sold in finite packs, never as rent](villager-services-for-explorer-coders.md) Villager services for explorer coders: founders with ten years of checklists build the apps; we sell everything behind them in finite packs.
- [Town planners for mission-critical code: the US ground stop of 13 November is a case for teams that read, certify and test every line, and for using AI to make that work scale, not to skip it](town-planners-for-mission-critical-code.md) The US ground stop is a case for town planner teams that certify every line, and for AI that makes that work scale.
- [The code you do not ship: why the future of software is removing functionality, and who gets paid to keep it small](the-code-you-do-not-ship.md) Code is a liability, the worst bugs sit in features nobody needed, and models make removing it safe. The minimal viable code path, and who maintains it.

### Continued by

- [Five predictions on a Wardley map: Markus Franz maps newsroom AI for 2027, I agree with four of his five calls, and the one I would bet against is accountability, because in our newsroom it already has an arrow](five-predictions-on-a-wardley-map.md) Markus Franz's Wardley map of newsroom AI and five predictions for 2027: I agree with four, and bet against accountability staying in Genesis.
- [A newsroom for decisions: why a big market for what we are building with PrompTugal.news is inside companies, where reporters, editors, historians and translators for each audience turn local facts into situational awareness for the people who decide](newsroom-for-decisions.md) A newsroom for decisions: the reporters, historians and translators in our agent teams belong inside companies, turning local facts into awareness.
- [The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code](the-part-we-use.md) Build with AI only the small share of the big work suites a team needs, on the vendors' APIs, then let it shrink until it is just code.
- [The debt has come due: we rewarded features and lock-in over non-functional requirements for decades, AI is now finding what nobody paid to fix, and big-bang rewrites will not save us](the-debt-has-come-due.md) We rewarded features and lock-in over non-functional requirements for decades; AI is now finding what nobody paid to fix. Big-bang rewrites will not save us.
- [Data centres are the wrong conversation: use AI to explore, turn what works into efficient code, run it on the compute we already have, and share it as open source](data-centres-are-the-wrong-conversation.md) Data centres are the wrong conversation: explore with AI, turn what works into code, run it on the compute we have, and share it as open source.
- [We use AI to write the film, not to be the film: drawn by code like a game, made in 78 minutes by an agile cell, and why it is greener](we-use-ai-to-write-the-film.md) Made by AI, not one frame generated by AI: a film drawn by code like a game, made in 78 minutes, and why that uses far less energy.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 537 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=537)

**Posting this article on LinkedIn?** The cover is [liability-or-asset-on-the-map.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/liability-or-asset-on-the-map.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (149 of 150 characters): Code is a liability, until it is not: an answer to Jon Ayre on John Crickett's post, and the inversion point where code turns from liability to asset

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/liability-or-asset-on-the-map.html)*
