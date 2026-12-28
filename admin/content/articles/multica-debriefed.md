---
title: Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate
date: 2026-12-06
author: Dinis Cruz
author_url: about/index.html
summary: Multica is a source-available workspace where you assign issues to coding agents the way you would to a colleague. A daemon on your own machine runs the agent tools you already pay for, 31 of them, and the board keeps the intent, the run, the decisions and the diff on one issue. It has about 59,200 stars, 7,068 commits since 28 January 2026, and it is built with its own agents: 4,730 of those commits, two in three, name an agent as co-author or author, and 81% did in November. I read the repository and its documentation and compared it with how we run our agents. The ideas line up closely: agents as teammates, squads where a leader routes work, skills, scheduled runs, review before anything lands. The centre is different. Multica keeps the record in a database behind a board; we keep it in git, one repository and one signing key per seat. Its security model is honest and the reverse of ours: runs are unsandboxed by design, and the boundary is the machine you put the daemon on. Five things to borrow, from hand-off limits to a receipt of what each run was given, and four ways to use it, starting with a trial on one of our cells.
version: v0.14.258
license: https://creativecommons.org/licenses/by/4.0/
tags: multica, coding-agents, squads, skills, agile-cells, behaviour-policies, session-refresh, debrief, article
status: published
---

## In short {#in-short}

*Added on 6 December 2026: ten screens from Multica's repository, how it is built, and links to two follow-ups: [the same board without a server](/articles/the-board-without-a-server.html) and [repositories built to be used](/articles/repos-built-to-be-used.html).*

- **What it is.** "Agents that show up on the board." A workspace where an agent "gets assigned an issue, picks it up on its own, works on a runtime you control, comments as it goes, and hands the result back for review."
- **What it looks like.** Ten screens from its own repository, from the board to the review, below.
- **The numbers.** About 59,200 stars and 7,800 forks on 6 December 2026; 7,068 commits since 28 January 2026; issue numbers past MUL-10600; 31 agent tools supported.
- **Built with agents.** 4,730 of its 7,068 commits (67%) name an agent as co-author or author. In November it was 81%.
- **Same ideas, different centre.** Agents, squads, skills and autopilots match our seats, cells, roles and scheduled tasks. Multica's record is a board in Postgres; ours is git.
- **Security, the other way round.** Runs execute "with the full permissions of the operating-system user running the daemon"; isolation comes from the machine around it. Ours comes from sandboxed sessions, hooks and signed commits.
- **What we learn.** Hand-off limits, a context receipt per run, leaders that dispatch and stop, cost per run, and instructions that change in the same commit as the code.
- **How we use it.** A trial on one cell, our behaviour policy as a Multica skill with its hooks, and an offer: the signing and review of skills that Multica says it does not do.

## What Multica is {#what}

From its README, Multica is "a source-available workspace where you assign work to AI coding agents the way you'd assign it to a teammate": the agents pick up the issue, report progress, raise blockers and hand it back for review. It starts from a pain we know: agents that each live "in its own terminal tab, forgets everything when the session ends, and leaves you re-explaining the same context for the fourth time today."

The pieces:

- **A board** of issues, projects and comments, on the web, a desktop app and an iPhone and iPad app.
- **Agents** with a name, a provider and a runtime, who "show up on the board like anyone else".
- **A daemon** on your laptop or server that runs the agent tools already installed there. "Multica drives them; it doesn't ship them."
- **Squads**, **skills**, **autopilots**, an **execution log** of every tool call, and **review gates**: "Work lands in review, not in main."

It is written in Go (the server), Next.js (the web app), Electron and Expo, on PostgreSQL 17. You can use the hosted cloud at multica.ai, the desktop app, or self-host it. Its licence is the "Multica License": Apache 2.0 with added conditions. Internal use, including self-hosting, is free; offering it as a hosted service to anyone outside your own organisation needs a commercial licence from Index Labs (Hong Kong) Limited, and the logo and name must stay.

Its vision explains the name, a nod to Multics and time-sharing, and the bet: "two engineers and a fleet of agents can move like twenty." The end state it names is to "become the system of record and action for human-agent work."

## A tour in screens {#tour}

The repository carries its own screenshots, in the README and the documentation. They explain the product faster than any description, so here are ten of them, in the order work flows: an issue on the board, an agent that takes it, the pull request it opens, the run behind it, a squad that splits the work, and a review before anything merges.

!shot mc-tour.webp | images/ | Multica in six screens: board, agent, issue, run, squad, review. From its repository. | figure

The parts around the board: how a squad is set up, a skill attached to an agent, what each run cost, and an autopilot that files a weekly health check as an issue.

!shot mc-parts.webp | images/ | Squads, skills, usage and autopilots, as Multica's own screenshots show them. | figure

Two details stand out. The run view lists every tool call with its time, so a person can see why an agent did what it did. And the review is itself an agent's comment on the issue, with numbered findings and the file and line for each.

## The numbers {#numbers}

From the repository, read on 6 December 2026:

- **7,068 commits** between 28 January and 6 December 2026, from 456 author names.
- **Issue keys up to MUL-10664** in commit subjects: the team runs its own work on Multica.
- **31 supported agent tools**, from Claude Code, Codex, Cursor and Copilot to Kimi, Qwen Code and Devin.
- **About 59,200 stars and 7,800 forks** on its GitHub page that day, with about 1,200 issues and 1,100 pull requests listed.

## How it is built {#built}

Behind the screens is a full stack, all of it in the one repository:

- **A Go server** for the API and WebSockets: about 490,000 lines of Go, generated code included, and about 608,000 more lines of Go tests.
- **PostgreSQL 17** with pgvector, shaped by 757 numbered migrations.
- **Redis** to relay messages between server replicas, **S3** for uploads, **KMS** and Secrets Manager for secrets, and Resend to email log-in codes.
- **A collaboration server** on Hocuspocus and Yjs, for live editing of issue text.
- **Web, desktop and mobile apps** in Next.js, Electron and Expo: about 749,000 lines of TypeScript across apps and packages.
- **A daemon** on each runtime machine, which drives the agent tools installed there.
- **Docker Compose** files and a Helm chart to run it yourself.

That is a lot of machinery to keep running, and it is the opposite of how we build. I compare the two, part by part, in [the same board without a server](/articles/the-board-without-a-server.html).

## Built with its own agents {#dogfood}

The git history shows how Multica is made. Commit after commit carries `Co-authored-by` trailers naming an agent: `multica-agent`, their own account; Claude; Cursor; Copilot; and Multica Eve, an agent that also commits under its own name. Counting a commit once if it names any of them:

!shot mc-share.webp | images/ | 4,730 of 7,068 Multica commits (67%) name an agent as co-author or author; 81% in November. | figure

!shot mc-coauthors.webp | images/ | Agents named on Multica's commits: their own multica-agent account on 3,076, Claude on 1,897. | figure

A typical one, from 26 November: "fix(daemon): drop IM chat prompt's issue/comment prohibition (MUL-10272)", with an issue key, a reason, and three agent co-authors. That is close to our own practice, where every commit carries `Agent:` and `Claude-Session:` trailers. One difference: ours are also signed with the seat's own key, so the trailer can be checked against a published key.

## Side by side {#map}

!shot mc-map.webp | images/ | Seven Multica ideas and their match in our estate; the difference is where the record lives. | figure

- **Agent and seat.** A Multica agent is a row with a name, provider and runtime. Our seat is a repository with a role, a behaviour policy, a hand-over and a published key ([types, seats and sessions](/articles/types-seats-and-sessions.html)).
- **Squad and cell.** "A squad consists of one leader agent and any number of members." The leader routes; "The same member can join multiple squads." That is our [agile cell](/articles/the-cell-is-the-unit.html), where a conductor routes and 17 agents sit in more than one cell.
- **Skill and role.** A skill is a `SKILL.md` with scripts and references, added to several agents. Ours are role files and policy grants, in the seat's repository.
- **Autopilot and scheduled task.** Runs "on a schedule or from a webhook", with idempotency keys so a retried webhook does not run twice.
- **Runtime and cloud session.** Multica's daemon runs on a machine you own. Our agents run in cloud sessions on several accounts, moved between them when one hits its weekly limit.
- **Review gate and dev branch.** Both keep agent work out of the main line until a person or a check says yes.
- **Issue and repository.** Multica keeps "the intent, the run, the decisions, and the diff" on the issue. We keep them in git.

## Where we differ {#differ}

**The centre.** Multica's record is a database behind a board: fast, live, searchable, with a mobile app. Ours is a set of git repositories: slower to read, but public, signed and diffable, and any session on any account can pick up a seat from it. Each choice buys something the other lacks.

**Security.** Multica's security model page is unusually direct: "By default a run executes with the full permissions of the operating-system user running the daemon." "Multica makes no filesystem-sandbox guarantee." On the default path, Claude Code runs "with `--permission-mode bypassPermissions`". It argues the boundary has to sit outside: a dedicated user, a container or a virtual machine. It does isolate a working directory per run, and "The `MULTICA_TOKEN` handed to a run is bound to that agent and that run". We start from the other end: cloud sessions that are sandboxed, behaviour policies with hooks that block what a grant denies, and a key per seat. Both agree on one thing: a tool's own approval prompts are not a boundary.

**Skills.** Multica imports skills from GitHub, ClawHub and Skills.sh, and warns: "Multica does not review, sign, or sandbox them for you." That is the gap I wrote about in [a policy for every skill](/articles/a-policy-for-every-skill.html) and [a skill behaviour policy](/articles/skill-behaviour-policy.html).

**Sessions.** Multica continues a session on retry "If the original session is still safe", and starts a new one after errors "such as context overflow". We recycle on purpose before a session reaches 300,000 tokens and hand over through files ([compaction we control](/articles/compaction-we-control.html)).

## What we can learn {#learn}

!shot mc-borrow.webp | images/ | Five things to borrow: hand-off limits, a context receipt, dispatch and stop, cost per run, rules with the code. | figure

1. **Hand-off limits.** When squad members hand work to each other directly, the issue goes back to the leader when "the same two members have already passed it back and forth 3 rounds" or "the issue has taken 20 member handoffs in the past 24 hours". Our cells have no such limit; two agents can bounce a task until a person notices.
2. **A context receipt.** Each run shows what it was given: "The receipt lists workspace skills for that run", marked delivered, not delivered or not verified. Our run reports record what an agent did, not what it was handed at the start.
3. **Dispatch, record, stop.** A squad leader posts one delegation comment, "records its evaluation" on the timeline, and stops: "The leader does not do the implementation itself." Our conductors route too, but their reasons are not written to one shared timeline.
4. **Cost per run.** "See what each run cost, per agent and per issue." We know our cost per account and from session censuses, not per task.
5. **Rules change with the code.** Its `AGENTS.md` says: "Update instructions in the same change that alters the referenced workflow or boundary; do not add incident timelines". Some of our instruction files carry the story of how a rule came about; theirs keep only the rule.

## How we could use it {#leverage}

1. **A trial on one cell.** Self-hosting for internal use is free. One cell, its conductor as a squad leader, its agents as members, a daemon on a virtual machine of ours: a week would show whether a board helps the people who steer our agents.
2. **Our policy as a skill, with its hooks.** A Multica skill can carry scripts, and Claude Code reads hooks from the repository it runs in. Whether our behaviour-policy hooks still fire under Multica's default permission mode is the first thing such a trial would test.
3. **Signed, reviewed skills.** The gap Multica names, review, signing and sandboxing of imported skills, is the work our behaviour policies and signed commits already do. That is a conversation worth having; it is an idea, not one we have had.
4. **Mind the licence for the Factory.** If we ever offer cells to clients on a board like this, hosting Multica for them needs a commercial licence. Internal use does not.

## What this does not claim {#limits}

- I read the repository, its README, vision, `AGENTS.md`, licence and documentation on 6 December 2026. I did not run Multica.
- Star, fork, issue and pull request counts are what its GitHub page showed that day.
- The agent share counts commits whose trailers or author name an agent. It does not say how much of each commit an agent wrote, and an agent commit without a trailer is missed.
- 456 author names is not 456 people: one person can commit under two names, as the history shows.
- Line counts are of the files in the repository on 6 December 2026, counted with `wc`; they include generated code and say nothing about quality.
- The screenshots are Multica's own, from its repository, and show its demonstration data.
- The security and licence descriptions are summaries of Multica's own pages; read them before relying on them.

## Where this comes from {#sources}

- [Multica](https://github.com/multica-ai/multica): `README.md`, `VISION.md`, `AGENTS.md`, `LICENSE`, the git history, the documentation in `apps/docs/content/docs` (squads, skills, security model, autopilots, runs), the screenshots in `docs/assets` and `apps/docs/public`, `docker-compose.selfhost.yml` and `server/go.mod`, read 6 December 2026
- [multica.ai](https://multica.ai), the product site
- [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills), by the same lead

Ours:

- [the same board without a server](/articles/the-board-without-a-server.html)
- [repositories built to be used](/articles/repos-built-to-be-used.html)
- [four principles in one file](/articles/four-principles-in-one-file.html)
- [types, seats and sessions](/articles/types-seats-and-sessions.html)
- [the cell is the unit](/articles/the-cell-is-the-unit.html)
- [the conductors are conducting](/articles/the-conductors-are-conducting.html)
- [compaction we control](/articles/compaction-we-control.html)
- [a policy for every skill](/articles/a-policy-for-every-skill.html)
- [a skill behaviour policy](/articles/skill-behaviour-policy.html)
- [are hooks the sweet spot?](/articles/are-hooks-the-sweet-spot.html)
