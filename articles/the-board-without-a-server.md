# The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions, sgit.ai

> Multica puts coding agents on a team board, and to do it runs a full stack: a Go API and WebSocket server of about 490,000 lines, PostgreSQL with 757 migrations, Redis, a Hocuspocus collaboration server, S3, KMS, an email service for log-in codes, and web, desktop and mobile apps of about 749,000 lines of TypeScript. We build the other way: the only code we own is HTML, CSS and JavaScript, the records live in encrypted vaults and git, and the agents run in cloud sessions. I mapped Multica's sixteen parts onto ours. Nine are in use today without a server of our own: 36 cells already keep a board of cards in git, our CRM opens its records from the user's own vault in the browser, log-in is a browser key and a passkey, and agents are woken by messages and gated by CI. Five are partial, among them live updates, cost per task and handing secrets to the client. Messaging is designed, and live co-editing is the one real gap. The server still earns its keep for push updates to many viewers, search across everything and inbound webhooks, and our approach rents servers too: the vault service, GitHub and the agent platform. But the code we would have to keep is a small fraction, and none of it holds anything worth stealing.

*Source: <https://newsroom.sgit.ai/articles/the-board-without-a-server.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions

# The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-06 · [article v1.0.0](versions/the-board-without-a-server.md) · [newsroom v0.14.259](https://newsroom.sgit.ai/admin/versions.html) · serverlessno-backendmulticavaultscrmsgitagile-cellsarchitecturestatic-sitesarticle

***Abstract:** Multica puts coding agents on a team board, and to do it runs a full stack: a Go API and WebSocket server of about 490,000 lines, PostgreSQL with 757 migrations, Redis, a Hocuspocus collaboration server, S3, KMS, an email service for log-in codes, and web, desktop and mobile apps of about 749,000 lines of TypeScript. We build the other way: the only code we own is HTML, CSS and JavaScript, the records live in encrypted vaults and git, and the agents run in cloud sessions. I mapped Multica's sixteen parts onto ours. Nine are in use today without a server of our own: 36 cells already keep a board of cards in git, our CRM opens its records from the user's own vault in the browser, log-in is a browser key and a passkey, and agents are woken by messages and gated by CI. Five are partial, among them live updates, cost per task and handing secrets to the client. Messaging is designed, and live co-editing is the one real gap. The server still earns its keep for push updates to many viewers, search across everything and inbound webhooks, and our approach rents servers too: the vault service, GitHub and the agent platform. But the code we would have to keep is a small fraction, and none of it holds anything worth stealing.*

## In short

- **Multica's stack is heavy.** A Go server, PostgreSQL, Redis, a collaboration server, S3, KMS and an email service, under web, desktop and mobile apps: well over a million lines in one repository.
- **Ours is static pages, vaults, git and cloud sessions.** The only code we own is HTML, CSS and JavaScript; the rest is rented or runs in the user's browser.
- **Nine of sixteen parts are in use.** Boards, records, uploads, log-in, run logs, skills, scheduled runs, review gates and agent runtimes.
- **Five are partial, one designed, one a gap.** Live updates, cost per task, search, secrets and mobile are partial; messaging is designed; live co-editing is missing.
- **The proof is the CRM.** A lead board that opens its records from the user's own encrypted vault, with a passkey, in about 22,000 lines of browser code, tests and tools.
- **The server still wins some things.** Push updates, search across everything, inbound webhooks. And we rent servers too, just none that can read our data.
- **Next step.** One cell's board as a vault app, with agents writing their run receipts to the vault.
The same board two ways: on an API server and a database, or in the browser over vaults and git.

## What Multica runs

In [Multica debriefed](multica-debriefed.md) I described what Multica does: agents take issues from a board, run on a daemon you control, and hand work back for review. Here is what it takes to run it, from its own repository:

- **A Go API and WebSocket server**: about 490,000 lines of Go, generated code included, plus about 608,000 lines of Go tests.
- **PostgreSQL 17** with pgvector, and 757 numbered migrations.
- **Redis**, to relay messages between server replicas.
- **A collaboration server** on Hocuspocus and Yjs, for live editing.
- **S3** for uploads, **KMS** and Secrets Manager for secrets, **Resend** for log-in codes by email.
- **Web, desktop and mobile apps**: about 749,000 lines of TypeScript.
- **A daemon** on every machine that runs agents, and Docker Compose files and a Helm chart to deploy it.

Self-hosting means running all of that. Its README's table describes it as "The server, web app, and database on your own infrastructure", and under who runs the server: "You, including upgrades and backups."

## How we build

Our blueprint is in [no tech stack to maintain](no-tech-stack-to-maintain.md): it is not that there is no backend, it is that there is no tech stack of your own to maintain. What we own is the HTML, the CSS and the JavaScript. What we rent is a static host, an encrypted file store, and, when we need them, a model provider or an agent platform. What runs in the browser is the database, the user's identity and the encryption between users.

Multica writes and runs seven layers; we write one and rent the rest, none of it able to read our data.

The vault is what makes this work. As [how a vault works](how-a-vault-works.md) explains, it is an encrypted store that acts like a database the server cannot read: one small mutable file holds the head, every other object is immutable and named by its hash, a file is four requests away, and refreshing a whole site means re-reading one small file.

## Part by part

I took each part of Multica and asked what we use instead, and how far along it is:

Of Multica's 16 parts: 9 in use without a server of ours, 5 partial, 1 designed, 1 a gap.

**In use (9).**

- **Board of issues.** 36 of our cells keep a `board.json` in git, with columns and cards, each card with its source and what it waits on, drawn on the cell's own `/board/` page. The CRM's lead board is the same idea for companies.
- **Database and uploads.** Vaults and git: records as files, versioned, encrypted in the vault's case. The server sees ciphertext, size and time.
- **Log-in.** The CRM's "Log in" makes a key in the browser whose private half cannot leave it, adds a passkey where the device has one, and opens vault keys sealed to that browser by the CRM's agent. No email codes, no accounts table.
- **Execution log.** Run reports and signed commits, with `Agent:` and `Claude-Session:` trailers, in git.
- **Skills.** Role files and behaviour-policy grants, in each seat's repository.
- **Autopilots.** Scheduled tasks, for the few agents that still run on a timer.
- **Review gates.** A dev branch, a CI gate and a keeper who merges.
- **Agent runtimes.** Cloud sessions on several accounts, each woken by a message to its own session, as in [the conductors are conducting](the-conductors-are-conducting.md). There is no daemon on our machines.

**Partial (5).** Live updates: a page re-reads one head file to see what changed; nothing is pushed. Cost: we know it per account from session censuses, not per task. Search: our sites build a client-side index; there is no search across every vault. Secrets: sealed keys work, but "a clean way to give keys to the client" is still the gap we named. Mobile: our iOS app opens vaults; it is not yet a board.

**Designed (1).** Comments and chat: [Messaging-FS](messaging-fs.md), one file per conversation on append lanes, encrypted to the recipient and signed by the sender. The transport exists; the schema is to build.

**Gap (1).** Live co-editing of the same text by two people at once. We work around it with one writer per file, which suits agents but not two people typing in one issue.

## The CRM is the proof

The [CRM](https://crm.tool.sovereignweb.site/) is a Multica-like tool already built our way. Its own README says: "It runs in your browser and keeps nothing on a server." It has a lead board, company pages, follow-ups, contacts, an action log and a spreadsheet import. It opens in demo mode on made-up data. To use it for real you make your own encrypted vault from the page, and "Your keys and your data stay in your browser. The page talks only to the vault service". Every change shows "the exact file it will write and where", and "Only **Write it** writes": one file, one commit, to your own vault.

Multica keeps over a million lines of server and app code; our CRM is about 22,000, with no server code.

That comparison is not fair to Multica, and is not meant to be: Multica is a whole product with apps on three platforms; the CRM is one tool. The point is the shape. Each feature we add to the CRM adds browser code, and nothing to run, patch or back up.

## A board of agents without a server

Put the pieces together and you get Multica's core loop without a server of our own:

1. **Issues are files in a vault**, one per issue, as Issues-FS already defines them; a cell's `board.json` is the index.
2. **The board is a vault app**, a static page that opens the vault with the viewer's key and re-reads the head to refresh.
3. **Agents are cloud sessions** that clone the vault, take a card, work, and commit back, signed with their own key.
4. **Comments and hand-offs go on append lanes**, so many writers can add without clashing.
5. **Each run writes a receipt**: what it was given, what it did, what it cost, next to the issue.
6. **Review is CI and a keeper**, as it is today.

Most of this exists in parts. The new work is the vault app for the board, and the receipts.

## Where a server still earns its keep

- **Push to many viewers.** A WebSocket tells every open board at once; polling a head file is cheap, but it is not instant.
- **Search across everything.** A database can search every issue in every workspace; we can only search what a browser has opened.
- **Inbound webhooks.** Slack, GitHub or a payment provider needs an address to call. Ours today are GitHub Actions and scheduled tasks; anything else needs a small endpoint.
- **Live co-editing**, as above.

And honesty about our side: "no server" means no server of ours. We rent the vault service, GitHub and the agent platform, and depend on them being up. What we gain is that none of them can read the records, and there is no stack of our own to patch at night.

## What we will do

1. **One cell's board as a vault app**, read from the cell's own records, refreshed from the head file.
2. **Run receipts in the vault**, the idea borrowed from Multica, so each card shows what its agent was given and what it cost.
3. **Measure the gap.** How stale a polled board gets, and whether anyone notices.

## What this does not claim

- Line counts are of files in each repository on 6 December 2026, counted with `wc`; they include generated code and tests, and say nothing about quality.
- The states in the map are my reading of our own work on that day; "in use" means used by our team, not offered to clients.
- I did not run Multica; its stack is described from its compose files, `go.mod` and self-hosting guide.
- The board of agents without a server is a design, not something we have built end to end.

## Where this comes from

- [Multica](https://github.com/multica-ai/multica): `docker-compose.selfhost.yml`, `server/go.mod`, `server/migrations`, `SELF_HOSTING.md` and `README.md`, read 6 December 2026
- [SovereignWebsite/Site__Tool__CRM](https://github.com/SovereignWebsite/Site__Tool__CRM): `crm/README.md`, `CLAUDE.md` and the code in `crm/`
- the `board.json` files of 36 cells in the SovereignWebsite organisation

Ours:

- [Multica debriefed](multica-debriefed.md)
- [no tech stack to maintain](no-tech-stack-to-maintain.md)
- [how a vault works](how-a-vault-works.md)
- [Messaging-FS](messaging-fs.md)
- [a CRM to run Agile Cells](a-crm-to-run-agile-cells.md)
- [the part we actually use](the-part-we-use.md)
- [the conductors are conducting](the-conductors-are-conducting.md)
- [repositories built to be used](repos-built-to-be-used.md)

## Threads

Site & engineeringVaults & methodAgents & policy[This article as a graph →](graphs.md#the-board-without-a-server)

### Builds on

- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.
- [No tech stack to maintain: it is not that there is no backend, it is that the only code you own is HTML, CSS and JavaScript, with every other primitive rented as a commodity or run in the user's browser over encrypted vaults](no-tech-stack-to-maintain.md) Not no backend: no tech stack of your own. Only HTML, CSS and JavaScript; every other primitive rented or run in the browser over vaults.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [Messaging-FS: an encrypted messenger between vaults, built on append lanes and PKI, from the first crude inbox to messages in the browser and on the command line](messaging-fs.md) A proposed encrypted messenger between vaults: append lanes for transport, PKI for trust, and Messaging-FS as the schema.
- [A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them](a-crm-to-run-agile-cells.md) Six pieces, in use or designed, CRM, email, twins, vaults, git and policies, and the Agile Cell management we can build above them, with workflows in code.
- [The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code](the-part-we-use.md) Build with AI only the small share of the big work suites a team needs, on the vendors' APIs, then let it shrink until it is just code.
- [Repositories built to be used: what the repositories with many stars show a visitor that ours do not, and ten rules for our agents so that people try our work and tell us what broke](repos-built-to-be-used.md) The starred repositories show a visitor the problem, a picture and one step to try; 109 of our 131 READMEs are two lines.

### Continued by

- [GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours](github-issues-as-our-coordination-layer.md) Coordinating many Claude and ChatGPT accounts with GitHub Issues and Projects, automating projects in CI, and keeping every issue as a file.
- [Team Topologies for a team of agents: a debrief of Matthew Skelton and Manuel Pais's model of four team types and three ways of working together, and a map of our agents, cells and accounts onto it](team-topologies-for-agents.md) Team Topologies' four team types and three interaction modes, mapped onto our agents, cells and accounts, with tokens as cognitive load.
- [Repositories built to be used: what the repositories with many stars show a visitor that ours do not, and ten rules for our agents so that people try our work and tell us what broke](repos-built-to-be-used.md) The starred repositories show a visitor the problem, a picture and one step to try; 109 of our 131 READMEs are two lines.
- [Agents that pop in and out: a licence to operate, deliveries with an end, nothing lost on archive, and agents from other accounts and other providers joining a cell through its repository](agents-pop-in-and-out.md) A licence to join, deliveries that end, nothing lost on leaving: agents now pop in and out of cells across accounts and providers.
- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 586 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=586)

**Posting this article on LinkedIn?** The cover is [the-board-without-a-server.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-board-without-a-server.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (131 of 150 characters): The same board without a server: Multica's Go server, PostgreSQL and Redis against our static pages, vaults, git and cloud sessions

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-board-without-a-server.html)*
