# Keep exploring while we rebuild: an app built with Claude over four months, a quote of about 20K to clean it up, and why the move from explorer to villager should be a sequence the user never stops using, not a handover over the wall, sgit.ai

> Yesterday I met someone who had built an app with Claude over about four months, a professional, not a developer, and happy with it. They took it to a development company, which said it was good but quite insecure, and quoted about 20K to clean it up and make it a product. My first reaction was that it sounded expensive. On reflection it is not the price: for a software project that is not a lot. It is the process. What I heard was the old one: hand it over the wall, get a single price, wait, find the bugs, send it back, and pay more for the next phase. What I would expect is the move from explorer to villager done as a sequence of smaller steps, each priced, while the user keeps using the app and keeps changing it. Underneath, the explorer's primitives are replaced by professionally built components: authentication, authorisation, CI pipelines, the non-functional requirements, a database only if it is needed. The explorer work does not stop when the villager work starts; only the building blocks change. Done right, the user does not slow down, and the app stays theirs, which is the premise of the sovereign website.

*Source: <https://newsroom.sgit.ai/articles/keep-exploring-while-we-rebuild.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Keep exploring while we rebuild: an app built with Claude over four months, a quote of about 20K to clean it up, and why the move from explorer to villager should be a sequence the user never stops using, not a handover over the wall

# Keep exploring while we rebuild: an app built with Claude over four months, a quote of about 20K to clean it up, and why the move from explorer to villager should be a sequence the user never stops using, not a handover over the wall

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.0.0](versions/keep-exploring-while-we-rebuild.md) · [newsroom v0.14.275](https://newsroom.sgit.ai/admin/versions.html) · explorer-codingvillagerstown-plannerswardleyvibe-codingsovereign-websitenon-functional-requirementsarticle

***Abstract:** Yesterday I met someone who had built an app with Claude over about four months, a professional, not a developer, and happy with it. They took it to a development company, which said it was good but quite insecure, and quoted about 20K to clean it up and make it a product. My first reaction was that it sounded expensive. On reflection it is not the price: for a software project that is not a lot. It is the process. What I heard was the old one: hand it over the wall, get a single price, wait, find the bugs, send it back, and pay more for the next phase. What I would expect is the move from explorer to villager done as a sequence of smaller steps, each priced, while the user keeps using the app and keeps changing it. Underneath, the explorer's primitives are replaced by professionally built components: authentication, authorisation, CI pipelines, the non-functional requirements, a database only if it is needed. The explorer work does not stop when the villager work starts; only the building blocks change. Done right, the user does not slow down, and the app stays theirs, which is the premise of the sovereign website.*

Over the wall: the user stops and waits. Under the hood: the user keeps changing the app while its parts are rebuilt.

## In short

- **An app built with Claude, a quote to fix it.** About four months of work, then about 20K to make it secure and a product.
- **Not the price, the process.** A single price, over the wall, is how software was built before.
- **The explorer does not stop.** The brief is never the final one, especially once other people use it.
- **A sequence, not a handover.** Smaller steps, each priced, while the user keeps using and changing the app.
- **Replace the primitives, keep the speed.** Authentication, CI and the non-functional requirements go in underneath.
- **The app stays theirs.** Which is the premise of the sovereign website.

## Four months, then a quote

Yesterday I was explaining what we do to someone, and it was one of those conversations where the other person follows every step. They clearly had built things with an LLM themselves, so I asked what they were doing with it.

They are a professional in their industry, not a developer, and for about four months they had built an app with Claude, and they were happy with it. Then they took it to a development company. The company said, in effect: this is good, but it is quite insecure, and for about 20K we can clean it up and make it a product.

My first reaction was: that sounds expensive, you have already given them the brief. And an app that runs says what its user wants better than any document ([explorer coding](explorer-coding.md)).

## It is not the price

Thinking about it afterwards, I changed my mind about what bothered me. It is not the price. For a software project, 20K is not a lot, and neither would 50K be; it depends on the size of the company and on what is delivered.

What I did not hear, and maybe it was there and did not come across in a conversation, was the move from explorer to villager. That move is, for me, the new reality of software development. People no longer say "I would like to have this", or keep living in a spreadsheet. They build the app, a full one, that does exactly what they want. Of course it will be insecure. Of course it will be thousands of lines bigger than it needs to be, with inefficiencies and problems. That is fine. At that stage they are the explorer: it needs to work, and it is the evolution of their thinking ([the citizen developer is good news](the-citizen-developer.md)).

And of course they do not want to maintain it. That part is the villagers' job.

## Over the wall

What I heard was the traditional workflow: one price to convert the app, and then the familiar loop. You get the thing, you look at it, you find bugs, it goes back over the wall, they fix it, it comes back, and the next phase costs more.

They also talked about adding a database and the rest of a properly engineered stack. That felt old school to me: a big engineered application, built for you, that then becomes hard to change. And it locks the customer into whoever built it. That is exactly what made the previous generation of software brittle, and it is part of [the debt that has come due](the-debt-has-come-due.md).

Above all, it misses who the customer now is: someone who knows how to use Claude and how to build these apps. Over the wall, they stop building and start waiting.

## The explorer does not stop

The point I would like to get across above all: the explorer work does not end when the villager work is delivered.

The brief is not the final one. As more people use the app, it has to keep changing. So I would expect not one price but a sequence of them, almost like 5, then 5, then 10, then 20, whatever the numbers turn out to be: a rolling series of improvements that keeps the explorer and the villager working at the same time.

What changes over time is not who is allowed to change the app. It is the foundation: the building blocks go from something an explorer made to something that has been made into a product.

## Replace the primitives, keep the speed

So the offer I would like to hear is: great, you gave us the explorer version. Keep using it. Behind the scenes, we turn it into a villager application.

- **Authentication and authorisation.** The first things to replace.
- **CI pipelines.** So every change, the user's included, is built and tested.
- **The non-functional requirements.** Security, reliability, maintainability: the work users never see but feel every day.
- **A database, if it is needed.** And I would ask that "if" every time.

While that happens the user keeps using the app and keeps changing it with Claude. Their primitives are replaced, one at a time, by professionally built components. Later, some of those components move again, to town planner components that are more solid still ([ephemeral town planner services](ephemeral-town-planner-services.md)).

Engineers have a name for the old-system version of this. Martin Fowler calls it the [strangler fig](https://martinfowler.com/bliki/StranglerFigApplication.html), and argues for "a gradual process of modernization": "we move bits of behavior from the legacy system into the new code base." The difference here is that the legacy system is a few months old, and its author is still working on it.

Get this right and the user does not lose speed. Their rate of change does not slow down; from their side it keeps accelerating, and they keep being empowered, until the app reaches a point of stability, where what it does matches what they want. Keeping that acceleration is the whole point.

## The app stays theirs

This is the premise of [the sovereign website](the-sovereign-website.md): we deliver websites and applications that the customer owns and controls. They can change them, or get somebody else to. A conversion that hands back a bigger application only its builder can maintain takes that away at the moment the customer has just learned to build.

It is also what I have argued for software vendors: let users explore on top of the product, and sell them the maintenance of what they build ([software vendors should become villagers](software-vendors-as-villagers.md)). A development company can do the same for one app.

## What this does not claim

- **One conversation, told from memory.** The person is not named; I did not see the app or the quote.
- **About 20K.** I do not know the currency, or exactly what the quote covered. The company may well have meant more than one step.
- **Not that the price is wrong.** My point is about the process, not the number.
- **5, 5, 10, 20 is an illustration.** Not a price list; we have not priced this.
- **Not that every app needs this.** Some explorer apps should stay explorer apps, or be thrown away.
- **The strangler fig is an analogy.** Fowler writes about legacy systems, not apps built with an agent.

## Where this comes from

- My conversation of 9 December 2026, written up as a memo the next day (`admin/notes/2026-12-08__licences-v2/memo-10.md`).
- Martin Fowler, [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html), 22 August 2024, read 10 December 2026.
- Earlier articles on this site: [explorer coding](explorer-coding.md), [the citizen developer](the-citizen-developer.md), [the debt has come due](the-debt-has-come-due.md), [the sovereign website](the-sovereign-website.md), [software vendors as villagers](software-vendors-as-villagers.md) and [ephemeral town planner services](ephemeral-town-planner-services.md).
- The diagram is mine.

## Threads

Startups & strategySite & engineering[This article as a graph →](graphs.md#keep-exploring-while-we-rebuild)

### Builds on

- [Explorer coding: a better name for what people call vibe coding, what it is good for, and the handover to villagers and town planners before anyone depends on it](explorer-coding.md) Call it explorer coding, not vibe coding: the best thing since the spreadsheet, the best brief there is, and not ready to be in line until villagers take it.
- [The citizen developer is good news: the spreadsheet grown up, the best briefs ever written, and the handover from explorers to villagers and town planners that makes them last](the-citizen-developer.md) The citizen developer is the spreadsheet grown up: the best briefs ever written, handed to villagers and town planners, carried in versioned vaults.
- [The debt has come due: we rewarded features and lock-in over non-functional requirements for decades, AI is now finding what nobody paid to fix, and big-bang rewrites will not save us](the-debt-has-come-due.md) We rewarded features and lock-in over non-functional requirements for decades; AI is now finding what nobody paid to fix. Big-bang rewrites will not save us.
- [Ephemeral town planner services: a better name than serverless, now that serverless includes things that bill you by the hour](ephemeral-town-planner-services.md) Serverless meant scale to zero and pay per use; now it covers hourly bills. A better name: ephemeral town planner services, and a test for it.
- [The sovereign website: a pivot brief for agenticcells.ai, what the site says today and what it should say next, sovereignty as the headline, a website you own, control, change and can run anywhere, the deliverables explained, the infographics to draw, five homepage designs to choose from, and the partner programme and examples that already prove it](the-sovereign-website.md) A pivot brief for agenticcells.ai: lead with sovereignty, show the deliverables, draw the infographics, and make five homepage designs.
- [Software vendors should become villagers and town planners: let users explore on top of the product, sell them the maintenance of what they build, and use Firefox as the example of what happens if you don't](software-vendors-as-villagers.md) Users can now rebuild the part of a product they need; what stops them is maintenance. Vendors should sell that, as villagers and town planners.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 603 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=603)

**Posting this article on LinkedIn?** The cover is [keep-exploring-while-we-rebuild.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/keep-exploring-while-we-rebuild.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (134 of 150 characters): Keep exploring while we rebuild: an app built with Claude, a 20K quote to clean it up, and why the handover should never stop the user

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/keep-exploring-while-we-rebuild.html)*
