# Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary, sgit.ai

> This week Claude Code told me that auto-compact now defaults to about 400K tokens instead of 1M, because quality should stay the same at lower usage and cost on long sessions. It shipped in version 2.1.334 on 1 December. We wrote our own version of that rule on 11 November, hand over at about 300,000 tokens, after our accountant measured that a long session spent 99.4% of its tokens re-reading itself. Great minds think alike, and it is a good sign when the best players arrive at the same number range. The new default will help us, as a safety net. But our refresh does more than a compaction. The agent that knows the work writes what matters, on purpose, into three files in its own repository; a fresh session starts from them with a new key and never opens the old transcript; the conductor tells every agent the new session id; and we can test it, because the fresh session must reach the same next step. This is the mapping, side by side, and what we will change because of the new default.

*Source: <https://newsroom.sgit.ai/articles/compaction-we-control.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary

# Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-02 · [article v1.0.0](versions/compaction-we-control.md) · [newsroom v0.14.236](https://newsroom.sgit.ai/admin/versions.html) · agentsclaudesessionstokenscompactionhand-overconductorarticle

***Abstract:** This week Claude Code told me that auto-compact now defaults to about 400K tokens instead of 1M, because quality should stay the same at lower usage and cost on long sessions. It shipped in version 2.1.334 on 1 December. We wrote our own version of that rule on 11 November, hand over at about 300,000 tokens, after our accountant measured that a long session spent 99.4% of its tokens re-reading itself. Great minds think alike, and it is a good sign when the best players arrive at the same number range. The new default will help us, as a safety net. But our refresh does more than a compaction. The agent that knows the work writes what matters, on purpose, into three files in its own repository; a fresh session starts from them with a new key and never opens the old transcript; the conductor tells every agent the new session id; and we can test it, because the fresh session must reach the same next step. This is the mapping, side by side, and what we will change because of the new default.*

Our rule to hand over at about 300K on 11 November; Claude Code's 400K default on 1 December.

## In short

- **Claude Code now auto-compacts near 400K tokens** on most 1M-context models, from version 2.1.334 on 1 December.
- **We wrote "hand over at about 300,000 tokens" on 11 November,** after measuring that long sessions mostly re-read themselves.
- **Same direction, same range:** it is a good sign when the best players arrive where we did.
- **Our refresh does more than compact:** written on purpose, into files, a new session, a new key, a test.
- **The new default is a safety net** for the hand-overs we make too late.

## What changed in Claude Code

This week a notice appeared in my Claude sessions: "Autocompact now defaults to 400K tokens. Auto will now compact near 400K tokens instead of 1M. Quality should stay the same for most tasks at lower usage and cost, especially on long sessions." The change is in Claude Code's changelog for version 2.1.334, published on 1 December at 18:55 UTC: auto-compact's per-model setting moves "to near 400K on most current 1M models, `-p` and SDK runs too", rolling out, and you can change it with `/autocompact`, or keep 1M for a session.

The reasoning is the same one we found the hard way. A session re-reads its whole context on every turn, so each turn costs more than the one before, and a session with a million tokens of room will happily use them.

## We got there on 11 November

On 11 November, at about 02:50, I said one sentence about cost on the Storm Charles team: that the librarian saves tokens and implements memory in a much more effective way. Within six minutes the librarian had a briefing pack, and the accountant measured the first long session: 327 million tokens in 758 calls, 99.4% of them the session reading its own context again ([agents that retire themselves](agents-that-retire-themselves.md)). The pack's rule, written that day, says: "When your context passes about 300,000 tokens, say so and ask the conductor for a fresh session started from your pack."

By 18 November, 106 of that team's 147 sessions had ended that way. On 24 November every agent got its own repository, with a role, a now and a restart file on its own site. On 28 November our studio made a film of the method, with one measured hand-over: 859,600 tokens of context before, 118,600 after, 86% less to re-read on every later turn ([how we refresh a session](a-film-about-refreshing-a-session.md)).

So when the notice arrived, my first reaction was a smile: great minds think alike. I have no idea whether our work had anything to do with it, and I am not claiming it did; many teams running long sessions will have seen the same curve. But it is always a good sign when what we do is also what the best players in town decide to do, and 300K and 400K are the same idea.

## Side by side

Auto-compact and our refresh: who writes the summary, where it goes, who is told, and how it is checked.

Both stop a session from re-reading itself forever. The difference is who decides what is kept, and what happens around it.

- **Who writes it.** Auto-compact summarises the conversation at the moment the session fills. Our hand-over is written by the agent that knows the work, on purpose, while it still has room. As I told the studio, the trouble with automatic compaction is that "we don't control it, and this is where hallucinations happen": a summary made at the last moment cannot know which detail must not be lost.
- **Where it goes.** A compaction stays inside the session. Our hand-over goes into three files in the agent's own repository: a role ("who I am and my rules"), a now ("what is done, what is open, what comes next") and a restart ("what to read, in what order, and what dies with the session"). They are Markdown, versioned, signed, and on the agent's own site, so I can read them from my phone.
- **A clean start.** The fresh session "never opens the old transcript". It loads the rules, the agent behaviour policies that bind it, its role and its state, and nothing else.
- **A new identity.** The old session's key is retired and the new session makes its own; vault keys are resealed to it. When the maestro on account 6 reset itself today, its vault was resealed to the new key, checked, and the old session was archived with its cost recorded.
- **Everyone is told.** In real-time mode, the CRM conductor's refresh ends by sending every live agent its new session id, so messages reach the right session ([the conductors are conducting](the-conductors-are-conducting.md)).
- **It can be tested.** Our test is in the studio's words: "does the fresh session reach the same next step as the old one? If not, a file is missing, so fix the file." A compaction has no such check.

## Why ours is more strategic

The saving is real, but it is not the main point. A session whose state lives in files can be handed over, restarted on another account, reviewed and audited. A conductor can decide when each of its agents refreshes, so that no two agents on the same branch hand over in the middle of the same piece of work. And because the hand-over is a document, every mistake in it becomes a fix to the file, which the next hand-over inherits. One fresh session once rewrote a night's record from a shallow copy, put it back three minutes later, and its tools now refuse a shallow copy; one could not reach a vault because a secret cannot travel in a note, so now the conductor holds a sealed copy of each vault key for the next session. A compaction learns nothing between one session and the next. Our method does.

That is what I said when the film was made: "a formalized workflow for compacting is the key message here", and "spending less tokens is a good positive side effect of us now gaining scalability."

## How the new default helps us

I want to be honest about our own record. Our rule is 300K, and the hand-overs we can evidence happened later, at 484,000 to 845,000 tokens, when the session was already at its most expensive. With the old default of 1M, a session that missed our rule simply kept growing. With the new default, it will be compacted near 400K, so the cost curve is capped even when we are late.

That changes what we should do:

- **Keep 300K as the hand-over point.** A hand-over written before 400K is ours; one written after it may be written from a summary.
- **Write the now file continuously,** not at the end, so a compaction loses little even if it comes first.
- **Use the hook Claude Code already has.** A pre-compaction hook could tell the agent to write its hand-over before the summary runs. We have not built this yet; it is the obvious next step.
- **Apply the 400K default** in our sessions, rather than keeping 1M.

## What this does not claim

- **No link is claimed** between our rule and Claude Code's default; the timeline is all we know.
- **We have not measured auto-compact's quality** on our own sessions; the comparison is of method, not results.
- **The 86% is one hand-over,** and less to re-read per turn, not 86% less cost: cost follows the workload first.
- **The new default is rolling out,** per the changelog; not every session may have it yet.

## Where this comes from

Claude Code's [CHANGELOG](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md), version 2.1.334, and the npm registry's publish time for that version (1 December 2026, 18:55 UTC); the notice in Claude Code shown to me on 2 December. The Storm Charles repository's `library/pack/start.md` and `accounts/savings.md` (11 November). The newsroom's [agents that retire themselves](agents-that-retire-themselves.md) (18 November) and [how we refresh a session](a-film-about-refreshing-a-session.md) (28 November); the CRM conductor's [modes page](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/conductor.crm/modes.md) and Site__Agent__Maestro__Claude__6's `now.md`, read on 2 December 2026. Related: [pennies against dollars](pennies-against-dollars.md), [the conductors are conducting](the-conductors-are-conducting.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#compaction-we-control)

### Builds on

- [Agents that retire themselves: how the Storm Charles team's agents handed their roles to fresh sessions 106 times in 147 sessions, each one leaving a hand-over note and starting again from a short pack written by the librarian, why a fresh session read 53% to 84% less on every call, the one hand-over that broke something, and why starting again is cheaper than remembering](agents-that-retire-themselves.md) How the storm team's agents handed their roles to fresh sessions 106 times, starting again from a librarian's pack and a note.
- [How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell](a-film-about-refreshing-a-session.md) How we refresh a long agent session: three files, one line, 86% less to re-read; and the film about it, made in one day by an agile cell, embedded.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [Pennies against dollars: what our agents actually cost at Web Summit, the swarm that ran 216 model calls on four open-weight models for under seven cents where the same tokens on a frontier model would have cost about two dollars, newsroom days of hundreds of API-equivalent dollars, almost all of it agents re-reading their own sessions, and the lesson that context is the cost and starting again is cheaper than remembering](pennies-against-dollars.md) What our agents cost at Web Summit: 216 open-weight calls for 6.8 cents, and newsroom days where 98% of tokens were memory.

### Continued by

- [You asked for an AI gateway. Start with the return on your tokens, and the gateway will have less to do](you-asked-for-an-ai-gateway.md) A gateway sees the call when the tokens are already in it. Start with what each agent is for, and use what Claude already has
- [The olive oil tour: ten articles in reading order, how they connect, where they pull against each other, and a prompt to paste into ChatGPT or Claude so your conversation starts from where we are](the-olive-oil-tour.md) Ten articles in reading order, from one can of olive oil to a factory for makers, and a prompt to debate it with ChatGPT or Claude.
- [One chat is one desk: explaining sessions, roles and agents to someone who has just started with ChatGPT or Claude, why a fresh conversation gives better answers, and how a team of agents for selling olive oil is just a map of the work, with code taking over as the process matures](one-chat-is-one-desk.md) For people new to ChatGPT and Claude: a chat is a desk of fixed size, an agent is a model with a role, and an olive oil team is a map of the work.
- [A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent](a-home-a-cell-and-a-workplace.md) A brief for our maestros and conductors: they now compact instead of recycling, every agent has a home, a cell and a workplace, and three ways to use a role.
- [Government as the school: a conversation with civil servants at Black Hat about using AI to do more, not to cut people, about entry jobs that can finally be interesting, and why cheaper onboarding and handover make the public-service deal stronger than ever](government-the-school.md) Civil servants at Black Hat see AI as a way to do more, not cut people. Why government should be the school for the next generation, now that handover is cheap.
- [Markdown or raw text to save tokens? A friend's question, and my answer that the format matters far less than what you choose to keep, because Markdown, JSON and graphs are compression you control, measured on this newsroom's own files](markdown-is-compression-you-control.md) Markdown or raw text to save tokens? On our files the format moves the count by about 15%; what you choose to keep moves it 20 times.
- [We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached](we-already-live-there.md) A reply to Vijoy Pandey's 2027 wishes: our agent teams already coordinate across accounts, people and companies, by contract, not negotiation.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [Memory that knows what changed: past.dev debriefed, an agent memory that returns what is true now, what it replaced and where it came from, how it maps onto our vaults, learnings files and graphs, the benchmark we have not run yet, and a services delivery built around it](memory-that-knows-what-changed.md) past.dev keeps what is true now, what it replaced and the source; we keep every version in vaults but recall the latest. A fit, and a delivery.
- [Agents that pop in and out: a licence to operate, deliveries with an end, nothing lost on archive, and agents from other accounts and other providers joining a cell through its repository](agents-pop-in-and-out.md) A licence to join, deliveries that end, nothing lost on leaving: agents now pop in and out of cells across accounts and providers.
- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.
- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.
- [Route the reads, keep the reasoning: a reply to Khadija Akhtar on Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh to keep agents in policy and their bills down](route-the-reads.md) A reply on Spotify's shunt plugin: hooks made its routing stick, ours enforce behaviour policies, CI gates check after, and refreshing sessions cuts re-reads.
- [Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for](sane-small-and-controlled.md) A reply to Aditya K: his three rules for personal agents describe how our cells already work, and a written behaviour policy per agent makes them stick.
- [Meet the A Team: Jonathan Gan's 21-agent team at Audr, the 3D film that shows how it works, and how we would draw our own teams the same way](meet-the-a-team.md) Jonathan Gan's 21-agent team at Audr as a 3D office: twelve visual ideas from his film, how his team compares with ours, and how we would draw ours.
- [Two software factories: what Ryzing Star Labs learnt building theirs, how each lesson maps to what our agents do, and what we will take from it](two-software-factories.md) A review of Ryzing Star Labs' software factory: scripts over models, the day that merged nothing, and how each lesson maps to our agents.
- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 555 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=555)

**Posting this article on LinkedIn?** The cover is [compaction-we-control.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/compaction-we-control.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (134 of 150 characters): Compaction we control: Claude Code now compacts near 400,000 tokens by default, and why a hand-over written on purpose still does more

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/compaction-we-control.html)*
