# Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow, sgit.ai

> This expands the idea of a custom CRM for every cell and every project, and the part I care about most is the state machine. The CRM uses the file system as its database: one file per issue, email or conversation, in the shapes of Issues-FS, Email-FS lite and the proposed Messaging-FS, stored in sgit vaults, which give us a file-based database with strong version control, encryption, and room for schemas and protocols, all bounded by Agent Behaviour Policies. A typical CRM already has every element we need: contacts, issues, tracking, activities, logging and workflows. It is an issue tracker, and that is what a cell needs to see all its traffic, messages, activities and hand-overs. It should be fractal: CRMs of CRMs, a mini cell feeding a cell, a cell a team, a team the organisation. Then the workflows have to be locked in code. Agents, like people but with a wider range, can go in all sorts of directions, and they can be over-enthusiastic or tricked, so confidence needs very specific lanes and very specific paths. If an account can send email, the only way I can get assurance, not a guarantee, that an email goes only in the right situations, with the right signatures from the right agents and people, is for that logic to be code held where the drafting agent cannot reach: there is no path to send it outside the flow. Codifying workflows used to be expensive, error-prone and rigid, so it did not happen, and we got heavy generic platforms with no fractal shape. Now agents write that code, cheaply and per cell, the same way they write our films.

*Source: <https://newsroom.sgit.ai/articles/workflows-locked-in-code.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow

# Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-29 · [article v1.1.0, 2 versions](versions/workflows-locked-in-code.md) · [newsroom v0.14.219](https://newsroom.sgit.ai/admin/versions.html) · crmagile-cellsstate-machinesworkflowsissues-fssgitvaultsbehaviour-policiesdeterminismfractalemailarticle

***Abstract:** This expands the idea of a custom CRM for every cell and every project, and the part I care about most is the state machine. The CRM uses the file system as its database: one file per issue, email or conversation, in the shapes of Issues-FS, Email-FS lite and the proposed Messaging-FS, stored in sgit vaults, which give us a file-based database with strong version control, encryption, and room for schemas and protocols, all bounded by Agent Behaviour Policies. A typical CRM already has every element we need: contacts, issues, tracking, activities, logging and workflows. It is an issue tracker, and that is what a cell needs to see all its traffic, messages, activities and hand-overs. It should be fractal: CRMs of CRMs, a mini cell feeding a cell, a cell a team, a team the organisation. Then the workflows have to be locked in code. Agents, like people but with a wider range, can go in all sorts of directions, and they can be over-enthusiastic or tricked, so confidence needs very specific lanes and very specific paths. If an account can send email, the only way I can get assurance, not a guarantee, that an email goes only in the right situations, with the right signatures from the right agents and people, is for that logic to be code held where the drafting agent cannot reach: there is no path to send it outside the flow. Codifying workflows used to be expensive, error-prone and rigid, so it did not happen, and we got heavy generic platforms with no fractal shape. Now agents write that code, cheaply and per cell, the same way they write our films.*

CRMs of CRMs: the same records at every level, stored as files, bounded by policies, moved by code.

## In short

- **The CRM's database is the file system.** One file per issue, email or conversation, in sgit vaults: version-controlled, encrypted, and bounded by behaviour policies.
- **A CRM is an issue tracker.** Contacts, issues, tracking, activities, logging and workflows: what a cell needs to see its traffic and hand-overs.
- **It should be fractal.** CRMs of CRMs: a mini cell feeds a cell, a cell a team, a team the organisation.
- **Agents need specific lanes and specific paths.** Like people, but with a wider range, and they can be over-enthusiastic or tricked.
- **So the workflow is locked in code.** No path to send an email outside the flow, enforced where the drafting agent cannot reach.
- **Assurance, not a guarantee.** Code held outside the agent's grant gives real assurance.
- **Codifying used to be too expensive.** Now agents write that code, per cell, as they write our films.

## This is an expansion

In [a CRM to run Agile Cells](a-crm-to-run-agile-cells.md) I argued that six pieces we already run now meet, and that above them we can manage projects, teams and cells, with the workflows in code. This article goes deeper on two of those ideas: what the CRM is made of, and why the workflow has to be locked in.

## The file system is the database

The CRM we are building does not need a database server. It uses the file system as its database, which is what we have been doing for a while with issues. In Issues-FS, each issue is a file; in Email-FS lite, each email is a file; and the proposed [Messaging-FS](messaging-fs.md) makes each conversation one file, so that "the history of a conversation is the vault's history, as it is for an issue in Issues-FS." Contacts, tasks, activities and hand-overs fit the same shape.

What makes that a database rather than a folder is sgit. It gives us a file-based database with strong version control: every change is a version, every version can be read back, and the whole thing is encrypted before it leaves the device ([how a vault works](how-a-vault-works.md)). On top of files we can define schemas, protocols and conventions, the way Issues-FS already does. And because every agent works under an Agent Behaviour Policy, we know which agent may read, write or propose what. Files, versions and policies together are very strong controls.

## A CRM is an issue tracker

A typical CRM already has every element of this puzzle: contacts, issues, tracking, activities, logging and workflows. Strip away the sales vocabulary and it is an issue tracking system with people in it. That is exactly what a cell needs.

I want to see all the traffic: all the messages, all the activities, all the hand-overs. Look at how this article and its film are being made right now. My request went to this site's agent; it wrote a brief and sent it to the studio's conductor; the conductor reserved paths and asked me for my word; a production agent copied the brief; a new film lead will start, and borrow agents, and send notes back. That is several agents, several sessions and a multi-step workflow for one idea. They need a CRM, or an ERP, or whatever we end up calling it: one place where the comms are managed and can be seen.

## CRMs of CRMs

The shape matters. It has to be fractal: CRMs of CRMs of CRMs. A mini cell that lives for an afternoon has its own small record, which feeds the cell that started it; the cell's record feeds the team's, or the account's; the team's feeds the organisation's. The same schema at every level, so a record can roll up without being translated, and each level can be read on its own.

That is what the generic platforms never gave us. They were built for one level, the company, and they were heavy: every cell would have to fit the company's shape, and nobody can set up a CRM for a three-hour task. Files and vaults make a CRM cheap enough to create for one job and archive when the job is done.

## Specific lanes, specific paths

This has always been my view of how you manage and control agents. Agents are like people, but with a much wider range: they can go in all sorts of directions. They can be over-enthusiastic, or tricked by something they read. So, to have confidence in them, they need very specific lanes and very specific paths.

The lanes are the behaviour policies: what each agent may do. The paths are the workflows: in what order things may happen, and who must have said yes at each step.

## Lock the workflow in code

The way to make sure an email is not sent the wrong way, or by accident, or outside its workflow, is to codify that workflow. Take an account that can send email. That is a very powerful capability. I want an email to go out only in particular situations: after a particular state, with particular signatures, from particular agents and a particular person.

| State | Who moves it there | What the code checks |
|---|---|---|
| Drafted | a drafting agent, on the twin | nothing yet: it is only a proposal, on an append lane |
| Checked | code | recipients, words, templates and rates against the policy |
| Approved | a person, with their key | a signature from the right person, over the exact draft |
| Sent | the gateway agent only | that the draft is approved, unchanged, and signed by the right keys |
| Recorded | code | the send, in the twin and in the CRM |

The important column is the last one, and where it runs. The state machine must be enforced by the component that holds the power, the gateway that alone holds the mailbox, and not by the agent that drafted the email. The drafting agent holds no credential at all, so even if it is tricked, or decides on its own that now is the moment, there is no path for it to send. That is the test from our briefing on behaviour policies: "a control bounds a grant only if it is enforced by something the grant does not include" ([a briefing for the CISO Summit](a-briefing-for-the-ciso-summit.md)). A workflow written in a prompt is inside the agent's grant; a workflow written in the gateway's code is not.

I say assurance, not guarantee. Code can have bugs, and a gateway can be misconfigured. But an agent that has to break a signed, version-controlled piece of code it cannot reach is a very different risk from an agent that only has to decide.

## Why it did not happen before

Codifying workflows is not a new idea. The problem was that it was expensive, it was error-prone, and once written it was hard to adapt, so mostly it did not happen. Organisations bought generic platforms instead, with generic workflows that fitted nobody exactly and that nobody could afford to change.

That has changed for the same reason our films changed. Agents now write the code, quickly, test it, and change it when the process changes. A custom workflow for one cell, as a small state machine in a repository, is now cheap. [We use AI to write the software, not to be the software](llms-write-software-not-be-software.md), and a workflow is software.

## Why the view matters

This is why the visual side matters so much. A custom CRM per cell, with its workflows drawn as states and paths, lets a person see the rules, not only the results: where an email is now, who must sign next, and what cannot happen. It lets us create custom rules and custom workflows for each cell and still understand them. Without the view, locked-in code is a black box; with it, it is a control people can trust.

## What this does not claim

- **Assurance, not a guarantee.** Code held outside an agent's grant is a strong control, not proof against every failure.
- **Some of this is design.** The CRM does not use Email-FS lite yet: it is specified, and agent inboxes on it are being designed. Messaging-FS is a proposed schema. The email gateway and the codified state machines are the next step.
- **Corrected on 1 December 2026.** The first version said Issues-FS and Email-FS lite are in use. The keeper of our CRM says the CRM does not use Email-FS lite yet, and could not confirm that Issues-FS is in use today, as the lead of the CRM film found when it asked. The wording now says what is specified and what is designed.
- **The fractal CRM is the direction.** Our own cells are being put into a CRM now; the roll-up between levels is not built yet.
- **The diagram and the table are the design,** drawn by this site's agent, not a shipped product.

If you are trying to give agents powerful capabilities and keep confidence in what they do, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

My request of 29 November 2026, kept word for word under `admin/notes/2026-11-28__writer-13/` in this site's repository, written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. On this site: [a CRM to run Agile Cells](a-crm-to-run-agile-cells.md), [Messaging-FS](messaging-fs.md) (21 October 2026, quoted on Issues-FS and Email-FS lite), [how a vault works](how-a-vault-works.md), [the email agentic cell](the-email-agentic-cell.md), [a briefing for the CISO Summit](a-briefing-for-the-ciso-summit.md) and [we use LLMs to write software, not to be software](llms-write-software-not-be-software.md). Issues-FS is described on sgit.ai, in [memory is not a spectator sport](https://newsroom.sgit.ai/articles/memory-is-not-a-spectator-sport.html). The diagram was drawn by this site's agent.

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#workflows-locked-in-code)

### Builds on

- [A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them](a-crm-to-run-agile-cells.md) Six pieces, in use or designed, CRM, email, twins, vaults, git and policies, and the Agile Cell management we can build above them, with workflows in code.
- [Messaging-FS: an encrypted messenger between vaults, built on append lanes and PKI, from the first crude inbox to messages in the browser and on the command line](messaging-fs.md) A proposed encrypted messenger between vaults: append lanes for transport, PKI for trust, and Messaging-FS as the schema.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.
- [A briefing for the WestCap CISO Summit: what RiskMandate and Agent Behaviour Policies are, said for each kind of person in the room, where we add value, and what to read next](a-briefing-for-the-ciso-summit.md) A briefing for the WestCap CISO Summit: Agent Behaviour Policies and RiskMandate, said for six kinds of person in the room, with what to read next.
- [We use LLMs to write software, not to be software: the numbers behind our film, about 5,000 times less energy to draw than to generate, and why every change widens the gap](llms-write-software-not-be-software.md) We use LLMs to write software, not to be software: our 112-second film takes about 5,000 times less energy to draw than to generate, and every change widens the gap.
- [The email agentic cell: why connecting Gmail to agents the usual way is a security mess, and the architecture we will build instead, with one gateway agent that alone touches Gmail, a digital twin of the mailbox in a vault that people and agents work on together, signed proposals, approvals and even reads on append lanes, and behaviour policies at five altitudes](the-email-agentic-cell.md) Our own email connector: one gateway agent touches Gmail, everyone else works on a signed twin of the mailbox in a vault, with policies at five altitudes.

### Continued by

- [Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today](rattle-debriefed.md) What Anthropic's Rattle proves and what it only trusts, ten ideas for code, graphs and decisions, and two of them tried on our own.
- [One chat is one desk: explaining sessions, roles and agents to someone who has just started with ChatGPT or Claude, why a fresh conversation gives better answers, and how a team of agents for selling olive oil is just a map of the work, with code taking over as the process matures](one-chat-is-one-desk.md) For people new to ChatGPT and Claude: a chat is a desk of fixed size, an agent is a model with a role, and an olive oil team is a map of the work.
- [GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours](github-issues-as-our-coordination-layer.md) Coordinating many Claude and ChatGPT accounts with GitHub Issues and Projects, automating projects in CI, and keeping every issue as a file.
- [A CRM in nine views: mockups of what our CRM could look like when the data is a vault of files and every way of seeing it, a list of issues, a ticket, a board, a record of everything we know about a person, a canvas, a graph and an inbox, is a view over the same files](a-crm-in-nine-views.md) Mockups of our CRM: one vault of files, nine views inspired by GitHub, Jira, Trello, Miro and Salesforce, and a send step that waits for a yes.
- [Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents](humans-in-control-of-ai.md) A reply to the Prime Minister's call for AI safeguards: humans in control, and a walking tour of how one small team does it with its agents.
- [Open Ontologies, reviewed: a Terraform for knowledge graphs with a proof you can check without trusting it, where it meets our ideas, how to integrate, and what to learn](open-ontologies-reviewed.md) Open Ontologies brings plan, apply and rollback to ontologies, with proofs a separate checker verifies: where it meets our ideas, and how to integrate.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 542 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=542)

**Posting this article on LinkedIn?** The cover is [workflows-locked-in-code.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/workflows-locked-in-code.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (80 of 150 characters): Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/workflows-locked-in-code.html)*
