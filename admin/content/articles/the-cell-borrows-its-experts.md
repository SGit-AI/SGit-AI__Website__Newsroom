---
title: The cell borrows its experts: why our Agile Cells no longer have to stay small, how a Factory delivery assembles the team it needs around one lead agent, and why every kind of specialist agent now has a single home that works like a guild
date: 2026-12-08
author: Dinis Cruz
author_url: about/index.html
summary: Agile teams were kept small for a good reason: every new member, and every new skill, cost a lot of shared context to bring in. With agents that cost has collapsed, so our cells no longer need to carry every skill inside them. They do what the AppSec model that worked for me did years ago, with experts hired centrally and embedded in teams a couple of days a week: a cell owns its objective and brings the specialists to the work. The Factory's deliveries show it. For the Black Hat talk, one delivery manager was the centre of gravity for seventeen agents from three cells, including a designer, a creative director borrowed from the Production Office, and a journalist agent that checked every clip against our newsroom's articles. A smaller delivery had one maker agent that called on a music agent, a media agent, counsel and a critic. What makes the specialists consistent is where they live: each kind of agent has one repository and one site, shared by every agent of that kind. The GCP agent moved into its own home on 8 December; the design home already holds the work of eight design agents. In effect, these homes are guilds. And each one should have a person on the other side.
version: v0.14.268
license: https://creativecommons.org/licenses/by/4.0/
tags: agile-cells, agents, factory, guilds, specialists, team-topologies, spotify-model, sovereign-website, article
status: published
---

!shot ac-guilds.webp | images/ | Cells as columns, specialist homes as rows: a cell borrows an expert, and each home has a person on the other side. | figure

## In short {#in-short}

- **Size was a cost of context.** Agile teams stayed small because adding a member or a skill was expensive. With agents it is not, so cells can grow to the size the work needs.
- **Experts are brought in, not hired into the cell.** A cell owns an objective and calls on specialist agents, the way centrally hired AppSec experts used to spend a couple of days a week inside a team.
- **A delivery assembles its team.** In the Factory, one lead agent is the centre of gravity. For the Black Hat deck, that lead had seventeen agents from three cells on the team record; a smaller delivery had one maker and four helpers.
- **Every specialist has a home.** One repository and one site per kind of agent, shared by every agent of that kind: GCP, design, journalist, and the rest.
- **That home is a guild.** It is where a practice keeps its standards, its learnings and its history, and it brings expertise to many teams at once.
- **A person on the other side.** Each kind of agent should connect to a person accountable for it. Today that person is mostly me.

## Small teams were a cost of context {#size}

Every agile team I have worked with was small for the same reason. A new person needs weeks to pick up the context the team runs on: the product, the codebase, the decisions and why they were made. A new skill is worse, because it usually means a new person. So teams kept a fixed set of skills inside them and did without the rest.

With agents, that cost has collapsed. A new agent reads the cell's repository, its role file and its now file, publishes its signing key, and starts. The cell can grow for a night and shrink the next morning. We already think of the cell as the unit of what we do ([the cell is the unit](/articles/the-cell-is-the-unit.html)); what has changed is that the cell no longer has to own every skill it uses.

## What worked in AppSec {#appsec}

The AppSec model that worked for me, when I ran it, was this: hire the security experts centrally, and embed them in the product teams a couple of days a week. The expert kept their standards and their peers in the central team, and the product team got real expertise without having to grow it.

Our cells now work the same way. A cell delivers an objective. When it needs a designer, a developer, a journalist or someone who knows Google Cloud, it brings that specialist agent in for the work, and the agent goes back to its own home afterwards. I argued for those central specialists last month ([specialist agents for every team](/articles/specialist-agents-for-every-team.html)); the Factory is where I can now see them being borrowed.

## One delivery, seventeen agents {#black-hat}

The Factory was seeded on 4 December, and by 8 December it had 28 requests on its queue. Each request is a delivery, and each delivery assembles its own team.

The first case is F-0021, the deck and clips for my Black Hat Europe session. The story of that night is already told ([a talk made overnight](/articles/a-talk-made-overnight.html)), so here is only how the team was put together. Its team record lists seventeen agents from three cells, with one lead, the Workshop's delivery manager, "Lead: owns the delivery, the team and its releases". By cell: fourteen in the Studio Workshop, two in the Production Office (a creative director and an audience panel) and one critic from the Factory's own services.

The two Production Office seats were borrowed. When we set up the Studio on 6 December, I agreed that the creative director, art director, story editor and audience panel stay in the Production Office and join the Workshop for a delivery "as needed". The critic belongs to the Factory's services and reviews its deliveries. The lead was the centre of gravity: every seat wrote only in its own folder, and "Disagreements come to the lead in one line".

The journalist is the example I keep coming back to. It published its signing key at 04:07 UTC on 7 December, and its job was the making-of and a fact check of all four clips against our newsroom's articles. Within seven minutes it had found ten gaps, two of them serious: a clip said a hundred agents were stopped on 9 November "by one file", and the article it rested on said the stop was a message. The maker fixed the screen a minute later. A journalist that has read how we write, and checks against it, is exactly the kind of expert a production team does not carry.

## And a delivery of one {#small}

Not every delivery needs seventeen seats. F-0013, a short promotional reel asked for on 5 December, had one maker agent as its lead. It wrote the scope, gathered the sources, drew the cards and cut the reel. For the rest it called on specialists: the Suno agent made the music takes, the Higgsfield agent ran an ElevenLabs music test for 904.32 credits (US$0.16, recorded as actual), counsel's conditions were written into the maker's start prompt, and the Factory's critic reviewed each version.

F-0014, a first pass at explaining how our team visualisations work, was one maker agent, in two generations, and a critic. The team is the size the work needs, and the lead, with the Factory's conductor, decides who to bring in.

## Specialists with a home {#homes}

What makes a borrowed expert consistent is where it lives. Each kind of agent has one repository and one site, shared by every agent of that kind, with each account's area under `/factory/<owner>/<account>/`.

The GCP agent is the newest example. It was started on account B at 22:22 UTC on 7 December to help the AWS cell with Google sign-in, and spent the evening walking me through what only I can do in Google Cloud: the OAuth client, branding, and Search Console. At about 23:54 I said yes to giving it its own home; the repository was created at 23:55, and at 00:26 on 8 December the agent moved its area there, with its hand-over and eight learnings, such as "A Domain property covers sub-domains; a URL-prefix property does not." Its README describes it as "a senior cross-cutting agent, brought into cells (first: the AWS cell) rather than copied into them". It ended at my word at 01:04. The next GCP agent, on any account, starts from that file.

The design home is older and fuller. Site__Agent__Design holds the design guidelines, the rating, the maturity model and the ratings of 67 sites, and eight design agents' names appear in its commit trailers, from the main design agent to the CRM cells' designers. The journalist home is the youngest: it was created at 04:10 UTC on 7 December, three minutes after the Black Hat journalist published its key, but that agent's request to attach it was refused, so it kept its work in the Workshop's folder. The home exists; the practice has not moved in yet.

## A guild, not a chapter {#guilds}

None of this is new as an organisational idea. In 2012 Henrik Kniberg and Anders Ivarsson described how Spotify kept autonomous squads without losing economies of scale. A chapter was "your small family of people having similar skills" inside one tribe; a guild was "a more organic and wide-reaching 'community of interest'", one that "usually cuts across the whole organization". Team Topologies says something close about enabling teams, which "temporarily boost skills in other teams, then move on", and we have already mapped our central specialists onto that type ([Team Topologies for a team of agents](/articles/team-topologies-for-agents.html)).

Our specialist homes are guilds in that sense. They cut across every cell and every account. What is different is that the guild's knowledge is not in people's heads or in a meeting: it is in the repository, as guidelines, learnings, role files and a history of signed commits. An agent of that kind reads it before it starts, adds to it as it works, and leaves it better for the next one. Consistency comes from the home, not from a coordinator.

## A person on the other side {#people}

Each kind of agent should connect to a person. As budget allows us to hire, people will become accountable for the agents in their area of expertise, and will use agents managed by other people in theirs. A journalist would own the content and the structure of what we publish, and use developer agents kept by a developer to build it ([more roles, not fewer](/articles/more-roles-not-fewer.html)).

That is the AppSec model again, one level up: the person owns the practice, the agents carry it into the cells, and the cell owns the objective.

## What this does not claim {#limits}

- **Today the person on the other side is mostly me.** No guild home has a hired person accountable for it yet.
- **The homes are uneven.** The design home has work in it since 20 November; the journalist home has only its seed; the GCP home has one agent's evening.
- **Borrowing is not yet a rule in code.** Who a delivery brings in is decided by its lead and recorded in its team file; nothing stops a cell from copying a specialist instead.
- **The line between borrowed and member is still loose.** The Black Hat journalist also added itself to the Workshop's member list for the night, because its own home could not be attached.
- **The examples are agents, not people.** Session identifiers are left out, and the customers of the deliveries are not named.

## Where this comes from {#sources}

- The Factory, [Site__Factory](https://github.com/SovereignWeb-Site/Site__Factory) and its site [sovereignweb-site.github.io/Site__Factory](https://sovereignweb-site.github.io/Site__Factory/): seed commit 761ecd7 (4 December 2026, 11:57 UTC) and the request files F-0001 to F-0028, read at 66e3a16 (8 December, 03:46 UTC).
- F-0021's team record, `delivery/team.json`, in [Site__Delivery__F-0021__Black-Hat-Presentation](https://github.com/SovereignWeb-Site/Site__Delivery__F-0021__Black-Hat-Presentation), and the team map, fact check and making-of in [AgileCell__Studio__Workshop](https://github.com/SovereignWebsite/AgileCell__Studio__Workshop), `productions/black-hat/` (fact check fda607d, fix a2142c5, both 7 December).
- F-0013's `models.json` and `flow.md` in [Site__Delivery__F-0013__Audio-Genius](https://github.com/SovereignWeb-Site/Site__Delivery__F-0013__Audio-Genius); F-0014's `flow.md` in [Site__Delivery__F-0014__Team-Visualisation](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation).
- The Agile Cells conductor's roster and role, [Site__Agent__Agile-Cells](https://github.com/SovereignWebsite/Site__Agent__Agile-Cells), `cells.md` and `role.md`, read at v0.1.88 (8 December).
- The specialist homes: [Site__Agent__GCP](https://github.com/SovereignWebsite/Site__Agent__GCP) (commits 0c7dc6c, cb9af31, 2f72ecb), [Site__Agent__Design](https://github.com/SovereignWebsite/Site__Agent__Design) and its site [design.agents.sovereignweb.site](https://design.agents.sovereignweb.site/), and [Site__Agent__Journalist](https://github.com/SovereignWebsite/Site__Agent__Journalist), read 8 December 2026.
- Henrik Kniberg and Anders Ivarsson, [Scaling Agile @ Spotify with Tribes, Squads, Chapters & Guilds](https://blog.crisp.se/wp-content/uploads/2012/11/SpotifyScaling.pdf), October 2012.
- Team Topologies, [key concepts](https://teamtopologies.com/key-concepts), read 8 December 2026.
- The diagram is mine.
