---
title: A newsroom for decisions: why a big market for what we are building with PrompTugal.news is inside companies, where reporters, editors, historians and translators for each audience turn local facts into situational awareness for the people who decide
date: 2026-12-12
author: Dinis Cruz
author_url: about/index.html
summary: A large market for what we are doing with PrompTugal.news is internal, inside companies. Companies have to make decisions, and decisions can only be made with facts, data and situational awareness. You cannot have situational awareness if you cannot connect the local and the micro to the macro, and the larger the organisation, the more that matters. For years I wanted to hire journalists and reporters into my teams, because during an incident that is what you need: someone whose job is to understand what is going on. Our agent teams already have them, because a reporter turned out to be the way to get value out of what the experts made: we do not ask the expert to describe the thing; we let them define it and work on it, and then we extract the information from their work. Taken further, the stack, the workflows and the agentic flows of this newsroom become a decision platform, one that also translates the message for each audience, their role, culture and environment, which is the idea I started with The Cyber Boardroom. It is not only for incidents: in everyday business the right hand rarely knows what the left hand is doing, and for security many of the signals that matter are business signals. It fits Wardley Maps and the OODA loop, whose point is situational awareness. It has to be built local by local, never by giving agents access to everything, with records signed and encrypted so people see only what they should. And we sell it: I will build one of these newsrooms for a company, at the £20,000 step of our ladder; the technology already works, only the data changes. Every service named here is in beta.
version: v0.14.310
license: https://creativecommons.org/licenses/by/4.0/
tags: promptugal, journalism, decisions, situational-awareness, incident-response, reporters, historian, librarian, cyber-boardroom, translation, enterprise, article
status: published
---

!shot corp-map.webp | images/ | Newsroom roles, and the roles they become inside a company. | concept

## In short {#in-short}

- **A large market is inside companies.** Everything we do with news applies to an organisation, and the larger it is, the more it matters.
- **Decisions need facts.** Facts, data and situational awareness, and that awareness needs the local and the micro connected to the macro.
- **Wardley Maps and the OODA loop.** Situational awareness is one of the purposes of a map; in the decision loop, reporters and the record observe and orient, the editor decides and teams act.
- **I always wanted journalists in my teams.** In an incident, the question is what is going on, and that is a reporter's question.
- **Not only incidents.** In everyday business the right hand rarely knows what the left hand is doing, and agents make that gap wider.
- **Security signals are often business signals.** A drop in profits, in website traffic or in the supply chain says something about risk, and reporters are the people to follow it.
- **Not full access for agents.** Build it local by local, with each person and agent seeing only the data they should, signed and encrypted.
- **Our agent teams already have reporters.** They extract the information from the experts' work, instead of asking the experts to describe it.
- **The newsroom becomes a decision platform.** The record, the graph, the briefings and the translation for each audience.
- **Translation is the part I started with The Cyber Boardroom:** the same facts, said for each reader's role, culture and environment.
- **We sell this.** I will build one of these newsrooms for a company, at the £20,000 step of our ladder; the technology already works, only the data changes.

## Decisions need situational awareness {#awareness}

Companies exist to make decisions. Which product to ship, which supplier to drop, whether to shut a system down at two in the morning. And a decision can only be as good as the facts, the data and the situational awareness behind it.

The term has a well known model behind it. Mica Endsley's 1995 paper in *Human Factors* describes situation awareness in three levels: perceiving the elements around you, understanding what they mean, and projecting what happens next ([Wikipedia's summary](https://en.wikipedia.org/wiki/Situation_awareness), citing Endsley, 1995). Each level depends on the one before: get the first wrong, and the projection is wrong too.

The first level is where organisations fail. The facts exist, but they are local: in a team on call, at a site in another country, in a supplier's email, in a spreadsheet in finance. You cannot have situational awareness if you cannot connect the local and the micro to the macro. In a team of ten, people talk. In an organisation of ten thousand, the facts stay where they were made.

A friend asked me why anyone would pay for information that is already free, and my answer was that [the power is in the local](/articles/why-pay-for-news.html). Inside a company it is the same: the value is in the facts nobody outside the team has seen yet.

## Wardley Maps and the OODA loop {#maps}

Situational awareness is not a side effect of Wardley Maps; it is one of their purposes. Simon Wardley says so in his introduction to mapping: "strategy without an understanding of the context (i.e. without situational awareness) is pretty much worthless", and "the first part of mapping is to improve situational awareness" ([An introduction to Wardley (Value Chain) Mapping](https://blog.gardeviance.org/2015/02/an-introduction-to-wardley-value-chain.html), 2015). A map is a chain of needs, from the user at the top to the capabilities below, placed on four stages of evolution: genesis, custom, product and commodity ([Learn Wardley Mapping](https://learnwardleymapping.com/introduction/)). The good side effect is a picture people can point at and argue about.

In the same post Wardley names the cycle behind his maps: "this is John Boyd's OODA loop". Boyd, a United States Air Force colonel, described deciding as a loop of observe, orient, decide and act, with feedback collected all the way round ([OODA loop](https://en.wikipedia.org/wiki/OODA_loop), via Wikipedia).

That loop is where the newsroom fits. The reporters in each team, and the record they write, are the observe and orient part: facts with sources, joined in a graph and kept by a historian and a librarian. The editor, the decision owner, decides. The teams act. And the next record, written from what the teams did, closes the loop.

!shot corp-ooda.webp | images/ | The decision loop: reporters observe, the record orients, the decision owner decides, teams act. | process

I have used Wardley maps on this site for [deciding what to buy](/articles/decide-then-buy.html), for [code as a liability or an asset](/articles/liability-or-asset-on-the-map.html), and for [why anyone pays for news](/articles/why-pay-for-news.html). Here is the same kind of view for a company's decision newsroom.

!shot corp-wardley.webp | images/ | Wardley-style map, editorial view: extraction, record and translation stay custom; summarising and storage, commodity. | chart

## Why I always wanted journalists {#journalists}

One of the roles I always wanted to hire for my teams was journalists and reporters. Not for marketing. For incidents.

During an incident, the hard question is not technical. It is: what is going on? Who knows what, what has been tried, what has changed in the last hour, and what do we tell the board, the engineers and the regulator? The people fixing the problem should not be the ones answering that, because every minute they spend writing updates is a minute away from the fix.

Good incident practice already separates this. Google's SRE book describes a communication role in incident management as "the public face of the incident response task force", whose duties include "issuing periodic updates to the incident response team and stakeholders", while the operations team "should be the only group modifying the system" ([Managing Incidents](https://sre.google/sre-book/managing-incidents/)). That role is a reporter's job. I wanted it in every team, every day, not only when something breaks. When I said I was [ready for investment](/articles/hire-people-to-lead-the-agents.html), journalists and reporters were first on the list of people I want to hire.

## Not only incidents: the right hand and the left hand {#business}

Incidents make the need obvious, but they are not where it matters more. In normal business activity, in companies and in governments, the challenge I keep meeting is the same: the right hand does not know what the left hand is doing. One business unit is solving a problem another solved last quarter; a team changes a process that three others depend on; a decision is made with half of the facts sitting one floor away.

A newsroom inside the organisation is how the whole business stays aware of what is going on in the whole business. Reporters extract what each unit is doing from its work, the record keeps it, and the briefings tell each part what it needs to know about the others, so business units can align without another meeting.

And this is more important now, not less. Documents, apps, dashboards and agents are multiplying across every organisation, each producing material at a speed no one can read. Without someone whose job is to find out what is going on and say it, the explosion of material makes the left hand even less visible to the right.

## Situational awareness for security {#security}

I also want our journalists for the general situational awareness of the business, and security is where I have felt that gap for years. In application security, for example, the useful questions are rarely only about code: which teams are doing what, which people are on them, what technology is changing, and what is happening with the business.

Many of the security signals that matter have always been business signals. A drop in profitability, a drop in website traffic, a problem in the supply chain: each of these changes what a security team should be looking at, and none of them shows up in a scanner. They are facts a reporter finds by following the business.

Journalists and reporters would be ideal for that. I could not even get them for incidents, which is the first place to add them. If I had had them there, I would have used them everywhere: in the AppSec team, in the conversations about risk, and in the [behaviour policies](/articles/application-behaviour-policies.html) that say what each application may reach and what it would cost if it were taken over.

## Local by local, not full access {#access}

The wrong way to build this is to give agents full access to everything in the organisation and ask them what is going on. That is crazy: one agent with every mailbox, every drive and every system is a risk nobody should accept, and it tells you nothing about who was allowed to know what.

The way to do it is the way we do it here: bit by bit, local by local. A reporter for one team, reading that team's work, with a [behaviour policy](/articles/what-can-your-agent-reach.html) that says what it may reach. Then the next team. The picture of the whole business is built upwards from records each part was allowed to share, not downwards from a copy of everything.

That matters for security, because people must only see the data they are supposed to see. Businesses already have a large body of data governance, classification, need to know and retention, and a newsroom inside a company has to respect it, not route around it. With [a key for every person and agent](/articles/pki-everywhere.html), every record can be signed by whoever made it and encrypted for whoever may read it. Our [data vaults](/articles/how-a-vault-works.html) are a good place to do that: each team's record in its own vault, readable only with the right keys, and the briefings built from what each reader is allowed to open.

!shot corp-access.webp | images/ | Not one agent with every key: a reporter and a key per team, briefings filtered by what each reader may open. | concept

## Our agent teams already have reporters {#reporters}

Our agentic teams have journalists, reporters, historians and librarians, and not because I planned it as an enterprise idea. They turned out to be the way to extract value from what the teams created.

The pattern matters. We do not go to the subject matter expert and ask them to describe what they did. We let the expert define the thing and work on it, and then we extract the information from the work itself.

Some examples from our own records:

- **Four agents as guest writers.** When a reader asked who owns the stop button, four members of the book team answered in their own voices. Each section was written by this newsroom's journalist, briefed only with that member's own files and records, with every quote checked against the book's repository ([who owns the stop button](/articles/who-owns-the-stop-button.html)).
- **A fact check in the night.** When twenty agents made the clips for our Black Hat Europe session overnight, the journalist checked every clip against the newsroom articles it came from, and a clip was corrected at 04:15 ([a talk made overnight](/articles/a-talk-made-overnight.html)).
- **A historian that keeps the record.** The SG/Send team's historian has one mission: "Track every decision, spec change, and architectural evolution so the team always knows what was decided, why it was decided, and what it superseded" ([the jobs that never scaled](/articles/jobs-that-never-scaled.html)). Every company needs that sentence, and in my experience few have anyone doing it.
- **A librarian for everything read.** library.promptugal.news, in beta, catalogues each item with its source, licence, evidence and links ([the librarian](/articles/the-librarian.html)).
- **Briefs that copy across teams.** The book team's conductor wrote 35 briefs between 30 October and 2 November, each answering four questions in a fixed order, and the Web Summit team copied the method on 2 November ([how an agent team briefs its people](/articles/how-an-agent-team-briefs-its-people.html)).

The expert stays the expert. The reporter does the work before and after, which is the work experts dislike and that never scaled.

## The same newsroom, inside a company {#mapping}

Look at a newsroom's roles and each one has a counterpart in an organisation. The reporter becomes the incident reporter, writing the facts while the work goes on. The editor becomes the decision owner, who decides and signs. On-the-record sources become named experts, whose work is the source. Local desks become teams and sites, where the micro facts are. The historian and the librarian become the company's record. And translation for readers becomes briefings for each audience.

This is what [the strategy for PrompTugal.news](/articles/promptugal-strategy.html) describes for a public: be a source of data, with its history and its graph, and create content on top. Inside a company the sources are the teams, and the readers are the people who decide.

!shot corp-flow.webp | images/ | Facts from teams and sites, extracted by reporters, kept as a record, then briefed per audience. | process

## From the micro to the macro {#flow}

We have run this flow in public, on real events.

When the php2shell vulnerabilities broke in October, a site was built in one day by two people and thirteen agents, from an evidence vault of 184 sources ([PHP October 2026, at 8pm](/articles/php-october-at-8pm.html)). At the bottom were the micro facts: the Dutch inventory of affected software had 724 rows, and 61 of them had a fix. At the top, the front page split by reader: fifteen of them, from a curious reader to a CISO and a CFO, each with an answer and a briefing. That is an incident response, written by a newsroom.

When Storm Charles reached Lisbon during Web Summit, about thirty agents built a site overnight with a timeline, every decision and who made it, and every line labelled fact, evidence or hypothesis ([Storm Charles](/articles/storm-charles-a-newsroom-built-in-a-night.html)). Swap the storm for an outage, and that is the room a crisis team needs.

Francesco Marconi's argument that journalism's advantage will come from how we observe the world led us to build [an observation desk](/articles/journalism-becomes-intelligence.html): observe, compare, check, report and update. And [local trust](/articles/local-trust-certified-upwards.html) is the same argument from the other side: the people closest to a place are the ones who can say whether a story about it is right. In a company, the team closest to the system is the one that can say whether the board's picture is right.

## Translation for each audience {#translation}

The last step is the one I have cared about for a long time. The same facts have to reach a board member, an engineer, a regulator and a member of staff, and each of them needs a different first question.

That is the idea behind The Cyber Boardroom, which I started before any of this. I demoed it live at OWASP Global AppSec EU in Lisbon on 28 June 2024, after two months of building it in the open: an assistant that explains cyber security to board members, in their language and at their level ([GenAI in Portuguese, in 2024](/articles/portugal-2024-genai-in-portuguese.html)). What I was exploring was translating content to someone's role, focus, objectives, understanding, language and culture, even the power dynamics in the room ([translate the assumption](/articles/translate-the-assumption.html)). Its public site, [thecyberboardroom.com](https://thecyberboardroom.com), shows a welcome page today, and I will not describe it further here.

With LLMs this can now be done for every stakeholder. [A newsroom for one](/articles/a-newsroom-for-one.html) is the small version: a list for one reader, in an order, with why. The corporate version is the same facts, held once, briefed many times.

## A decision platform {#platform}

Put it together and the stack, the workflows and the agentic flows of this newsroom become a decision platform:

1. **Capture** the micro facts where they happen, from the work itself.
2. **Extract** with reporters, so the experts keep working.
3. **Keep the record,** with sources, history and a graph, maintained by a historian and a librarian.
4. **Decide,** with an editor who owns the call.
5. **Translate,** so each audience gets the facts in its own terms.

Collecting and summarising text is becoming a commodity. What stays close to each company, and has to be built for it, is the extraction, the record and the translation.

## We sell this {#sell}

This is not only an idea. I will build one of these newsrooms for a company that wants one, as a consulting project at the £20,000 step of the ladder our companies share ([the intersection](/articles/the-intersection.html)), alongside the Agent Behaviour Policies and [RiskMandate](https://riskmandate.ai/) work it sits next to. It is the natural next step from the customisation and workflows we already do.

The good part is that the technology is already working: the vaults, the agent teams, the reporters, the record, the graphs and the briefings run every day in this newsroom and on PrompTugal.news. For a company it is the same stack with different data sets: its incidents, its teams, its sites and its audiences, and the behaviour policies that say what each agent may reach.

## What this does not claim {#limits}

- **We do not run this inside any company today.** The examples are our own teams and our public newsroom; a company's newsroom would be built on its own data.
- **Every service named is in beta,** PrompTugal.news, the PHP and Storm Charles sites, the library and The Cyber Boardroom included.
- **Agents do not replace people.** I want journalists and reporters to lead these teams.
- **The Cyber Boardroom is described only from our own articles,** and its public page.

## Where this comes from {#sources}

My own idea, as I explained it on 12 December 2026; written by this site's agent in my voice, and the argument and editorial responsibility are mine. Our records: [the strategy for PrompTugal.news](/articles/promptugal-strategy.html), [when journalism becomes intelligence](/articles/journalism-becomes-intelligence.html), [a newsroom for one](/articles/a-newsroom-for-one.html), [local trust](/articles/local-trust-certified-upwards.html), [ready for investment](/articles/hire-people-to-lead-the-agents.html), [who owns the stop button](/articles/who-owns-the-stop-button.html), [a talk made overnight](/articles/a-talk-made-overnight.html), [the jobs that never scaled](/articles/jobs-that-never-scaled.html), [the librarian](/articles/the-librarian.html), [how an agent team briefs its people](/articles/how-an-agent-team-briefs-its-people.html), [PHP October 2026, at 8pm](/articles/php-october-at-8pm.html), [Storm Charles](/articles/storm-charles-a-newsroom-built-in-a-night.html), [GenAI in Portuguese, in 2024](/articles/portugal-2024-genai-in-portuguese.html), [translate the assumption](/articles/translate-the-assumption.html), [decide, then buy](/articles/decide-then-buy.html), [code is a liability, until it is not](/articles/liability-or-asset-on-the-map.html), [application behaviour policies](/articles/application-behaviour-policies.html), and the sibling article on why anyone pays for news. Outside sources, read on 12 December 2026: Google, *Site Reliability Engineering*, [Managing Incidents](https://sre.google/sre-book/managing-incidents/); [Situation awareness](https://en.wikipedia.org/wiki/Situation_awareness) on Wikipedia, citing M. R. Endsley, "Toward a theory of situation awareness in dynamic systems", *Human Factors* 37(1), 1995; [thecyberboardroom.com](https://thecyberboardroom.com); Simon Wardley, [An introduction to Wardley (Value Chain) Mapping](https://blog.gardeviance.org/2015/02/an-introduction-to-wardley-value-chain.html), 2015; [Learn Wardley Mapping](https://learnwardleymapping.com/introduction/), which presents his book under Creative Commons; and [OODA loop](https://en.wikipedia.org/wiki/OODA_loop) on Wikipedia, for John Boyd's loop. The five figures were drawn for this article; the map is an editorial view, not a measured one.
