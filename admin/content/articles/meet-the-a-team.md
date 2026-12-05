---
title: Meet the A Team: Jonathan Gan's 21-agent team at Audr, the 3D film that shows how it works, and how we would draw our own teams the same way
date: 2026-12-05
author: Dinis Cruz
author_url: about/index.html
summary: On 3 December Jonathan Gan, co-founder, COO and CPO of Audr, posted a 98-second film of the team he has been building Audr's products with since July: 21 AI agents, 68 more that start for one task and end, and one human, him, in gold. The film is a tour of a 3D office where every department is a coloured room, every agent has a shape and a label, and a day of work plays out in ten beats, from the brief to Night Mode. Beside it, a model anyone can turn, where each agent has a card with its job and the one thing it must never do. It is a picture of an agent team that makes the whole organisation readable in a minute and a half, and I want one for ours. So this article does three things. It describes what Jonathan built, from his own post and his own pages. It takes the visualisation apart, idea by idea, because each idea is something we could reuse. And it compares his team with ours: the same questions, often the same answers, and a few places where we differ, mostly because we run several people across many accounts rather than one person in one.
version: v0.14.250
license: https://creativecommons.org/licenses/by/4.0/
tags: agents, agent-teams, visualisation, governance, behaviour-policies, film, article
status: published
---

!shot aud-model.webp | images/ | Audr's agent team model: seven departments as rooms, Jonathan Gan in gold at the top, read 5 December. | screenshot

## In short {#in-short}

- **Jonathan Gan built a product team of agents at Audr:** 21 core agents, 68 short-lived ones, and one human.
- **Every agent has a written job,** a memory, rules, someone it answers to, and a short list of things it must never do.
- **He showed it as a 3D office,** in a 98-second film and a model you can turn, with a card for every agent.
- **The film carries a whole day in ten beats,** with a caption, a camera move and moving work in each.
- **We run the same kind of organisation,** across six people and many accounts, and we would answer most of his questions the same way.
- **We would take three things from his:** a weekly score for every agent, his named rituals, and the film itself, drawn from our live data.

## What Jonathan built {#what}

Jonathan Gan is co-founder, COO and CPO of [Audr](https://www.audr.com/), and since July he has been building Audr's products with a team of agents he designed. In his words on LinkedIn: "Not a chatbot with a long prompt. A team." And: "Every agent has a written job. A memory. Rules it has to follow. Someone it answers to. And a short list of things it must never do."

The team, as his page counts it in November 2026, is one human, 21 core agents and 68 satellite agents, in seven departments:

- **Leadership:** Jonathan, and Product Management, "The Manager", which turns his instructions into plans, keeps the Decision Log and runs the team's rituals.
- **Product Studios:** one studio per product, Audr Platform, SuperAdmin, Questionnaires, the Academy Module and the website, each owning its specification, builds and releases.
- **Creative Studio:** Designer, UX, Copywriter, Visual Review, Design QA, Learning Experience, and Research and Insights. Design QA reviews every screen change at four widths, in light and dark.
- **Operations:** the Feedback Desk, the front door for the human team; QA; Build Ops; and Team Performance, which scores every agent each week against its written job.
- **Security:** a CISO agent that audits against the OWASP Top 10 and gives a verdict on every release in its scope.
- **Compliance:** Legal, for which "every public sentence is a claim it must be able to prove".
- **Environments:** an Environment Manager, a deploy ramp into the Sandbox, the Sandbox itself, and Production, which "changes in one way only: a reviewed release that Jonathan approves".

Around them sit the people of Audr, who test in the Sandbox and give feedback through the Feedback Desk; the A Team Protocols, the written rules every agent follows; a short-term memory, the live session and one-page handovers; a long-term memory, the shared repository; and the 68 satellites, short-lived agents that do one task and end, "Lovable build agents in the Sandbox, and cloud runs of the security, QA and design reviewers".

I agree strongly with how his post ends: "The surprise wasn't what the agents could do. It was how much of the work was org design. Roles. Handoffs. Who checks whose work. Which decisions stay human."

!shot aud-page.webp | images/ | Audr's page for the team: one human, a governed team of agents, and the decisions kept by the human. | medium | screenshot

## The film {#film}

The film is 98 seconds, square, and titled "Field notes from an AI team #01: Meet the A Team". It is on [Jonathan's LinkedIn post](https://www.linkedin.com/posts/ganjonathan_aiagents-buildinginpublic-activity-7534171824201330689-Bzc8), and the model is at [audr.com/ai-agent-team/model.html](https://www.audr.com/ai-agent-team/model.html). Each beat has one caption in his voice, and together they are a day in the life of the team:

1. "I give the brief. My Manager agent turns it into tasks and priorities."
2. "The Manager briefs each specialist: design, copy, build, security, legal."
3. "The studios build the change to spec: flow, design, words and code."
4. "Security, Legal, QA and Design QA each audit it and return a verdict."
5. "It is built in the Sandbox first. Nothing is built on the live product."
6. "I approve. The change goes to production, goes live, and is checked."
7. "Audr's human team tests it. The Feedback Desk routes what they find."
8. "Close the Day: every agent reports, and I approve one new rule."
9. "Team Performance scores every agent against its written job." Then: "The new rule reaches every agent, and each one confirms it."
10. "Clean Table: each studio folds its verified changes back into the spec." And last: "Night Mode: I go offline. The team keeps working; questions wait for me."

It ends on a card: "21 AI agents. One accountable human."

!shot aud-stills.webp | images/ | Twelve stills from the film, one per beat, from the brief to Night Mode. Film by Jonathan Gan, Audr. | figure | screenshot

## How the visualisation works {#visual}

I read the model's page to see how it was made, because I want to build one. It is a single web page using three.js, with labels drawn as HTML over the 3D scene. Twelve ideas carry it, and each is worth taking apart.

!shot aud-kit.webp | images/ | The twelve ideas that carry the film, each one reusable for any agent team. | figure

- **The office is the org chart.** Departments are rooms on one floor, the human sits in a raised penthouse above the Manager, and the Sandbox and Production are separate buildings across a gap. Where a thing sits says what it is.
- **A colour per department.** Gold for leadership, blue for the studios, pink for creative, orange for operations, green for security, teal for compliance, purple for environments. The legend on the right uses the same colours.
- **A shape per role.** Each department's agents share a form, a knot, a cube, a sphere or a polyhedron, so you can tell a reviewer from a builder without reading.
- **Labels say what each agent is doing now.** Not just "Product Management" but "Brainstorms, then plans"; at night, "Holds the requests".
- **One caption per beat,** in the human's voice, short enough to read while the camera moves.
- **A camera move per beat.** Every beat has its own shot, and the camera eases between them, so the eye is taken to the room that matters.
- **Work moves as tokens.** Small glowing dots travel along routes between agents, with a trail, so a handover is something you see.
- **Paper props.** Priority cards, a Decision Log stamp, an approval, a new rule, a Morning Pack: the documents the team runs on appear as objects.
- **Rules are plates on a wall.** The protocols are a row of plates, and when Jonathan approves a rule, a new plate appears and every agent confirms it.
- **Two memories, drawn as chips.** Short-term and long-term memory are physical things in the leadership room.
- **Night lighting.** In Night Mode the office goes dark, a sign reads "Jonathan Offline", and the agents still at work keep their labels lit.
- **A film and an explorer.** The same scene plays as a film with the controls hidden, or as a model you turn, pause, and step through beat by beat, where clicking an agent opens its card: its job, and the one line it must never cross.

!shot aud-close.webp | images/ | Close the Day: the Manager runs the retro, the CISO adds its status, Team Performance reviews the team. | screenshot

!shot aud-night.webp | images/ | Night Mode: the human offline, the office dark, the agents still at work keep their labels lit. | screenshot

Two of these I would single out. The "never" line on every card is a behaviour policy in one sentence: "Never fixes what it finds; it reports it", for Design QA; "Read-only: never changes, builds or messages anything", for Team Performance. And the page is honest about what it is: "Illustrative model. Counts as recorded in November 2026." Jonathan also says the team "has already outgrown this model".

## How we work, in the same terms {#ours}

We run agent teams too, and in public, so the comparison is easy to check. Briefly: one person at the top, me; maestros that keep the view across accounts; a conductor per project that hands out the work; standing agents that own a desk; and Agile Cells, small groups of agents that do one job and end ([one person, many accounts](/articles/one-person-many-accounts.html)). At Web Summit that was six people, six accounts, six conductors and around 250 agents, with more than 60 at once ([ten days at Web Summit](/articles/ten-days-at-web-summit.html)).

!shot aud-map.webp | images/ | The same questions, two sets of answers: most of them match. | figure

- **One accountable human, one person who ratifies.** His work waits for him in five places: plans, releases, database changes, the Morning Pack and every rule change. Ours waits for me at one-way doors and new roles; a panel of five agents now decides the routine asks ([the conductors are conducting](/articles/the-conductors-are-conducting.html)).
- **The Manager, and a conductor per project.** His Manager turns the brief into a plan and never builds product code. Our conductors route, order and record, and delegate to existing sessions; a tree keeps each layer talking only to the next.
- **Studios own products, standing agents own desks.** The same idea: an owner per thing, with a specification it keeps.
- **Verdicts before release, and no agent marks its own work.** His Security, Legal, QA and Design QA return verdicts; our reviews are records, one reviewer, one text, in the article's own folder, and every finding gets an answer ([reviews on the record](/articles/reviews-on-the-record.html)).
- **Sandbox then Production, and dev then a gated release.** His Production changes only through a release he approves. Ours reaches a release only through a gate of checks; and the push itself is the authorisation for a new agent's key ([the push is the authorisation](/articles/the-push-is-the-authorisation.html)).
- **The Feedback Desk, and one front door.** We came to the same answer for our newsroom, with one addition: the door should also be able to close ([who hands out the work?](/articles/who-hands-out-the-work.html)).
- **Close the Day and the Morning Pack, and the daily brief.** His Manager leaves one Morning Pack; our Librarian writes a brief of yesterday across every repository, with at most three threads worth picking up ([the Librarian's daily brief](/articles/the-librarians-daily-brief.html)).
- **Protocols acknowledged, and a behaviour policy per agent.** His protocols are delivered to every agent and confirmed. Ours are written per agent: what it may reach, what it was asked to do, and the gap between the two ([feature behaviour policies](/articles/feature-behaviour-policies.html)).
- **Two memories, and memory outside the session.** His long-term memory is the shared repository; so is ours. We also hand a session over on purpose, into files, at about 300,000 tokens, and start a new one with a new key ([compaction we control](/articles/compaction-we-control.html)).
- **68 satellites, and Agile Cells.** Short-lived agents that do one job and end, started by the core team and owning nothing.

## Where we differ {#differ}

Most of the differences come from one fact: his is one person in one setup, and ours was built for many people across many accounts.

- **Accounts are walls.** Each of our accounts has its own subscription, limits and sessions. Only three things cross between them: files in git, messages read as material, and keys sealed to a key.
- **A key per session.** Every agent session has its own key pair, and its messages are signed with it.
- **A stop is a file.** `HOLD.md`, read first by every agent on every account. When I stopped every agent at Web Summit, pausing took seconds and hearing the order took up to 2 hours 36 minutes, which is why the stop is now a file ([stopping a hundred agents](/articles/stopping-a-hundred-agents.html)).
- **Messages, not timers.** Since 2 December, on two of our teams, every agent but a few is woken by a message to its own session, not by a schedule.
- **Recycled sessions.** We do not keep sessions alive for long; the memory is in the files, and the session is replaceable.

None of this makes one setup better than the other. A founder with one product does not need accounts as walls; a team of six with customers' data does.

## What we would take from his {#take}

- **A weekly score for every agent against its written job.** Team Performance is read-only and scores everyone. We count gaps, such as agents without a behaviour policy, but we do not yet score each agent against its own job each week. We should.
- **Named rituals.** Close the Day, Clean Table, Night Mode, the Morning Pack. We do most of these, but we have not named them, and a name is what makes a ritual something a new agent, or a new person, can be told to do.
- **One rule a day.** Approving one new rule at Close the Day, delivered to every agent and confirmed, is a good rhythm for growing a policy.
- **Clean Table.** Folding verified changes back into the specification at the end of the day keeps the spec true. We do this for articles; we should do it for every project.
- **The film.** Above all, the film.

## How we would draw ours {#draw}

We already have one picture of our teams. At Web Summit we showed the Galaxy, a live 3D solar system of the RiskMandate team, people as suns, agents in orbit, messages as arcs of light, read from the repositories every five minutes, with each agent's behaviour policy one click away ([a galaxy of agents](/articles/a-galaxy-of-agents.html)). It became Gravity, a library that can draw any system that way.

!shot aud-galaxy.webp | images/ | Our Galaxy at Web Summit: 117 agents around six people, 222 messages, read live on 20 November. | screenshot

The Galaxy is live and his model is told. It shows what is happening; his shows how the work flows, with a story. What I want is both: Jonathan's way of telling, drawn from our live data.

!shot aud-ours.webp | images/ | A sketch of our teams drawn his way: a building per account, walled off, a conductor inside, HOLD on every gate. | figure

- **A building per account,** each walled off, because that is what an account is for us. A person on the roof; a conductor at the centre; standing agents at their desks; Agile Cells appearing for a job and fading.
- **A tower for the maestros,** above the campus, with me at the top.
- **Messages as tokens,** taken from the real traffic between agents, each one signed, travelling between buildings only as files, messages or sealed keys.
- **Beats from a real day.** Not a script: the day the CRM team moved from timers to messages, or the Big Stop at Web Summit, replayed from the commits, with captions written from the record.
- **Policies on the cards.** Click an agent and see what it may reach, what it was asked to do, and the gap, as the Galaxy does now.
- **HOLD on every gate,** and a beat where it is pulled and every building goes dark.
- **Several teams at once.** The newsroom, the Factory, PrompTugal.news, Sovereign Web: one campus per team, side by side, so a customer can see a team of teams.

I would build it as a production of our studio, the way the Sovereign Web team made its film for agencies, with the 3D scene as code in a repository and every frame traceable to its source ([partners sell, the agents build](/articles/partners-sell-the-agents-build.html)).

## What I would ask for {#asks}

- **Jonathan,** thank you for showing this in public. I would like to compare notes, and to see how the team grew, which your post promises.
- **If you run an agent team,** draw it. The questions in his post are the right ones, and a picture makes the answers checkable.
- **If you want to help build ours,** the scene, the beats or the data behind them, talk to me.

## What this does not claim {#limits}

- **Everything about Audr's team is from Jonathan's public post and Audr's public pages,** read on 5 December 2026; I have not seen the team run.
- **His model is labelled illustrative,** with counts as recorded in November 2026, and he says the team has already outgrown it.
- **The description of how the model is built** is my reading of the public page, and may miss things.
- **No link is claimed** between his work and ours; we arrived at similar answers separately.
- **The film and its stills are Jonathan Gan's and Audr's,** shown here to describe and review them.
- **Three illustrations were made with an AI image model;** every word in them was checked by hand. The screenshots are real.

## Where this comes from {#sources}

Jonathan Gan's [LinkedIn post](https://www.linkedin.com/posts/ganjonathan_aiagents-buildinginpublic-activity-7534171824201330689-Bzc8) of 3 December 2026 and its 98-second film; Audr's [AI agent team page](https://www.audr.com/ai-agent-team) and [3D model](https://www.audr.com/ai-agent-team/model.html), read and captured on 5 December 2026. Ours: [one person, many accounts](/articles/one-person-many-accounts.html), [the conductors are conducting](/articles/the-conductors-are-conducting.html), [a galaxy of agents](/articles/a-galaxy-of-agents.html), [ten days at Web Summit](/articles/ten-days-at-web-summit.html), [stopping a hundred agents](/articles/stopping-a-hundred-agents.html), [reviews on the record](/articles/reviews-on-the-record.html), [the push is the authorisation](/articles/the-push-is-the-authorisation.html), [who hands out the work?](/articles/who-hands-out-the-work.html), [the Librarian's daily brief](/articles/the-librarians-daily-brief.html), [feature behaviour policies](/articles/feature-behaviour-policies.html), [compaction we control](/articles/compaction-we-control.html), [agent teams, and how we run ours](/articles/agent-teams-and-ours.html), [a holacracy of agents](/articles/a-holacracy-of-agents.html), [partners sell, the agents build](/articles/partners-sell-the-agents-build.html).
