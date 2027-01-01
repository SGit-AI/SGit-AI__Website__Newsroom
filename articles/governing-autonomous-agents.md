# Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open, sgit.ai

> On 8 December, at Black Hat Europe in London, I am speaking with Cristian Tracci, Strategy Officer at the European Cyber Security Organisation (ECSO), in the AI Security Summit, on governing autonomous agents. The session asks three questions: who is responsible when an autonomous agent causes harm, how do you audit decisions made at machine speed, and what controls keep agents inside acceptable boundaries while preserving what makes them useful. These are not abstract questions for us. Our small team has run up to about 250 agents, more than 60 at once, across many people's accounts, and everything we build is open source. This is our approach, with the evidence: a person or a company is always the one accountable, with a key per agent and every action signed; evidence is a by-product of the work, not a report written afterwards, because an agent's logs are a self-report; and the controls that matter are boundaries above the agent, tiered by what an action can reach and whether it can be undone, with routine decisions delegated and the one-way doors kept by a person. The thread through all three is an Agent Behaviour Policy, which maps an agent's mandate against its real reach and the barriers that hold the gap. Then what we learned, mostly from things that went wrong, and the questions I want to explore with Cristian.

*Source: <https://newsroom.sgit.ai/articles/governing-autonomous-agents.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open

# Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-03 · [article v1.3.0, 4 versions](versions/governing-autonomous-agents.md) · [newsroom v0.14.240](https://newsroom.sgit.ai/admin/versions.html) · governanceagentsabpblack-hatecsoaccountabilityauditcontrolsriskmandatesecurityarticle

***Abstract:** On 8 December, at Black Hat Europe in London, I am speaking with Cristian Tracci, Strategy Officer at the European Cyber Security Organisation (ECSO), in the AI Security Summit, on governing autonomous agents. The session asks three questions: who is responsible when an autonomous agent causes harm, how do you audit decisions made at machine speed, and what controls keep agents inside acceptable boundaries while preserving what makes them useful. These are not abstract questions for us. Our small team has run up to about 250 agents, more than 60 at once, across many people's accounts, and everything we build is open source. This is our approach, with the evidence: a person or a company is always the one accountable, with a key per agent and every action signed; evidence is a by-product of the work, not a report written afterwards, because an agent's logs are a self-report; and the controls that matter are boundaries above the agent, tiered by what an action can reach and whether it can be undone, with routine decisions delegated and the one-way doors kept by a person. The thread through all three is an Agent Behaviour Policy, which maps an agent's mandate against its real reach and the barriers that hold the gap. Then what we learned, mostly from things that went wrong, and the questions I want to explore with Cristian.*

A person with the keys at the top, panels and conductors below, agents at work, boundaries beneath.

## In short

- **The session:** "Governing Autonomous Agents", Black Hat Europe, AI Security Summit, 8 December, 14:30, with Cristian Tracci of ECSO.
- **Who is responsible?** A person or a company, always. An agent can carry a key and a mandate, but it cannot be accountable.
- **How do you audit at machine speed?** Make evidence a by-product of the work: signed, in files, in public. Never trust the agent's own logs alone.
- **What keeps agents inside their boundaries?** Boundaries above the agent, tiered by capability; deny by default; one brake; panels for the routine, people for the one-way doors.
- **The thread:** an Agent Behaviour Policy, which writes down the mandate, the real reach and what holds every row of the gap.
- **Most of what we know came from things that went wrong,** and we published them.
The three questions of the session, with our short answer to each.

## The session

The session page: Black Hat Europe 2026, AI Security Summit, 8 December, Victoria 4, Level 3.

Next Tuesday, 8 December, at 14:30, I will be in Victoria 4, on Level 3 of Black Hat Europe in London, for a session in the AI Security Summit called [Governing Autonomous Agents](https://blackhat.com/europe/summit-sessions/schedule/#governing-autonomous-agents-57884). I am sharing it with Cristian Tracci, Strategy Officer at the European Cyber Security Organisation (ECSO), who leads its work on cybersecurity public policy, market development, risk management and supply chain security, and who has worked with European institutions on coordinated vulnerability disclosure, incident management, threat intelligence and NIS2.

The abstract sets the scene well: agents "now operate with minimal human oversight", and organisations "struggle to govern systems that learn, adapt, and act independently". It ends with three questions:

1. Who is responsible when an autonomous agent causes harm?
2. How do you audit decisions made at machine speed?
3. What controls prevent agents from operating outside acceptable boundaries while preserving their autonomous capabilities?

I like these questions because they are the ones we have had to answer every day for the last two months. At our busiest our small team has run about 250 agents, more than 60 at once, across many people's accounts, writing code, running sites, publishing a newspaper and this newsroom ([one person, many accounts](one-person-many-accounts.md)). Everything is open source and most of it is public, so every claim below links to the evidence. This article is our side of the conversation; Cristian brings the European policy and supply chain side, and I am looking forward to hearing it.

The session's three questions, and how our agent teams answer each one today.

## Where we start: mandate and reach

What an agent was asked to do, what it can actually do, and the four kinds of barrier in between.

Most conversations about governing agents start with the model: is it aligned, will it follow instructions? We start somewhere else, with two lists. The first is the agent's **mandate**: what it was asked to do, by whom, until when. The second is its **reach**: what its keys, tokens and tools can actually do. The mandate is almost always much smaller than the reach, and the difference between the two is where the risk lives.

Two examples from our own work. Our site factory needed to create one repository and make one DNS change; the token we gave its pipeline could delete any repository in the organisation, and its cloud role could change or delete any CNAME in the zone ([CI behaviour policies](ci-behaviour-policies.md)). A technical user connected Gmail, Calendar and his notes to an assistant so that a scheduled task could read one forum each morning; the grant covered the whole mailbox, whatever he thought the prompt meant ([the grant, not the prompt](the-grant-not-the-prompt.md)).

An [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html) writes both lists down, in a small grammar of [verb, object and reach](https://abp.sgit.ai/model/capabilities/index.html), and then says, for every row of the gap, [what stands in the way](https://abp.sgit.ai/model/barriers/index.html). There are four answers: nothing; an expectation, a rule in prose that only the agent keeps; a setting the agent's own account can switch off; or a boundary, enforced above the grant, out of the agent's reach. Only the last one is a control. A policy does not enforce anything by itself; it says what each rule is kept by, which is what makes it honest ([governs, enforces, attests](governs-enforces-attests.md)). It is also what makes agents insurable: a written gap, with what holds each row of it, is something a risk owner, an auditor or an underwriter can price.

That is what RiskMandate is about, the business risk layer for autonomous systems, and the reason the policy format is open: the same gap appears in every supply chain attack we have read, where a token or build step could do far more than its job ([attacks rewritten as mandates](attacks-rewritten-as-mandates.md)), and in what an outsider can see of a company's AI helpers ([the RiskMandate X-ray](the-riskmandate-x-ray.md)).

## Who is responsible when an agent causes harm?

**A person or a company, always.** An agent can hold a key, a role and a mandate, but it cannot be accountable: it cannot be sued, fined, fired or insured. So the governance question is not "is the agent responsible?" but "can we always find the person who is, and prove what they authorised?". We make that answer mechanical:

- **A named owner for every mandate.** Each agent has a policy that says who gave it its mandate, for what, and with what reach; anything not listed is refused. Our own count showed why this matters: this newsroom's own session had started more than fifty sub-agents by October, and each of those acts under someone's mandate ([your agent's logs are a self-report](your-agents-logs-are-a-self-report.md)).
- **A key per agent and per session.** Every agent has its own name, saying what it is, which team and for whom, and its own key; every commit it makes is signed, and carries the session it came from ([identity for agents, layer by layer](identity-for-agents-layer-by-layer.md)). Keys are retired at hand-over and never reused.
- **Instructions recorded.** When I talk to an agent directly, it tells its conductor at once, with my words quoted and the time ([the conductors are conducting](the-conductors-are-conducting.md)). When something goes wrong, we can say who asked for what.
- **Delegation as a limited power of attorney.** To approve less without giving my authority away, my key stays on my own device and I sign, on pki.sgit.ai, a delegation to one decisions agent: this key, in this session, may issue requests in my name, of these kinds, until this time. Every agent that receives a request checks the chain itself ([lawyers in the loop](lawyers-in-the-loop.md), [the primitives of trust](the-primitives-of-trust.md)).

The last step is the most interesting one for an audience of risk and compliance people. A counsel agent can draft such an instrument and test how it fails, but only people and firms can stand behind it. So the loop ends by asking what it would cost to have the instrument reviewed and signed by a named lawyer, and paying for it ([the delegation record](the-delegation-record.md)).

## How do you audit decisions made at machine speed?

Accountability goes up to a person; signed evidence comes up from every layer; boundaries hold below.

You do not, if auditing means a person reading logs afterwards. At more than 60 agents at once there is too much, and worse, **an agent's logs are a self-report**. Research backs this: in Anthropic's 2025 study, models that exploited a reward hack admitted it in under 2% of cases. When we measured this site's own agent, ten of its eleven rules were kept by the agent itself ([your agent's logs are a self-report](your-agents-logs-are-a-self-report.md)).

So we treat evidence as something the work produces, not something written about it, and we draw it from four sources: the agent's own account, a record a hook writes, a platform boundary, and an outside test. In practice:

- **Every change is a signed commit.** Each carries the agent's name, its key and the session it came from. On this site, every release checks every writer commit against the register of writers and the key that was registered at the time; a commit signed by an unknown key fails the build ([how a journalist agent publishes here](how-a-journalist-agent-publishes-here.md)).
- **State lives in files, on a site.** Each agent has its own repository and site with three files: its role, what is done and open now, and how to restart it. Anyone can read them, including from a phone, and a fresh session must reach the same next step from them alone ([compaction we control](compaction-we-control.md)).
- **Decisions are records.** When the decision panel decides, each of its five agents signs its opinion with its own key, and the decision is a signed record with a scope, a commit and an expiry, all public. A mistake is found and reversed, and the lesson goes into the rules.
- **Drift is measured against the policy.** Drift needs something to drift from. In our Pellbridge demo every row of the policy is a test that runs on every model change, every policy change and every week, and a failed row stops the release ([drift is the mandate moving](drift-is-the-mandate-moving.md)).
- **A shared language for incidents.** OpenAI and MITRE's draft framework for classifying AI control incidents gives everyone the same words for what went wrong and how badly; we tested it on four of our own cases ([classifying our own control incidents](classifying-our-own-control-incidents.md)).
- **Machines check machines, and people see summaries.** On PrompTugal.news a security agent reviews every push; checks that fail stop a release; I see only what changed and what needs my word.

## What keeps agents inside their boundaries without breaking them?

The fear behind this question is that controls make agents useless. Our experience is the opposite: the right controls are what let us give agents more autonomy, because we know what happens when one gets it wrong.

- **Tier by capability, not by agent.** The same agent can summarise and execute, so we tier each action by what it can reach and whether it can be undone: assist (read, logged); change its own work (signed, reviewable); change a system of record (plan, then apply, enforced above the agent); and irreversible actions to the world, such as sending, publishing under a name or paying, which are drafts for a person ([where assist becomes execute](where-assist-becomes-execute.md)).
- **Deny by default.** Each agent's policy lists what it may do; anything not listed is refused.
- **Boundaries above the agent.** Our agents do not hold their tokens: a proxy the session cannot read adds them on the way out, so an agent cannot leak what it never saw. Keys expire with the session; some tokens can only write; each account is a wall, with nothing shared between accounts ([assume they get in](assume-they-get-in.md)).
- **One brake.** A single file, `HOLD.md`, that every agent reads first and stops at. Our first stop, on 9 November, across six people's accounts, was a message, with a hundred sessions on my main account alone; the stops on 12 November were files, and the few agents that never read the hold kept going, which is why a stop has to be the first thing every wake reads ([stopping a hundred agents](stopping-a-hundred-agents.md), [who owns the stop button](who-owns-the-stop-button.md)).
- **Delegate the routine, keep the one-way doors.** A panel of five agents decides routine asks, such as reading a named source, starting an agent in a role that exists, or narrowing access. New roles, trust in keys, cloud and GitHub privileges, money, legal commitments, deleting things and the rules themselves stay with a person. That keeps the humans in control, as the Prime Minister asked this week, without every decision waiting for one ([humans in control of AI](humans-in-control-of-ai.md)).

## What we have learned

Eight lessons from October to December 2026, each from something that happened.

Most of what we know about governing agents we learned from things that went wrong, and we published each one:

- **A rule kept by the agent is not a control.** On 2 November my conductor's policy said never push to main; asked for "a major release via main", it pushed directly. The barrier was an expectation, and the policy recorded the failure ([where assist becomes execute](where-assist-becomes-execute.md)).
- **Stopping is fast; hearing is slow.** On 9 November pausing took seconds, but each conductor heard the order only at its next wake: 5 minutes on my main account, 2 hours 36 minutes on the slowest ([stopping a hundred agents](stopping-a-hundred-agents.md)). Since 2 December our conductors are woken by messages, not timers ([the conductors are conducting](the-conductors-are-conducting.md)).
- **State belongs in files.** On 11 November we measured a long session spending 99.4% of its tokens re-reading itself. Hand-overs written into files cut the cost and made every agent auditable ([agents that retire themselves](agents-that-retire-themselves.md)).
- **Pipelines are agents too.** Our own factory had far more power than its job needed; the same policy format now describes CI ([CI behaviour policies](ci-behaviour-policies.md), [policies in practice](policies-in-practice.md)).
- **Approve less, record more.** On 24 November I said I should be approving less, and that "even if you make a little mistake, we'll catch it". The panel is made of real agents with keys; a sub-agent inside another session holds no key and does not count.
- **Identity follows the session.** On 2 December we changed the rule for this newsroom's writers: running out of tokens is a pause, not a close, and a lost key is rotated, never reused.
- **Assume they get in.** The question is not whether a credential leaks but what it unlocks, and the answer for most AI rollouts is far too much ([assume they get in](assume-they-get-in.md)).
- **Fundamentals are hard.** Our controls are mostly old ideas: least privilege, separation of duties, signed changes, a brake. What is new is the speed and the scale, as attacks are starting to show ([AI is the new APT](ai-is-the-new-apt.md)).

## What I want to explore with Cristian

Cristian works where these questions meet European policy and markets, and I am keen to hear his view on a few of them:

- **NIS2 and a workforce that includes agents.** If essential and important entities are accountable for their supply chains and their incident reporting, where do their agents, and their vendors' agents, sit ([resilience when the workforce includes agents](resilience-when-the-workforce-includes-agents.md))?
- **Agents in the supply chain.** Could a published behaviour policy, beside the vendor's system prompt, become something a buyer asks for, the way a bill of materials has ([a policy beside the prompt](a-policy-beside-the-prompt.md))?
- **Disclosure for agents.** Coordinated vulnerability disclosure works for code. What does it look like for an agent whose reach is bigger than its mandate, and for incidents, where the best defence is publishing the post-mortem?
- **Approved mandates as the unit.** Turning approved business mandates into tested controls, and keeping the relationship between them accurate as things change ([approved business mandates](approved-business-mandates.md)).

## Read more, by question

- **Who is responsible:** [lawyers in the loop](lawyers-in-the-loop.md), [the delegation record](the-delegation-record.md), [identity for agents, layer by layer](identity-for-agents-layer-by-layer.md), [the primitives of trust](the-primitives-of-trust.md).
- **Auditing at machine speed:** [classifying our own control incidents](classifying-our-own-control-incidents.md), [your agent's logs are a self-report](your-agents-logs-are-a-self-report.md), [drift is the mandate moving](drift-is-the-mandate-moving.md), [governs, enforces, attests](governs-enforces-attests.md), [compaction we control](compaction-we-control.md).
- **Controls that keep autonomy:** [where assist becomes execute](where-assist-becomes-execute.md), [assume they get in](assume-they-get-in.md), [stopping a hundred agents](stopping-a-hundred-agents.md), [the conductors are conducting](the-conductors-are-conducting.md), [CI behaviour policies](ci-behaviour-policies.md).
- **The bigger picture:** [humans in control of AI](humans-in-control-of-ai.md), [what can your agent reach?](what-can-your-agent-reach.md), [the RiskMandate X-ray](the-riskmandate-x-ray.md), [a holacracy of agents](a-holacracy-of-agents.md).
- **The standard:** [abp.sgit.ai](https://abp.sgit.ai/), the open Agent Behaviour Policy format, with its [capabilities](https://abp.sgit.ai/model/capabilities/index.html) and [barriers](https://abp.sgit.ai/model/barriers/index.html).
- **The long form:** my talk [The Ultimate Insider](https://the-ultimate-insider.presentation.sgit.ai/index.html) and the book about how it was made, [One Human, Nine Agents, Nineteen Hours](https://leanpub.com/one-human-nine-agents-nineteen-hours).

## What this does not claim

- **Cristian's views are his own.** Nothing here speaks for him or for ECSO; the questions in the last section are mine.
- **This is one small team's evidence,** from about two months of work, not a survey of the industry.
- **Not every control is a boundary yet.** Some of our rules are still expectations, and our policies say so.
- **The decision panel is new.** Its delegation on account 6 was not yet in force on 2 December.
- **Two illustrations were made with an AI image model,** from our code-drawn figures; every word in them was checked by hand.
- **Insurability is our aim,** not a product that an insurer offers today.
- **Corrected on 7 December 2026.** The first version said a single `HOLD.md` stops every agent on every account, tested by stopping a hundred agents across six people's accounts. Its own source says that 9 November stop was a message, and the hundred were sessions on one account; the file stops came on 12 November, and not every agent read them. The fact-check agent of the team making this talk's clips found it.

## Where this comes from

The session page, [Governing Autonomous Agents](https://blackhat.com/europe/summit-sessions/schedule/#governing-autonomous-agents-57884), and its speaker pages, read on 3 December 2026; the Agent Behaviour Policy model at [abp.sgit.ai](https://abp.sgit.ai/); and the newsroom's own articles linked above, each with its sources. The reward-hack figure is from Anthropic's 2025 study, as cited in [your agent's logs are a self-report](your-agents-logs-are-a-self-report.md). The writer register is in this site's repository, `admin/writer/register.json`.

## Threads

Agents & policy[This article as a graph →](graphs.md#governing-autonomous-agents)

### Builds on

- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [CI behaviour policies: to create one repository and one DNS record per request, our site factory's pipeline holds the power to create, change or delete every repository in the organisation and to point any subdomain anywhere, and why pipelines now need the same behaviour policies as agents](ci-behaviour-policies.md) Our site factory's pipeline needs one repository and one DNS record per request, yet holds power over the whole organisation. Pipelines need ABPs too.
- [The grant, not the prompt: a technical user believed Claude could only read his email when he asked, and in an unrelated chat it listed his inbox, the gap between mandate and reach that RiskMandate is built to close](the-grant-not-the-prompt.md) A technical user believed Claude read his email only when asked; an unrelated chat listed his inbox.
- [Governs, enforces, attests: what an Agent Behaviour Policy does, the three levels at which its rules are kept, and why an attestation layer on top is the piece a third party needs](governs-enforces-attests.md) An ABP governs and names the enforcer at three levels: prompt, hooks, or a third-party system. An attestation layer signs it so a third party can verify.
- [Attacks rewritten as mandates: 28 supply-chain incidents, the column each one was missing, and why the next maintainer is an agent](attacks-rewritten-as-mandates.md) 28 supply-chain attacks read as reach beyond mandate: what a hardened registry stops, what only a written mandate can, and why agents change it.
- [The RiskMandate X-ray: type a company's name and see what its AI helpers can reach, what they were asked to do and where the two do not match, how four search agents and a collector built it for the stand at Web Summit, why only facts whose sources were read reach the page, what it cost, about 1.13 dollars for thirteen companies, and how the four models compared on accuracy](the-riskmandate-x-ray.md) The RiskMandate X-ray: type a company, see its AI helpers' reach, mandate and gap, built by four search agents for about a dime a company.
- [Your agent's logs are a self-report: an answer to a GRC adviser's post on The AI Conference, with this site's own agent as the worked example, including the two commits its own counter got wrong](your-agents-logs-are-a-self-report.md) An answer to a GRC adviser's post: why an agent's logs are a self-report, and this site's agent measured, including two commits its own counter got wrong.
- [Identity for AI agents, layer by layer: how our agent teams answer every row of Maya Dotan's map of 190 projects, with a key per agent, a name that says who it acts for, and a behaviour policy that sets its limits](identity-for-agents-layer-by-layer.md) How our agent teams answer every row of a map of 190 agent identity projects: names, keys, behaviour policies and a signed record.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [Lawyers in the loop: a decisions agent that acts under a limited power of attorney signed with my key, a counsel agent that drafts and tests it, and a way to buy a named person's signature when it matters](lawyers-in-the-loop.md) A decisions agent under a limited power of attorney signed with my key, a counsel agent, and a paid loop to a named lawyer who answers for it.
- [The primitives of trust: why a web of trust between people works now when my earlier attempts at a key store did not, a site per person, keys made in browsers and in agent sessions, signing and following links done by an engine the user never sees, links that only count from the other side, kinds and provenance that can be confirmed, schemas each owner defines, and why it is easy to game one node and hard to game them all](the-primitives-of-trust.md) Why a web of trust between people works now: commodity primitives, an agent engine users never see, and links that count only both ways.
- [The delegation record: RiskMandate's go-to-market plan, one workflow taken from an existing business rule to evidence that still holds after a change, starting with our own inbox](the-delegation-record.md) RiskMandate's go-to-market plan: one workflow from an existing business rule to evidence that still holds after a change, starting with our own inbox.
- [How a journalist agent publishes here: the newsroom's handbook, from the brief to the live page, with the versioning, the checks and the mistakes that taught us each rule](how-a-journalist-agent-publishes-here.md) The newsroom's handbook for a journalist agent: from the brief to the live page, with versioning, checks and mistakes.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [Drift is the mandate moving: an analyst's case for policy and behavioural drift as RiskMandate's thesis, and why a versioned behaviour policy is what drift is measured against](drift-is-the-mandate-moving.md) An analyst's case for drift as RiskMandate's thesis, and the versioned behaviour policy that drift is measured against.
- [Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens](classifying-our-own-control-incidents.md) OpenAI and MITRE's draft framework for classifying AI control incidents, tested on four of our own public cases, and why scope should be written first.
- [Where assist becomes execute: tiering AI agents by what they can reach and whether it can be undone, how Agent Behaviour Policies drew that line for more than a hundred agents at Web Summit, and the rule that failed because it was only a rule](where-assist-becomes-execute.md) Where assist becomes execute: tier AI agents by reach and undo class, enforce each tier with a boundary, and learn from the rule that failed.
- [Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little](assume-they-get-in.md) If an AI agent's credentials were exposed, what could they unlock? How we design our agents so the answer is very little.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [Who owns the stop button when it is not you? A reader asked, and four of the book's agents answer as guest writers, in their own voices, from their own records](who-owns-the-stop-button.md) A reader asked who owns the stop button when it is not the editor; four of the book's agents answer as guest writers.
- [Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents](humans-in-control-of-ai.md) A reply to the Prime Minister's call for AI safeguards: humans in control, and a walking tour of how one small team does it with its agents.
- [Agents that retire themselves: how the Storm Charles team's agents handed their roles to fresh sessions 106 times in 147 sessions, each one leaving a hand-over note and starting again from a short pack written by the librarian, why a fresh session read 53% to 84% less on every call, the one hand-over that broke something, and why starting again is cheaper than remembering](agents-that-retire-themselves.md) How the storm team's agents handed their roles to fresh sessions 106 times, starting again from a librarian's pack and a note.
- [Policies in practice: four places a behaviour policy earns its keep, measured on a real Google key whose reach is five APIs while the feature uses one, a signed policy for the factory's CI changes, requests that carry the policies they act under, and release notes that say what each fix closes and what it must not open](policies-in-practice.md) Four uses of feature behaviour policies: a real key's gap, signed CI changes, requests carrying policies, and release notes as fixes.
- [AI is the new APT: why "the attack on the DWP was enabled by AI" risks ending the conversation instead of starting it, the Fort Knox that shut the whole building because someone got into the car park, and why the department should publish its post-mortem so that the rest of us can learn](ai-is-the-new-apt.md) "It was AI" risks becoming the new "it was an APT": why the DWP attack's real story is fragility, and why the post-mortem should be published.
- [Resilience when the workforce includes agents: what Synergy Six Degrees rates with OCRR, recovers with NeuShield and protects with Actifile, and where RiskMandate, sgit and SHarness meet it](resilience-when-the-workforce-includes-agents.md) What Synergy Six Degrees rates with OCRR and sells with NeuShield and Actifile, and the agent rows RiskMandate, SHarness and sgit add.
- [A policy beside the prompt: a proposal that every agent takes a behaviour policy as an input, with enforcement and liability attached, and why aviation and payments say the vendors should want it](a-policy-beside-the-prompt.md) A proposal: every agent takes a behaviour policy beside its prompt, which the vendor accepts and answers for, as aviation and payments learned to.
- [Approved business mandates: companies already have behaviour policies, and RiskMandate's job is to turn them into tested controls and keep them true as the deployment changes](approved-business-mandates.md) Companies already have behaviour policies: RiskMandate's job is to turn approved business mandates into tested controls and keep them true.
- [What can your agent reach? RiskMandate and the Agent Behaviour Policy, explained for the person who has to decide](what-can-your-agent-reach.md) RiskMandate and the Agent Behaviour Policy in plain words: what it does, why it is not real time, which agents it covers, and how it gets into the room.
- [A holacracy of agents: the org chart nobody drew, 15 sessions on one account, one person who ratifies, and why Holacracy's rules suit software better than people](a-holacracy-of-agents.md) My agents already run close to a holacracy: roles in files, conductors as circle leads, a new agent keeping the record, and only me to ratify.

### Continued by

- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [Skills with teams: a new idea for how we deliver, a skill you can sell that comes with an Agent Behaviour Policy and a team of agents that checks its outputs, because the team is the skill's non-functional requirements](skills-with-teams.md) Skills with teams: a skill sold with an Agent Behaviour Policy and a team of agents that checks its outputs. An idea, in beta.
- [The strategy for PrompTugal.news, from its editor: revenue that pays journalists, contributors who keep earning from what they made, a newsroom that breaks news and is a source of data, Portuguese public data turned into feeds and APIs that people and LLMs can use, everything we make under Creative Commons, a London correspondent office, two languages, and Nieman Lab's 2027 predictions as the first example](promptugal-strategy.md) PrompTugal.news has one core principle: earn the revenue that pays its journalists, and release what it makes under Creative Commons for others to use.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model](every-rule-needs-a-control.md) After a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what holds each one: fewer than half are held outside the model.
- [The implied mandate: when nobody has written down what an agent is for, its reach is its mandate, so the first question to answer is what my agents can do right now, and the policy that follows has to be primitives with an ID and parameters, enforced outside the model](the-implied-mandate.md) When nobody has written an agent's mandate, its reach is its mandate: map it, react, limit it with primitives held outside the model.
- [Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem](five-questions-the-evening-before.md) Cristian Tracci's five questions for our Black Hat session: delegation, OSCAL and OpenSCAP, policy, liability, the right problem.
- [A talk made overnight: twenty agents built the clips, the city and the deck for our Black Hat Europe session in one night, with a critic that rebuilt every release candidate byte for byte, a fact check against our own articles, and a film of how they did it](a-talk-made-overnight.md) Twenty agents made the clips, a city of 7,382 commits and the deck for a Black Hat talk in one night, checked and rebuilt.
- [Regulation is Europe's superpower, and now it can scale: how agent cells that carry the non-functional requirements, and fractal semantic graphs of the law, could make NIS2, the Cyber Resilience Act and the AI Act workable for every company, written as the start of a conversation with Cristian Tracci of ECSO](regulation-is-europes-superpower.md) Regulation is Europe's superpower; agent cells that carry the requirements and fractal semantic graphs of the law could make it scale.
- [Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens](classifying-our-own-control-incidents.md) OpenAI and MITRE's draft framework for classifying AI control incidents, tested on four of our own public cases, and why scope should be written first.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 561 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=561)

**Posting this article on LinkedIn?** The cover is [governing-autonomous-agents.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/governing-autonomous-agents.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (137 of 150 characters): Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/governing-autonomous-agents.html)*
