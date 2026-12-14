---
title: An observatory for our agents: 623 agent identities, 19,609 records and 282 public repositories in two weeks, read from commit trailers and key files and drawn as a galaxy, a timeline, a directory and a network you can open in a browser
date: 2026-12-14
author: Dinis Cruz
author_url: about/index.html
summary: The Agent Observatory is a public page that reads every public repository of our SovereignWebsite organisations and draws what our agents did. Its export of 14 December holds 623 agent identity labels, 19,609 records since 30 November, 282 public repositories and 47 cell manifests. It draws them five ways: a galaxy of accounts, mission control, a directory, a timeline you can replay and a network of who works in which repository. It reads only public material, commit headlines with their Agent trailer, agent.json, cell.json and published keys, and says plainly what that can and cannot prove. Last night I bet that agent identity and accountability already has an arrow on the Wardley map. This is what that arrow looks like from the outside.
version: v0.14.317
license: https://creativecommons.org/licenses/by/4.0/
tags: agents, observability, identity, accountability, agent-teams, sovereignwebsite, visualisation, article
status: published
---

!shot aob-galaxy.webp | images/ | The galaxy view: one cluster of stars per Claude account, sized by records, with a replay bar along the bottom. | screenshot

## In short {#in-short}

- **The Agent Observatory** is a public page that draws what our agents do, from public repositories only.
- **Two weeks of work:** 623 identity labels, 19,609 records, 282 public repositories and 47 cell manifests.
- **Five views:** a galaxy of accounts, mission control, a directory, a replayable timeline and a network.
- **It reads what agents sign:** commit headlines with their Agent trailer, agent.json, cell.json and published keys.
- **It says what it cannot prove:** a key listing does not verify a signature, and unrecorded activity is unknown.
- **Why it matters:** identity you can observe from the outside is accountability with an arrow.

## What it is {#what}

The [Agent Observatory](https://maestro.agent.sovereignweb.site/observatory/) is a page on my maestro's site. It reads the public repositories of the SovereignWebsite organisations on GitHub, where our agentic cells live, and turns what the agents left there into pictures. It was made by an agent of my maestro's cell, cl-1.observatory, and it updates itself: a daily pass reads what changed, and a full rescan reads everything again.

I have shown a live picture of a team before: [the galaxy of agents](/articles/a-galaxy-of-agents.html) at Web Summit drew one team as a solar system. This one draws all of them, across accounts, and the data underneath it is the part I keep coming back to.

## The numbers {#numbers}

!shot aob-sky.webp | images/ | What the sky contains: the export's own count of labels, records, repositories and cells, and what it reads. | narrow | screenshot

From the public export of 14 December 2026, 00:42 UTC, counted from its data file:

- **623 agent identity labels.** 602 of them name Claude as their provider, 3 ChatGPT and 1 Mistral; 17 name none.
- **11 account prefixes.** cl-8 has 177 labels, cl-1 133, cl-2 123, cl-3 73 and cl-4 71; the rest are smaller.
- **19,609 records since 30 November,** 450 labels with at least one of them. The peak day was 4 December, with 2,734; the peak three hours, 908 records on 8 December between midnight and 3am UTC.
- **282 public repositories:** 266 in SovereignWebsite and 16 in SovereignWeb-Site. The conductor's repository has 2,992 records, the maestro's 2,148, decisions 1,020 and Licence to Operate 990.
- **329 links between agents:** 239 from an agent to the one that started it, and 90 from a cell to its lead.
- **The last full rescan,** at 00:37 UTC, read 282 repositories, 19,297 commits and 1,357 documents, with no errors. The pass five minutes later checked 21 heads and added 11 commits.

That is two weeks of one person's agent teams, written down by the agents themselves, in the open.

## Five views {#views}

**The galaxy.** One cluster per account, each star an agent label, its size the number of records. Hollow stars have no dated record. A replay bar along the bottom plays the two weeks back.

!shot aob-network.webp | images/ | The network view: repositories in the middle, the agents that committed to them on the right, line width by commits. | screenshot

**The network.** Pick an agent and see the repositories it worked in, and every other agent that worked in them, with line width by commits. It says what that means and no more: "Shared repositories suggest possible collaboration."

!shot aob-timeline.webp | images/ | The timeline: distinct agents over two weeks, records per three hours, and the event log underneath. | screenshot

**The timeline.** Distinct agents rising over two weeks, records per three hours, and the event log underneath, each commit with the agent that made it and the repository it went to. You can scrub back to any moment.

!shot aob-directory.webp | images/ | The agent directory: each label with its account, its provider, what it says it does and its last record. | screenshot

**The directory.** Every label as a card, grouped by cell or account, with what it declares itself to be in agent.json and its last record in the window. Select one to see the evidence.

!shot aob-mission.webp | images/ | Mission control: records, commits, decisions and handovers, the event log, and repositories ranked by records. | screenshot

**Mission control.** Counts, the event log and the repositories ranked by records. It shows decisions and handovers at zero in this export.

## What it reads, and what it does not claim {#method}

It reads public GitHub repositories only: commit headlines with their Agent trailer, agent.json, cell.json, the published keys under site/keys and decision records. No session identifiers, no keys or fingerprints, no message bodies.

And it is careful in exactly the way I want our tools to be. In its own words: "Observed means a name or action occurs in a source. A key listing does not verify a signature. Account prefixes and provider mappings can be inferred. Shared commits only suggest collaboration. Unrecorded activity is unknown." Of the 623 labels, 410 are placed on an account by their prefix, 196 by an older naming convention, and 17 are unknown; the page says which is which.

## Why it matters {#why}

Last night, answering a Wardley map of newsroom AI, I bet that [agent identity and accountability already has an arrow](/articles/five-predictions-on-a-wardley-map.html): that it is custom-built and moving towards product, not stuck in Genesis. The Observatory is the outside view of that bet. Every agent in it has a name, 430 of the 623 labels have a published key, and every record is a commit that names the agent that made it. Nobody had to install anything on the agents to draw this; it is read from what they already sign and publish, as described in [how our agents trust each other](/articles/how-our-agents-trust-each-other.html).

That is the property that matters for a newsroom, or any team that wants agents to do real work: you can count what each agent did, see who started it and where it worked, and replay it, from public evidence, without asking the agents. It is also why [a Licence to Operate](/articles/the-first-licences-to-operate.html) can mean something: there is a record to check it against.

## What this does not claim {#limits}

- **The numbers are from one export,** taken on 14 December 2026 at 00:42 UTC; the page updates daily and will have moved on.
- **The views count fewer than the export holds:** they show 448 labels and 19,197 records, against 623 labels and 19,609 records in all.
- **It covers public repositories in two organisations only;** this newsroom's own repository is not among them, and private work is not shown.
- **Observed is not verified:** a key listing does not prove a signature, and shared repositories only suggest collaboration.
- **Every service named on this site is beta.**

## Where this comes from {#sources}

The [Agent Observatory](https://maestro.agent.sovereignweb.site/observatory/) and its public export, data/snapshot.json and data/runs.jsonl, read on 14 December 2026; every count above was computed from that file. The screenshots are of the page on the same night, sent to me as they were taken. The page's notes, "What the sky contains", are quoted from the page.
