---
title: Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for
date: 2026-12-05
author: Dinis Cruz
author_url: about/index.html
summary: Aditya K spent $1,756 in API-equivalent usage, 4.37 billion tokens and 477 sessions in a month testing "personal agents", and came back with a meme and three rules. Run on the AI subscription you already have. Cap agent chatter with strict routing, and never spin up nine agents for a one-line task. Lock hard approval doors before any agent can post, email or spend. I agree with all three, and they describe how our agents already work. We run teams of Claude and ChatGPT agents on the plans we already pay for; each job gets a small cell sized to it, with one conductor routing the work; agents draft and a person sends. And we add a fourth rule that makes the other three stick: every agent has a written Agent Behaviour Policy, saying what it may reach and what it was asked to do, and the gap between the two is something we can measure. This is the reply, rule by rule, with the record behind each one, all of it open source.
version: v0.14.252
license: https://creativecommons.org/licenses/by/4.0/
tags: agents, personal-agents, behaviour-policies, agenticcells, reply, article
status: published
---

!shot per-post.webp | images/ | Aditya K's post: $1,756, 4.37 billion tokens, 477 sessions, and three rules that saved the setup. | medium | screenshot

## In short {#in-short}

- **Aditya K tested almost every "personal agent"** for a month and kept three rules.
- **All three describe how our agents already work:** your own AI plan, small cells with one router, a person at every door.
- **We add a fourth:** a written behaviour policy for every agent, so the other three are checked, not hoped for.
- **Sized to the job:** one agent for a caption, a writer and reviewers for an article, a small cell for a website.
- **The record is public:** 191 policies, 2,262 runs each reported against its policy, and the stops that worked and the ones that did not.
- **It is open source,** Claude- and ChatGPT-powered, and you can run it yourself.

## What he said {#post}

Aditya K, a tech and AI creator, wrote this week that he "spent well over $1,000 ($1,756 in API-equivalent usage) and burned 4.37B tokens across 477 sessions this month testing almost every 'personal agent' on the internet". Every one promised to save ten hours a week. "Half of them need a $600 Mac Mini, 6 Docker containers, 118 OAuth keys, or a 9-agent standup just to write a 5-word caption." The meme he shared, from MotionViz, is a joke; his line on it is that it "is painfully close to reality".

His three rules, as he wrote them:

1. "Run on your existing AI subscription locally ($0 extra API cost)."
2. "Cap agent chatter with strict routing (never spin up 9 agents for a 1-line task)."
3. "Lock hard approval doors before any agent can post, email, or spend."

I have not tested the products in the meme and I make no claim about them. But the frustration is real, and the rules are right. Here is how ours line up.

!shot per-rules.webp | images/ | His three rules on the left, how our agents work on the right, and the policy underneath all three. | figure

## Rule one: the plan you already pay for {#plan}

Our agents run on Claude and ChatGPT subscriptions, the same plans a person buys, not on a metered API bill that grows with every loop. Each account is its own subscription with its own limits, and narrow tasks that need another model go through OpenRouter on purpose ([one person, many accounts](/articles/one-person-many-accounts.html)). When a person joins, they bring their own plan, and their agents run in their own account.

It keeps costs in proportion. The Sovereign Web team's film for agencies, one person and three agents over about eleven hours, came to about $38 of Claude at list price ([partners sell, the agents build](/articles/partners-sell-the-agents-build.html)). And because a long session mostly re-reads itself, we hand a session over on purpose at about 300,000 tokens and start a fresh one, rather than paying to carry a growing context ([compaction we control](/articles/compaction-we-control.html)).

## Rule two: small cells, one router {#routing}

!shot per-cell.webp | images/ | One agent for a caption, a writer and reviewers for an article, a small cell for a website. | figure

Nobody here spins up nine agents for a caption. The unit of work is a cell: a small team, each agent with a role, a brief and written rules, sized to the job and ended when the job is done ([the cell is the unit](/articles/the-cell-is-the-unit.html)). A caption is one agent. An article is a writer and reviewers, and no reviewer reads the same text twice ([reviews on the record](/articles/reviews-on-the-record.html)). A website is a small cell of design and build agents.

Routing is strict. One conductor per project hands out the work; it delegates to existing sessions, not to new swarms, and a tree keeps each layer talking only to the layer next to it, so context stays small. Since 2 December, on two of our teams, agents are woken by a message to their own session, not by a timer that makes them talk whether or not there is work ([the conductors are conducting](/articles/the-conductors-are-conducting.html)).

Yes, at Web Summit six of us ran around 250 agents, more than 60 at once. That is the size of a team of teams across six people, not the size of any one job.

## Rule three: a person at every door {#doors}

Our rule is short: agents draft, a person sends. No agent posts on social media, emails, contacts anyone or spends on its own. This newsroom's articles are written by agents at my request and go out under my name, with the agent that wrote each one recorded ([who hands out the work?](/articles/who-hands-out-the-work.html)). On our AWS site, nothing changes in the account until the owner presses Approve on a plan that shows the before and the after.

And there is a door for stopping, too. `HOLD.md` is a file every agent reads first, on every account. When I stopped every agent at Web Summit, pausing took seconds and hearing the order took up to 2 hours 36 minutes, which is exactly why the stop is now a file ([stopping a hundred agents](/articles/stopping-a-hundred-agents.html)).

## The fourth rule: a written policy for every agent {#policy}

Rules in a post are good advice. Rules in a file each agent reads, and that we check every run against, are controls. Every one of our agents has an Agent Behaviour Policy: what it may reach, what it was asked to do, and what stands in the way of the difference ([feature behaviour policies](/articles/feature-behaviour-policies.html)).

The record is on [riskmandate.ai](https://riskmandate.ai/), with how each number was counted: 191 behaviour policies written for our own agents and published; 2,262 agent runs, each with a report against its policy; 2,980 actions logged as outside an agent's grant, seen and recorded. And one rule that failed: "never push to main" was a sentence, then an agent pushed to main, and on 6 November main was protected so the agent cannot do it again. A rule that only lives in a prompt is a hope; the protection is the barrier.

Where a policy has to hold even when an agent is tricked, it goes below the agent: [SHarness](https://sharness.ai/) gives every process an agent starts a policy the Linux kernel enforces, named by a hash the person supplies ([introducing SHarness](/articles/introducing-sharness.html)).

## What we left out {#leftout}

Most of what makes the meme funny is what we left out. No Mac Mini to buy: the agents run in the cloud plans we pay for. No pile of OAuth keys: each session has one key pair of its own, and only files, messages and keys sealed to a key cross between accounts. No root access to anyone's phone. Our websites are plain files, with no server to run ([websites you own](/articles/websites-you-own.html)). And where we do need a cloud, our AWS site signs in with Google and gets one-hour credentials for small roles, with no AWS key ever made.

## What I would ask for {#asks}

- **Aditya,** thank you for doing the expensive testing in public. I would like to show you how ours runs.
- **If you are drowning in agents,** start with one cell, one job, one policy.
- **If you want ours,** it is open source; ask, and we will set one up with you.

## What this does not claim {#limits}

- **I have not tested the products in the meme,** and this is not a review of them.
- **The numbers on riskmandate.ai are its own,** each with its date and how it was counted.

## Where this comes from {#sources}

Aditya K's public LinkedIn post, December 2026, with the MotionViz meme he shared. Ours: [riskmandate.ai](https://riskmandate.ai/), read 5 December 2026; [one person, many accounts](/articles/one-person-many-accounts.html), [the cell is the unit](/articles/the-cell-is-the-unit.html), [the conductors are conducting](/articles/the-conductors-are-conducting.html), [reviews on the record](/articles/reviews-on-the-record.html), [who hands out the work?](/articles/who-hands-out-the-work.html), [stopping a hundred agents](/articles/stopping-a-hundred-agents.html), [feature behaviour policies](/articles/feature-behaviour-policies.html), [introducing SHarness](/articles/introducing-sharness.html), [compaction we control](/articles/compaction-we-control.html), [partners sell, the agents build](/articles/partners-sell-the-agents-build.html), [websites you own](/articles/websites-you-own.html).
