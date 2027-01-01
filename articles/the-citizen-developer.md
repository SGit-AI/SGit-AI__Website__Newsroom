# The citizen developer is good news: the spreadsheet grown up, the best briefs ever written, and the handover from explorers to villagers and town planners that makes them last, sgit.ai

> At a conference today the phrase "citizen developer" came up as a worry, the new name for people outside IT building things they should not. I think it is one of the best things to happen to software, and a better way to talk about what is usually called vibe coding. It is not only citizens: it is the employee, the business owner, the expert, the person who knows the work. People have always built with what they controlled, and for most of them that was a spreadsheet; spreadsheets are full of errors, and the world runs on them anyway, because they were the only tool people had. Now they can build full applications, and those applications are also the best briefs ever written: what the user actually wants, in a form that runs. The work is the handover, from the explorer who built it to the villagers who harden it and the town planners who make it scale, with all the non-functional requirements the explorer never had to think about. Encrypted, versioned vaults are a natural carrier for that: a mini app with its UI and its data in one place, which is what a spreadsheet always was, with history, keys and a clean handover added. Done well, this lets people, organisations and even countries move from rent-seeking, control-based software to tools that serve them, which is also the direction of the business models this newsroom is testing.

*Source: <https://newsroom.sgit.ai/articles/the-citizen-developer.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The citizen developer is good news: the spreadsheet grown up, the best briefs ever written, and the handover from explorers to villagers and town planners that makes them last

# The citizen developer is good news: the spreadsheet grown up, the best briefs ever written, and the handover from explorers to villagers and town planners that makes them last

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-10-14 · [article v1.2.0, 3 versions](versions/the-citizen-developer.md) · [newsroom v0.12.54](https://newsroom.sgit.ai/admin/versions.html) · citizen-developervibe-codingspreadsheetswardley-mapsvillagerstown-plannersvault-appssgitempowermentarticle

***Abstract:** At a conference today the phrase "citizen developer" came up as a worry, the new name for people outside IT building things they should not. I think it is one of the best things to happen to software, and a better way to talk about what is usually called vibe coding. It is not only citizens: it is the employee, the business owner, the expert, the person who knows the work. People have always built with what they controlled, and for most of them that was a spreadsheet; spreadsheets are full of errors, and the world runs on them anyway, because they were the only tool people had. Now they can build full applications, and those applications are also the best briefs ever written: what the user actually wants, in a form that runs. The work is the handover, from the explorer who built it to the villagers who harden it and the town planners who make it scale, with all the non-functional requirements the explorer never had to think about. Encrypted, versioned vaults are a natural carrier for that: a mini app with its UI and its data in one place, which is what a spreadsheet always was, with history, keys and a clean handover added. Done well, this lets people, organisations and even countries move from rent-seeking, control-based software to tools that serve them, which is also the direction of the business models this newsroom is testing.*

From the spreadsheet to the town planners: the citizen developer's path.

## In short

- **A worry, turned round.** The citizen developer is not a risk to contain; it is the best thing to happen to software in a long time.
- **Not only citizens.** The employee, the business owner, the expert: the people who know the work.
- **The spreadsheet grown up.** People always built with what they controlled; now they can build applications.
- **The best briefs ever written.** A working app says what the user wants better than any document.
- **The handover is the work.** From explorers to villagers to town planners, with the non-functional requirements added.
- **A vault is a good carrier.** A mini app with its UI and data, versioned, encrypted and distributed.
- **From rent-seeking to empowerment.** Tools that serve people, and business models where people choose to pay.

## A worry, turned round

At a conference today, someone mentioned "citizen developers", attributed to an AWS event, with the tone people use for a problem: employees outside IT building applications that IT will have to clean up. I could not trace the exact quote, but AWS's own definition is neutral enough: "Business users with no or little coding experience, often called citizen developers, can build applications themselves." Gartner describes it as a persona rather than a job title.

I think it is a better way to talk about what has become known as vibe coding, the term Andrej Karpathy coined in February 2025 for coding where you "forget that the code even exists". And I think it is very good news. It is not only citizens, either. It is the employee developer, the business owner developer, the expert in a domain that technology has served badly for decades, building the thing they actually need.

## The spreadsheet grown up

People have always built software with whatever they controlled, and for most of them that was a spreadsheet. A spreadsheet is a user interface and a database in one file, and the business world runs on them, errors and all. In Raymond Panko's audits, as The Register reported, "Of 54 spreadsheets audited between 1997 and 2000, no fewer than 49 were found to contain significant errors". JPMorgan's London Whale model "operated through a series of Excel spreadsheets, which had to be completed manually", and at one point "divided by their sum instead of their average". In October 2020, England's test and trace system lost 15,841 positive cases because an old Excel format "limited the number of rows to 65,536".

Those are not arguments against the people who built them. They are a testament to how badly technology served them: the spreadsheet was the only tool they had that they could change themselves. [The SaaS apocalypse](saas-apocalypse-decided-by-inertia-not-by-ai.md) put it in one line: "Every department will now have people building software the way they build spreadsheets". Now those same people can build full applications, with a real interface, real data and real logic, because they can.

## The best briefs ever written

The most useful thing about an application built by the person who needs it is not the application. It is the brief. Requirements documents have always been the weakest link in software: a description, by someone who knows the work, of something they have never seen, for someone who does not know the work. A working app, built by the user, is a brief that runs. It says exactly what the user wants, what they do first, what they never use, and what matters to them, without anyone having to guess.

That is also where the mistake people make is. The SaaS article called it "treating the brief as if it were already a product". A working app is not yet maintained, secured, documented, tested, versioned or able to scale, and the person who built it usually does not want to do any of that. They want to build it and hand it over.

## The handover is the work

This is where [Wardley maps](why-i-love-wardley-maps.md) help, and why I keep coming back to them. Simon Wardley describes three kinds of people for three stages of anything: explorers, villagers and town planners. The citizen developer is an explorer, and that is exactly what an explorer should be doing: finding what is needed, quickly, by building it. Then the villagers take the brief and stabilise it, harden it and put it into production, and the town planners make it scale, with the non-functional requirements the explorer never had to think about: security, reliability, observability, cost, documentation, support.

The newsroom went through exactly that move: [Explorer to villager](explorer-to-villager-newsroom.md) described slowing down to take what had been built quickly and make it something that can be maintained. With agents, the handover itself becomes cheap and visible: a move from one folder to another and a version bump, logged and reviewable. And the security of the result is now within reach of everyone, as [The eyeballs get cheap](the-eyeballs-get-cheap.md) argued: deep review is no longer only for teams that can pay for it.

## A vault is a good carrier

The piece of the puzzle I think is underrated is where these mini apps live. A spreadsheet is a UI with data behind it, in one file, emailed around, never versioned. An sgit vault can hold the same thing, a small application with its interface and its data, and add what the spreadsheet never had: history, so every change is a commit; keys, so a reader can see without being able to change; encryption, so it can live anywhere; and a clean handover, because the villager clones exactly what the explorer committed.

I already work this way: small applications with a UI and the data behind them, in vaults, as [Custom UIs are not the exception](custom-uis-are-not-the-exception.md) described ("A custom interface per message or moment is not an exception"), and as the wires on this site show, with research desks writing vaults that the site reads. [What sgit is](what-sgit-is.md) is the longer version of why. A vault is a distributed, versioned spreadsheet that can be a whole application, and that is exactly the carrier the citizen developer's work needs on its way to the town planners.

## From rent-seeking to empowerment

The bigger point is what this enables. Industries, practices and people that technology served badly, or served by renting them software they could not change, can now build what they need. That applies to individuals, to teams, to companies, and to countries: [sovereignty is the ability to move](sovereignty-is-the-ability-to-move.md), and the ability to build your own tools is the first step to it. It lets people be creative and scale what they do in ways that were not possible before.

And it changes the business models around it. When the user can build, the business is no longer locking them in; it is serving them well enough that they choose to pay. That is what this newsroom is testing with its reading meter, where readers pay after they have read, and only for what they valued: [Pay after you read](pay-after-you-read.md) is the experiment, and [Paying after the value](paying-after-the-value.md), published alongside this one, is the psychology behind it.

## What this does not claim

- **The conference quote is untraced.** The AWS attribution came from a speaker; AWS's own definition is quoted instead.
- **Spreadsheet errors are old evidence.** Panko's audits are from 1997 to 2000; the London Whale and test and trace cases are well documented.
- **Not every app should be scaled.** Most citizen-built apps will stay small, and should; the handover is for the ones that matter.
- **Vaults are one carrier.** They are the one I use and build; the argument does not depend on them.

If you have people building their own applications and want help turning the best ones into something that lasts, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

A voice memo of mine on 14 October 2026, after a conference, written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. A research agent gathered the evidence and the quotes were checked on the pages themselves. AWS, [What is low-code?](https://aws.amazon.com/what-is/low-code/); Gartner, [citizen developer](https://www.gartner.com/en/information-technology/glossary/citizen-developer); Wikipedia, [Vibe coding](https://en.wikipedia.org/wiki/Vibe_coding); The Register on [Panko's spreadsheet audits](https://www.theregister.com/2006/05/03/buggy_spreadsheet) and on [the test and trace error](https://www.theregister.com/2020/10/05/excel_england_coronavirus_contact_error/); James Kwak on [the London Whale's spreadsheets](https://baselinescenario.com/2013/02/09/the-importance-of-excel); Simon Wardley, [How to organise yourself](https://blog.gardeviance.org/2023/12/how-to-organise-yourself-dangerous-path.html). All read on 14 October 2026.

## Threads

Startups & strategyVaults & method[This article as a graph →](graphs.md#the-citizen-developer)

### Builds on

- [The SaaS apocalypse will be decided by inertia, not by AI](saas-apocalypse-decided-by-inertia-not-by-ai.md) Incumbents and newcomers have the same AI; what separates them is how much past success each has to protect, so inertia decides which SaaS companies survive.
- [Why I love Wardley maps: the best of ours, how I read one, and a map inside a map inside a map](why-i-love-wardley-maps.md) The best of our Wardley maps with their context, why the technique matters, one map read as a story, and a map inside a map inside a map.
- [Go slow to go fast: moving the newsroom from an explorer project to a villager one, with the brief to do it](explorer-to-villager-newsroom.md) The newsroom is live and charging. Move the reader code to its own repo, same bytes and same bugs, then map, test, review and refactor before new features.
- [The eyeballs get cheap: why open source is about to become the most secure software we have, and why secure, sovereign and paid-for meet at the least code in production](the-eyeballs-get-cheap.md) Cheap, deep AI security review gives open source the eyeballs it never had; with sovereignty and paid maintenance, all point at the least code in production.
- [Custom UIs are not the exception: the inbox in 2026, where every message has its own universe](custom-uis-are-not-the-exception.md) Every message has a graph, so it can be shaped for the reader's moment; a custom interface per moment is now how interfaces get made, and each gets a policy.
- [Git for things you cannot put on GitHub](what-sgit-is.md) sgit is git for files you cannot put on GitHub: encrypted before they leave your machine, versioned like git, stored where the server cannot read a byte.
- [Sovereignty is the ability to move: play where the ball is going, take away the dot, and keep a twin that works](sovereignty-is-the-ability-to-move.md) Sovereignty is the ability to move: take away each dot on the map, and keep a twin that works for the minimum viable company, tested in QA.
- [Pay after you read: how a reading meter became a working business model in one afternoon, one release at a time](pay-after-you-read.md) Seven releases in one afternoon turned the reading meter into a working model: pay after you read, and the rating sets the price.
- [Paying after the value: why a balance that can go negative feels different from a subscription, the psychology behind it, and the experiment this newsroom is running](paying-after-the-value.md) Most purchases are bets on future value; a reading balance that can go negative asks for payment when the value is already in view.

### Continued by

- [Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton, who does not see how underwriting agents one by one can last](insurance-for-every-agent.md) Craig A. Linton says agents are too many to underwrite one by one. My reply: that is why each one needs its own insurance.
- [If I were a CISO today: security is the function at the intersection, the first responder with access to everyone, and now it has the energy and the budget to remap how the business works](if-i-were-a-ciso-today.md) First responder, access to everyone, aligned with the business, and the weather has changed: why a CISO should lead the remapping of how a business works.
- [Keep exploring while we rebuild: an app built with Claude over four months, a quote of about 20K to clean it up, and why the move from explorer to villager should be a sequence the user never stops using, not a handover over the wall](keep-exploring-while-we-rebuild.md) An app built with Claude, a quote of about 20K to clean it up, and why moving from explorer to villager should be a sequence the user never stops using.
- [Programming, taught upside down: what Lockhart said about maths applies to code, the tools that got the loop right, and why explorer coding finally starts at the right end](programming-taught-upside-down.md) We teach programming the way Lockhart says we teach maths: concepts first. Explorer coding starts where the hook is.
- [You are a developer, you just do not call it that: what every GenAI founder I know does all day, the sausage factory they never saw, and why the book may be called Generation ZX Founders](you-are-a-developer.md) Every GenAI founder I know is a developer and does not think so. They never saw the sausage factory. So the book may be Generation ZX Founders.
- [Hired for the workflow: why October 2026 is the moment to get into agentic work, why you are more technical than you think, and how the edge starts with the application](hired-for-the-workflow.md) October 2026 is the moment to get into agentic work: companies need AI operators, not model builders, and the edge starts with the application.
- [Who will fix your mess? An answer to HBR's "deployment gap" from what this site has already published: explorers, villagers and town planners, a record of what the agents built, and open source so the answer never depends on one partner](who-will-fix-your-mess.md) HBR's deployment gap, answered from this site's articles: explorers, villagers and town planners, a record the agents keep, and open source.
- [Software vendors should become villagers and town planners: let users explore on top of the product, sell them the maintenance of what they build, and use Firefox as the example of what happens if you don't](software-vendors-as-villagers.md) Users can now rebuild the part of a product they need; what stops them is maintenance. Vendors should sell that, as villagers and town planners.
- [Explorer coding: a better name for what people call vibe coding, what it is good for, and the handover to villagers and town planners before anyone depends on it](explorer-coding.md) Call it explorer coding, not vibe coding: the best thing since the spreadsheet, the best brief there is, and not ready to be in line until villagers take it.
- [The expert founders: why the next startups will be built by the people who know the problem, and why Europe's slower, sceptical money suits them](the-expert-founders.md) Agents make execution cheap, so the people who know the problem can build first. The data favours experts, and Europe's sceptical money suits them.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 127 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=127)

**Posting this article on LinkedIn?** The cover is [the-citizen-developer.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-citizen-developer.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (90 of 150 characters): The citizen developer is good news: the spreadsheet grown up, the best briefs ever written

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-citizen-developer.html)*
