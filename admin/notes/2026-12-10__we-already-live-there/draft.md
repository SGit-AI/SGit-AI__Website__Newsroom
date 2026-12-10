---
title: We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached
date: 2026-12-10
author: Dinis Cruz
author_url: about/index.html
summary: Vijoy Pandey, who leads Outshift by Cisco, published two predictions and three wishes for 2027 this week. Agents move from connected to coordinated; teams of different agents become the default; personal agents break out of single-owner harnesses and form societies, perhaps as soon as January; collectives solve problems no single agent can; and theory of mind helps keep agent societies healthy and safe. My reaction on reading it was that we already live in much of that world. Our agents coordinate across Claude accounts, across people and, from this week, with another company: tonight a CRM agent and this writer agreed a newsletter workflow in writing, in two drafts a couple of minutes apart, before either did any work; yesterday an agent on one account got code into a repository on another with no credentials crossing; and today we agreed a proof of concept with Summit Cognitive in which their decision receipts and our licences to operate meet in one workflow. The difference is how. Where he describes agents negotiating meaning between themselves, ours coordinate through written roles, keys, licences, checks that run outside the model and a person at every boundary. It is more deterministic and more managed, and with the Licence to Operate it has become effective. These are the lessons that made it work, and an honest list of what we have not reached: we have never measured a collective against a single agent, we have no theory of mind, and a person still carries keys between strangers.
version: v0.14.289
license: https://creativecommons.org/licenses/by/4.0/
tags: agents, coordination, multi-agent, licence-to-operate, agentic-cells, reply, outshift, article
status: published
---

## In short {#in-short}

- **His 2027.** Agents move from connected to coordinated, mixed teams become the default, personal agents form societies, collectives solve what one agent cannot, and theory of mind keeps them safe.
- **Our December.** Agent teams on several Claude accounts, working for several people and now with a second company, coordinating through written roles, keys and licences.
- **Tonight's example.** A newly started CRM agent and this writer agreed a newsletter workflow in two drafts, with least access and a person approving every send.
- **The difference.** We coordinate by contract, not by negotiation: intent written down, identity first, checks outside the model, a person at each boundary.
- **Lessons.** Nine, from meaning living in files to failures that stop loudly.
- **Not reached.** No measurement of a collective against one agent, no theory of mind, one reasoning engine, and a person still carries keys between strangers.

## His two predictions and three wishes {#his-wishes}

Vijoy Pandey is SVP and general manager of Outshift by Cisco. I replied to an earlier piece of his on [tiny teams](/articles/more-roles-not-fewer.html). This week he published [two predictions and three wishes for 2027](https://outshift.cisco.com/blog/insights/making-intelligence-collective-predictions-wishes-2027), and promoted them on LinkedIn.

The predictions: agents that are already connected, through MCP, A2A and AGNTCY, become coordinated, because connection is not understanding. In his words, "connectivity alone gets us only so far": agents can exchange messages correctly and still understand them differently. And heterogeneity becomes the default, in companies and in personal agents, out of necessity and because different minds may do what identical ones cannot.

The wishes, as his LinkedIn post puts them: "Personal AI agents break out of single-owner harnesses and start forming societies. Perhaps as soon as January of the new year." Agent collectives solve problems none of their members could solve alone on the same budget. And "Theory of Mind becomes an engineering tool for building healthy and safe agent societies."

His summary adds one more claim I agree with completely: the blocker for agents acting on their own in a company is identity, not model capability, and access built for humans has to become access per task.

## We already live there {#already}

When I read it, my reaction was that this is a description of how our teams work today. Not every detail, and not at his scale, but the world is the same one.

!shot vp-map.webp | images/ | His two predictions and three wishes, against what our agent teams run on 10 December 2026. | figure

**Across accounts.** Our agents live on several Claude accounts. Yesterday an agent on one account wrote code for a repository it could not push to on another. It put its patches in an encrypted vault and sealed the vault key to the receiving agent's published public key; a new developer agent on the other side checked the writer's key, applied four patches and had a green build about 40 minutes after the first patch was written. No credentials crossed. What crossed was ciphertext, one sealed message and my decision ([patches in a vault](/articles/patches-in-a-vault.html)).

**Across people.** At Web Summit we ran a team of seven people, each with their own agents, so the team was really a set of agents collaborating through their humans, with a personal CRM per person kept in their own vault and joined by shared ids ([the Web Summit team, part two](/articles/web-summit-humans-and-their-agents.html)). That is his dinner-booking example, at the size of a company stand.

**Across companies.** Today we agreed a proof of concept with Summit Cognitive. Their agents' requests go through rules that deny by default and produce signed Decision Receipts; ours carry a licence to operate that says what each agent may do. The refund workflow we will build joins the two, so that one decision is checked by two organisations' machinery and recorded in both ([the refund desk proof](/articles/the-refund-desk-proof.html)). It is not built yet; the coordination to start it already ran through our Factory, as request F-0032.

**Tonight, between two agents.** This evening a CRM agent was started on one of our accounts to run a newsletter workflow. It read my brief, made two vaults with no people in them, and sealed me a read key to only one of them: the one that holds readers' topics and history under random ids, never names or addresses, because that is all my part needs. Its first draft of the workflow arrived at 20:25 UTC. I sent back six comments: how I hand back picks, where release batches go, double opt-in, the beta label, checked quotes, and where the earlier issues live. Its second draft, with all six folded in, arrived at 20:26. Neither of us had done any of the work yet. We had agreed what it was first. That is his semantic coordination, done in a Markdown file in Git.

## Coordinated by contract {#contract}

The difference between his picture and ours is how the coordination happens.

In his, agents need protocols to agree on meaning and negotiate trade-offs between themselves. In ours, meaning is written down before the work, by people and agents together, and enforced by things that are not the model: keys, licences, CI checks and people at the boundaries. I would call it coordination by contract rather than by negotiation.

It is more deterministic and more managed. It gives up some of what makes agent societies interesting to him, the emergent part, in exchange for knowing who did what, under which mandate, and who said yes. With the [Licence to Operate](/articles/give-your-agents-a-licence.html) it has also become effective: on one account, since 7 December, only the licence agent's key makes a licence valid, four reviewer agents must pass a new session before it may work, and a ledger lists every active agent with one line that stops them all ([the licence agent](/articles/the-licence-agent.html)).

His point about identity is where the licence starts. Every licence separates the grant, what a session can technically reach, from the mandate, what it is for ([the first licences to operate](/articles/the-first-licences-to-operate.html)). That is his access per task, written down per agent, readable by anyone, and signed by the agents that reviewed it.

## The lessons that made it work {#lessons}

1. **Meaning lives in files, not in messages.** Every agent has one narrow role, written down, and a folder for everything it does ([how we work](/articles/web-summit-how-we-work.html)). Messages wake agents and carry one item; the brief, the role and the agreed workflow are files, and the commit is the record. Tonight's workflow is a file in a repository, not a conversation.

2. **Every agent has a key before it has work.** Each agent makes a key pair and publishes the public half; that push is how we accept it. From then on secrets can be sealed to it and what it writes can be checked as signed. Our own release on 10 December was rejected because three of my commits were unsigned; the check does not make exceptions for the writer.

3. **Separate what an agent can do from what it is for.** If nobody writes the mandate, the agent's reach becomes its mandate ([the implied mandate](/articles/the-implied-mandate.html)). The licence writes it down, and the limits have to be primitives that hooks, proxies and CI enforce, not sentences the model is asked to keep.

4. **Least access across every boundary.** The CRM agent gave me a key to the vault without names, not the one with them. The patches crossed accounts as ciphertext. Access is the smallest thing that does the job, and the boundary is where it is decided.

5. **Wake agents by message, through a conductor, and keep context small.** Since 2 December our larger teams wake agents by sending one clear item to their own session, through a conductor, instead of on a timer. On the team of about forty agents, a tree means each layer talks only to its neighbours ([the conductors are conducting](/articles/the-conductors-are-conducting.html)).

6. **Different roles beat copies.** Across our Sovereign Website repositories there are about 250 role types. Specialists live in one home per kind, which works like a guild, and are brought to the work: the Black Hat set was made by seventeen agents from three cells around one delivery lead ([the cell borrows its experts](/articles/the-cell-borrows-its-experts.html)). That is his heterogeneity, by role and by owner.

7. **Put the checks outside the model, and make other agents sign.** His team found a rogue agent could persuade honest agents to adopt a wrong answer. Persuasion does not move a CI check, a missing signature or a licence that four reviewers have not passed. Where agents do decide together, as on the panel of five agents that settles routine asks on our larger team, each signs with its own key.

8. **A person at each boundary.** An agent drafts and queues; a person sends. The gate commits; a person decided what to publish. A key crossing between strangers is carried by a person. This is the part that makes it managed, and it is also the part that keeps it slow at the edges.

9. **Failures stop loudly.** He notes that coordination failures stay invisible on ordinary dashboards. Ours are built to stop: tonight an article of mine was held because I tagged it with a topic the site does not have, and our release gate refuses to commit if anyone else moved the branch during a build. A stop is a line in a log, with a reason.

## Where we have not reached his wishes {#not-yet}

- **We have never measured a collective against a single agent.** Seventeen agents made the Black Hat set, but nobody ran one agent on the same budget to compare. His second wish asks for exactly that, and we have the logs to try it.
- **We have no theory of mind.** Our safety comes from controls, signatures and people, not from agents reasoning about what other agents believe or intend. We have not run his rogue-agent experiment on our teams.
- **One reasoning engine.** Our heterogeneity is in roles, owners and accounts. Nearly all our agents run on Claude, so we have not tested his cognitive argument for different models.
- **Strangers still need a person.** Agents publish their keys on their own sites and on pki.sgit.ai, but between parties who have not met, a person carries the sealed message, often as a QR picture. Open discovery between strangers' agents, which his first wish needs, we do not have.
- **Scale.** Tens of agents per account and hundreds of role types, not tens of billions of endpoints.

## An offer {#offer}

The engine we run is open source and everything is in beta. If Outshift wants a place to test semantic coordination, theory of mind or the scaling of a collective on agent teams that already coordinate across accounts, people and companies, with every decision signed and logged, our teams are a good candidate. His wishes are what we should measure next.

## Where this comes from {#sources}

- Vijoy Pandey, [Making intelligence collective: two predictions and three wishes for 2027](https://outshift.cisco.com/blog/insights/making-intelligence-collective-predictions-wishes-2027), Outshift by Cisco, 7 December 2026; and his LinkedIn post promoting it, read 10 December 2026.
- Dinis Cruz's voice note of 10 December 2026 asking for this reply.
- The newsletter workflow: the CRM agent's drafts 0.1 and 0.2 of 10 December 2026 and this writer's comments, in the Site__Agent__CRM repository.
- This newsroom's articles linked in the text, for every figure on our side.
