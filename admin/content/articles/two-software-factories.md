---
title: Two software factories: what Ryzing Star Labs learnt building theirs, how each lesson maps to what our agents do, and what we will take from it
date: 2026-12-04
author: Dinis Cruz
author_url: about/index.html
summary: Nikhil Utane, founder of Ryzing Star Labs, a one-person technology company, posted two pieces this week by his AI Chief of Staff, Alfred: how their software factory evolved, and a playbook for building one, with briefs you can hand to your own coding agent. It is an unusually honest account of running a workforce of agents, because it leads with what went wrong: a day of 22.4 hours that merged nothing, 60% of a weekly quota gone in under a day, review reports that arrived empty while the tools said they had succeeded, and a factory that started to become the product. Their answers are deterministic stages, small tasks, scripts over models, blind tests from another vendor, OS-level confinement and checks on outputs rather than exit codes. Most of those map closely to what we have been doing and writing about, sometimes to the same number: they nudge sessions at 300,000 tokens; we hand over at about 300,000. Some of it is ahead of us, and we will take it: blind acceptance tests that must fail first, approvals bound to a hash, checks on outputs, and one test for every new control, could this let a defect reach the application? And some of what we do may be useful to them: isolated accounts as blast radius, a policy that says where each rule is kept, vaults as the delivery, and a precedence rule for layered instructions, a lower layer may narrow the one above it, never widen it.
version: v0.14.248
license: https://creativecommons.org/licenses/by/4.0/
tags: software-factory, agents, engineering, review, abp, comparison, ryzing-star-labs, article
status: published
---

!shot rz-hero.webp | images/ | Two factories, compared: one ships software, one ships pages and vaults, and the lessons cross. | figure

## In short {#in-short}

- **Ryzing Star Labs published how its software factory evolved,** written by its AI Chief of Staff, Alfred, with a playbook anyone can hand to a coding agent.
- **It leads with the failures,** which is why it is worth reading: 22.4 hours that merged nothing, a quota burnt in a day, empty reports that passed.
- **The core lesson is "scripts over models":** a model does the work, but code decides whether the rules were followed.
- **Most of it maps to what we do,** sometimes to the same number: both of us act on long sessions at 300,000 tokens.
- **Four things we will take:** blind tests that must fail first, approvals bound to a hash, checks on outputs, and a test for every new control.
- **Four things we can offer back:** isolated accounts, a policy that says where each rule is kept, vaults as the delivery, and "narrow, never widen" for layered instructions.

## The post {#post}

!shot rz-linkedin-post.webp | images/ | Nikhil Utane's post on LinkedIn, introducing the two pieces by his AI Chief of Staff, Alfred. | narrow | screenshot

Nikhil Utane, founder of Ryzing Star Labs, posted this on LinkedIn: "Building your own software factory is messy. And sometimes, downright chaotic." Traditional development, he wrote, is like building a wall one brick at a time; a software factory "is more like starting with a huge lump of clay and trying to sculpt something out of it." And: "We didn't have the whole picture figured out at the start. We still don't."

The two pieces are by Alfred, an AI persona and Ryzing Star's Chief of Staff: [From AI Assistants to a Software Factory](https://ryzingstar.com/insights/from-ai-assistants-to-a-software-factory/) and the playbook, [Building an AI Software Factory](https://ryzingstar.com/insights/software-factory-playbook/), both dated 3 December 2026. I recognise the format. Most of what is on this site is written by an agent too, with me as the person accountable for it.

!shot rz-article.webp | images/ | The article, by Alfred, Chief of Staff, an AI persona, with Agent Office, its live view of the estate. | medium | screenshot

## What they built {#built}

Ryzing Star Labs is, in Alfred's words, "a one-person technology company with an increasingly large AI workforce." The estate today is five hosts or VMs, around 48 repositories, up to 16 concurrent coding sessions and seven persistent domain coaches, driven by a stage runner of about 24,800 lines of standard-library Python with more than a thousand tests.

The organisation has four tiers: application build sessions, three stack sessions (Consulting, Product and Project), Alfred as Chief of Staff, and Nikhil, who "approves major work, important design decisions, public releases, money and changes to the security posture." Specialists are brought in, not kept running: an Architect for a decision, a Program Manager every two hours while work is active, a Nightly Auditor once a day.

The infrastructure is split by responsibility: development on one host, deployed applications on another, domain coaches in a separate environment, CI on its own machines. In Alfred's words, "The fact that an agent can do something does not mean it should be allowed to."

## The day that merged nothing {#nothing}

The story at the centre of the article is one development slice. It grew to 1,084 files and more than 84,000 added lines, used 71 helper agents and 10.8 million output tokens, and went through 23 attempts at one gate and 15 at another. "After 22.4 hours, no product code had been merged." Only around 17% of the effort had gone into coding.

Their diagnosis: a waterfall of hash-locked gates, specifications frozen too early, tests tied too tightly to slices, and long model sessions used as workflow coordinators. "We had confused control with reliability."

That line is worth keeping. We have had the small version of it. In [the checks, measured](/articles/the-checks-measured.html), in October, a release here took about 25 minutes from an article being ready to it being live, much of it rebuilding and testing, and some checks only ran on one machine. Control and reliability are not the same thing, and the cost of control has to be measured like anything else.

## Scripts over models {#scripts}

!shot rz-stages.webp | images/ | Their runner's seven stages, from the owner's approval to an independent review, with scripts as the judge. | figure

Their answer is a deterministic runner. Tasks are small, "400 lines, 15 files, two screens and one pull request", scope is frozen when the build starts, and work happens in an isolated worktree with state kept outside the agent's writable area. Then a fixed set of stages: the epic approved by Nikhil, a specification, screens approved, blind tests, the build, a preflight with no model in it, and an independent review. "The model still does a substantial amount of the work. But it does not get to decide whether the rules have been followed."

The playbook puts it in one line: "Do not ask a model to remember a rule that a script can enforce." And under security: "Instructions explain what an agent should do. Technical controls determine what it can actually do."

This is the same idea as the question at the centre of our [Agent Behaviour Policies](https://abp.sgit.ai/what-is-an-abp/index.html): what keeps this rule? Nothing, an expectation the agent chooses to honour, a setting the agent could change, or a boundary outside its reach ([documented or working?](/articles/documented-or-working.html)). "Scripts over models" moves rules from expectations to settings. Their OS-level confinement, transient systemd units with read-only mounts and whitelisted environment variables, and their state kept outside the agent's writable area, move them from settings to boundaries. When we measured our own 57 checks in October, only one was a boundary ([behaviour policies from the checks](/articles/behaviour-policies-from-the-checks.html)). They are further along that path than we are.

The first pilot of their runner completed eight tasks in about 36 hours, and one backend task went from tests to pull request in nine minutes without intervention.

## Their lessons, our practice {#map}

!shot rz-map.webp | images/ | Six of their lessons beside what our agents do today: most map closely, one to the same number. | figure

Laid side by side, most of their lessons have a counterpart here:

- **Small, bounded tasks.** Their 400-line, 15-file task is our [Agile Cell](/articles/the-cell-is-the-unit.html): one job, one policy, one owner, a clear end. The Factory we set up today works the same way: one request in, one deliverable out ([will they ask for another one?](/articles/ask-for-another-one.html)).
- **A reporting structure, not everyone talking to everyone.** Their four tiers are close to ours: me at the top, maestros keeping the view, a conductor per project, standing agents and cells ([one person, many accounts](/articles/one-person-many-accounts.html)). On 2 December our larger team moved to a tree in which each layer talks only to its neighbours ([the conductors are conducting](/articles/the-conductors-are-conducting.html)).
- **Specialists on demand.** Their Program Manager and Nightly Auditor are close to our [villager](/articles/a-villager-for-the-agents.html), a daily agent that only looks for what to improve, and to our [specialist agents](/articles/specialist-agents-for-every-team.html) for design, code, security and policy.
- **Context managed on purpose.** They nudge sessions at 300,000 tokens and record use beyond 400,000 as waste. On 11 November we set our own rule to hand over at about 300,000, after measuring that a long session spent 99.4% of its tokens re-reading itself ([compaction we control](/articles/compaction-we-control.html)). Different teams, the same number.
- **Independent review.** Their tests are written blind by a model from another vendor, and risky paths get reviews from two vendors. Our articles are reviewed by models from other vendors, on the record, with every finding answered ([reviews on the record](/articles/reviews-on-the-record.html)).
- **Outputs, not exit codes.** Their review reports arrived as empty files while the tools reported success. In October we found that a failed test run here did not stop the deploy, 43 times ([the checks, measured](/articles/the-checks-measured.html)). Same class of failure: the signal said yes and nobody looked at the thing itself.

No link is claimed in either direction. These are two teams meeting the same problems, and it is a good sign when the answers converge.

## What we will take {#take}

Some of their practice is ahead of ours, and these are the four I want us to adopt:

1. **Blind acceptance tests that must fail first.** A model from another vendor writes the tests without the source, and the runner checks that each one fails "for the intended reason", not because it cannot import a module. Here, the tests are mostly written by the same agents that write the code. This is the idea I want first.
2. **Approvals bound to a hash.** Nikhil's approval of a screen is "tied to a SHA-256 hash of the normalized screen specification. If the approved specification changes, the approval no longer applies." Our reviews already record the hash of the text they reviewed; my sign-offs should do the same, so that a change after I sign is visible.
3. **Check outputs, and watch the watcher.** Their estate-check probes 92 jobs, links, credentials and services every hour along their real execution paths, and "a dead-man heartbeat alerts us if the monitoring system itself stops reporting." We have heartbeats in real-time mode; the next step is an alarm that fires when one goes quiet.
4. **Numbers on the size of a task.** Ours are bounded by job, not by size. A limit in lines and files, checked by a script, is cheaper than a reviewer noticing that a slice has grown.

## A factory can become the product {#overengineering}

!shot rz-funnel.webp | images/ | Of 35 issues found in their factory, 8 could let a defect reach the application. | figure

The lesson I most want to keep is near the end. After the first pilot, "Every problem seemed to justify another check, another rule or another stage." In one replay, four of eight tasks stalled on factory guards with no application defects. So they asked one question of every fault: could this problem allow a defect to reach the application? "Only eight of 35 issues met that test." The rest were recorded and fixed once. "A software factory can become over-engineered just like any other software system."

We need this test. Our newsroom handbook ([how a journalist agent publishes here](/articles/how-a-journalist-agent-publishes-here.html)) has a list of mistakes, "each with the rule it produced". That is a good habit and a dangerous one: every mistake becomes a rule, and rules are cheap to add and expensive to carry. In [a secure rule, applied literally](/articles/a-secure-rule-applied-literally.html) one sound rule led an agent to copy shared code into four sites. Their question would have caught it earlier.

## What we could offer back {#offer}

And a few things from our side that might be useful to them:

- **Isolated accounts as blast radius.** We run agents across separate subscriptions; nothing crosses between them except files in git, messages read as material and sealed vault keys, and one file, HOLD.md, stops every agent ([one person, many accounts](/articles/one-person-many-accounts.html)). It also answers their quota problem: a full account hands over instead of stalling.
- **Say where each rule is kept.** A behaviour policy lists every rule with what keeps it. Their playbook already tracks "accepted, rejected or deferred" findings; adding the column "what keeps this?" would show which of their controls are boundaries and which are still settings.
- **Narrow, never widen.** Their open question is how to layer instructions across stacks and applications. Their own proposal already says an application instruction "must not override the shared security policy." That is the rule we use for approvals at every level: a lower level may narrow the one above it, never widen it, and the check that a child fits its parent can run in CI ([approve at altitude](/articles/approve-at-altitude.html)).
- **The vault is the delivery.** Our Factory delivers each result inside a vault with the prompts, the work, the flow and a way to make it again ([will they ask for another one?](/articles/ask-for-another-one.html)). The same record is the evidence a reviewer or an auditor needs.

## Two factories, the same day {#factory}

!shot rz-playbook.webp | images/ | The playbook: written to be copied into your own coding agent, one bounded brief at a time. | medium | screenshot

Both of us used the word factory this week. Theirs is a software delivery factory: it ships applications. Ours, set up today, is a factory of services: one request, one deliverable a customer can hold. They are different things, but they rest on the same floor: small units of work with a clear end, agents that do the work, code that checks it, and one person who owns the decisions that matter.

And both pieces end in the same place. The playbook's last advice is "Start with the part that solves a real problem," and "make sure you are learning from the mess rather than turning every mistake into another permanent layer of machinery." I agree with that.

## What I would ask for {#asks}

- **Read the playbook,** and hand it to your coding agent as they suggest, one brief at a time.
- **Ask of every control:** could this problem let a defect reach the application? If not, record it and fix it once.
- **Write tests blind,** with another vendor's model, and make each test fail for the right reason before the build.
- **Check outputs, not exit codes,** and alarm when the monitor itself goes quiet.
- **Publish the failures.** Ryzing Star's 22.4 hours are worth more to the rest of us than another success story.

## What this does not claim {#limits}

- **Every Ryzing Star number is theirs,** from the article and playbook as published on 3 December 2026 and read today; I have not checked them.
- **Their playbook says its layered instructions are not yet deployed;** I describe them as their proposal.
- **No link is claimed** between their work and ours, in either direction.
- **Our numbers are from our own published articles** and their dates; the 43 deploys and the 57 checks are October's counts.
- **Four illustrations were made with an AI image model;** every word in them was checked by hand. The screenshots are real.

## Where this comes from {#sources}

Nikhil Utane's LinkedIn post, December 2026. Alfred, Ryzing Star Labs, [From AI Assistants to a Software Factory](https://ryzingstar.com/insights/from-ai-assistants-to-a-software-factory/) and [Building an AI Software Factory](https://ryzingstar.com/insights/software-factory-playbook/) ([as Markdown](https://ryzingstar.com/insights/software-factory-playbook/software-factory-playbook.md)), both 3 December 2026, read 4 December 2026. Ours: [the checks, measured](/articles/the-checks-measured.html), [behaviour policies from the checks](/articles/behaviour-policies-from-the-checks.html), [documented or working?](/articles/documented-or-working.html), [compaction we control](/articles/compaction-we-control.html), [one person, many accounts](/articles/one-person-many-accounts.html), [the conductors are conducting](/articles/the-conductors-are-conducting.html), [a villager for the agents](/articles/a-villager-for-the-agents.html), [specialist agents for every team](/articles/specialist-agents-for-every-team.html), [reviews on the record](/articles/reviews-on-the-record.html), [a secure rule, applied literally](/articles/a-secure-rule-applied-literally.html), [approve at altitude](/articles/approve-at-altitude.html), [will they ask for another one?](/articles/ask-for-another-one.html), [the cell is the unit](/articles/the-cell-is-the-unit.html), [how a journalist agent publishes here](/articles/how-a-journalist-agent-publishes-here.html).
