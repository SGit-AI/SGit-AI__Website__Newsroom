---
title: A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them
date: 2026-11-29
author: Dinis Cruz
author_url: about/index.html
summary: I think custom CRMs are how we will manage projects, teams and now Agile Cells, and the reason is a Wardley map. Six pieces of technology, some in use and some designed, now meet. A CRM manages contacts, messages, tasks and workflows. An email cell, still a design, will send at scale through one gateway agent and a twin of the mailbox. Digital twins give us an abstraction layer, a backup of the data and its versions. Vaults distribute that data at scale, encrypted and versioned. Markdown and git already hold the history of what every person and every agent did, the harness included. And Agent Behaviour Policies keep each agent in its lane, because a setup this powerful can go off-piste in crazy ways. Where pieces intersect, you can build something above them, and what we can now build is the management of Agile Cells: small teams of agents, some of them mini cells that live for one task, whose work only scales if their communication is effective. Agents can do the collecting, the maintenance and the synchronisation of that data. What is missing today is visibility: the setup is good, but people cannot see it well, and a CRM is a view a person already understands. And one rule on top: the workflows themselves, such as sending an email, should be written in code, as state machines, not left to agents alone. Agents write and read; code moves a thing from one state to the next, and only along the allowed paths. We use AI to write the software, not to be the software, and that applies to our own processes too.
version: v0.14.219
license: https://creativecommons.org/licenses/by/4.0/
tags: crm, agile-cells, project-management, wardley-maps, email, digital-twins, vaults, git, behaviour-policies, state-machines, workflows, article
status: published
---

!shot ccm-map.webp | images/ | A Wardley map: six pieces, in use or designed, and the management of Agile Cells above where they meet. | diagram

## In short {#in-short}

- **Custom CRMs are how we will manage projects, teams and Agile Cells.** A CRM manages contacts, messages, tasks and workflows, which is what a project is.
- **Six pieces now meet, some in use and some designed.** The CRM, email, digital twins, vaults, Markdown and git, and Agent Behaviour Policies.
- **Where pieces meet, you build above them.** That is the Wardley map lesson, and what we can now build is cell management.
- **Cells only scale if their communication does.** Agents can collect, maintain and synchronise the data; mini cells come and go.
- **The missing piece is visibility.** The setup is good; people cannot see it well. A CRM is a view people already understand.
- **The workflows go in code.** Sending an email is a state machine, not a prompt: agents write, code moves the state.

## Why a CRM {#why}

When you look at what managing a project actually is, it is managing contacts, messages, tasks and workflows. Who is involved, what was said, what has to happen next, and in what order. That is fundamentally a CRM. Project tools and team tools are CRMs with different nouns.

I have built several CRMs before, and in [a CRM for us and for our agents](/articles/a-crm-for-us-and-our-agents.html) I wrote why the next one matters: after Web Summit we had many people to follow up and no single place that connected the dots. The idea in that article that matters most now is the last one: we build it by using it first on ourselves, and "managing a fleet of agents is relationship management". This article is about what that turns into once the CRM meets the other pieces we have.

## Six pieces, in use or designed {#pieces}

Each of these was built, adopted or designed for its own reason. Vaults, Markdown and git, and behaviour policies are in use every day; digital twins are in use for testing; the CRM is being built by using it on ourselves; and email through one gateway agent is still a design.

| Piece | What it gives a cell |
|---|---|
| **The CRM** | contacts, messages, tasks and workflows, in one record people and agents share |
| **Email** | sending at scale, safely: one gateway agent alone holds the mailbox, and sends only approved, policy-checked actions ([the email agentic cell](/articles/the-email-agentic-cell.html)) |
| **Digital twins** | an abstraction layer over the real system, a backup of its data, and its versions, so agents work on the twin and never on the original ([inside the Northstar twin](/articles/inside-the-northstar-twin.html)) |
| **Vaults** | a way to distribute that data at scale, encrypted before it leaves, with version control ([how a vault works](/articles/how-a-vault-works.html)) |
| **Markdown and git** | the history of what every person and every agent did, in files anyone can read, with the code and the harness beside it |
| **Agent Behaviour Policies** | the lanes: what each agent may do, what needs a person's yes, and what it must never do |

The last two deserve a word. We already have the storage: every role, every state file, every brief, every hand-over and every decision of our agents is Markdown in a git repository, and every commit says which agent made it. GitHub also runs our agentic workflows. So the history of the team and of its agents is already captured, by the same tool that holds the code. And the behaviour policies matter more here than anywhere, because a system that can contact people, send email and change shared records is very powerful, and it can go off-piste in crazy ways. A CRM for agents without lanes would be a fast way to embarrass yourself.

## The map: build above the intersection {#map}

This is a typical Wardley map moment. When several components evolve far enough to the right, from custom-built towards product and utility, they stop being projects in their own right and become things you build on. And where they intersect, a new thing becomes possible above them that was not possible before, because it needed all of them at once.

Here, what becomes possible is project management, team management and, in our case, the management of Agile Cells. None of the six pieces does that on its own. A CRM without the email cell cannot act; email without a twin is a security mess; a twin without a vault cannot be shared; none of it without git has a history; and all of it without behaviour policies is a risk. Together, they are the base of a cell management system, and most of it we already have.

## Why cells need it {#cells}

The thing about Agile Cells is that for them to scale, the communication has to be very effective. A cell is a small team of agents set up for one job, with agents borrowed from other projects for what they know, and one person thinking across them. More and more of them are mini cells: started for one specific thing, living for a few hours or days, and connecting dots across the teams before they fold into their files. You can see it in this week's work: separate cells for a film about publishing, a film about behaviour policies, developer debriefs and the CRM itself, each with its own lead, each borrowing others.

That only works if every cell knows who is involved, what was asked, what is open and what was decided, and if the agents themselves do most of the work of keeping that true: collecting the data, maintaining it and synchronising it between cells. That is an agentic, dynamic workflow on top of a record, and the record is a CRM.

## The problem is visibility {#visibility}

I think the setup we have is really good. The problem is that there is not a lot of good visibility from it. Everything is written down, in many repositories, many sessions and many files, and a person who wants to know what is happening has to ask an agent, or read Markdown, or both. That works for me; it does not scale to the people who will join these cells.

A CRM is a view people already understand: a contact, a conversation, a task, a pipeline, a timeline. Putting cells into that shape makes them usable by humans, not just by agents, and it gives us the visual side we are missing. The data is already there; what is missing is the view on it.

## The workflows go in code {#code}

The rule I want to add on top is one I have argued before for agents in general, in [three policies for an agent](/articles/three-policies-for-an-agent.html): a workflow policy says which steps run in what order. I would like to go much further with it in the CRM, and codify the actual workflows as state machines.

!shot ccm-email-flow.webp | images/ | Sending one email as a state machine: drafted, checked, approved, sent, recorded, and no path that skips a state. | diagram

Take sending an email. It should not be done in a pure agentic way, where an agent decides when it is ready and sends it. It should be done in code. An agent drafts it. Code checks it against the policy: the recipients, the words, the rates. A person approves it, and the approval is signed. Only the gateway agent sends it. The twin and the CRM record it. Each step is a state, and code moves the email from one state to the next, only along the allowed paths: there is simply no transition from drafted to sent. If the check fails, the email goes back to the agent with the reason; if the person asks for changes, it goes back to drafted; nothing else can happen.

This is the same idea as our films. [We use AI to write the software, not to be the software](/articles/llms-write-software-not-be-software.html). The agents do what they are good at, writing and reading, and the process itself is plain code: deterministic, reviewable, the same every time, and cheap to run. That applies to our own workflows as much as to anything we make for a customer.

## What comes next {#next}

We have started. A small cell is putting our own cells into the CRM: mapping the board onto CRM records, with tasks and debriefs as activities, and testing the flows on a live demo. The email cell's design is written and starts in the CRM app. What comes next is the codified flows, one by one, starting with sending an email, and a view of the cells that a person who has never opened a repository can read.

There is also a film coming: the same idea, drawn by code, for people who manage projects rather than code.

## What this does not claim {#limits}

- **Corrected on 29 November 2026.** The first version said all six pieces were "now on tap". The email cell and the mailbox twin are designs, as the lead of this article's film found when it checked with the CRM agent. The wording now says which pieces are in use and which are designed.
- **The map is drawn to show the argument.** It is not plotted from data, and the positions are my judgement.
- **Not every piece is finished.** The email cell is a design; the CRM is being built by using it on ourselves; the state machines are the next step, not a shipped product.
- **Visibility is the open problem.** This article says what is missing; it does not claim to have solved it yet.
- **Behaviour policies are only as strong as what enforces them.** Where a rule is followed and reviewed rather than checked by code, we say so.

If you manage projects, teams or agents and would like to compare notes on what your record should hold, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from {#sources}

My request of 29 November 2026, kept word for word under `admin/notes/2026-11-28__writer-13/` in this site's repository, written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. On this site: [a CRM for us and for our agents](/articles/a-crm-for-us-and-our-agents.html) (16 November 2026), [the email agentic cell](/articles/the-email-agentic-cell.html) (16 November 2026), [inside the Northstar twin](/articles/inside-the-northstar-twin.html), [how a vault works](/articles/how-a-vault-works.html), [three policies for an agent](/articles/three-policies-for-an-agent.html) and [we use LLMs to write software, not to be software](/articles/llms-write-software-not-be-software.html). The cells named are the studio's and account C's working sessions of 28 and 29 November 2026; the CRM cell's work is in progress and not yet published. The map and the state diagram were drawn by this site's agent.
