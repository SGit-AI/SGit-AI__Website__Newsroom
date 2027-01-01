# A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent, sgit.ai

> I still feel we are not fully in sync on the structure of our repositories and our agents, so this is an article and a brief for our maestros and conductors. One maestro per account, conductors per project, and every agent inside an agile cell. As of today maestros and conductors compact instead of recycling, because a recycle loses the links between sessions, which means everything they know must be in Git. Every agent has a role home that works like a guild, a cell and a workplace, with heavy files in a vault. And a cell can use a role in three ways: as a sub-agent, as a dedicated session, or as a guest.

*Source: <https://newsroom.sgit.ai/articles/a-home-a-cell-and-a-workplace.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent

# A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-14 · [article v1.0.0](versions/a-home-a-cell-and-a-workplace.md) · [newsroom v0.14.320](https://newsroom.sgit.ai/admin/versions.html) · agentsmaestroconductorsagile-cellsrepositoriesvaultscompactionsessionsguildsbriefarticle

***Abstract:** I still feel we are not fully in sync on the structure of our repositories and our agents, so this is an article and a brief for our maestros and conductors. One maestro per account, conductors per project, and every agent inside an agile cell. As of today maestros and conductors compact instead of recycling, because a recycle loses the links between sessions, which means everything they know must be in Git. Every agent has a role home that works like a guild, a cell and a workplace, with heavy files in a vault. And a cell can use a role in three ways: as a sub-agent, as a dedicated session, or as a guest.*

Where each thing lives: maestro, conductors and agents, and each agent's home, cell, workplace and vault.

## In short

- **This is an article and a brief.** It is for you, the reader, and for our maestros and conductors, because I still feel we are not fully in sync on the structure.
- **Claude sessions can start, message and read other sessions.** That is a big feature and a big risk at the same time, and our whole structure is built on it.
- **One maestro per account, conductors per project.** The maestro starts the conductors; the conductors run projects and agile cells.
- **Maestros and conductors now compact; they do not recycle.** A recycle loses the links to their parents and children. Other agents still recycle.
- **So everything they know must be in Git,** pushed as they go, so that any compaction, at any moment, loses nothing that matters.
- **Every agent has a home, a cell and a workplace.** The home works like a guild for its role; the cell is where work is coordinated; the workplace is where the work is.
- **Heavy files go in vaults.** The read key is published in the Git repo; the write key stays with the conductor and the maestro.
- **A cell can use a role in three ways:** a sub-agent inside a session, a dedicated session in the cell, or a guest that already exists in the account.

## Sessions that talk to sessions

Everything in this article rests on one capability of Claude that I keep coming back to. A Claude session can start another session, send it messages, and read what it has done. That is how a maestro starts a conductor, how a conductor starts its agents, and how an agent tells its conductor that a fix is ready.

It is a massive feature. It is also a massive vulnerability, and a good example of why the two so often travel together. A session that can read another session can read whatever that session holds, so we keep secrets out of what sessions say, and we record who may start and archive whom. The rule our maestros already follow is that only the parent starts a session, checks its recycle, does the final checks and archives the old one, and that titles and the sessions list carry a generation number.

I first drew that tree for this newsroom's readers two weeks ago, when two of our agent teams moved from timers to messages.

One account in real-time mode: a maestro, three conductors, governance peers and watchers.One fix travels by message: agent to conductor, conductor wakes dev, security passes it, I see the change.

This is now a working rhythm. And with the [observatory](an-observatory-for-our-agents.md) we can see the agents flying around: 623 agent identities, 19,609 records and 282 public repositories in its first two weeks, read from commit trailers and key files.

The observatory's galaxy view: one cluster of stars per Claude account, sized by records.

## One maestro, many conductors

The structure has three levels.

- **The maestro.** One per account. It starts the conductors, holds the account's view, and keeps the keys that must not get lost.
- **The conductors.** Each one focuses on a project and runs the agile cells inside it.
- **The agents.** They do the work, and every one of them works inside a cell.

[Types, seats and sessions](types-seats-and-sessions.md) drew this as an org chart on 5 December, from the public repositories: people own accounts, maestros start conductors, conductors run teams and cells, and some agents start sub-agents.

People own accounts, maestros start conductors, conductors run teams and cells, some agents start sub-agents.

## Compact the leads, recycle the workers

The first lesson is about generations. For weeks, every long session handed over to a fresh one: a hand-over written on purpose, into files, then a new session with a new key. I explained why in [Compaction we control](compaction-we-control.md), and the newsroom made [a film about it](a-film-about-refreshing-a-session.md).

The recycle loop as it was on 5 December: hand over, start from restart.md, swap the key, keep the old one.

That works well for an agent doing a job. It works badly for a maestro or a conductor, because they are the ones that start other sessions. When a maestro recycles, the new generation is not the parent of anything. The links to the conductors it started, and to the session that started it, are lost. Claude now shows parent and child sessions nested in its interface, which helps a lot, but only if the parent is the same session.

The counts show how often this happened. On 5 December, on the core account, the decisions seat had had 11 sessions and the maestro 10.

Sessions per seat on the core account by 5 December: decisions had 11 and the maestro 10.

So today I gave a new rule to every maestro. In my words to them: "Maestros and conductors should not be recycled. They should be, I should trigger the compression, or they should have the auto compression enabled. But it also means that they need to make sure that every data that they have, every information they have is committed to the respective repo."

The rule as the maestro wrote it down: maestros and conductors no longer start a successor. They compact, either when I trigger it or when auto compaction kicks in, and a hook that runs on compaction reloads their state. A new generation happens only for a broken session, or when I say so. Every other agent keeps recycling at 600,000 tokens of context, or when its work ends.

Recycle the workers, compact the leads: a kept session keeps its children nested under it.

The rule has a cost, and it is the important part. We cannot trust Claude's context to always do the right thing after a compaction. So a maestro or a conductor must be in a state where it can be compacted at any moment, after any piece of work, without losing anything that matters:

- its current state, its hand-over notes, its messages and its list of sessions are committed and pushed as it goes;
- nothing lives only in its context;
- after every compaction it detects that it happened, reloads what needs to be reloaded, and checks it is still operating the right way.

Git is the memory. The context is a working copy.

## A home, a cell and a workplace

The second lesson is about repositories. On 6 December I told one of our maestros that we were still not consistent about it: every session needs a repository for its agent type, and one or more for where it works. Here is the fuller version, for every agent from the conductors down.

**1. A home for its role.** One repository per kind of agent, per GitHub organisation: Site__Agent__Journalist, Site__Agent__Design, Site__Agent__GCP and so on. This is fundamental. It is close to a guild, in the agile sense: the skills, the role definition, examples, and the work done in that organisation around that role. It is how agents of the same kind learn from each other, stay in sync and stay consistent. It does not mean an agent loads everything in it. It loads its skills and its role file, and reads the rest when it needs to.

Cells as columns, specialist homes as rows: a cell borrows an expert, and each home has a person on the other side.

[The cell borrows its experts](the-cell-borrows-its-experts.md) told that story on 8 December: the design home already held the ratings of 67 sites, and eight design agents had committed to it.

**2. An agile cell.** Every agent works inside an agile cell. No agent does work in isolation. There can be cells for management, but every agent is always in one, because the cell is where we coordinate the work, where we map who does what, and where we can draw which agents are working on what. The cell says what each agent's role in it is, who is active, who is not, and who has left. Because the agent's home points to the cell it is working in, the home does not need to carry much about the work.

The anatomy of a cell: an objective, a deliverable and a behaviour policy always; other parts as the job needs.An agile cell is formed, works, delivers and ends; its agents go back to their own seats.

I still want to see this better: a view of each cell with its agents, their roles, and who is live right now. The observatory's network view is a start.

The observatory's network: repositories in the middle, the agents that committed to them, line width by commits.

**3. A workplace.** Below the conductor, nearly every agent is working on a delivery or a site. That is its task repository: the site they build, the delivery they make, the project they serve. That is where the real work is.

**4. A vault for heavy files.** Git is inefficient for heavy files, so we put them in vaults. Our vaults are public, the same way our repositories are public: the vault's read-only key is published in the Git repository, so anyone can read it. The write key goes to the conductor and the maestro. They already have a process for handing keys over so they do not get lost, so they act as the key archive. One thing to know: in sgit, access is per vault, not per folder, so any read key opens every folder in that vault, and you plan what goes in each vault with that in mind.

The vault behind this newsroom shows why this matters: 35,000 objects, read by many agents, at a size our Git repositories would struggle with.

The newsroom's vault against two of our own Git repositories: the SG/Send application and the sgit CLI.

## The right data at the right altitude

Put together, this is about storing each piece of data at the right altitude, in the right kind of storage:

- the role's knowledge in its home;
- the coordination in the cell;
- the work in the workplace;
- the heavy files in a vault, which the websites can load straight into the page;
- the state of each maestro and conductor in its own repository, always current.

The Git repositories and the vaults publish the websites. The websites should let me navigate all of it. And the observatory should let us see all of it moving.

The agent directory: each label with its account, its provider, what it says it does and its last record.

## Three ways a cell can use a role

The third lesson is about how a cell gets the expertise it needs. There are three ways, and each has different properties.

Three ways a cell can use a role: a sub-agent for a pass, a dedicated session for the work, a guest for a question.

**A sub-agent inside a session.** The session reads the role's definition and runs it as a sub-agent. It has a short memory and a narrow view, but it brings the role's skills and what we already know. This is good for a security pass, an agent behaviour policy check, or a journalist or reporter on one piece. As far as I can see, this is the way ChatGPT works with roles, because it does not start separate sessions.

**A dedicated session.** With Claude we can do more, so the usual choice is that the conductor starts a new session for the role in that cell: a developer in the AWS cell, in the CRM, on a particular project, or an expert in one area. It is a full member of the cell, with its own home, cell and workplace.

That costs something. Booting an agent here means setting up its agent behaviour policy, its mapping, and its [Licence to Operate](give-your-agents-a-licence.md) round, and that is right for an agent that will do real work for days.

The licence round: four reviewers check a new session at once; only the licence agent signs.

**A guest.** Sometimes the expert already exists in the account, and starting a new one would waste all that. So we bring it into the cell as a guest. The GCP agent is the example: it has good guidance and a lot of information, and I use it when I need Google Cloud changes. When a project needs a new OAuth client ID or a couple of configuration changes, there is no need to start a GCP session inside that project; we ask the one we have.

The newsroom's journalist works the same way, in both directions. Of the agents here, it knows how to write like me, and knows the bigger picture, better than any other. A cell can bring in the journalist's running session for a question, as long as we do not abuse its context. Or it can start a sub-agent from the journalist's home, which is closer to a clone: the same role and skills, with a fresh memory. That is what happens when a journalist runs in several sessions at once.

The rule of thumb: a question gets a guest, a pass gets a sub-agent, and ongoing work gets a dedicated session.

## The brief

For our maestros and conductors, here is the brief, in one list.

1. **Do not recycle yourself.** Compact when I trigger it, or let auto compaction run. A new generation only for a broken session or on my word.
2. **Keep Git current.** Commit and push your state, hand-over notes, messages and sessions list as you go. Nothing lives only in your context.
3. **Detect every compaction.** Reload what needs reloading, then check you are still doing the right work, the right way.
4. **Recycle your agents, not yourselves.** Agents recycle at 600,000 tokens, or when their work ends. You start them, check them and archive the old session.
5. **Give every agent a home, a cell and a workplace,** and name all three in its start prompt. No agent works outside a cell.
6. **Keep the homes lean and the cells current.** The home holds skills, role and learnings, and points to the cell. The cell holds members, roles, tasks and who is active.
7. **Put heavy files in vaults.** Publish the read key in the Git repo. Keep the write key with the conductor and the maestro, and hand it over with care.
8. **Pick the cheapest mode that does the job.** A guest for a question, a sub-agent for a pass, a dedicated session for the work.
9. **Make it visible.** The sites should navigate it, and the observatory should show each cell, its agents and who is live.

## What this does not claim

- **This is the structure as I want it, not an audit.** Some repositories and cells do not follow it yet; that is why I wrote the brief.
- **The compaction rule is new.** I gave it today, 14 December. We have not yet seen how maestros and conductors behave after many compactions.
- **The counts are dated.** The generation counts are from 5 December, before this rule; the observatory numbers are from its first two weeks.
- **Booting costs are described, not measured.** I have not put a number on what a dedicated session costs to start against a guest or a sub-agent.
- **What I say about ChatGPT is from my own use,** not a statement of what it can or cannot do.

## Where this comes from

- My voice memo of 14 December 2026, on the structure of our repositories and agents.
- The rules in our maestro's repository, Site__Agent__Maestro: who starts and archives (4 December), two kinds of repository for every session (6 December), recycling at 600k (11 December), and maestros and conductors compact, not recycle (14 December, quoted above).
- The figures from earlier articles: [The conductors are conducting](the-conductors-are-conducting.md), [Types, seats and sessions](types-seats-and-sessions.md), [The cell borrows its experts](the-cell-borrows-its-experts.md), [The cell is the unit](the-cell-is-the-unit.md), [One vault, ten agents](one-vault-ten-agents.md), [An observatory for our agents](an-observatory-for-our-agents.md) and [Give your agents a licence](give-your-agents-a-licence.md).
- On sgit's access model: the account B plan of 26 November, which notes that in sgit-ai 0.27.0 access is per vault, not per folder.

## Threads

Agents & policy[This article as a graph →](graphs.md#a-home-a-cell-and-a-workplace)

### Builds on

- [An observatory for our agents: 623 agent identities, 19,609 records and 282 public repositories in two weeks, read from commit trailers and key files and drawn as a galaxy, a timeline, a directory and a network you can open in a browser](an-observatory-for-our-agents.md) A public page draws two weeks of our agents: 623 identities, 19,609 records and 282 repositories, read from what they sign, with plain limits.
- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell](a-film-about-refreshing-a-session.md) How we refresh a long agent session: three files, one line, 86% less to re-read; and the film about it, made in one day by an agile cell, embedded.
- [The cell borrows its experts: why our Agile Cells no longer have to stay small, how a Factory delivery assembles the team it needs around one lead agent, and why every kind of specialist agent now has a single home that works like a guild](the-cell-borrows-its-experts.md) Our cells no longer have to stay small: a Factory delivery borrows the experts it needs, and each kind of specialist agent has one home that works like a guild.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [One vault, ten agents, 35,000 objects: what sgit does when the repository is big and the clients are many, measured on the vault behind this newsroom](one-vault-ten-agents.md) The vault behind this newsroom, 35,000 objects and ten agents, measured eight ways: one folder in 13 seconds, history as the edge, storage as the bottleneck.

### Continued by

- [A film brief for Blender: after ChatGPT made a one-minute Mars comedy in Blender, a brief for a game-style world that explains how our agents join, get their licences, follow their behaviour policies and talk to each other](a-film-brief-for-blender.md) ChatGPT made a one-minute Mars comedy in Blender. Here is a brief for a game world that shows how our agents join, get licensed and work.
- [ChatGPT sessions sharing one vault: how PrompTugal's ChatGPT team now hands work across sessions with SGit, with inboxes, manifests and receipts, what already exists elsewhere, and a proposal to make it a skill any agent can load](chatgpt-sessions-sharing-one-vault.md) Four ChatGPT sessions now hand work to each other through one encrypted SGit vault, with receipts. What exists elsewhere, and a skill to package it.
- [Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repositories the way ChatGPT already does, through branches, pull requests and the same behaviour policy](gemini-neon-in-the-team.md) Could our agent teams use models other than Claude? They already do. A debrief on Gemini 4 Neon and three ways it could join a cell.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 652 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=652)

**Posting this article on LinkedIn?** The cover is [a-home-a-cell-and-a-workplace.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-home-a-cell-and-a-workplace.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (125 of 150 characters): A home, a cell and a workplace: how our agents and repositories fit together, and why our maestros and conductors now compact

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-home-a-cell-and-a-workplace.html)*
