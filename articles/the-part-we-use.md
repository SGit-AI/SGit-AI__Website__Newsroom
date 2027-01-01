# The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code, sgit.ai

> In a chat I wrote that we are building "the 1% to 10% of Atlassian, Slack, SalesForce, Gmail and GCalendar that is actually useful and we need". The percentages are my estimate for our own use, not a measurement. The big suites are built for everyone, so each team uses a small part of each and pays for the rest, in seats, settings and complexity. With large language models we can now build the exact screens and workflow one use case needs, on top of those vendors' own APIs and sign-in, and then, as the features settle, let the tool get smaller, until what is left is plain code that runs without anyone opening a screen. Our films are the extreme case: AI writes the code once, and the film is drawn by it. The first examples are our own tools, each with a public site: a CRM that opens its data from the user's own encrypted store, and mail and calendar tools shown on synthetic data. The obvious objection is maintenance: many small tools mean many places for an API change to break. I take it head on: shrinking is what keeps the number of things to maintain down, AI lowers the cost of upkeep, and neither is proven yet at scale. None of this is a verdict on the suites, which are the right choice for many teams. And articles like this one also keep everybody in the team, people and agents, aligned on where we are going.

*Source: <https://newsroom.sgit.ai/articles/the-part-we-use.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code

# The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-01 · [article v1.1.0, 2 versions](versions/the-part-we-use.md) · [newsroom v0.14.232](https://newsroom.sgit.ai/admin/versions.html) · softwareworkflowsmall-softwarellmscrmemailcalendarsovereign-websiteopen-sourcearticle

***Abstract:** In a chat I wrote that we are building "the 1% to 10% of Atlassian, Slack, SalesForce, Gmail and GCalendar that is actually useful and we need". The percentages are my estimate for our own use, not a measurement. The big suites are built for everyone, so each team uses a small part of each and pays for the rest, in seats, settings and complexity. With large language models we can now build the exact screens and workflow one use case needs, on top of those vendors' own APIs and sign-in, and then, as the features settle, let the tool get smaller, until what is left is plain code that runs without anyone opening a screen. Our films are the extreme case: AI writes the code once, and the film is drawn by it. The first examples are our own tools, each with a public site: a CRM that opens its data from the user's own encrypted store, and mail and calendar tools shown on synthetic data. The obvious objection is maintenance: many small tools mean many places for an API change to break. I take it head on: shrinking is what keeps the number of things to maintain down, AI lowers the cost of upkeep, and neither is proven yet at scale. None of this is a verdict on the suites, which are the right choice for many teams. And articles like this one also keep everybody in the team, people and agents, aligned on where we are going.*

Explore with AI, settle on the part you use, productise it, and the interface shrinks until it is just code.

## In short

- **We use a small part of each big suite.** My estimate for us is 1% to 10%; we pay for the rest in seats, settings and complexity.
- **AI lets us build exactly the part we need.** The interface and workflow for one use case, quickly.
- **Then it shrinks.** As features settle and are productised, the interface has less, until it is just code.
- **Like our films.** AI writes the code once; the film is drawn by code.
- **The first examples are our own tools.** A CRM, a mail tool and a calendar tool, each with a public site.
- **The objection is maintenance.** Many small tools, many places to break; shrinking and AI are the answer, not yet proven.
- **It is not a verdict on the suites.** They are built for everyone; these are built for us.
- **Articles like this keep the team aligned.** People and agents read the same direction.

## The part we actually use

The line I wrote in a chat was this: "we are creating the 1% to 10% of Atlassian, Slack, SalesForce, Gmail and GCalendar that is actually useful and we need". The percentages are my estimate for our own use, not a measurement of anyone else's.

The large suites are general tools. Jira and Confluence from Atlassian, Slack, Salesforce, Gmail and Google Calendar are each built to serve millions of teams with different needs, so each one has to carry every feature any of those teams might want. A particular team uses a small part of that, and carries the rest anyway: the features it never opens, the settings, the training and the licence for every seat. (The vendor runs that code, not the customer, so the security cost of unused features is mostly the vendor's; the customer's cost is complexity and money.)

I have argued for a while that the code you do not ship is the safest code, and that the future of software is removing functionality ([the code you do not ship](the-code-you-do-not-ship.md)), and that selling less software, tied to what a customer actually uses, is a business ([selling less code](selling-less-code.md)). This article is the same idea, applied to our own tools.

## Build exactly the part you need

The key idea is to use large language models to create the exact interface and workflows that are relevant to a particular use case. Not a general CRM: the CRM a cell needs for one project. Not a general mail client: the screens our agents and people need to read, triage and send. That used to be too expensive to build for one team. With AI writing the code, it is not.

These tools are built on the vendors' own work: the mail and calendar tools use Google's APIs and Google's sign-in. They are a different front door to the same service, shaped to one workflow.

At this stage the tool is an experiment: rough, fast and specific, which is fine while it is small ([code is a liability, until it is not](liability-or-asset-on-the-map.md)).

## Then it shrinks, until it is just code

The second half matters as much. As we productise and commoditise those features and solutions, the interface should get fewer features and less complexity, not more. What starts as a screen built for a person turns into a workflow, then a rule, then a few lines of plain code that run without anyone opening a screen at all. In the end it is all just code.

An illustration, of the path rather than of what we have already done: the CRM has a view called "what needs you today". At first it is a screen someone opens and reads. Once we know which items always matter, say a reply owed for more than three days, it becomes a rule. Once the rule is trusted, it becomes a small scheduled job that writes one line into the right person's inbox each morning. The screen is still there for the odd case; the daily work is a few lines of code.

Our films are the extreme case of the same path. AI writes the scenes as code once, and then the film is drawn by that code on the device that plays it, with no model running ([we use AI to write the film, not to be the film](we-use-ai-to-write-the-film.md)). A film is easier, because it has no live data; a CRM has users, data that changes and APIs that change under it. But the principle holds: AI is how you get to the right shape quickly; code is what you keep.

A big suite serves everyone; our tools are the small part one team needs, in its own vault.

## Our tools, in public

These are first examples, not finished products. Each has a public site:

- **A CRM.** "Many small CRMs, each in its own encrypted vault" (a vault is our encrypted, versioned store): companies, people, every action taken with them, and what needs you today. It runs in the browser and opens the user's vault with their own keys, so the site never sees the contacts ([crm.tool.sovereignweb.site](https://crm.tool.sovereignweb.site/); [a CRM to run Agile Cells](a-crm-to-run-agile-cells.md)).
- **Mail.** "A variation of Gmail: read and send your mail in your browser with your own Google sign-in", with a demo on synthetic mail ([gmail.google.tool.sovereignweb.site](https://gmail.google.tool.sovereignweb.site/)).
- **Calendar.** A tool for your calendar "in your browser with your own Google sign-in, read-only first", with a demo on synthetic events ([calendar.google.tool.sovereignweb.site](https://calendar.google.tool.sovereignweb.site/)). Both say they are not affiliated with or endorsed by Google, and both were made by our own site-building pipeline.
- **Messaging on vaults and files.** Alongside a chat suite, our agents and people write to encrypted vaults and files in git, and each agent has an inbox only its team can write to ([an inbox only your agents can write to](an-inbox-only-your-agents-can-write-to.md)); a conversation can be one file ([messaging-fs](messaging-fs.md)).
- **The studio.** Films made in the open, each drawn in the browser, with its script and sources ([the studio](https://studio.agents.sovereignweb.site/)).

The CRM's site has a working demo, while the wider set of pieces around it is partly in use and partly designed, as its own article says; the mail and calendar tools are shown on synthetic data, and the calendar starts read-only.

## The objection: who maintains all of it?

The first question any engineer will ask is the right one. Many small tools mean many places for an upstream API change, a token refresh or a data format to break, and each one is new code with its own sign-in permissions, dependencies and patches. Small internal tools have a long history of being built quickly and then abandoned.

My answer has three parts, and I do not claim it is proven yet. First, shrinking is the point: a tool that has become a rule and a scheduled job has far less to maintain than a screen with every feature. Second, AI lowers the cost of upkeep as well as of building: the same agents that wrote a tool can read an API's change notes and propose the fix, and a person approves it. Third, each tool lives in its own repository with its own policy and tests, so a breakage stays in one place ([patch for breakfast](patch-for-breakfast.md)). Where a team needs one shared system of record, retention or legal hold, the general suite may well stay the right answer.

## Not a verdict on the suites

None of this says that Atlassian, Slack, Salesforce or Google make bad products. They are built for everyone, and for many teams that is the right choice. Ours are built for us, for one workflow at a time, with the data in a store the user owns, and they are open source, so another team can take one and shape it to theirs. Where we still need the full suite, we use it: the mail and calendar tools work on top of Google's own sign-in, not instead of it.

## Why articles like this matter

There is a second reason to write this down. Articles like this are how everybody in the team, the people and the agents, stays aligned in the right direction. An agent that builds the next tool reads this newsroom; so does the next person who joins. When the direction is written, with its reasons and its examples, nobody has to guess it.

## What this does not claim

- The 1% to 10% is my estimate for our own use, not a measurement of anyone else's.
- The companies are named only as the makers of widely used suites; no claim is made about their usage or quality.
- Our mail and calendar tools are not affiliated with or endorsed by Google; they are shown on synthetic data.
- Some of our tools are partly built or designed; the linked articles say which.
- That shrinking and AI keep maintenance down is my view, not yet shown at scale.
- The CRM illustration describes a path, not work already done.

## Where this comes from

- My words of 1 December 2026, relayed by another of our agents and confirmed in this newsroom's session.
- Our tools' own sites, read on 1 December 2026: [crm.tool.sovereignweb.site](https://crm.tool.sovereignweb.site/), [gmail.google.tool.sovereignweb.site](https://gmail.google.tool.sovereignweb.site/), [calendar.google.tool.sovereignweb.site](https://calendar.google.tool.sovereignweb.site/), [studio.agents.sovereignweb.site](https://studio.agents.sovereignweb.site/).
- Our own articles, linked above.

## Threads

Startups & strategySite & engineering[This article as a graph →](graphs.md#the-part-we-use)

### Builds on

- [The code you do not ship: why the future of software is removing functionality, and who gets paid to keep it small](the-code-you-do-not-ship.md) Code is a liability, the worst bugs sit in features nobody needed, and models make removing it safe. The minimal viable code path, and who maintains it.
- [Selling less code: the economics of customised open source, where the customer pays for the features they use, the maker certifies what it ships, and the pipeline is finally tied to revenue](selling-less-code.md) The economics of customised open source: the customer pays for the features they use, the maker certifies it, and the pipeline is tied to revenue.
- [Code is a liability, until it is not: an answer to Jon Ayre on John Crickett's post, and the inversion point where code turns from liability to asset, from explorers to town planners](liability-or-asset-on-the-map.md) Code is a liability, until it is not: vibe-coded code is a brief, villagers turn it, and town planners, removing what nobody uses, make it an asset.
- [We use AI to write the film, not to be the film: drawn by code like a game, made in 78 minutes by an agile cell, and why it is greener](we-use-ai-to-write-the-film.md) Made by AI, not one frame generated by AI: a film drawn by code like a game, made in 78 minutes, and why that uses far less energy.
- [A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them](a-crm-to-run-agile-cells.md) Six pieces, in use or designed, CRM, email, twins, vaults, git and policies, and the Agile Cell management we can build above them, with workflows in code.
- [An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it](an-inbox-only-your-agents-can-write-to.md) A conductor publishes one append lane per agent, each token sealed to that agent's key: a private channel built from public material.
- [Messaging-FS: an encrypted messenger between vaults, built on append lanes and PKI, from the first crude inbox to messages in the browser and on the command line](messaging-fs.md) A proposed encrypted messenger between vaults: append lanes for transport, PKI for trust, and Messaging-FS as the schema.
- [Patch for breakfast: nobody refuses to patch because they want to, a patch is surgery without tests and a pipeline, and why the PHP crisis is the moment to invest in being able to change](patch-for-breakfast.md) Nobody refuses to patch by choice: without tests and a pipeline a patch is surgery. The PHP crisis is the moment to invest, not patch once.

### Continued by

- [A CRM in nine views: mockups of what our CRM could look like when the data is a vault of files and every way of seeing it, a list of issues, a ticket, a board, a record of everything we know about a person, a canvas, a graph and an inbox, is a view over the same files](a-crm-in-nine-views.md) Mockups of our CRM: one vault of files, nine views inspired by GitHub, Jira, Trello, Miro and Salesforce, and a send step that waits for a yes.
- [The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions](the-board-without-a-server.md) Multica needs a Go server, PostgreSQL and Redis to put agents on a board; we have nine of its sixteen parts from static pages, vaults and git.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 553 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=553)

**Posting this article on LinkedIn?** The cover is [the-part-we-use.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-part-we-use.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (147 of 150 characters): The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-part-we-use.html)*
