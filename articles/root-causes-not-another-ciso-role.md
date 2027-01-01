# Root causes, not another CISO role: a friend asked what I am doing while hacking makes every company look for security experts, and why I think I can have a bigger impact by executing my current strategy than by taking another CISO job right now, sgit.ai

> Speaking of moats, a friend asked, what am I doing? Widespread hacking has become a major issue, and every company and government agency is looking for experts to defend against it. It is a fair question to put to someone who was CISO at Photobox, Moonpig and Holland & Barrett. My answer was that I am working on what they will need when they decide to really invest in the root causes of cyber security: engineering, resilience, risk management, alignment, proprietary lock-in, and all the other non-functional requirements. Hacking is the symptom. This article is the longer answer, and the personal one: I think I can have a much bigger impact on my industry and the wider world by executing my current strategy than by going into another CISO role at the moment. I have never been as productive, or as much in the zone, as I am now, and I do not want to lose it.

*Source: <https://newsroom.sgit.ai/articles/root-causes-not-another-ciso-role.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Root causes, not another CISO role: a friend asked what I am doing while hacking makes every company look for security experts, and why I think I can have a bigger impact by executing my current strategy than by taking another CISO job right now

# Root causes, not another CISO role: a friend asked what I am doing while hacking makes every company look for security experts, and why I think I can have a bigger impact by executing my current strategy than by taking another CISO job right now

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-14 · [article v1.0.0](versions/root-causes-not-another-ciso-role.md) · [newsroom v0.14.319](https://newsroom.sgit.ai/admin/versions.html) · cisoroot-causessecurityresiliencerisk-managementnfrsopen-sourcefocuscareerreplyarticle

***Abstract:** Speaking of moats, a friend asked, what am I doing? Widespread hacking has become a major issue, and every company and government agency is looking for experts to defend against it. It is a fair question to put to someone who was CISO at Photobox, Moonpig and Holland & Barrett. My answer was that I am working on what they will need when they decide to really invest in the root causes of cyber security: engineering, resilience, risk management, alignment, proprietary lock-in, and all the other non-functional requirements. Hacking is the symptom. This article is the longer answer, and the personal one: I think I can have a much bigger impact on my industry and the wider world by executing my current strategy than by going into another CISO role at the moment. I have never been as productive, or as much in the zone, as I am now, and I do not want to lose it.*

Hacking is the symptom; the root causes are engineering, resilience, risk, alignment, lock-in and NFRs.

## In short

- **A friend asked a fair question.** With hacking a major issue and every organisation looking for security experts, what am I doing?
- **My answer:** working on what they will need when they decide to really invest in the root causes of cyber security.
- **The root causes:** engineering, resilience, risk management, alignment, proprietary lock-in, and the other non-functional requirements.
- **Hacking is the symptom.** A new CISO is usually hired to fight the symptom, with a budget for one company.
- **I can have a bigger impact this way,** right now, by executing my current strategy in the open, where the same fix reaches every team that takes it.
- **I have never been as productive, or as in the zone.** I do not want to lose that.

## The question

My friend, the same one who argued that [a trusted brand is a record](a-trusted-brand-is-a-record.md) worth building, followed up with a sharper question. Speaking of moats, what am I doing? Widespread hacking has become a major issue, and every company and government agency in the world is looking for experts to help defend against it.

It is a fair question. I was CISO at Photobox, Moonpig, Holland & Barrett and, briefly, Revolut, and CTO at Glasswall. If security experts are in demand, why am I building newsrooms, agent teams and vaults?

My reply, as I sent it: "I'm working on what they will need when they decide to really invest on the root causes of cyber security (which is engineering, resilience, risk management, alignment, proprietary lock-in, and all the other NFRs (Non Functional Requirements))."

## Hacking is the symptom

When a company is hacked, what shows is the attack. What let it happen is rarely the attacker's skill alone. It is the state of the systems, and the decisions behind them.

- **Engineering.** Code nobody can safely change, with no tests and no pipeline, so the fix that is known cannot ship.
- **Resilience.** Systems that fail badly and recover slowly, because nobody designed for failure.
- **Risk management.** Risks nobody named, nobody accepted and nobody funded. I wrote how that should work in [accountable all the way up](accountable-all-the-way-up.md): a named person accepts each risk for an interval, up to the board.
- **Alignment.** Security that sits apart from the business, saying no, instead of making the business work.
- **Proprietary lock-in.** What you cannot see, cannot fix and cannot leave. A lot of risk hides in software you are not allowed to read.
- **The other non-functional requirements.** Performance, maintainability, observability, the qualities nobody puts in a ticket until they fail.

As a CISO I learned that the way to move these is to bring a resource, not a problem. In one role I [hired the engineers myself](a-solution-not-a-problem.md) and gave them to the teams. Then we could look at the non-functional requirements and the CI pipeline, everything that made the next fix easier.

## What I am building for the root causes

The work I do now is aimed at those root causes, in the open, so it can be copied:

- **Engineering with agents, under control.** Teams of agents that write code, each with its own key, a [licence to operate](give-your-agents-a-licence.md) and a behaviour policy that says what it may do. The [agent observatory](an-observatory-for-our-agents.md) counted 623 agent identity labels and 19,609 records across 282 public repositories in two weeks.
- **Risk management that reaches the board,** with fractal registers and decisions that can be checked like code.
- **Alignment,** through newsrooms that give the people who decide [situational awareness](newsroom-for-decisions.md).
- **Less lock-in,** with sovereign websites and vaults that run from static files, owned by whoever runs them.
- **The supply chain,** with a proposal that the people who maintain open source sign off the versions we depend on, and get paid for it, in [who maintains the PHP you run](who-maintains-the-php-you-run.md).

None of this is the work of one security team. It is the work a whole industry needs, and it is what organisations will buy when they stop only fighting the symptom.

## Why not another CISO role, right now

A CISO role is deep work, and I have done it four times, once briefly. But it is bounded: one company, one budget, one board. A large share of the effort goes on the symptoms of that one company, and when you leave, what you built stays inside it.

What I am doing now has a different shape. Everything is public, under Creative Commons, and built to be copied. A fix for a root cause, written once as a tool, an article or a template, reaches every team that takes it. That is a much larger surface for impact, on my industry and on the wider world, than any single security team I could lead.

It is also about the [places of highest leverage](places-of-highest-leverage.md). Right now, the place where I can add the value that counts is here: building, writing, shipping and learning from what the market says.

## In the zone

And there is a personal reason. I have never been as productive, or as much in the zone, as I am now. This newsroom alone has published more than 640 articles since it started on 13 October 2026, written with agents and checked before release. The agent teams behind the observatory's numbers are working every day on real projects, and each one teaches me something about the next.

That state is rare, and I have learned to protect it. Going back into a CISO role at this moment would trade it for fighting symptoms in one place. I do not want to lose it.

That does not mean no to companies. It means helping them where the root causes are, as an expert and with what we build, and leaving the door open: when they decide to really invest in the root causes, I want to be ready with what they need.

## What this does not claim

- **The friend's question is paraphrased;** they stay anonymous. My reply is quoted as I sent it.
- **"Right now" is the point.** This is a decision for this moment, not a rule for every future role.
- **The counts are snapshots:** the observatory's export of 14 December, and this site's article count on the same day.
- **Every service mentioned is beta.**

## Where this comes from

A friend's message and my reply, 14 December 2026, and my note on why I want to keep executing my current strategy. My CISO and CTO roles as listed on this site. This site's articles: [a trusted brand is a record](a-trusted-brand-is-a-record.md), [accountable all the way up](accountable-all-the-way-up.md), [a solution, not a problem](a-solution-not-a-problem.md), [give your agents a licence](give-your-agents-a-licence.md), [an observatory for our agents](an-observatory-for-our-agents.md), [a newsroom for decisions](newsroom-for-decisions.md), [who maintains the PHP you run](who-maintains-the-php-you-run.md), [places of highest leverage](places-of-highest-leverage.md). Written up and checked by this site's agent, newsroom.writer; the editorial responsibility is mine.

## Threads

Agents & policy[This article as a graph →](graphs.md#root-causes-not-another-ciso-role)

### Builds on

- [A trusted brand is a record: a friend's five steps on why only trusted news brands will do well, where I agree, and how we can help a newsroom build that trust from acts anyone can check, not from claims](a-trusted-brand-is-a-record.md) A friend argues only trusted news brands will do well. I agree, and trust is a record anyone can check: names, sources, versions, corrections, review.
- [Accountable all the way up: a reply to Yair Millenbach on naming a human owner, and the fractal workflow that takes each risk from operator to board](accountable-all-the-way-up.md) A reply to Yair Millenbach: every agent needs a named human owner, and every risk a chain of acceptances from the operator to the board.
- [A solution, not a problem: a coach sent me a link to a product he could not sell me, what that moment teaches about business, security teams, bookshops and travel agents, and why RiskMandate has been making the same mistake](a-solution-not-a-problem.md) A coach sent a link to a product he could not sell: why business, security teams and RiskMandate should give solutions, not problems.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [An observatory for our agents: 623 agent identities, 19,609 records and 282 public repositories in two weeks, read from commit trailers and key files and drawn as a galaxy, a timeline, a directory and a network you can open in a browser](an-observatory-for-our-agents.md) A public page draws two weeks of our agents: 623 identities, 19,609 records and 282 repositories, read from what they sign, with plain limits.
- [A newsroom for decisions: why a big market for what we are building with PrompTugal.news is inside companies, where reporters, editors, historians and translators for each audience turn local facts into situational awareness for the people who decide](newsroom-for-decisions.md) A newsroom for decisions: the reporters, historians and translators in our agent teams belong inside companies, turning local facts into awareness.
- [Who maintains the PHP you run? A version signed off by the people who maintain it, buyers who require that signature, and money that flows down the chain: a follow-up to the maintenance deficit](who-maintains-the-php-you-run.md) Versions signed off by their maintainers, buyers who require it, and money that flows down the chain, scaled by Gen AI.
- [Places of highest leverage: where to focus when the agents can go in every direction, told with three days of real steps](places-of-highest-leverage.md) Where to focus when agents can go in every direction: the place of highest leverage, shown on three days of real steps, two walked back and one parked.

### Continued by

- [If I were a CISO today: security is the function at the intersection, the first responder with access to everyone, and now it has the energy and the budget to remap how the business works](if-i-were-a-ciso-today.md) First responder, access to everyone, aligned with the business, and the weather has changed: why a CISO should lead the remapping of how a business works.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 651 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=651)

**Posting this article on LinkedIn?** The cover is [root-causes-not-another-ciso-role.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/root-causes-not-another-ciso-role.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (125 of 150 characters): Root causes, not another CISO role: why executing my current strategy has a bigger impact right now, and why I am in the zone

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/root-causes-not-another-ciso-role.html)*
