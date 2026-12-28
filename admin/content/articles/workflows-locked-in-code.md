---
title: Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow
date: 2026-11-29
author: Dinis Cruz
author_url: about/index.html
summary: This expands the idea of a custom CRM for every cell and every project, and the part I care about most is the state machine. The CRM uses the file system as its database: one file per issue, email or conversation, in the shapes of Issues-FS, Email-FS lite and the proposed Messaging-FS, stored in sgit vaults, which give us a file-based database with strong version control, encryption, and room for schemas and protocols, all bounded by Agent Behaviour Policies. A typical CRM already has every element we need: contacts, issues, tracking, activities, logging and workflows. It is an issue tracker, and that is what a cell needs to see all its traffic, messages, activities and hand-overs. It should be fractal: CRMs of CRMs, a mini cell feeding a cell, a cell a team, a team the organisation. Then the workflows have to be locked in code. Agents, like people but with a wider range, can go in all sorts of directions, and they can be over-enthusiastic or tricked, so confidence needs very specific lanes and very specific paths. If an account can send email, the only way I can get assurance, not a guarantee, that an email goes only in the right situations, with the right signatures from the right agents and people, is for that logic to be code held where the drafting agent cannot reach: there is no path to send it outside the flow. Codifying workflows used to be expensive, error-prone and rigid, so it did not happen, and we got heavy generic platforms with no fractal shape. Now agents write that code, cheaply and per cell, the same way they write our films.
version: v0.14.219
license: https://creativecommons.org/licenses/by/4.0/
tags: crm, agile-cells, state-machines, workflows, issues-fs, sgit, vaults, behaviour-policies, determinism, fractal, email, article
status: published
---

!shot wlc-fractal.webp | images/ | CRMs of CRMs: the same records at every level, stored as files, bounded by policies, moved by code. | diagram

## In short {#in-short}

- **The CRM's database is the file system.** One file per issue, email or conversation, in sgit vaults: version-controlled, encrypted, and bounded by behaviour policies.
- **A CRM is an issue tracker.** Contacts, issues, tracking, activities, logging and workflows: what a cell needs to see its traffic and hand-overs.
- **It should be fractal.** CRMs of CRMs: a mini cell feeds a cell, a cell a team, a team the organisation.
- **Agents need specific lanes and specific paths.** Like people, but with a wider range, and they can be over-enthusiastic or tricked.
- **So the workflow is locked in code.** No path to send an email outside the flow, enforced where the drafting agent cannot reach.
- **Assurance, not a guarantee.** Code held outside the agent's grant gives real assurance.
- **Codifying used to be too expensive.** Now agents write that code, per cell, as they write our films.

## This is an expansion {#context}

In [a CRM to run Agile Cells](/articles/a-crm-to-run-agile-cells.html) I argued that six pieces we already run now meet, and that above them we can manage projects, teams and cells, with the workflows in code. This article goes deeper on two of those ideas: what the CRM is made of, and why the workflow has to be locked in.

## The file system is the database {#files}

The CRM we are building does not need a database server. It uses the file system as its database, which is what we have been doing for a while with issues. In Issues-FS, each issue is a file; in Email-FS lite, each email is a file; and the proposed [Messaging-FS](/articles/messaging-fs.html) makes each conversation one file, so that "the history of a conversation is the vault's history, as it is for an issue in Issues-FS." Contacts, tasks, activities and hand-overs fit the same shape.

What makes that a database rather than a folder is sgit. It gives us a file-based database with strong version control: every change is a version, every version can be read back, and the whole thing is encrypted before it leaves the device ([how a vault works](/articles/how-a-vault-works.html)). On top of files we can define schemas, protocols and conventions, the way Issues-FS already does. And because every agent works under an Agent Behaviour Policy, we know which agent may read, write or propose what. Files, versions and policies together are very strong controls.

## A CRM is an issue tracker {#tracker}

A typical CRM already has every element of this puzzle: contacts, issues, tracking, activities, logging and workflows. Strip away the sales vocabulary and it is an issue tracking system with people in it. That is exactly what a cell needs.

I want to see all the traffic: all the messages, all the activities, all the hand-overs. Look at how this article and its film are being made right now. My request went to this site's agent; it wrote a brief and sent it to the studio's conductor; the conductor reserved paths and asked me for my word; a production agent copied the brief; a new film lead will start, and borrow agents, and send notes back. That is several agents, several sessions and a multi-step workflow for one idea. They need a CRM, or an ERP, or whatever we end up calling it: one place where the comms are managed and can be seen.

## CRMs of CRMs {#fractal}

The shape matters. It has to be fractal: CRMs of CRMs of CRMs. A mini cell that lives for an afternoon has its own small record, which feeds the cell that started it; the cell's record feeds the team's, or the account's; the team's feeds the organisation's. The same schema at every level, so a record can roll up without being translated, and each level can be read on its own.

That is what the generic platforms never gave us. They were built for one level, the company, and they were heavy: every cell would have to fit the company's shape, and nobody can set up a CRM for a three-hour task. Files and vaults make a CRM cheap enough to create for one job and archive when the job is done.

## Specific lanes, specific paths {#lanes}

This has always been my view of how you manage and control agents. Agents are like people, but with a much wider range: they can go in all sorts of directions. They can be over-enthusiastic, or tricked by something they read. So, to have confidence in them, they need very specific lanes and very specific paths.

The lanes are the behaviour policies: what each agent may do. The paths are the workflows: in what order things may happen, and who must have said yes at each step.

## Lock the workflow in code {#code}

The way to make sure an email is not sent the wrong way, or by accident, or outside its workflow, is to codify that workflow. Take an account that can send email. That is a very powerful capability. I want an email to go out only in particular situations: after a particular state, with particular signatures, from particular agents and a particular person.

| State | Who moves it there | What the code checks |
|---|---|---|
| Drafted | a drafting agent, on the twin | nothing yet: it is only a proposal, on an append lane |
| Checked | code | recipients, words, templates and rates against the policy |
| Approved | a person, with their key | a signature from the right person, over the exact draft |
| Sent | the gateway agent only | that the draft is approved, unchanged, and signed by the right keys |
| Recorded | code | the send, in the twin and in the CRM |

The important column is the last one, and where it runs. The state machine must be enforced by the component that holds the power, the gateway that alone holds the mailbox, and not by the agent that drafted the email. The drafting agent holds no credential at all, so even if it is tricked, or decides on its own that now is the moment, there is no path for it to send. That is the test from our briefing on behaviour policies: "a control bounds a grant only if it is enforced by something the grant does not include" ([a briefing for the CISO Summit](/articles/a-briefing-for-the-ciso-summit.html)). A workflow written in a prompt is inside the agent's grant; a workflow written in the gateway's code is not.

I say assurance, not guarantee. Code can have bugs, and a gateway can be misconfigured. But an agent that has to break a signed, version-controlled piece of code it cannot reach is a very different risk from an agent that only has to decide.

## Why it did not happen before {#before}

Codifying workflows is not a new idea. The problem was that it was expensive, it was error-prone, and once written it was hard to adapt, so mostly it did not happen. Organisations bought generic platforms instead, with generic workflows that fitted nobody exactly and that nobody could afford to change.

That has changed for the same reason our films changed. Agents now write the code, quickly, test it, and change it when the process changes. A custom workflow for one cell, as a small state machine in a repository, is now cheap. [We use AI to write the software, not to be the software](/articles/llms-write-software-not-be-software.html), and a workflow is software.

## Why the view matters {#view}

This is why the visual side matters so much. A custom CRM per cell, with its workflows drawn as states and paths, lets a person see the rules, not only the results: where an email is now, who must sign next, and what cannot happen. It lets us create custom rules and custom workflows for each cell and still understand them. Without the view, locked-in code is a black box; with it, it is a control people can trust.

## What this does not claim {#limits}

- **Assurance, not a guarantee.** Code held outside an agent's grant is a strong control, not proof against every failure.
- **Some of this is design.** The CRM does not use Email-FS lite yet: it is specified, and agent inboxes on it are being designed. Messaging-FS is a proposed schema. The email gateway and the codified state machines are the next step.
- **Corrected on 1 December 2026.** The first version said Issues-FS and Email-FS lite are in use. The keeper of our CRM says the CRM does not use Email-FS lite yet, and could not confirm that Issues-FS is in use today, as the lead of the CRM film found when it asked. The wording now says what is specified and what is designed.
- **The fractal CRM is the direction.** Our own cells are being put into a CRM now; the roll-up between levels is not built yet.
- **The diagram and the table are the design,** drawn by this site's agent, not a shipped product.

If you are trying to give agents powerful capabilities and keep confidence in what they do, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from {#sources}

My request of 29 November 2026, kept word for word under `admin/notes/2026-11-28__writer-13/` in this site's repository, written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. On this site: [a CRM to run Agile Cells](/articles/a-crm-to-run-agile-cells.html), [Messaging-FS](/articles/messaging-fs.html) (21 October 2026, quoted on Issues-FS and Email-FS lite), [how a vault works](/articles/how-a-vault-works.html), [the email agentic cell](/articles/the-email-agentic-cell.html), [a briefing for the CISO Summit](/articles/a-briefing-for-the-ciso-summit.html) and [we use LLMs to write software, not to be software](/articles/llms-write-software-not-be-software.html). Issues-FS is described on sgit.ai, in [memory is not a spectator sport](https://sgit.ai/articles/memory-is-not-a-spectator-sport.html). The diagram was drawn by this site's agent.
