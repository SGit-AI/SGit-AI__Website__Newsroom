# A CRM in nine views: mockups of what our CRM could look like when the data is a vault of files and every way of seeing it, a list of issues, a ticket, a board, a record of everything we know about a person, a canvas, a graph and an inbox, is a view over the same files, sgit.ai

> We are building our own CRM, and my Black Hat Europe follow-ups are its test case. I met many people, an agent captured a lot of notes and material, and now I need to follow them all up and see everything I know about each person. I asked the newsroom, which is not building the CRM, to draw what it could look like. These are mockups with fictional people and companies. The idea behind them is that the CRM is the data, not the screens. People, organisations, events, issues and emails are files in one sgit vault, encrypted and versioned, in the shapes of Issues-FS and Email-FS. That is why the CRM web page can open it, and each screen is a view over the same files. Nine views, each inspired by a tool people already know: a daily list of what needs me, a list of issues like GitHub's, a ticket with fields and a workflow like Jira's, a board of stages like Trello's, a record of everything about a person like Salesforce's, a canvas of sticky notes like Miro's, a graph that connects the dots, an inbox of drafts, and the file tree itself. Agents capture, enrich and draft. Every view is friendly to a language model, and the CRM has three ways in: the views on the web, an agent in Claude or ChatGPT that opens the vault directly, and the vault app. Sending needs my yes, and that rule lives in code the drafting agent cannot reach. I think custom CRMs built this way are something we will sell a lot, because the views are cheap to make for each client once the data is in files.

*Source: <https://newsroom.sgit.ai/articles/a-crm-in-nine-views.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A CRM in nine views: mockups of what our CRM could look like when the data is a vault of files and every way of seeing it, a list of issues, a ticket, a board, a record of everything we know about a person, a canvas, a graph and an inbox, is a view over the same files

# A CRM in nine views: mockups of what our CRM could look like when the data is a vault of files and every way of seeing it, a list of issues, a ticket, a board, a record of everything we know about a person, a canvas, a graph and an inbox, is a view over the same files

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-16 · [article v1.0.0](versions/a-crm-in-nine-views.md) · [newsroom v0.14.342](https://newsroom.sgit.ai/admin/versions.html) · crmmockupsissues-fsemail-fsvaultsagentsfollow-upsblack-hat-europeuser-interfacearticle

***Abstract:** We are building our own CRM, and my Black Hat Europe follow-ups are its test case. I met many people, an agent captured a lot of notes and material, and now I need to follow them all up and see everything I know about each person. I asked the newsroom, which is not building the CRM, to draw what it could look like. These are mockups with fictional people and companies. The idea behind them is that the CRM is the data, not the screens. People, organisations, events, issues and emails are files in one sgit vault, encrypted and versioned, in the shapes of Issues-FS and Email-FS. That is why the CRM web page can open it, and each screen is a view over the same files. Nine views, each inspired by a tool people already know: a daily list of what needs me, a list of issues like GitHub's, a ticket with fields and a workflow like Jira's, a board of stages like Trello's, a record of everything about a person like Salesforce's, a canvas of sticky notes like Miro's, a graph that connects the dots, an inbox of drafts, and the file tree itself. Agents capture, enrich and draft. Every view is friendly to a language model, and the CRM has three ways in: the views on the web, an agent in Claude or ChatGPT that opens the vault directly, and the vault app. Sending needs my yes, and that rule lives in code the drafting agent cannot reach. I think custom CRMs built this way are something we will sell a lot, because the views are cheap to make for each client once the data is in files.*

One encrypted vault of files at the centre, and nine views around it, each reading and writing the same files.A vault of drawers at the centre, agents inside, nine screens around it. Made with Nano Banana 3.

## In short

- **The ask.** Draw what our CRM could look like, from a team that is not building it, so the ideas are free to go further.
- **The test case.** My Black Hat Europe follow-ups: many people, a lot of captured material, and every one needs a reply.
- **The CRM is the data, in an sgit vault.** People, organisations, events, issues and emails are files in one encrypted, versioned sgit vault, which is why the CRM web page can open it.
- **Issues-FS and Email-FS.** An issue is a folder, an email is a file, and their history is the vault's history.
- **Nine views, one set of files.** Today, Issues, Ticket, Board, Record, Canvas, Graph, Inbox and Files.
- **Each view answers one question.** What needs me now? What is open? Where is each person? What do I know about her?
- **Agents do the legwork.** They capture, enrich and draft. Every fact carries its source.
- **Three ways in.** The views on the web, an agent in Claude or ChatGPT opening the vault directly, and the vault app. All of it friendly to a language model.
- **One step is mine.** Nothing is sent without my yes, and that rule is in code the drafting agent cannot reach.
- **Something to sell.** Once the data is in files, a custom set of views for each client is cheap to build.
- **Mockups only.** Fictional people and companies. Nothing here is built yet.

## What I asked for

At [Black Hat Europe](the-crm-we-use-ourselves.md) I met a lot of people. An agent captured talks, notes, photos and the people I met into a vault. Now I need to follow them all up, and before each reply I need to know everything I know about that person: where we met, what we talked about, who introduced us, what I promised.

That is the job of a CRM, and we are building [our own](a-crm-for-us-and-our-agents.md). So I asked the newsroom, which is not building it, to draw what it could look like. A team that does not have to implement a screen is free to propose it.

The brief was to go wide. A list like GitHub's issues, a ticket like Jira's, a board like Trello's, a canvas like Miro's, a record like Salesforce's. Many ways into the same data, each the right one for a different moment. And all of it on top of the work we have already done, where the [issues are a file system](workflows-locked-in-code.md) and so are the emails.

All the people and companies in the mockups are invented. None of them is someone I met.

## The idea: the CRM is the data

In a classic CRM, the product is the screens and the data sits in their database. Here it is the other way round. The core is an sgit vault. sgit stores the data as files, encrypted on the device before anything leaves it, and versioned like git ([how a vault works](how-a-vault-works.md)). That is why the CRM web page can open it: the page fetches the vault, decrypts it in the browser with the vault key, and shows the views. The server only ever holds encrypted objects.

The files, as drawn in the mockups:

- **people/** and **orgs/**: one folder per person, with a person file, a list of facts and their materials;
- **events/**: talks, notes and photos from each event;
- **issues/**: Issues-FS, one folder per follow-up, with its comments;
- **email/**: Email-FS, with inbox, drafts, sent and done folders, one file per message;
- **canvas/** and **graph/**: positions of sticky notes and the links between things;
- **workflows/** and **abp/**: the steps a follow-up goes through, and which agent may do what, in its [behaviour policy](workflows-locked-in-code.md).

Every change is a version. An agent works on the files the way it works on code, with commits. I work in the views. Both see the same thing.

One caution from our own record: the [CRM article of 9 December](the-crm-we-use-ourselves.md) was corrected to say that the CRM does not use Email-FS lite yet, and that Issues-FS use could not be confirmed. The mockups show where they would fit.

## Today: what needs me now

Today: six drafts waiting on my yes, four people going cold, the week by stage, and what the agents did overnight.

The first screen answers one question: what needs me now? Drafts waiting on my yes, with approve and edit on the same line. People going cold, because I met them days ago and nothing has happened. The week by stage, from captured to meeting booked. And a short log of what each agent did overnight, including the facts it was unsure about.

## Issues: every follow-up as an issue

A GitHub-style list: every follow-up is an issue with labels and an owner, and a folder in the vault.

A follow-up is an issue. The list works like the issues of a code repository: open and closed, labels such as bank, investor or cold, an owner that can be me or an agent, and a search line. Each issue is a folder in Issues-FS, so its history is the vault's history.

This is the view for working through a backlog, and the one agents read and write.

## Ticket: one follow-up, its fields and its workflow

A Jira-style ticket: the stages, the draft held for my yes, the activity of each agent, and the lock on sending.

Open one issue and it becomes a ticket. Fields down the side: the person, the organisation, the event, priority, due date, the workflow it follows. The stages across the top. The draft the agent wrote, held for my yes. And the activity: who captured it, who enriched it, who drafted it, and when.

The box in orange is the part that matters. The send step runs only with a signed yes from me that matches this draft. The drafting agent has no path to send. That is the [lock in code](workflows-locked-in-code.md) we wrote about, made visible.

## Board: where everyone is

A Trello-style board of stages, from captured to meeting; only an approved yes moves a card to Sent.

The board shows every person met by the stage they are at: captured, enriched, draft ready, awaiting my yes, sent, replied, meeting. Cards can be dragged, with one exception: nothing moves to Sent by dragging. Only an approved yes moves it.

This is the view for seeing the whole week at a glance, and for a team to see each other's work.

## Record: everything I know about someone

A Salesforce-style record: what we know, with a source for each fact, a timeline, connections, materials and questions.

This is the view I need before each reply. Everything about one person on one page:

- **What we know**, and where each fact came from: her own words at the dinner, a public profile, or an agent's guess marked as unsure;
- **a timeline**: the talk she attended, the question she asked, the dinner, the card, the draft;
- **connections**: who introduced us, who sat at the same table, and other records that mention her organisation;
- **open follow-ups and materials**: the deck, the notes, a photo of her card, the recording of her question;
- **a box to ask about her**, answered from those files, with citations.

The source on each fact is the difference from a classic CRM. An agent can fill in a lot. It must also say how it knows.

## Canvas: thinking with sticky notes

A Miro-style canvas: people clustered by group, a theme in the middle, and ideas to build that came from them.

Some of the work is not a list. After an event I want to see what I heard, and from whom. The canvas puts people as sticky notes in groups, banks, startups and investors, links them to themes, such as licences for agents, and collects ideas to build. An agent can add a note too: three notes say the same thing, make it a theme?

Each sticky note is a file, and moving it writes its position back. The links are edges in the graph.

## Graph: connecting the dots

The graph: people, organisations, the event, themes, a follow-up and our articles, and the path between them.

The graph shows how everything connects: me, the event, the dinner, the people at it, their organisations, the themes they raised, the follow-ups and the articles of ours that answer them. Ask for a path and it shows one: from me to a bank, through the dinner and the person I met there, and a second path through the person who introduced us.

This is where an event turns into a map of relationships, and where the next introduction comes from.

## Inbox: drafts held for a yes

The inbox over Email-FS: folders are folders, drafts come from agents, and each says why it was written that way.

The inbox is Email-FS with a face: inbox, drafts, waiting for my yes, sent, replied and done are folders, and each message is a file. The drafts come from agents. Each one says why it was written that way: which follow-up, which template, which facts it used, and that no unsure fact was used. Then three buttons: approve and send, edit, or ask for a shorter one.

## Files: the vault itself

The vault as files: people, issues, email, canvas, graph, workflows and policies; every view reads these.

The last view is no view at all: the file tree. It is where agents work, and it is what makes the rest possible. A person is a file that points to her organisation, the event, who introduced her, her follow-ups and her emails. Every other screen is a way of reading these files.

## Built for language models, three ways in

Three ways into one vault: the views in a browser, an agent in Claude or ChatGPT, and the vault app.

Every one of these views has to be friendly to a language model, not only to a person. The CRM has three ways in, and all three are first class:

1. **The web.** The CRM web page opens the sgit vault in the browser and shows the nine views, for people: click, drag, approve.
2. **Claude or ChatGPT.** An agent clones the same sgit vault and works on the files, then commits and pushes its changes. I can ask it "who did I meet from banks, and what did I promise each of them?" or "draft the follow-ups for everyone at the dinner", and it answers and acts from the same data the views show.
3. **The vault app.** The same vault on my phone: read a person's record before a meeting, approve a draft with one tap.

What makes it friendly to a model:

- **Files a model can read.** Plain JSON and Markdown, each with a written schema, and a README and an index at the top of the vault that say what is where.
- **No screen-only data.** Anything a view shows exists in a file. A view never holds something an agent cannot see.
- **Actions as files.** Approving, moving a card or adding a note writes a file, so an agent can do the same thing a button does, and the history shows who did it.
- **Sources on everything.** A model can cite where each fact came from, and say when it is unsure.
- **The same rules on every door.** The behaviour policies, the versions and the lock on sending apply whether the request comes from a browser, an agent or the app. A yes from me is a yes, wherever I give it.

## From a conversation to a meeting

The follow-up flow: capture, enrich, draft, my yes, send, reply, meeting, with a lock before anything goes out.From the conference hall to a meeting room, past a padlock where a person stamps YES. Made with Nano Banana 3.

Across all nine views runs one flow:

1. **Captured.** An event aide files voice notes, cards, photos and talks.
2. **Enriched.** An agent adds public facts, each with its source.
3. **Draft ready.** An agent drafts from a template and cites the facts it used.
4. **My yes.** I approve, edit, or say not now.
5. **Sent.** The send step runs only with a signed yes that matches the draft.
6. **Replied.** The reply is filed and the record updated.
7. **Meeting.** Booked, and the next issue opens.

Each step writes files: a person, an organisation, an event, an issue, an email. That is how the dots connect without anyone drawing them.

## Why this is something to sell

Every organisation runs its own version of this, and many bend their work to fit a CRM they bought. With the data in files, the views are the cheap part. An agent can write a new view for a team in a day, the same way agents now [write the part of a suite we use](the-part-we-use.md). One client wants the board and the record. Another wants the canvas and the graph for its partners. The files, the policies and the lock on sending stay the same.

So I think custom CRMs, built for each client on their own vault, will be one of the things we sell a lot.

## Where I would start

Three views first, on the Black Hat vault that already exists:

- **Today**, because it is where I start the day;
- **Record**, because it is what I need before each reply;
- **Inbox**, because it is where the yes happens.

Then the Board and the Issues list for the team, and the Canvas and the Graph once there is enough data for them to show something.

## What this does not claim

- **Mockups.** None of these screens is built. They show a direction, drawn by the newsroom.
- **Fictional data.** Every person, company and number in the mockups is invented.
- **Inspired by.** The views borrow the shape of well-known tools; they are not those tools, and we have no link to their makers.
- **Issues-FS and Email-FS** are specified; whether the CRM uses them today is still open, as the 9 December correction says.

## Where this comes from

- **The ask.** My voice memos of 16 December 2026.
- **Our CRM so far.** [A CRM for us and for our agents](a-crm-for-us-and-our-agents.md), [a CRM to run Agile Cells](a-crm-to-run-agile-cells.md), [lock the workflow in code](workflows-locked-in-code.md), [the CRM we use ourselves](the-crm-we-use-ourselves.md) and [the part we actually use](the-part-we-use.md).
- **Mockups.** Drawn as web pages by the newsroom and captured as images; the two diagrams are drawn from code; two illustrations made with Nano Banana 3 through OpenRouter.

## Threads

Agents & policyVaults & methodStartups & strategy[This article as a graph →](graphs.md#a-crm-in-nine-views)

### Builds on

- [The CRM we use ourselves: why our CRM is now built against one real case, the follow-ups from my week at Black Hat Europe, how a key on each new device gets the vault key back as a QR code, and how two agent sessions in one cell share the work while the private notes stay in vaults](the-crm-we-use-ourselves.md) Our CRM is now built against one real case, my Black Hat Europe follow-ups: a key per device, the vault key back as a QR, and private notes kept in vaults.
- [A CRM for us and for our agents: why the next stage is a CRM of our own, built on vaults with an iOS app, why we will build it by using it first for our own team and our own fleet of agents, how the open-source and agentic CRMs compare, and the two teams it needs, one that builds it and one that uses it](a-crm-for-us-and-our-agents.md) Our next stage is a CRM of our own, on vaults with an iOS app, for us and our agents. Twenty leads the field; agents propose, people send.
- [Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow](workflows-locked-in-code.md) A CRM for every cell on the file system, CRMs of CRMs, and workflows locked in code, so an agent finds no path to send an email outside the flow.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.
- [The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code](the-part-we-use.md) Build with AI only the small share of the big work suites a team needs, on the vendors' APIs, then let it shrink until it is just code.
- [A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them](a-crm-to-run-agile-cells.md) Six pieces, in use or designed, CRM, email, twins, vaults, git and policies, and the Agile Cell management we can build above them, with workflows in code.

### Continued by

- [GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours](github-issues-as-our-coordination-layer.md) Coordinating many Claude and ChatGPT accounts with GitHub Issues and Projects, automating projects in CI, and keeping every issue as a file.
- [Building tools is the rule, not the exception: why professionals need engineering teams and access to development all the time, why technology is a continuous flow of small problems solved and never a one-off, and how a set of interviews recorded at Black Hat became a pipeline of small tools](building-tools-is-the-rule.md) Technology is a flow of small problems solved, never a one-off. Publishing my Black Hat interviews needed a chain of small tools, and the bar keeps rising.
- [The room is part of the show: why the value of a live performance is that every one is unique, how AI can scale the change, rehearsal and craft that keep it so, and the logistics that keep a show from reaching everyone it touched](the-room-is-part-of-the-show.md) The value of a live show is that every performance is unique. AI can scale the change, rehearsal and craft that keep it so, and the logistics behind it.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 671 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=671)

**Posting this article on LinkedIn?** The cover is [a-crm-in-nine-views.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-crm-in-nine-views.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (126 of 150 characters): A CRM in nine views: mockups of a CRM whose data is a vault of files, from issues and boards to a record, a canvas and a graph

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-crm-in-nine-views.html)*
