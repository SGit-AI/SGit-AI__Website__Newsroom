---
title: Root causes, not another CISO role: a friend asked what I am doing while hacking makes every company look for security experts, and why I think I can have a bigger impact by executing my current strategy than by taking another CISO job right now
date: 2026-12-14
author: Dinis Cruz
author_url: about/index.html
summary: Speaking of moats, a friend asked, what am I doing? Widespread hacking has become a major issue, and every company and government agency is looking for experts to defend against it. It is a fair question to put to someone who was CISO at Photobox, Moonpig and Holland & Barrett. My answer was that I am working on what they will need when they decide to really invest in the root causes of cyber security: engineering, resilience, risk management, alignment, proprietary lock-in, and all the other non-functional requirements. Hacking is the symptom. This article is the longer answer, and the personal one: I think I can have a much bigger impact on my industry and the wider world by executing my current strategy than by going into another CISO role at the moment. I have never been as productive, or as much in the zone, as I am now, and I do not want to lose it.
version: v0.14.319
license: https://creativecommons.org/licenses/by/4.0/
tags: ciso, root-causes, security, resilience, risk-management, nfrs, open-source, focus, career, reply, article
status: published
---

!shot fu-roots.webp | images/ | Hacking is the symptom; the root causes are engineering, resilience, risk, alignment, lock-in and NFRs. | concept

## In short {#in-short}

- **A friend asked a fair question.** With hacking a major issue and every organisation looking for security experts, what am I doing?
- **My answer:** working on what they will need when they decide to really invest in the root causes of cyber security.
- **The root causes:** engineering, resilience, risk management, alignment, proprietary lock-in, and the other non-functional requirements.
- **Hacking is the symptom.** A new CISO is usually hired to fight the symptom, with a budget for one company.
- **I can have a bigger impact this way,** right now, by executing my current strategy in the open, where the same fix reaches every team that takes it.
- **I have never been as productive, or as in the zone.** I do not want to lose that.

## The question {#question}

My friend, the same one who argued that [a trusted brand is a record](/articles/a-trusted-brand-is-a-record.html) worth building, followed up with a sharper question. Speaking of moats, what am I doing? Widespread hacking has become a major issue, and every company and government agency in the world is looking for experts to help defend against it.

It is a fair question. I was CISO at Photobox, Moonpig, Holland & Barrett and, briefly, Revolut, and CTO at Glasswall. If security experts are in demand, why am I building newsrooms, agent teams and vaults?

My reply, as I sent it: "I'm working on what they will need when they decide to really invest on the root causes of cyber security (which is engineering, resilience, risk management, alignment, proprietary lock-in, and all the other NFRs (Non Functional Requirements))."

## Hacking is the symptom {#symptom}

When a company is hacked, what shows is the attack. What let it happen is rarely the attacker's skill alone. It is the state of the systems, and the decisions behind them.

- **Engineering.** Code nobody can safely change, with no tests and no pipeline, so the fix that is known cannot ship.
- **Resilience.** Systems that fail badly and recover slowly, because nobody designed for failure.
- **Risk management.** Risks nobody named, nobody accepted and nobody funded. I wrote how that should work in [accountable all the way up](/articles/accountable-all-the-way-up.html): a named person accepts each risk for an interval, up to the board.
- **Alignment.** Security that sits apart from the business, saying no, instead of making the business work.
- **Proprietary lock-in.** What you cannot see, cannot fix and cannot leave. A lot of risk hides in software you are not allowed to read.
- **The other non-functional requirements.** Performance, maintainability, observability, the qualities nobody puts in a ticket until they fail.

As a CISO I learned that the way to move these is to bring a resource, not a problem. In one role I [hired the engineers myself](/articles/a-solution-not-a-problem.html) and gave them to the teams. Then we could look at the non-functional requirements and the CI pipeline, everything that made the next fix easier.

## What I am building for the root causes {#building}

The work I do now is aimed at those root causes, in the open, so it can be copied:

- **Engineering with agents, under control.** Teams of agents that write code, each with its own key, a [licence to operate](/articles/give-your-agents-a-licence.html) and a behaviour policy that says what it may do. The [agent observatory](/articles/an-observatory-for-our-agents.html) counted 623 agent identity labels and 19,609 records across 282 public repositories in two weeks.
- **Risk management that reaches the board,** with fractal registers and decisions that can be checked like code.
- **Alignment,** through newsrooms that give the people who decide [situational awareness](/articles/newsroom-for-decisions.html).
- **Less lock-in,** with sovereign websites and vaults that run from static files, owned by whoever runs them.
- **The supply chain,** with a proposal that the people who maintain open source sign off the versions we depend on, and get paid for it, in [who maintains the PHP you run](/articles/who-maintains-the-php-you-run.html).

None of this is the work of one security team. It is the work a whole industry needs, and it is what organisations will buy when they stop only fighting the symptom.

## Why not another CISO role, right now {#why-not}

A CISO role is deep work, and I have done it four times, once briefly. But it is bounded: one company, one budget, one board. A large share of the effort goes on the symptoms of that one company, and when you leave, what you built stays inside it.

What I am doing now has a different shape. Everything is public, under Creative Commons, and built to be copied. A fix for a root cause, written once as a tool, an article or a template, reaches every team that takes it. That is a much larger surface for impact, on my industry and on the wider world, than any single security team I could lead.

It is also about the [places of highest leverage](/articles/places-of-highest-leverage.html). Right now, the place where I can add the value that counts is here: building, writing, shipping and learning from what the market says.

## In the zone {#zone}

And there is a personal reason. I have never been as productive, or as much in the zone, as I am now. This newsroom alone has published more than 640 articles since it started on 13 October 2026, written with agents and checked before release. The agent teams behind the observatory's numbers are working every day on real projects, and each one teaches me something about the next.

That state is rare, and I have learned to protect it. Going back into a CISO role at this moment would trade it for fighting symptoms in one place. I do not want to lose it.

That does not mean no to companies. It means helping them where the root causes are, as an expert and with what we build, and leaving the door open: when they decide to really invest in the root causes, I want to be ready with what they need.

## What this does not claim {#limits}

- **The friend's question is paraphrased;** they stay anonymous. My reply is quoted as I sent it.
- **"Right now" is the point.** This is a decision for this moment, not a rule for every future role.
- **The counts are snapshots:** the observatory's export of 14 December, and this site's article count on the same day.
- **Every service mentioned is beta.**

## Where this comes from {#sources}

A friend's message and my reply, 14 December 2026, and my note on why I want to keep executing my current strategy. My CISO and CTO roles as listed on this site. This site's articles: [a trusted brand is a record](/articles/a-trusted-brand-is-a-record.html), [accountable all the way up](/articles/accountable-all-the-way-up.html), [a solution, not a problem](/articles/a-solution-not-a-problem.html), [give your agents a licence](/articles/give-your-agents-a-licence.html), [an observatory for our agents](/articles/an-observatory-for-our-agents.html), [a newsroom for decisions](/articles/newsroom-for-decisions.html), [who maintains the PHP you run](/articles/who-maintains-the-php-you-run.html), [places of highest leverage](/articles/places-of-highest-leverage.html). Written up and checked by this site's agent, newsroom.writer; the editorial responsibility is mine.
