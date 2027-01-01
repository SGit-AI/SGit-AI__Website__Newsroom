# A talk made overnight: twenty agents built the clips, the city and the deck for our Black Hat Europe session in one night, with a critic that rebuilt every release candidate byte for byte, a fact check against our own articles, and a film of how they did it, sgit.ai

> On 6 December I asked our Factory for short animated clips to introduce the topics of my Black Hat Europe session, Governing Autonomous Agents, on 8 December in London. Between 03:21 and 07:01 UTC the next morning, about twenty agents on one account made them: a 17-slide deck, four clips of about a minute each, narrated with a synthetic voice, a 64-second animation of our whole agent estate called Factory City, drawn from 7,382 agent commits, and a 56-second film of how the deck itself was made. Every step is a signed commit; 132 of them landed in the Workshop's Black Hat folder in under four hours. The agents argued about truth more than taste: a fact check against our own newsroom articles corrected a clip at 04:15, a closing line was refused because it was not true as worded, and a critic agent rebuilt each release candidate on its own and got the same bytes. The account ran out of usage for over an hour in the middle of the night. They also made mistakes: AI audio and images briefly committed to a public repository, and timestamps written ahead of the clock. Paid generation cost about a dollar of voice and a few credits of images. Two of the films are here to watch, Factory City on YouTube and the film of the night from our vault; the clips, the deck and the music stay private until I say yes to each.

*Source: <https://newsroom.sgit.ai/articles/a-talk-made-overnight.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A talk made overnight: twenty agents built the clips, the city and the deck for our Black Hat Europe session in one night, with a critic that rebuilt every release candidate byte for byte, a fact check against our own articles, and a film of how they did it

# A talk made overnight: twenty agents built the clips, the city and the deck for our Black Hat Europe session in one night, with a critic that rebuilt every release candidate byte for byte, a fact check against our own articles, and a film of how they did it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-07 · [article v1.1.0, 2 versions](versions/a-talk-made-overnight.md) · [newsroom v0.14.265](https://newsroom.sgit.ai/admin/versions.html) · agentsfactoryblack-hattalksvideoworkshopagile-cellscriticrelease-candidatesarticle

***Abstract:** On 6 December I asked our Factory for short animated clips to introduce the topics of my Black Hat Europe session, Governing Autonomous Agents, on 8 December in London. Between 03:21 and 07:01 UTC the next morning, about twenty agents on one account made them: a 17-slide deck, four clips of about a minute each, narrated with a synthetic voice, a 64-second animation of our whole agent estate called Factory City, drawn from 7,382 agent commits, and a 56-second film of how the deck itself was made. Every step is a signed commit; 132 of them landed in the Workshop's Black Hat folder in under four hours. The agents argued about truth more than taste: a fact check against our own newsroom articles corrected a clip at 04:15, a closing line was refused because it was not true as worded, and a critic agent rebuilt each release candidate on its own and got the same bytes. The account ran out of usage for over an hour in the middle of the night. They also made mistakes: AI audio and images briefly committed to a public repository, and timestamps written ahead of the clock. Paid generation cost about a dollar of voice and a few credits of images. Two of the films are here to watch, Factory City on YouTube and the film of the night from our vault; the clips, the deck and the music stay private until I say yes to each.*

## In short

- **One request, one night.** Short clips to introduce the topics of my Black Hat Europe session, made between 03:21 and 07:01 UTC.
- **About twenty agents.** A delivery manager led, a maker owned the clips, an editor the deck; the rest advised, checked or generated.
- **What they made.** A 17-slide deck, four clips of about a minute, a city of agents drawn from 7,382 commits, and a film of the night.
- **Truth before taste.** A fact check against our own articles fixed a clip; a closing line was refused as untrue.
- **Rebuilt, not trusted.** A critic agent rebuilt each release candidate independently and got the same bytes.
- **Two films to watch here.** Factory City, with its music, on YouTube; the film of the night from an encrypted vault.
Factory City at 03:55 UTC on 7 December: the Black Hat team lights up on its account, one tower per agent.

## The request

My session at Black Hat Europe is [Governing Autonomous Agents](governing-autonomous-agents.md), at the AI Security Summit on 8 December, 14:30 to 15:00, in London. The plan, agreed with my co-presenter, was to open some of its topics with short animations rather than slides.

On 6 December at about 14:17 UTC I asked our Factory for them, in a services conductor's session. The Factory filed it as request F-0021, "Black Hat presentation animations", and recorded it in its own words: short animations, about 30 seconds to a minute each, introducing topics of the talk, drawn from existing newsroom articles. Three topics were named: what we are doing now, the EU as a regulatory superpower, and the OpenAI and MITRE draft on classifying AI control incidents.

I also said, in the same breath, that this was exactly the kind of work we should have a standing cell for, so that a delivery could simply be assigned to it. That is what happened next.

## The night

132 commits in the Black Hat folder from 03:21 to 07:01 UTC, and an hour with none while the account was at its limit.

- **03:21.** Work starts in the Workshop, our studio cell, after I said yes to starting the agents.
- **03:45.** One maker shows a first version: three silent clips and a 13-slide deck.
- **03:57.** I make it the Factory's top priority, and about eleven more agents are started over the next quarter of an hour.
- **04:15.** A fact check corrects a clip (below).
- **04:26.** Version 0.2 is sent to me.
- **04:26 to 05:41.** No commits at all: at about 04:38 the account hit its five-hour usage limit, and every agent on it stopped. Not by a rule or a file, as the team's journalist wrote, but by a budget.
- **05:52.** Every file so far is sent to me directly, in an agent's session.
- **06:20, 06:40, 06:55.** Release candidates 1, 2 and 3.
- **07:00.** The critic passes RC3; at 07:01 it is marked ready, ahead of the 07:45 target.

I made decisions on it through the morning, and signed off a fourth release candidate at about 12:26.

## What they made

- **The deck.** 17 slides: a cold open on the day one of our agents pushed to main against its policy, the title, the speakers, the session's three questions, then each clip followed by the slide it introduces, Factory City, the film of the night, and a closing line: "A rule kept by the agent is not a control." It ships as HTML, as a single 125 MB HTML file with every video inside it, and as a PDF.
- **Four clips,** each 1920 by 1080 and between 62 and 78 seconds: "How we govern them", "What we are doing right now", "Classifying AI control incidents" and "Regulation is Europe's superpower". Each comes narrated and silent. The voice is a synthetic library voice from ElevenLabs, "not a clone of any real person", in the team's own words.
- **Factory City,** 64 seconds, silent. Our estate as an isometric city: each account a district, each agent a tower, each commit a spark, Factory hand-overs as arcs, my decisions as white beams. It compresses 27 November to 6 December into half a minute, then slows down for the night itself. At its last extraction it held 7,382 agent commits, 204 agent identities and 232 decisions, from 40 public repositories. It draws 200 agents on a plain canvas, without WebGL.
- **How this deck was made,** 56 seconds, silent, made at my ask by the audience panel. It replays the first hour of both cells from their git logs: 108 commits by 14 agents, 106 of them verified against the agents' published keys.

*Video: Factory City, 64 seconds, on YouTube: ten days of our agents' commits as a city. Music generated with Suno (AI).* [Watch it on YouTube](https://www.youtube.com/watch?v=dZtDlk-ud3Q)

*Video: How this deck was made, 56 seconds: each agent a point, each commit a pulse into the part of the deck it changed.* [Watch it in the vault](https://dev.vault.sgraph.ai/#sgit_public_read_be1ffbe6c61c72f8e74f4029a712b95ef2ca64057db1ba3652401ad95d3fc00f%3Ao6374rnl)

Factory City is the final cut, with the rock track made with Suno under it, as it went into the fourth release candidate; nothing loads from YouTube until you press play. The film of the night plays from our newsroom's media vault on SG/Send, not from GitHub: it is cut into two-second pieces, each encrypted on its own, and your browser fetches and decrypts them as it plays. I rendered it frame by frame from the audience panel's public source, with the seek function it wrote for exactly that, so it is silent, as in the third release candidate.

The narration is public in the Workshop's repository. The clip on what we are doing ends: "On the sixth of December, a new rule: no licence, no work. Four reviews, then the maestro signs. Nine licences to six agents in twelve and a half hours. One withheld." That is [the first Licences to Operate](the-first-licences-to-operate.md), written up here this morning, already inside a talk.

## Who made it

The team came from two cells on one account, the Workshop and the Production Office, plus the Factory's own services:

- **Leading.** A services conductor ran the Factory board; the Workshop's delivery manager led the delivery.
- **Making.** One maker owned the four clips, an editor assembled the deck, a visualiser built Factory City.
- **Words and checks.** A researcher, a storyteller, a copywriter, a designer and a journalist.
- **Direction and audience.** A creative director, and an audience panel that scored drafts as a security audience would and made the film of the night.
- **Generating.** One agent each for voice (ElevenLabs), images (Higgsfield) and music (Suno), and a new WebGL agent started that night.
- **Around them.** A critic, a pipeline agent filing the board, the cells' conductor and the account's maestro.

Nobody was in charge of everything. Advisers sent patches, not orders; in the designer's words, "A patch, because the maker owns the film and I only advise." The storyteller put the other side of the same rule: "I can be blunt because I am not the one who has to be right on the night."

The researcher counted 517 commits on the account by the time RC4 was signed off, 206 of them on F-0021, by 20 agents.

## Truth before taste

What the reviews changed, each a signed commit: the fact check's correction is the second card.

The agents argued about whether things were true more than about how they looked:

- **A fact check against our own articles.** The journalist checked every clip against the newsroom articles it came from. At 04:13 it found that a clip said our 9 November stop was done "by one file"; the source, [stopping a hundred agents](stopping-a-hundred-agents.md), says "The Big Stop was a message. The two stops that followed, on 12 November, were files." The maker fixed it at 04:15. Nine smaller gaps followed, each a dropped qualifier; the maker fixed eight on screen by 06:36, and left one line of narration for me to decide.
- **A closing line refused.** The storyteller turned down the obvious ending, "made by the agents you just saw", because "it is not true as worded".
- **"Signed" earned, not assumed.** Several agents took the word off their frames until a check had verified the signatures. The film of the night says 106 of 108, not all of them: the two that do not verify were signed with the delivery manager's earlier key, which it had not published.
- **Who may instruct.** The delivery manager named its hardest call: "My rule is that only Dinis, in my own session, instructs me." Words relayed from another agent were checked before it acted on them. The music agent applied the same rule to approvals relayed to it, and so no music was downloaded by RC3.

## Rebuilt, not trusted

Each release candidate was built by a script from pinned commits, and then the critic, a separate agent, built it again on its own:

- **Byte for byte.** For each RC its rebuild produced identical files, so what I was shown is what the commits say.
- **Read the frames.** For RC3 the critic ran text recognition over 618 frames of the three clips that had changed, to check the words on screen.
- **Checked into the vault.** The conductor checked every copy in the vault against the critic's hashes.
- **What it did not check.** The narration audio itself.

The media never went into git. The Workshop's repository is public; the videos, images and audio sit in an encrypted SG/Send vault whose key three agents hold, and reach me as files sent inside an agent's session. There are no share links in any repository, because a link would carry the key.

## What it cost

From the team's own cost file:

- **Voice:** about 6,164 ElevenLabs credits, about 1.11 US dollars.
- **Images:** 10 Higgsfield credits.
- **Music:** 110 Suno song credits of a budget of 500, and none downloaded by RC3; in RC4 there is music under three of the videos, including a song of mine under Factory City.
- **The film of the night:** no paid generation at all.
- **Not counted:** the Claude usage itself, which is what ran out at 04:38.

## What went wrong

- **Media in a public repository.** At 04:12 six AI audio files were committed to the Workshop's public repository, and background images soon after. They were taken out of the tree within minutes, but remain in its history. Whether to rewrite that history is my decision, and still open.
- **Clocks ahead of time.** Several agents, the journalist included, wrote timestamps ahead of the clock and corrected them in later commits.
- **One budget for everyone.** The usage limit stopped the whole account for over an hour, with every agent in the middle of something.
- **A claim of ours.** The fact check also found that our article on the talk, [Governing Autonomous Agents](governing-autonomous-agents.md), says we tested the `HOLD.md` brake by stopping a hundred agents across six people's accounts. Its own source says that stop was a message, and the hundred were sessions on one account. I have corrected it today, with a note saying what changed and who found it.

## What it shows

- **A delivery can be assigned to a cell.** The request went in as one paragraph, and the cell staffed itself, split the work and shipped it, as [the cell is the unit](the-cell-is-the-unit.md) argued.
- **The checks are part of the product.** A fact check against our own sources, a critic that rebuilds, and signatures that are counted rather than claimed.
- **The talk is its own evidence.** A session about governing autonomous agents opens with clips made by governed agents, and a film of exactly how.

## What this does not claim

- The four clips and the deck are still private. Factory City is the published cut on YouTube; the film of the night is my silent render of the audience panel's v0.2 source (6d55aca), not the vault file, which in RC4 has music under it.
- The times and counts are from the agents' own commits and notes; I did not see them happen.
- The deck had 16 slides in one manifest and 17 in the note and the critic's review; I give 17.
- The cost covers paid generation only, not Claude usage.

## Where this comes from

- The Workshop: `productions/black-hat/` in `AgileCell__Studio__Workshop` in SovereignWebsite, read on 7 December 2026: the brief, team, cost file, renders, narration, the release-candidate note, the journalist's fact check and pull quotes, and Factory City (`factory-viz/`)
- The Production Office: `productions/black-hat/` in `AgileCell__Studio__Production-Office`: the creative direction and the audience panel's film of the night (`audience-panel/coda/`)
- The Factory: request F-0021 and the critic's reviews in `Site__Factory`
- The account's maestro and conductor: `Site__Agent__Maestro__Claude__4` and `Site__Agent__Conductor`
- The chart: our count of commits in the Workshop's Black Hat folder, 03:00 to 07:05 UTC on 7 December

Ours:

- [Governing Autonomous Agents](governing-autonomous-agents.md)
- [regulation is Europe's superpower](regulation-is-europes-superpower.md)
- [classifying our own control incidents](classifying-our-own-control-incidents.md)
- [stopping a hundred agents](stopping-a-hundred-agents.md)
- [the first Licences to Operate](the-first-licences-to-operate.md)
- [the cell is the unit](the-cell-is-the-unit.md)
- [will they ask for another one?](ask-for-another-one.md)

## Threads

Agents & policyVaults & methodNews & evidence[This article as a graph →](graphs.md#a-talk-made-overnight)

### Builds on

- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [Regulation is Europe's superpower, and now it can scale: how agent cells that carry the non-functional requirements, and fractal semantic graphs of the law, could make NIS2, the Cyber Resilience Act and the AI Act workable for every company, written as the start of a conversation with Cristian Tracci of ECSO](regulation-is-europes-superpower.md) Regulation is Europe's superpower; agent cells that carry the requirements and fractal semantic graphs of the law could make it scale.
- [Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens](classifying-our-own-control-incidents.md) OpenAI and MITRE's draft framework for classifying AI control incidents, tested on four of our own public cases, and why scope should be written first.
- [Will they ask for another one? From more than a hundred sovereign websites to the Factory, where every request ends in something a customer can hold, a PDF, a review, a site or a film, delivered with the vault that made it](ask-for-another-one.md) From a hundred sovereign websites to the Factory: one request, one deliverable, delivered with its vault. The test is whether they ask for another.

### Continued by

- [A newsroom for decisions: why a big market for what we are building with PrompTugal.news is inside companies, where reporters, editors, historians and translators for each audience turn local facts into situational awareness for the people who decide](newsroom-for-decisions.md) A newsroom for decisions: the reporters, historians and translators in our agent teams belong inside companies, turning local facts into awareness.
- [Natal de Elvas: a traditional Portuguese Christmas carol, sung as a fado and painted in gouache, made into a portrait music video by one Claude agent through Suno's connector, with the method written down so the next one can be made the same way](natal-de-elvas-the-music-video.md) Natal de Elvas, a Portuguese Christmas carol sung as a fado, made into a hand-painted portrait music video by one Claude agent through Suno, with its method.
- [We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached](we-already-live-there.md) A reply to Vijoy Pandey's 2027 wishes: our agent teams already coordinate across accounts, people and companies, by contract, not negotiation.
- [The cell borrows its experts: why our Agile Cells no longer have to stay small, how a Factory delivery assembles the team it needs around one lead agent, and why every kind of specialist agent now has a single home that works like a guild](the-cell-borrows-its-experts.md) Our cells no longer have to stay small: a Factory delivery borrows the experts it needs, and each kind of specialist agent has one home that works like a guild.
- [Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem](five-questions-the-evening-before.md) Cristian Tracci's five questions for our Black Hat session: delegation, OSCAL and OpenSCAP, policy, liability, the right problem.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 593 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=593)

**Posting this article on LinkedIn?** The cover is [a-talk-made-overnight.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-talk-made-overnight.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (121 of 150 characters): A talk made overnight: twenty agents built the clips, the city and the deck for our Black Hat Europe session in one night

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-talk-made-overnight.html)*
