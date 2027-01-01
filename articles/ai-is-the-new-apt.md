# AI is the new APT: why "the attack on the DWP was enabled by AI" risks ending the conversation instead of starting it, the Fort Knox that shut the whole building because someone got into the car park, and why the department should publish its post-mortem so that the rest of us can learn, sgit.ai

> On 26 November the Department for Work and Pensions detected an attack, and the next day it took its public-facing services offline as a precaution. On 30 November the Prime Minister told MPs that "the speed and nature of the activity" indicated an attack enabled by AI tools. The access vector and the attacker are still unknown, there is no evidence that personal data was taken, and payments continued. I want to have a pragmatic conversation about this, without criticising the security team, who almost certainly did their best with what they had. For years "we were attacked by an APT" was the safe thing to say, and it deflected the real questions until the news cycle had no energy left for them. "It was AI" risks doing the same. If no data was taken and no payment was disrupted, apart from the self-inflicted shutdown, the attack did not go very deep, and that is the interesting part: a system so fragile that a precaution takes it offline for days. Those are fundamentals, and fundamentals are hard. The attacks that do scale are coming. The best defence we have is to publish what happened, so that others can learn before their turn.

*Source: <https://newsroom.sgit.ai/articles/ai-is-the-new-apt.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / AI is the new APT: why "the attack on the DWP was enabled by AI" risks ending the conversation instead of starting it, the Fort Knox that shut the whole building because someone got into the car park, and why the department should publish its post-mortem so that the rest of us can learn

# AI is the new APT: why "the attack on the DWP was enabled by AI" risks ending the conversation instead of starting it, the Fort Knox that shut the whole building because someone got into the car park, and why the department should publish its post-mortem so that the rest of us can learn

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-02 · [article v1.0.0](versions/ai-is-the-new-apt.md) · [newsroom v0.14.236](https://newsroom.sgit.ai/admin/versions.html) · securityaiincidentspost-mortemgovernmentdwpresilienceopinionarticle

***Abstract:** On 26 November the Department for Work and Pensions detected an attack, and the next day it took its public-facing services offline as a precaution. On 30 November the Prime Minister told MPs that "the speed and nature of the activity" indicated an attack enabled by AI tools. The access vector and the attacker are still unknown, there is no evidence that personal data was taken, and payments continued. I want to have a pragmatic conversation about this, without criticising the security team, who almost certainly did their best with what they had. For years "we were attacked by an APT" was the safe thing to say, and it deflected the real questions until the news cycle had no energy left for them. "It was AI" risks doing the same. If no data was taken and no payment was disrupted, apart from the self-inflicted shutdown, the attack did not go very deep, and that is the interesting part: a system so fragile that a precaution takes it offline for days. Those are fundamentals, and fundamentals are hard. The attacks that do scale are coming. The best defence we have is to publish what happened, so that others can learn before their turn.*

The DWP attack: what ministers and the department said, and the questions that are still open.

## In short

- **"It was AI" is a label, not an explanation,** in the same way "it was an APT" used to be.
- **If no data was taken and payments continued,** the attacker probably did not get very far.
- **The real story is fragility:** a precaution that takes a national service offline for days.
- **These are fundamentals,** and fundamentals are hard: legacy apps, internal systems, too little protection.
- **Publish the post-mortem.** Public bodies should lead, because others need to learn before the attacks scale.

## What we know

The facts are short. Suspicious activity was detected on Thursday 26 November. The next day the DWP took its public-facing services offline, and in the government's words to MPs, "A well-rehearsed plan was then put into action and services were taken offline as a precaution." For days people could not access their accounts, submit or update claims, upload evidence or report changes. Payments continued, about 2.5 million every working day, and there is "no evidence that personal data had been taken" (Pensions Age).

On 30 November, Andy Burnham told the Liaison Committee: "The speed and nature of the activity we observed when the attack became apparent does indicate that this was an attack enabled using AI tools." He ordered an investigation, an expert-led review of the department's digital resilience and a rapid review of cyber defences across government. As BleepingComputer put it on 1 December: "The access vector and the attacker remain unknown."

I want to be clear about one thing before going further. This is not a criticism of the DWP's security team. Teams like that usually do their best with what they have, and pulling the plug when you do not know how far an attacker has gone is often the right call. My concern is with the conversation around it.

## AI is the new APT

For a while, every serious breach was "an APT", an advanced persistent threat. It was the politically correct thing to say. It told everyone that the attacker was sophisticated, probably a state, and that nobody could reasonably have stopped it. And it deflected the real questions: how did they get in, what was already broken, who knew, and what are we changing? By the time those questions should have been asked, the news cycle had no energy left for them.

"It was AI" is starting to play the same role. It is the boogeyman of the moment, and it ends the conversation instead of starting it.

Let me be objective about it. If an attack driven by AI had really been behind this, I would expect two things. First, much more damage: the whole point of AI in an attack is scale and speed, and the stated impact is mostly the shutdown itself. Second, it would most likely not have been detected the way it was. Speed is something you notice; a careful attacker is something you do not. The NCSC's own assessment, published on 3 November, is more useful than the headline: it expects that "many systems will remain vulnerable to attack from AI-cyber tools", and it points defenders at applying "standard cyber security measures promptly and consistently" ([NCSC](https://www.ncsc.gov.uk/report/artificial-intelligence-and-cyber-intrusion)). AI makes known weaknesses easier to find and use. The weaknesses are the story.

## Fort Knox and the car park

The loop: an attack, a name for the attacker, energy and reviews, no post-mortem, and hope.

Here is the analogy I keep coming back to. Imagine Fort Knox shuts down the entire building because somebody got into the car park. Maybe they used something advanced, a drone, and got into the car park, or even into the visitors' area, somewhere they are clearly not supposed to be. Shutting the building may be the prudent thing to do when you do not know where they are. But if getting into the car park can close Fort Knox for days, the drone is not the interesting question. The interesting question is why the building is that fragile.

The same is true here. If the attacker did not reach customer data and did not disrupt payments, apart from the disruption we inflicted on ourselves, then the attack was not very sophisticated, and it did not go very deep. We have had attacks like that for twenty years. Talk to any pen tester who has worked on large public systems and they will describe vulnerabilities that could cause far more damage than this. What is the difference between this attack and those findings? Mostly that this time someone used it, and it became news.

## Fundamentals are hard

I do not like the word simple, because the fundamentals are not simple. My guess, and it is only a guess until a post-mortem says otherwise, is that this will be a familiar story: applications without enough protection, legacy systems, and internal systems that are far more dangerous than anyone would like, connected in ways that mean that when you are unsure, the only safe move is to pull the plug on everything.

That is the real nature of these systems. Most were never designed to sustain this kind of pressure, and the cost of fixing them is high, so the fixes wait. Reviews ordered in the heat of the moment risk spending money on the wrong things if they start from "AI attacked us" rather than "this is what was fragile, and why" ([every risk is already accepted](every-risk-is-already-accepted.md)).

## Publish the post-mortem

What usually happens next is predictable. A burst of news, a committee or two, the boogeyman, then little or no public post-mortem, so nobody else learns, and the next organisation hopes that its attacker turns right instead of left, which is not a strategy, as I write in my book, [One Human, Nine Agents, Nineteen Hours](https://leanpub.com/one-human-nine-agents-nineteen-hours).

Organisations like the DWP should lead the way out of that loop. A public body has a stronger interest in others learning than a company whose shareholders might sue it for publishing internal details, at least until regulation makes everyone do it. Ministers have said they will look at whether the Cyber Security and Resilience Bill's rules should cover government services too; publishing what happened would be a better start than any rule.

So my ask is easy to state, and hard to do: publish as much as you can. How they got in. How far they got. Which systems were fragile and why. What you knew before. What you are changing. Yes, it will be embarrassing, and it may show bad decisions made years ago. Draw the line, and publish anyway. Every other department, council and supplier running the same kinds of systems needs that information more than they need another warning about AI.

## Why now

I think we got away with this for a long time because attackers did not scale. One person, one team, one target at a time. That is changing: the Prime Minister himself said that more attacks assisted by AI were reported to the NCSC in November alone than in the previous six months combined. Attacks that really use that scale will cause disruption and real impact. This is the argument of my talk [The Ultimate Insider](https://the-ultimate-insider.presentation.sgit.ai/index.html), at hack::soho on 29 October, and of the book that tells how it was made: AI agents are "the insider threat that never scaled before", and the infrastructure that has to contain them "was built for static code, and struggles to stay up on its own". A department that has to take its services offline for days as a precaution is that second line, in the news ([a talk built in a day](the-ultimate-insider-case-study.md), [the book is on Leanpub](the-book-is-on-leanpub.md)). If our conversations stay at the level of the boogeyman, we will only have the pragmatic one when it is too late.

That is the conversation I want to have: not who did it, and not whether it was AI, but what is fragile, what we learn, and what we fix first ([attacks rewritten as mandates](attacks-rewritten-as-mandates.md), [resilience when the workforce includes agents](resilience-when-the-workforce-includes-agents.md)).

## What this does not claim

- **I have no inside knowledge of the attack.** Everything here is from public reporting between 27 November and 1 December.
- **The AI attribution may turn out to be right,** in part or in full; my argument is about how it is used, not that it is false.
- **"Did not go very deep" is an inference** from the stated impact: no evidence of data taken, payments continuing.
- **Reports differ on details,** such as 1,400 or 600 staff moved to the phones, and I found no confirmed date for online services coming back.
- **The guess about legacy and internal systems is mine,** until a post-mortem says what happened.

## Where this comes from

[Pensions Age](https://www.pensionsage.com/pa/DWP-cyber-attack-enabled-using-AI-tools-PM-confirms.php) (30 November 2026), [BleepingComputer](https://www.bleepingcomputer.com/news/security/uk-probes-suspected-ai-powered-cyberattack-on-pensions-department/) (1 December) and [Resultsense](https://www.resultsense.com/news/2026-12-01-dwp-cyber-attack-ai-enabled-burnham/) (1 December, summarising The Guardian); the NCSC's assessment [Artificial intelligence and cyber intrusion](https://www.ncsc.gov.uk/report/artificial-intelligence-and-cyber-intrusion) (3 November 2026). Related: [The Ultimate Insider](https://the-ultimate-insider.presentation.sgit.ai/index.html), the talk, and [One Human, Nine Agents, Nineteen Hours](https://leanpub.com/one-human-nine-agents-nineteen-hours), the book; [every risk is already accepted](every-risk-is-already-accepted.md), [attacks rewritten as mandates](attacks-rewritten-as-mandates.md), [resilience when the workforce includes agents](resilience-when-the-workforce-includes-agents.md), [the false positives are the next incident](the-false-positives-are-the-next-incident.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#ai-is-the-new-apt)

### Builds on

- [Every risk is already accepted. The only question is by whom, and for how long.](every-risk-is-already-accepted.md) A risk exists the moment the exposure does, so somebody is already carrying it; the only questions worth asking are who has accepted it and until when.
- [A talk built in a day: the ultimate insider, from an empty repository at 00:16 to the stage at hack::soho at 19:00, by nine agents and one editor, every number from their records](the-ultimate-insider-case-study.md) The ultimate insider, built in a day: 814 commits, 210 releases and 162 wakes by nine agents and one editor, from 00:16 to the stage at 19:00.
- [One Human, Nine Agents, Nineteen Hours is on Leanpub: the book of the day nine AI agents and I built a talk, free to download, pay what you want, and updated as it goes](the-book-is-on-leanpub.md) One Human, Nine Agents, Nineteen Hours is on Leanpub: free as a minimum, pay what you want, every update included.
- [Attacks rewritten as mandates: 28 supply-chain incidents, the column each one was missing, and why the next maintainer is an agent](attacks-rewritten-as-mandates.md) 28 supply-chain attacks read as reach beyond mandate: what a hardened registry stops, what only a written mandate can, and why agents change it.
- [Resilience when the workforce includes agents: what Synergy Six Degrees rates with OCRR, recovers with NeuShield and protects with Actifile, and where RiskMandate, sgit and SHarness meet it](resilience-when-the-workforce-includes-agents.md) What Synergy Six Degrees rates with OCRR and sells with NeuShield and Actifile, and the agent rows RiskMandate, SHarness and sgit add.
- [The false positives are the next incident: Jeremiah Grossman's warning about php2shell scanners, checked against what the evidence holds a day later](the-false-positives-are-the-next-incident.md) Jeremiah Grossman's warning about php2shell scanners, checked against what the evidence holds a day later: loud noise, a quiet signal.

### Continued by

- [Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem](five-questions-the-evening-before.md) Cristian Tracci's five questions for our Black Hat session: delegation, OSCAL and OpenSCAP, policy, liability, the right problem.
- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 554 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=554)

**Posting this article on LinkedIn?** The cover is [ai-is-the-new-apt.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/ai-is-the-new-apt.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (136 of 150 characters): AI is the new APT: why "the attack on the DWP was enabled by AI" risks ending the conversation, and why the post-mortem should be public

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/ai-is-the-new-apt.html)*
