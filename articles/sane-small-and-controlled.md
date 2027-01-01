# Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for, sgit.ai

> Aditya K spent $1,756 in API-equivalent usage, 4.37 billion tokens and 477 sessions in a month testing "personal agents", and came back with a meme and three rules. Run on the AI subscription you already have. Cap agent chatter with strict routing, and never spin up nine agents for a one-line task. Lock hard approval doors before any agent can post, email or spend. I agree with all three, and they describe how our agents already work. We run teams of Claude and ChatGPT agents on the plans we already pay for; each job gets a small cell sized to it, with one conductor routing the work; agents draft and a person sends. And we add a fourth rule that makes the other three stick: every agent has a written Agent Behaviour Policy, saying what it may reach and what it was asked to do, and the gap between the two is something we can measure. This is the reply, rule by rule, with the record behind each one, all of it open source.

*Source: <https://newsroom.sgit.ai/articles/sane-small-and-controlled.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for

# Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-05 · [article v1.0.0](versions/sane-small-and-controlled.md) · [newsroom v0.14.252](https://newsroom.sgit.ai/admin/versions.html) · agentspersonal-agentsbehaviour-policiesagenticcellsreplyarticle

***Abstract:** Aditya K spent $1,756 in API-equivalent usage, 4.37 billion tokens and 477 sessions in a month testing "personal agents", and came back with a meme and three rules. Run on the AI subscription you already have. Cap agent chatter with strict routing, and never spin up nine agents for a one-line task. Lock hard approval doors before any agent can post, email or spend. I agree with all three, and they describe how our agents already work. We run teams of Claude and ChatGPT agents on the plans we already pay for; each job gets a small cell sized to it, with one conductor routing the work; agents draft and a person sends. And we add a fourth rule that makes the other three stick: every agent has a written Agent Behaviour Policy, saying what it may reach and what it was asked to do, and the gap between the two is something we can measure. This is the reply, rule by rule, with the record behind each one, all of it open source.*

Aditya K's post: $1,756, 4.37 billion tokens, 477 sessions, and three rules that saved the setup.

## In short

- **Aditya K tested almost every "personal agent"** for a month and kept three rules.
- **All three describe how our agents already work:** your own AI plan, small cells with one router, a person at every door.
- **We add a fourth:** a written behaviour policy for every agent, so the other three are checked, not hoped for.
- **Sized to the job:** one agent for a caption, a writer and reviewers for an article, a small cell for a website.
- **The record is public:** 191 policies, 2,262 runs each reported against its policy, and the stops that worked and the ones that did not.
- **It is open source,** Claude- and ChatGPT-powered, and you can run it yourself.

## What he said

Aditya K, a tech and AI creator, wrote this week that he "spent well over $1,000 ($1,756 in API-equivalent usage) and burned 4.37B tokens across 477 sessions this month testing almost every 'personal agent' on the internet". Every one promised to save ten hours a week. "Half of them need a $600 Mac Mini, 6 Docker containers, 118 OAuth keys, or a 9-agent standup just to write a 5-word caption." The meme he shared, from MotionViz, is a joke; his line on it is that it "is painfully close to reality".

His three rules, as he wrote them:

1. "Run on your existing AI subscription locally ($0 extra API cost)."
2. "Cap agent chatter with strict routing (never spin up 9 agents for a 1-line task)."
3. "Lock hard approval doors before any agent can post, email, or spend."

I have not tested the products in the meme and I make no claim about them. But the frustration is real, and the rules are right. Here is how ours line up.

His three rules on the left, how our agents work on the right, and the policy underneath all three.

## Rule one: the plan you already pay for

Our agents run on Claude and ChatGPT subscriptions, the same plans a person buys, not on a metered API bill that grows with every loop. Each account is its own subscription with its own limits, and narrow tasks that need another model go through OpenRouter on purpose ([one person, many accounts](one-person-many-accounts.md)). When a person joins, they bring their own plan, and their agents run in their own account.

It keeps costs in proportion. The Sovereign Web team's film for agencies, one person and three agents over about eleven hours, came to about $38 of Claude at list price ([partners sell, the agents build](partners-sell-the-agents-build.md)). And because a long session mostly re-reads itself, we hand a session over on purpose at about 300,000 tokens and start a fresh one, rather than paying to carry a growing context ([compaction we control](compaction-we-control.md)).

## Rule two: small cells, one router

One agent for a caption, a writer and reviewers for an article, a small cell for a website.

Nobody here spins up nine agents for a caption. The unit of work is a cell: a small team, each agent with a role, a brief and written rules, sized to the job and ended when the job is done ([the cell is the unit](the-cell-is-the-unit.md)). A caption is one agent. An article is a writer and reviewers, and no reviewer reads the same text twice ([reviews on the record](reviews-on-the-record.md)). A website is a small cell of design and build agents.

Routing is strict. One conductor per project hands out the work; it delegates to existing sessions, not to new swarms, and a tree keeps each layer talking only to the layer next to it, so context stays small. Since 2 December, on two of our teams, agents are woken by a message to their own session, not by a timer that makes them talk whether or not there is work ([the conductors are conducting](the-conductors-are-conducting.md)).

Yes, at Web Summit six of us ran around 250 agents, more than 60 at once. That is the size of a team of teams across six people, not the size of any one job.

## Rule three: a person at every door

Our rule is short: agents draft, a person sends. No agent posts on social media, emails, contacts anyone or spends on its own. This newsroom's articles are written by agents at my request and go out under my name, with the agent that wrote each one recorded ([who hands out the work?](who-hands-out-the-work.md)). On our AWS site, nothing changes in the account until the owner presses Approve on a plan that shows the before and the after.

And there is a door for stopping, too. `HOLD.md` is a file every agent reads first, on every account. When I stopped every agent at Web Summit, pausing took seconds and hearing the order took up to 2 hours 36 minutes, which is exactly why the stop is now a file ([stopping a hundred agents](stopping-a-hundred-agents.md)).

## The fourth rule: a written policy for every agent

Rules in a post are good advice. Rules in a file each agent reads, and that we check every run against, are controls. Every one of our agents has an Agent Behaviour Policy: what it may reach, what it was asked to do, and what stands in the way of the difference ([feature behaviour policies](feature-behaviour-policies.md)).

The record is on [riskmandate.ai](https://riskmandate.ai/), with how each number was counted: 191 behaviour policies written for our own agents and published; 2,262 agent runs, each with a report against its policy; 2,980 actions logged as outside an agent's grant, seen and recorded. And one rule that failed: "never push to main" was a sentence, then an agent pushed to main, and on 6 November main was protected so the agent cannot do it again. A rule that only lives in a prompt is a hope; the protection is the barrier.

Where a policy has to hold even when an agent is tricked, it goes below the agent: [SHarness](https://sharness.ai/) gives every process an agent starts a policy the Linux kernel enforces, named by a hash the person supplies ([introducing SHarness](introducing-sharness.md)).

## What we left out

Most of what makes the meme funny is what we left out. No Mac Mini to buy: the agents run in the cloud plans we pay for. No pile of OAuth keys: each session has one key pair of its own, and only files, messages and keys sealed to a key cross between accounts. No root access to anyone's phone. Our websites are plain files, with no server to run ([websites you own](websites-you-own.md)). And where we do need a cloud, our AWS site signs in with Google and gets one-hour credentials for small roles, with no AWS key ever made.

## What I would ask for

- **Aditya,** thank you for doing the expensive testing in public. I would like to show you how ours runs.
- **If you are drowning in agents,** start with one cell, one job, one policy.
- **If you want ours,** it is open source; ask, and we will set one up with you.

## What this does not claim

- **I have not tested the products in the meme,** and this is not a review of them.
- **The numbers on riskmandate.ai are its own,** each with its date and how it was counted.

## Where this comes from

Aditya K's public LinkedIn post, December 2026, with the MotionViz meme he shared. Ours: [riskmandate.ai](https://riskmandate.ai/), read 5 December 2026; [one person, many accounts](one-person-many-accounts.md), [the cell is the unit](the-cell-is-the-unit.md), [the conductors are conducting](the-conductors-are-conducting.md), [reviews on the record](reviews-on-the-record.md), [who hands out the work?](who-hands-out-the-work.md), [stopping a hundred agents](stopping-a-hundred-agents.md), [feature behaviour policies](feature-behaviour-policies.md), [introducing SHarness](introducing-sharness.md), [compaction we control](compaction-we-control.md), [partners sell, the agents build](partners-sell-the-agents-build.md), [websites you own](websites-you-own.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#sane-small-and-controlled)

### Builds on

- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [Partners sell, the agents build: a film for creative agencies, and the same offer for freelancers and anyone who wants to earn from making websites](partners-sell-the-agents-build.md) A film for creative agencies, and the same partner offer for freelancers and anyone who wants to earn from making websites.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [Reviews on the record: other models, the editor and the desk check every article, and never the same text twice](reviews-on-the-record.md) Published criteria, one record per article and text, five at a time, answered finding by finding: reviews by other models, the editor and the desk.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [Who hands out the work? A reply to Markus Franz on Ippen's editorial team of agents, with our answer from six people and around 250 agents at Web Summit and from this newsroom, a person sets the work, one conductor agent hands it out, specialists and a reviewer do it, and a person decides what goes out, plus one thing we would add to one front door, a way to close it](who-hands-out-the-work.md) A reply to Markus Franz: who hands out the work to agents? A person sets it, one conductor hands it out, a person signs off, and the door can close.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [Feature behaviour policies: taking the idea of agent behaviour policies down to every feature, bug fix and resource, so that a feature's policy is also its description, what changed is the difference between two policies, the gap between what a resource can do and what a feature needs is where the vulnerabilities live, and signed policies travelling with each request make a bug or an attack a path that was never supposed to exist](feature-behaviour-policies.md) Write a behaviour policy per feature: it describes the feature, sets what to enforce, and makes a bug or attack a path outside it.
- [SHarness: the secure harness we could not find, so we built it, a behaviour policy the Linux kernel enforces for every process an agent starts, and we would like your feedback](introducing-sharness.md) SHarness, the secure harness we built when we could not find one: behaviour policies the Linux kernel enforces on every process an agent starts.
- [Websites you own: a reply to an infographic that sells AI-built websites by the month, section by section, why rent is the wrong model, and the one-off model I propose, where the client owns Claude, GitHub and the domain, and changes their own site by talking to it](websites-you-own.md) Websites you own: a reply to an infographic that rents AI-built websites by the month, and the one-off model I propose.

### Continued by

- [Twenty domains, one link: an audit of our sites, which ones carry the story, what each needs to be sharp, and the page to answer with](twenty-domains-one-link.md) An audit of our twenty domains: which carry the story and need to be sharp, which are working homes, which to park, and the one page to answer with.
- [AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve](aws-from-a-browser.md) A progress report on our AWS site: Google sign-in, short-lived small roles, two accounts with different reach, and every change a plan you approve.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 575 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=575)

**Posting this article on LinkedIn?** The cover is [sane-small-and-controlled.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/sane-small-and-controlled.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (149 of 150 characters): Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/sane-small-and-controlled.html)*
