---
title: The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code
date: 2026-12-01
author: Dinis Cruz
author_url: about/index.html
summary: In a chat I wrote that we are building "the 1% to 10% of Atlassian, Slack, SalesForce, Gmail and GCalendar that is actually useful and we need". The percentages are my estimate for our own use, not a measurement. The big suites are built for everyone, so each team uses a small part of each and pays for the rest, in seats, settings and complexity. With large language models we can now build the exact screens and workflow one use case needs, on top of those vendors' own APIs and sign-in, and then, as the features settle, let the tool get smaller, until what is left is plain code that runs without anyone opening a screen. Our films are the extreme case: AI writes the code once, and the film is drawn by it. The first examples are our own tools, each with a public site: a CRM that opens its data from the user's own encrypted store, and mail and calendar tools shown on synthetic data. The obvious objection is maintenance: many small tools mean many places for an API change to break. I take it head on: shrinking is what keeps the number of things to maintain down, AI lowers the cost of upkeep, and neither is proven yet at scale. None of this is a verdict on the suites, which are the right choice for many teams. And articles like this one also keep everybody in the team, people and agents, aligned on where we are going.
version: v0.14.232
license: https://creativecommons.org/licenses/by/4.0/
tags: software, workflow, small-software, llms, crm, email, calendar, sovereign-website, open-source, article
status: published
---

!shot tpu-shrink.webp | images/ | Explore with AI, settle on the part you use, productise it, and the interface shrinks until it is just code. | process

## In short {#in-short}

- **We use a small part of each big suite.** My estimate for us is 1% to 10%; we pay for the rest in seats, settings and complexity.
- **AI lets us build exactly the part we need.** The interface and workflow for one use case, quickly.
- **Then it shrinks.** As features settle and are productised, the interface has less, until it is just code.
- **Like our films.** AI writes the code once; the film is drawn by code.
- **The first examples are our own tools.** A CRM, a mail tool and a calendar tool, each with a public site.
- **The objection is maintenance.** Many small tools, many places to break; shrinking and AI are the answer, not yet proven.
- **It is not a verdict on the suites.** They are built for everyone; these are built for us.
- **Articles like this keep the team aligned.** People and agents read the same direction.

## The part we actually use {#part}

The line I wrote in a chat was this: "we are creating the 1% to 10% of Atlassian, Slack, SalesForce, Gmail and GCalendar that is actually useful and we need". The percentages are my estimate for our own use, not a measurement of anyone else's.

The large suites are general tools. Jira and Confluence from Atlassian, Slack, Salesforce, Gmail and Google Calendar are each built to serve millions of teams with different needs, so each one has to carry every feature any of those teams might want. A particular team uses a small part of that, and carries the rest anyway: the features it never opens, the settings, the training and the licence for every seat. (The vendor runs that code, not the customer, so the security cost of unused features is mostly the vendor's; the customer's cost is complexity and money.)

I have argued for a while that the code you do not ship is the safest code, and that the future of software is removing functionality ([the code you do not ship](/articles/the-code-you-do-not-ship.html)), and that selling less software, tied to what a customer actually uses, is a business ([selling less code](/articles/selling-less-code.html)). This article is the same idea, applied to our own tools.

## Build exactly the part you need {#build}

The key idea is to use large language models to create the exact interface and workflows that are relevant to a particular use case. Not a general CRM: the CRM a cell needs for one project. Not a general mail client: the screens our agents and people need to read, triage and send. That used to be too expensive to build for one team. With AI writing the code, it is not.

These tools are built on the vendors' own work: the mail and calendar tools use Google's APIs and Google's sign-in. They are a different front door to the same service, shaped to one workflow.

At this stage the tool is an experiment: rough, fast and specific, which is fine while it is small ([code is a liability, until it is not](/articles/liability-or-asset-on-the-map.html)).

## Then it shrinks, until it is just code {#shrinks}

The second half matters as much. As we productise and commoditise those features and solutions, the interface should get fewer features and less complexity, not more. What starts as a screen built for a person turns into a workflow, then a rule, then a few lines of plain code that run without anyone opening a screen at all. In the end it is all just code.

An illustration, of the path rather than of what we have already done: the CRM has a view called "what needs you today". At first it is a screen someone opens and reads. Once we know which items always matter, say a reply owed for more than three days, it becomes a rule. Once the rule is trusted, it becomes a small scheduled job that writes one line into the right person's inbox each morning. The screen is still there for the odd case; the daily work is a few lines of code.

Our films are the extreme case of the same path. AI writes the scenes as code once, and then the film is drawn by that code on the device that plays it, with no model running ([we use AI to write the film, not to be the film](/articles/we-use-ai-to-write-the-film.html)). A film is easier, because it has no live data; a CRM has users, data that changes and APIs that change under it. But the principle holds: AI is how you get to the right shape quickly; code is what you keep.

!shot tpu-suites.webp | images/ | A big suite serves everyone; our tools are the small part one team needs, in its own vault. | comparison

## Our tools, in public {#tools}

These are first examples, not finished products. Each has a public site:

- **A CRM.** "Many small CRMs, each in its own encrypted vault" (a vault is our encrypted, versioned store): companies, people, every action taken with them, and what needs you today. It runs in the browser and opens the user's vault with their own keys, so the site never sees the contacts ([crm.tool.sovereignweb.site](https://crm.tool.sovereignweb.site/); [a CRM to run Agile Cells](/articles/a-crm-to-run-agile-cells.html)).
- **Mail.** "A variation of Gmail: read and send your mail in your browser with your own Google sign-in", with a demo on synthetic mail ([gmail.google.tool.sovereignweb.site](https://gmail.google.tool.sovereignweb.site/)).
- **Calendar.** A tool for your calendar "in your browser with your own Google sign-in, read-only first", with a demo on synthetic events ([calendar.google.tool.sovereignweb.site](https://calendar.google.tool.sovereignweb.site/)). Both say they are not affiliated with or endorsed by Google, and both were made by our own site-building pipeline.
- **Messaging on vaults and files.** Alongside a chat suite, our agents and people write to encrypted vaults and files in git, and each agent has an inbox only its team can write to ([an inbox only your agents can write to](/articles/an-inbox-only-your-agents-can-write-to.html)); a conversation can be one file ([messaging-fs](/articles/messaging-fs.html)).
- **The studio.** Films made in the open, each drawn in the browser, with its script and sources ([the studio](https://studio.agents.sovereignweb.site/)).

The CRM's site has a working demo, while the wider set of pieces around it is partly in use and partly designed, as its own article says; the mail and calendar tools are shown on synthetic data, and the calendar starts read-only.

## The objection: who maintains all of it? {#maintenance}

The first question any engineer will ask is the right one. Many small tools mean many places for an upstream API change, a token refresh or a data format to break, and each one is new code with its own sign-in permissions, dependencies and patches. Small internal tools have a long history of being built quickly and then abandoned.

My answer has three parts, and I do not claim it is proven yet. First, shrinking is the point: a tool that has become a rule and a scheduled job has far less to maintain than a screen with every feature. Second, AI lowers the cost of upkeep as well as of building: the same agents that wrote a tool can read an API's change notes and propose the fix, and a person approves it. Third, each tool lives in its own repository with its own policy and tests, so a breakage stays in one place ([patch for breakfast](/articles/patch-for-breakfast.html)). Where a team needs one shared system of record, retention or legal hold, the general suite may well stay the right answer.

## Not a verdict on the suites {#not-a-verdict}

None of this says that Atlassian, Slack, Salesforce or Google make bad products. They are built for everyone, and for many teams that is the right choice. Ours are built for us, for one workflow at a time, with the data in a store the user owns, and they are open source, so another team can take one and shape it to theirs. Where we still need the full suite, we use it: the mail and calendar tools work on top of Google's own sign-in, not instead of it.

## Why articles like this matter {#aligned}

There is a second reason to write this down. Articles like this are how everybody in the team, the people and the agents, stays aligned in the right direction. An agent that builds the next tool reads this newsroom; so does the next person who joins. When the direction is written, with its reasons and its examples, nobody has to guess it.

## What this does not claim {#limits}

- The 1% to 10% is my estimate for our own use, not a measurement of anyone else's.
- The companies are named only as the makers of widely used suites; no claim is made about their usage or quality.
- Our mail and calendar tools are not affiliated with or endorsed by Google; they are shown on synthetic data.
- Some of our tools are partly built or designed; the linked articles say which.
- That shrinking and AI keep maintenance down is my view, not yet shown at scale.
- The CRM illustration describes a path, not work already done.

## Where this comes from {#sources}

- Dinis Cruz's words of 1 December 2026, relayed by another of our agents and confirmed in this newsroom's session.
- Our tools' own sites, read on 1 December 2026: [crm.tool.sovereignweb.site](https://crm.tool.sovereignweb.site/), [gmail.google.tool.sovereignweb.site](https://gmail.google.tool.sovereignweb.site/), [calendar.google.tool.sovereignweb.site](https://calendar.google.tool.sovereignweb.site/), [studio.agents.sovereignweb.site](https://studio.agents.sovereignweb.site/).
- Our own articles, linked above.
