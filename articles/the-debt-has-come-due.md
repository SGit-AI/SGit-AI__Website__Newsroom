# The debt has come due: we rewarded features and lock-in over non-functional requirements for decades, AI is now finding what nobody paid to fix, and big-bang rewrites will not save us, sgit.ai

> For decades we have rewarded features and user experience over the non-functional requirements, the security, reliability and maintainability that users never see but feel every day. Commercial software had the revenue but rewarded the features that win and lock in customers; open source had the attention to quality but no revenue to pay for it. I do not blame the companies; I blame the economic model, which gave the seat at the table to features, not to the people who knew where the problems were. Now the debt has come due. More than 100,000 CVE identifiers were published in 2026 by 13 November, more than double 2025's total, and VulnCheck's Josh Bressers says AI-driven vulnerability hunting "is driving a majority of what we're seeing". The US government already spends about 80 percent of more than $100 billion a year of IT on running and maintaining existing systems. The answer is not a big-bang rewrite, the mistake we keep making; one system I saw mapped had 456 mission-critical business functions depending on it, and the right move was to move them off one by one. In my view the way out is open source built with the tests, pipelines and documentation that agents now make affordable, paid for by models that reach the maintainers. This newsroom has argued it since October, and the earlier articles are linked below.

*Source: <https://newsroom.sgit.ai/articles/the-debt-has-come-due.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The debt has come due: we rewarded features and lock-in over non-functional requirements for decades, AI is now finding what nobody paid to fix, and big-bang rewrites will not save us

# The debt has come due: we rewarded features and lock-in over non-functional requirements for decades, AI is now finding what nobody paid to fix, and big-bang rewrites will not save us

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-01 · [article v1.1.0, 2 versions](versions/the-debt-has-come-due.md) · [newsroom v0.14.228](https://newsroom.sgit.ai/admin/versions.html) · non-functional-requirementstechnical-debtsecurityvulnerabilitiesopen-sourceeconomicslegacywardley-mapsagentsarticle

***Abstract:** For decades we have rewarded features and user experience over the non-functional requirements, the security, reliability and maintainability that users never see but feel every day. Commercial software had the revenue but rewarded the features that win and lock in customers; open source had the attention to quality but no revenue to pay for it. I do not blame the companies; I blame the economic model, which gave the seat at the table to features, not to the people who knew where the problems were. Now the debt has come due. More than 100,000 CVE identifiers were published in 2026 by 13 November, more than double 2025's total, and VulnCheck's Josh Bressers says AI-driven vulnerability hunting "is driving a majority of what we're seeing". The US government already spends about 80 percent of more than $100 billion a year of IT on running and maintaining existing systems. The answer is not a big-bang rewrite, the mistake we keep making; one system I saw mapped had 456 mission-critical business functions depending on it, and the right move was to move them off one by one. In my view the way out is open source built with the tests, pipelines and documentation that agents now make affordable, paid for by models that reach the maintainers. This newsroom has argued it since October, and the earlier articles are linked below.*

The argument and the articles behind it: a reward system that paid for features, and the debt it left.

## In short

- **We rewarded features, not non-functional requirements.** Security, reliability and maintainability are invisible on the screen, so nobody paid for them.
- **Both sides of the market fell short.** Commercial software had the money but rewarded lock-in; open source cared about quality but had no money.
- **Blame the economic model, not the companies.** The people who knew where the problems were did not have the seat at the table.
- **The debt has come due.** More than 100,000 CVE identifiers in 2026 by 13 November, more than double 2025, much of it from AI-assisted hunting.
- **Vulnerabilities are the canaries; the bugs are the problem.** What gets disclosed is the part the rules make visible.
- **Big-bang rewrites are the mistake.** Map what depends on the old system and move it off, one function at a time.
- **In my view, open source with agents is the way out.** Tests, pipelines and documentation are now affordable, if the money reaches the maintainers.
- **This is not a new argument here.** The newsroom has made the case since October; the links are below.

## What we rewarded

The real challenge in software, and one we will see more and more of, is that for decades we rewarded user experience and features over the non-functional requirements. Those are everything a user does not see on the screen: security, reliability, performance, maintainability, the ability to test and change the code. They "were always invisible to the user", and yet users experience them "every day in the quality of the software".

On the commercial side, the side with the revenue, there has been "a laser-sharp focus" on the product, which is not a bad thing in itself. But a lot of software, explicitly or implicitly, was designed to lock in the customer, and over time you always reward the features that bring more customers, because, in my words, "we didn't create an economic model to pay for that".

Open source, on the other side, often cared more about these things, but "they didn't have enough revenue streams". This newsroom put a number on that gap in October: Germany spends about €27 million a year on its federal website platform, built on PHP, and contributed about €112,000 a year to PHP's security, a ratio of about 241 to 1 ([the maintenance deficit, with evidence](the-maintenance-deficit-with-evidence.md)).

So the storm came from both sides: no economic model that paid for software to be well maintained, or "paid for software to have less features, not more", and an open source world without the people and money to do the work.

## Who had the seat at the table

I do not blame the companies. "I blame the economic model, right? And the reward system."

Many of the vulnerabilities that get found are not sophisticated. They exist because nobody looked, or, more often, because the people who should have looked, or who already knew, "didn't have enough power in the seat at the table". That is the key premise of this article. The seat went to the products, the features and what the customers asked for, not to the engineers who knew where the weak points were.

It is also human. "It's never easy to admit your mistakes. It's never easy to admit that you haven't invested in the past, especially when some of the bugs and some of the issues are pretty damning."

## What gets disclosed, and what does not

When a company says it has patched a vulnerability, it says so largely because it has to. In Europe that is now law: since 11 September 2026, manufacturers under the Cyber Resilience Act must report actively exploited vulnerabilities and severe incidents ([European Commission](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)).

The question nobody has to answer is the other one: how many bugs are being fixed, and how many other issues are found and quietly put "under the rug". Ordinary bugs have no disclosure regime. The vulnerabilities we hear about are the part of the iceberg the rules make visible. I do not know the answer for any company; that is the point.

## The debt has come due

When people talk about technical debt, "well, guess what? The debt is expired now", as I put it: the bill has arrived. We have decades of software built under that reward system, and the tools for finding its weaknesses have changed.

A CVE is a public identifier for one disclosed vulnerability. More than 100,000 CVE identifiers had been published in 2026 by 13 November, "more than double 2025's total", by VulnCheck's count reported in [The Register](https://www.theregister.com/security/2026/11/13/this-years-bug-count-just-passed-100k/5309882); Black Kite counted 100,009 by 18 November ([Black Kite](https://blackkite.com/reports/100k-cve-report-2026)). VulnCheck's director of coordinated vulnerability disclosure, Josh Bressers, told The Register: "There's no denying the fact that vulnerability hunting with AI is driving a majority of what we're seeing." Counts also grow for other reasons, such as more organisations assigning identifiers, so the total is a signal, not a measure of risk.

A separate measure, in different units: Anthropic's Glasswing project reported 23,019 vulnerabilities of all severities found by 22 May, of which it estimated 6,202 high or critical ([Anthropic](https://www.anthropic.com/research/glasswing-initial-update)). By 2 November it had disclosed 5,087 across 680 open source projects, and knew of 629 that had been patched ([Anthropic's disclosure dashboard](https://red.anthropic.com/2026/cvd/)). Every one of those patches is work for a maintainer, often an unpaid one.

The flood is not the same as a catastrophe. According to the same report in The Register, about 1.4 percent of 2026's CVEs, 1,363, are in VulnCheck's own catalogue of known exploited vulnerabilities (its KEV list). But the time to exploitation is shrinking, from a median of 120 days in 2025 to 80 in the first half of 2026, and The Register reports CrowdStrike's finding that, from January to June, 88 percent of the exploitation it saw using public proof-of-concept code came within 48 hours of that code's release. The window in which an organisation that cannot patch is safe is closing.

And the debt was already the biggest line in the budget. The US Government Accountability Office reports that federal agencies spend more than $100 billion a year on IT and cyber investments, and typically about 80 percent of it on operating and maintaining existing systems ([GAO-25-107795](https://www.gao.gov/products/gao-25-107795)).

## The canaries and the bugs

I have always seen vulnerabilities as the canaries in the coal mine: edge cases with large implications, and the ones that get the headlines. "But if you really want to look at the real problem, look at the bugs, right? And also look at the type of bugs that we have."

In my view, software ships bugs that other industries would not accept in their products. We get away with it because customers have little choice: often there is no real competition, or changing is very hard, most people cannot see what is going on and "just click OK", and with SaaS services "it's all done behind the scenes".

## Big-bang rewrites are the mistake

Replacing the old system in one go is not the answer; it is part of the problem. The economic model was "all based on replacing software", and we made the same mistake over and over. The people who understood a system leave or are let go. A refresh begins with the story that the old one was bad, which is always easy to tell about an under-invested product. And the new project starts on technology that "is going to be legacy by the time you finish it".

If you try to replace a system you do not understand, without good tests, without non-functional requirements by design, without good CI pipelines, the idea that a new one will work "even if it has better tech, is a dream". It fails when it meets the real world: it does not work, or not as well as the old one, or not for all the cases the old one handled.

I remember one replacement that was done properly. When the team mapped the legacy system, "there were 456 mission critical business functions that depend on it". So much for just replacing it. They moved those functions off one by one, refactoring each out, until they could unplug the old system. That is the town planner's work, the stage where code is industrialised and where removing code and features is part of the job, as this newsroom described in [code is a liability, until it is not](liability-or-asset-on-the-map.md). It is also why the ability to change safely is the investment that matters, as in [patch for breakfast](patch-for-breakfast.md): without tests and a pipeline, a patch is surgery.

## Foundations not built for agents

There is a second debt. Most of our fundamental databases, systems and workflows "were not designed for the agents", which is the argument of [the ultimate insider](ultimate-insider-three-collisions.md). Many databases have no version control, cannot take more than a fixed number of requests per second, and cannot roll back, and they are joined by "interconnections that nobody understands". Agents meet those foundations at a speed and scale no human insider ever did.

## The way out, in my view

The solution "is not to throw more money to this in the way that we've done before, because it's not going to work". I think open source is the key, and that agents open a new period for software development, because they make affordable the work the old model never paid for.

This rests on my own experience, so I state it as my view, not as a measured result. In the code I work on now, I have never had so much documentation, so many workflows and so many checks in place: so many non-functional requirements. There are still bugs, but "we have a pipeline that allows this to be fixed, and we have all sorts of checks and balances, and this will scale a lot more".

The money has to reach the people who maintain the code. curl, for one, ended its bug bounty in January 2026, and its maintainer explains why in his own words ([Daniel Stenberg](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)). This newsroom's proposals for that are a line for maintaining the core platforms in every project's budget, delivering something every month ([maintaining the core platforms](maintaining-the-core-platforms.md)), and versions signed off by their maintainers, with buyers who require the signature, so money flows down the chain ([who maintains the PHP you run?](who-maintains-the-php-you-run.md)). Selling customised open source with fewer features is another: it ties the pipeline and the non-functional requirements to revenue ([selling less code](selling-less-code.md)). I have an interest there, which is stated below.

Software runs the world, so we have to start doing it properly, and that means knowing which stage a piece of code is at: when to vibe code (explore quickly with AI, knowing the result is a draft), when to productise it, and when to industrialise it. At the last stage the code is read and owned, not generated and forgotten. "It's actually about having proper non-functional requirements."

**If you buy software**, three questions help: how quickly does the vendor patch, and can it show you; how is the product tested before each release; and how would you leave, with your data, if you had to.

## It is not new

None of this is a new argument here. The figure at the top shows how these pieces connect. In date order:

- [The maintenance deficit, with evidence](the-maintenance-deficit-with-evidence.md) (23 October): open source's business model fails the people who maintain it, 241 to 1.
- [Who maintains the PHP you run?](who-maintains-the-php-you-run.md) (23 October): versions signed off by their maintainers, and money that flows down the chain.
- [Patch for breakfast](patch-for-breakfast.md) (24 October): nobody refuses to patch on purpose; without tests and a pipeline, a patch is surgery.
- [Simplified, or outsourced?](simplified-or-outsourced.md) (25 October): map the risk before you move it.
- [You can feel good engineering](you-can-feel-good-engineering.md) (27 October): agent teams make the engineering gaps show.
- [Selling less code](selling-less-code.md) (30 October): every feature costs maintenance and attack surface.
- [Town planners for mission-critical code](town-planners-for-mission-critical-code.md) (14 November): read, certify and test every line, and use AI to scale that work.
- [Maintaining the core platforms](maintaining-the-core-platforms.md) (22 November): a budget line for the platforms every project runs on.
- [Code is a liability, until it is not](liability-or-asset-on-the-map.md) (28 November): explorers, villagers and town planners.
- [The ultimate insider](ultimate-insider-three-collisions.md) (first published on sgit.ai): agents, and infrastructure that cannot hold them.

## What this does not claim

- It does not say AI-found vulnerabilities are mostly being exploited: about 1.4 percent of 2026's CVEs are in VulnCheck's known-exploited list.
- CVE totals count published identifiers; they differ by source and date, and grow for reasons other than AI.
- It makes no claim about how many bugs any named company fixes quietly; that is the question, not a finding.
- That agents make non-functional requirements affordable is my view from my own projects, not a measured result.
- The 456 business functions are from my own experience; the system and organisation are not named.
- I have an interest: we sell customised open source software and the pipelines described here.

## Where this comes from

- My words, dictated on 1 December 2026, quoted as recorded or paraphrased where noted.
- The Register, "This year's bug count just passed 100K", Jessica Lyons, 13 November 2026: [theregister.com](https://www.theregister.com/security/2026/11/13/this-years-bug-count-just-passed-100k/5309882) (the VulnCheck count, Josh Bressers' words, the KEV share, time to exploitation, CrowdStrike's 48-hour figure).
- Black Kite, 100K CVE report, 18 November 2026: [blackkite.com](https://blackkite.com/reports/100k-cve-report-2026)
- Anthropic, Glasswing initial update, 22 May 2026: [anthropic.com](https://www.anthropic.com/research/glasswing-initial-update) ; disclosure dashboard, updated 2 November 2026: [red.anthropic.com](https://red.anthropic.com/2026/cvd/)
- European Commission, Cyber Resilience Act reporting: [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)
- US GAO, GAO-25-107795, 17 July 2025: [gao.gov](https://www.gao.gov/products/gao-25-107795)
- Daniel Stenberg, "The end of the curl bug-bounty", 26 January 2026: [daniel.haxx.se](https://daniel.haxx.se/blog/2026/01/26/the-end-of-the-curl-bug-bounty/)
- All read on 1 December 2026. First research by writer-10's researcher; every figure checked against its source by this writer's researcher. Before publication the draft was read by a panel of five synthetic readers (a CTO, a CISO, an open source maintainer, a small business owner and a sceptical engineer); this version answers their main points: clearer units, the rewrite claim made precise, the remedy marked as my view, the maintainers' load, plain definitions and questions for buyers.

## Threads

Site & engineeringStartups & strategy[This article as a graph →](graphs.md#the-debt-has-come-due)

### Builds on

- [The maintenance deficit, with evidence: a follow-up to Dion Wiggins on why open source's business model fails the people who maintain it, checked against the PHP story's own data](the-maintenance-deficit-with-evidence.md) Dion Wiggins' maintenance deficit ratio, checked, with the PHP story's evidence, and why open source's business model pays the wrong layer.
- [Code is a liability, until it is not: an answer to Jon Ayre on John Crickett's post, and the inversion point where code turns from liability to asset, from explorers to town planners](liability-or-asset-on-the-map.md) Code is a liability, until it is not: vibe-coded code is a brief, villagers turn it, and town planners, removing what nobody uses, make it an asset.
- [Patch for breakfast: nobody refuses to patch because they want to, a patch is surgery without tests and a pipeline, and why the PHP crisis is the moment to invest in being able to change](patch-for-breakfast.md) Nobody refuses to patch by choice: without tests and a pipeline a patch is surgery. The PHP crisis is the moment to invest, not patch once.
- [The ultimate insider: agents, the infrastructure that cannot hold them, and risk management that cannot keep up](ultimate-insider-three-collisions.md) Agents, the infrastructure meant to contain them, and risk management run on spreadsheets are arriving at once, and together they are one scenario.
- [Maintaining the core platforms as a cost item in every project: a line sized to the project, delivering something every month, and what four weeks of php2shell data say happens without it](maintaining-the-core-platforms.md) Every project should budget for maintaining the platforms it runs on, sized to it and visible monthly; a month of php2shell data shows the gap.
- [Who maintains the PHP you run? A version signed off by the people who maintain it, buyers who require that signature, and money that flows down the chain: a follow-up to the maintenance deficit](who-maintains-the-php-you-run.md) Versions signed off by their maintainers, buyers who require it, and money that flows down the chain, scaled by Gen AI.
- [Selling less code: the economics of customised open source, where the customer pays for the features they use, the maker certifies what it ships, and the pipeline is finally tied to revenue](selling-less-code.md) The economics of customised open source: the customer pays for the features they use, the maker certifies it, and the pipeline is tied to revenue.
- [Simplified, or outsourced? A reply to Nadzeya Stalbouskaya on removing servers and databases: the risk is real, so map it, move only to real commodities, and ask who would certify what you now depend on](simplified-or-outsourced.md) A reply to Nadzeya Stalbouskaya: removing servers simplifies only if you move to real commodities, so map it and ask who would certify it.
- [You can feel good engineering: the weight, the speed and the smoothness of it, why agent teams make the gaps show, and how to keep a constant velocity](you-can-feel-good-engineering.md) Good engineering has a presence you can feel; agent teams make the gaps show, and pushing the limits shows where to fix.
- [Town planners for mission-critical code: the US ground stop of 13 November is a case for teams that read, certify and test every line, and for using AI to make that work scale, not to skip it](town-planners-for-mission-critical-code.md) The US ground stop is a case for town planner teams that certify every line, and for AI that makes that work scale.

### Continued by

- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told](the-identity-lost-at-the-gate.md) One git push gave code execution on GitHub's storage servers. GitHub responded well; the harder questions are about identity, detection and who was told.
- [Keep exploring while we rebuild: an app built with Claude over four months, a quote of about 20K to clean it up, and why the move from explorer to villager should be a sequence the user never stops using, not a handover over the wall](keep-exploring-while-we-rebuild.md) An app built with Claude, a quote of about 20K to clean it up, and why moving from explorer to villager should be a sequence the user never stops using.
- [Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem](five-questions-the-evening-before.md) Cristian Tracci's five questions for our Black Hat session: delegation, OSCAL and OpenSCAP, policy, liability, the right problem.
- [Regulation is Europe's superpower, and now it can scale: how agent cells that carry the non-functional requirements, and fractal semantic graphs of the law, could make NIS2, the Cyber Resilience Act and the AI Act workable for every company, written as the start of a conversation with Cristian Tracci of ECSO](regulation-is-europes-superpower.md) Regulation is Europe's superpower; agent cells that carry the requirements and fractal semantic graphs of the law could make it scale.
- [Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents](humans-in-control-of-ai.md) A reply to the Prime Minister's call for AI safeguards: humans in control, and a walking tour of how one small team does it with its agents.
- [The next generation of tools: from Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale, and most damage came from systems nobody paid to fix](the-next-generation-of-tools.md) From Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale; most damage came from systems nobody paid to fix.
- [Nobody needs to break the maths: Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper, because cryptography is one small layer of security](nobody-needs-to-break-the-maths.md) Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper: cryptography is one small layer of security.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 549 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=549)

**Posting this article on LinkedIn?** The cover is [the-debt-has-come-due.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-debt-has-come-due.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (135 of 150 characters): The debt has come due: we rewarded features over non-functional requirements for decades, and AI is now finding what nobody paid to fix

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-debt-has-come-due.html)*
