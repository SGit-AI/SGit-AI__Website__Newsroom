# A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them, sgit.ai

> I think custom CRMs are how we will manage projects, teams and now Agile Cells, and the reason is a Wardley map. Six pieces of technology, some in use and some designed, now meet. A CRM manages contacts, messages, tasks and workflows. An email cell, still a design, will send at scale through one gateway agent and a twin of the mailbox. Digital twins give us an abstraction layer, a backup of the data and its versions. Vaults distribute that data at scale, encrypted and versioned. Markdown and git already hold the history of what every person and every agent did, the harness included. And Agent Behaviour Policies keep each agent in its lane, because a setup this powerful can go off-piste in crazy ways. Where pieces intersect, you can build something above them, and what we can now build is the management of Agile Cells: small teams of agents, some of them mini cells that live for one task, whose work only scales if their communication is effective. Agents can do the collecting, the maintenance and the synchronisation of that data. What is missing today is visibility: the setup is good, but people cannot see it well, and a CRM is a view a person already understands. And one rule on top: the workflows themselves, such as sending an email, should be written in code, as state machines, not left to agents alone. Agents write and read; code moves a thing from one state to the next, and only along the allowed paths. We use AI to write the software, not to be the software, and that applies to our own processes too.

*Source: <https://newsroom.sgit.ai/articles/a-crm-to-run-agile-cells.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them

# A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-29 · [article v1.1.0, 2 versions](versions/a-crm-to-run-agile-cells.md) · [newsroom v0.14.219](https://newsroom.sgit.ai/admin/versions.html) · crmagile-cellsproject-managementwardley-mapsemaildigital-twinsvaultsgitbehaviour-policiesstate-machinesworkflowsarticle

***Abstract:** I think custom CRMs are how we will manage projects, teams and now Agile Cells, and the reason is a Wardley map. Six pieces of technology, some in use and some designed, now meet. A CRM manages contacts, messages, tasks and workflows. An email cell, still a design, will send at scale through one gateway agent and a twin of the mailbox. Digital twins give us an abstraction layer, a backup of the data and its versions. Vaults distribute that data at scale, encrypted and versioned. Markdown and git already hold the history of what every person and every agent did, the harness included. And Agent Behaviour Policies keep each agent in its lane, because a setup this powerful can go off-piste in crazy ways. Where pieces intersect, you can build something above them, and what we can now build is the management of Agile Cells: small teams of agents, some of them mini cells that live for one task, whose work only scales if their communication is effective. Agents can do the collecting, the maintenance and the synchronisation of that data. What is missing today is visibility: the setup is good, but people cannot see it well, and a CRM is a view a person already understands. And one rule on top: the workflows themselves, such as sending an email, should be written in code, as state machines, not left to agents alone. Agents write and read; code moves a thing from one state to the next, and only along the allowed paths. We use AI to write the software, not to be the software, and that applies to our own processes too.*

A Wardley map: six pieces, in use or designed, and the management of Agile Cells above where they meet.

## In short

- **Custom CRMs are how we will manage projects, teams and Agile Cells.** A CRM manages contacts, messages, tasks and workflows, which is what a project is.
- **Six pieces now meet, some in use and some designed.** The CRM, email, digital twins, vaults, Markdown and git, and Agent Behaviour Policies.
- **Where pieces meet, you build above them.** That is the Wardley map lesson, and what we can now build is cell management.
- **Cells only scale if their communication does.** Agents can collect, maintain and synchronise the data; mini cells come and go.
- **The missing piece is visibility.** The setup is good; people cannot see it well. A CRM is a view people already understand.
- **The workflows go in code.** Sending an email is a state machine, not a prompt: agents write, code moves the state.

## Why a CRM

When you look at what managing a project actually is, it is managing contacts, messages, tasks and workflows. Who is involved, what was said, what has to happen next, and in what order. That is fundamentally a CRM. Project tools and team tools are CRMs with different nouns.

I have built several CRMs before, and in [a CRM for us and for our agents](a-crm-for-us-and-our-agents.md) I wrote why the next one matters: after Web Summit we had many people to follow up and no single place that connected the dots. The idea in that article that matters most now is the last one: we build it by using it first on ourselves, and "managing a fleet of agents is relationship management". This article is about what that turns into once the CRM meets the other pieces we have.

## Six pieces, in use or designed

Each of these was built, adopted or designed for its own reason. Vaults, Markdown and git, and behaviour policies are in use every day; digital twins are in use for testing; the CRM is being built by using it on ourselves; and email through one gateway agent is still a design.

| Piece | What it gives a cell |
|---|---|
| **The CRM** | contacts, messages, tasks and workflows, in one record people and agents share |
| **Email** | sending at scale, safely: one gateway agent alone holds the mailbox, and sends only approved, policy-checked actions ([the email agentic cell](the-email-agentic-cell.md)) |
| **Digital twins** | an abstraction layer over the real system, a backup of its data, and its versions, so agents work on the twin and never on the original ([inside the Northstar twin](inside-the-northstar-twin.md)) |
| **Vaults** | a way to distribute that data at scale, encrypted before it leaves, with version control ([how a vault works](how-a-vault-works.md)) |
| **Markdown and git** | the history of what every person and every agent did, in files anyone can read, with the code and the harness beside it |
| **Agent Behaviour Policies** | the lanes: what each agent may do, what needs a person's yes, and what it must never do |

The last two deserve a word. We already have the storage: every role, every state file, every brief, every hand-over and every decision of our agents is Markdown in a git repository, and every commit says which agent made it. GitHub also runs our agentic workflows. So the history of the team and of its agents is already captured, by the same tool that holds the code. And the behaviour policies matter more here than anywhere, because a system that can contact people, send email and change shared records is very powerful, and it can go off-piste in crazy ways. A CRM for agents without lanes would be a fast way to embarrass yourself.

## The map: build above the intersection

This is a typical Wardley map moment. When several components evolve far enough to the right, from custom-built towards product and utility, they stop being projects in their own right and become things you build on. And where they intersect, a new thing becomes possible above them that was not possible before, because it needed all of them at once.

Here, what becomes possible is project management, team management and, in our case, the management of Agile Cells. None of the six pieces does that on its own. A CRM without the email cell cannot act; email without a twin is a security mess; a twin without a vault cannot be shared; none of it without git has a history; and all of it without behaviour policies is a risk. Together, they are the base of a cell management system, and most of it we already have.

## Why cells need it

The thing about Agile Cells is that for them to scale, the communication has to be very effective. A cell is a small team of agents set up for one job, with agents borrowed from other projects for what they know, and one person thinking across them. More and more of them are mini cells: started for one specific thing, living for a few hours or days, and connecting dots across the teams before they fold into their files. You can see it in this week's work: separate cells for a film about publishing, a film about behaviour policies, developer debriefs and the CRM itself, each with its own lead, each borrowing others.

That only works if every cell knows who is involved, what was asked, what is open and what was decided, and if the agents themselves do most of the work of keeping that true: collecting the data, maintaining it and synchronising it between cells. That is an agentic, dynamic workflow on top of a record, and the record is a CRM.

## The problem is visibility

I think the setup we have is really good. The problem is that there is not a lot of good visibility from it. Everything is written down, in many repositories, many sessions and many files, and a person who wants to know what is happening has to ask an agent, or read Markdown, or both. That works for me; it does not scale to the people who will join these cells.

A CRM is a view people already understand: a contact, a conversation, a task, a pipeline, a timeline. Putting cells into that shape makes them usable by humans, not just by agents, and it gives us the visual side we are missing. The data is already there; what is missing is the view on it.

## The workflows go in code

The rule I want to add on top is one I have argued before for agents in general, in [three policies for an agent](three-policies-for-an-agent.md): a workflow policy says which steps run in what order. I would like to go much further with it in the CRM, and codify the actual workflows as state machines.

Sending one email as a state machine: drafted, checked, approved, sent, recorded, and no path that skips a state.

Take sending an email. It should not be done in a pure agentic way, where an agent decides when it is ready and sends it. It should be done in code. An agent drafts it. Code checks it against the policy: the recipients, the words, the rates. A person approves it, and the approval is signed. Only the gateway agent sends it. The twin and the CRM record it. Each step is a state, and code moves the email from one state to the next, only along the allowed paths: there is simply no transition from drafted to sent. If the check fails, the email goes back to the agent with the reason; if the person asks for changes, it goes back to drafted; nothing else can happen.

This is the same idea as our films. [We use AI to write the software, not to be the software](llms-write-software-not-be-software.md). The agents do what they are good at, writing and reading, and the process itself is plain code: deterministic, reviewable, the same every time, and cheap to run. That applies to our own workflows as much as to anything we make for a customer.

## What comes next

We have started. A small cell is putting our own cells into the CRM: mapping the board onto CRM records, with tasks and debriefs as activities, and testing the flows on a live demo. The email cell's design is written and starts in the CRM app. What comes next is the codified flows, one by one, starting with sending an email, and a view of the cells that a person who has never opened a repository can read.

There is also a film coming: the same idea, drawn by code, for people who manage projects rather than code.

## What this does not claim

- **Corrected on 29 November 2026.** The first version said all six pieces were "now on tap". The email cell and the mailbox twin are designs, as the lead of this article's film found when it checked with the CRM agent. The wording now says which pieces are in use and which are designed.
- **The map is drawn to show the argument.** It is not plotted from data, and the positions are my judgement.
- **Not every piece is finished.** The email cell is a design; the CRM is being built by using it on ourselves; the state machines are the next step, not a shipped product.
- **Visibility is the open problem.** This article says what is missing; it does not claim to have solved it yet.
- **Behaviour policies are only as strong as what enforces them.** Where a rule is followed and reviewed rather than checked by code, we say so.

If you manage projects, teams or agents and would like to compare notes on what your record should hold, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

My request of 29 November 2026, kept word for word under `admin/notes/2026-11-28__writer-13/` in this site's repository, written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. On this site: [a CRM for us and for our agents](a-crm-for-us-and-our-agents.md) (16 November 2026), [the email agentic cell](the-email-agentic-cell.md) (16 November 2026), [inside the Northstar twin](inside-the-northstar-twin.md), [how a vault works](how-a-vault-works.md), [three policies for an agent](three-policies-for-an-agent.md) and [we use LLMs to write software, not to be software](llms-write-software-not-be-software.md). The cells named are the studio's and account C's working sessions of 28 and 29 November 2026; the CRM cell's work is in progress and not yet published. The map and the state diagram were drawn by this site's agent.

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#a-crm-to-run-agile-cells)

### Builds on

- [A CRM for us and for our agents: why the next stage is a CRM of our own, built on vaults with an iOS app, why we will build it by using it first for our own team and our own fleet of agents, how the open-source and agentic CRMs compare, and the two teams it needs, one that builds it and one that uses it](a-crm-for-us-and-our-agents.md) Our next stage is a CRM of our own, on vaults with an iOS app, for us and our agents. Twenty leads the field; agents propose, people send.
- [The email agentic cell: why connecting Gmail to agents the usual way is a security mess, and the architecture we will build instead, with one gateway agent that alone touches Gmail, a digital twin of the mailbox in a vault that people and agents work on together, signed proposals, approvals and even reads on append lanes, and behaviour policies at five altitudes](the-email-agentic-cell.md) Our own email connector: one gateway agent touches Gmail, everyone else works on a signed twin of the mailbox in a vault, with policies at five altitudes.
- [Inside the Northstar twin: thirteen refunds, four designs, and every decision played back](inside-the-northstar-twin.md) A tour of the Northstar refund twin: thirteen synthetic refunds through four designs, every decision played step by step, replayed and compared.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.
- [Three policies for an agent: behaviour says what it may do, decision says who chooses, workflow says in what order](three-policies-for-an-agent.md) Behaviour says what an agent may do, decision who chooses at a branch point, workflow in what order. Zoom into one ABP cell and it becomes both.
- [We use LLMs to write software, not to be software: the numbers behind our film, about 5,000 times less energy to draw than to generate, and why every change widens the gap](llms-write-software-not-be-software.md) We use LLMs to write software, not to be software: our 112-second film takes about 5,000 times less energy to draw than to generate, and every change widens the gap.

### Continued by

- [Raise the odds for your idea: openness to find the audience and the people, a ledger to tell whether it is you or the idea, and a plan for the move from explorer to villager](raise-the-odds-for-your-idea.md) The group you found by luck is a small overlap. Openness widens it, lets the right people self-select, and a ledger shows whose judgement held up.
- [Leaving a shared plot of land in Portugal: an agentic cell that researches the law, reads the papers and prepares a co-owner for the lawyer, the registry and the other owners](an-agentic-cell-for-leaving-a-land-project.md) A co-owner wants out of a shared plot in Portugal. Six agents read the law and the papers first: eight routes out, taxes, prompts. Not legal advice.
- [A CRM in nine views: mockups of what our CRM could look like when the data is a vault of files and every way of seeing it, a list of issues, a ticket, a board, a record of everything we know about a person, a canvas, a graph and an inbox, is a view over the same files](a-crm-in-nine-views.md) Mockups of our CRM: one vault of files, nine views inspired by GitHub, Jira, Trello, Miro and Salesforce, and a send step that waits for a yes.
- [The CRM we use ourselves: why our CRM is now built against one real case, the follow-ups from my week at Black Hat Europe, how a key on each new device gets the vault key back as a QR code, and how two agent sessions in one cell share the work while the private notes stay in vaults](the-crm-we-use-ourselves.md) Our CRM is now built against one real case, my Black Hat Europe follow-ups: a key per device, the vault key back as a QR, and private notes kept in vaults.
- [The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions](the-board-without-a-server.md) Multica needs a Go server, PostgreSQL and Redis to put agents on a board; we have nine of its sixteen parts from static pages, vaults and git.
- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.
- [Regulation is Europe's superpower, and now it can scale: how agent cells that carry the non-functional requirements, and fractal semantic graphs of the law, could make NIS2, the Cyber Resilience Act and the AI Act workable for every company, written as the start of a conversation with Cristian Tracci of ECSO](regulation-is-europes-superpower.md) Regulation is Europe's superpower; agent cells that carry the requirements and fractal semantic graphs of the law could make it scale.
- [The part we actually use: building with AI only the small share of the big work suites our teams need, then letting it shrink until it is just code](the-part-we-use.md) Build with AI only the small share of the big work suites a team needs, on the vendors' APIs, then let it shrink until it is just code.
- [Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes](agent-teams-and-ours.md) Our reply to Sanai's agent team: maestros across accounts, a conductor per project, Agile Cells per job, and three things we would add.
- [Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow](workflows-locked-in-code.md) A CRM for every cell on the file system, CRMs of CRMs, and workflows locked in code, so an agent finds no path to send an email outside the flow.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 541 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=541)

**Posting this article on LinkedIn?** The cover is [a-crm-to-run-agile-cells.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-crm-to-run-agile-cells.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (123 of 150 characters): A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-crm-to-run-agile-cells.html)*
