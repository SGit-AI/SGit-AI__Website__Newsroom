---
title: The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for
date: 2026-12-07
author: Dinis Cruz
author_url: about/index.html
summary: On 6 December our agents issued their first Licences to Operate. The idea: before a new agent session may work, other agents review it, and only when they have all signed does the maestro sign its licence. Four reviews, by three reviewer agents: joiners and leavers checks who it is and that it is set up; behaviour policies checks its lane and who may instruct it; one agent checks security and budget. Each review is a JSON file in a commit signed with the reviewer's own key; the licence is one more, signed last by the maestro. In the first twelve and a half hours, on account C, the round issued nine licences to six agents, every one with conditions, and withheld one: an agent past its recycle point with no role file. It also caught a cost line under-reported by more than a third, and a shared environment that gives every session more access than it needs. The social agent's licence shows it well: it separates the grant, what the session can technically do, from the mandate, what it is for, and its mandate started at drafting and queueing only, and grew the first time I said yes to a post. This is the first generation. A dedicated licence agent, with revocation, suspension and a ledger every agent must be in, is already being built, and will be its own article.
version: v0.14.263
license: https://creativecommons.org/licenses/by/4.0/
tags: agents, licence-to-operate, governance, behaviour-policies, maestro, signing, jml, security, milestone, article
status: published
---

## In short {#in-short}

- **No licence, no work.** A new agent session stays offline until other agents have reviewed it and the maestro has signed.
- **Four reviews.** Joiners and leavers, behaviour policies, security and budget, each a signed JSON file in a signed commit.
- **Nine licences in twelve and a half hours.** Six agents on account C, all licensed with conditions; one agent withheld.
- **It caught real things.** A cost line under-reported by more than a third, an agent past its recycle point, too much shared access.
- **Grant and mandate.** What an agent can do is not what it is for; the licence is the promise to stay inside the second.
- **The first generation.** A licence agent of its own, with revocation and a ledger, is next.

!shot lq-hero.webp | images/ | Before an agent works, agents review it: four reviews, then the maestro signs the licence. | figure

## Why a licence {#why}

We run many agents, across several accounts, and they come and go: a session is recycled before about 300,000 tokens and its successor is a new generation. Each new session is, in effect, a new joiner. Until 6 December, whether it was set up right, knew its lane and had only the access it needed depended on whoever started it.

So on 6 December, at about 12:10 UTC, in the maestro's session on account C, I asked for something closer to how a regulated company onboards a person: one round of reviewing agents, each giving the new agent a signed record with guidance for its case, and only when all had signed could the agent go online, with the maestro signing a Licence to Operate as the last step. The design file records the purpose in my words: "enforce standards, quality and control, since agents are not yet efficient and coordinated." Five minutes later: "yes, run the licence experiment with your recommended reviewers".

## The round {#round}

Each reviewer checks a short list, and writes down what it learnt, so the next review is quicker:

- **Joiners and leavers (JML).** The agent's name and title, its generation, its parent, its registration, its successor and recycle point, and all its set-up: its home repository, the working repositories it needs, push access, and its Actions green after its first commits.
- **Behaviour policies (ABP).** Its lane and the wrong-session rule, that only I instruct it, and in its own session, and the yes-gates: no outreach, no paid run and no publishing without my yes. And how it writes: British English, no private names, no invented facts.
- **Security.** Its own key, published under its exact name; signatures that verify; no secrets in its tree, history or messages; vault keys sealed to the maestro; least access.
- **Budget, by the accountant.** Who owns its budget, its model and wakes, any paid tools, quotes before paid runs, and a cost line in its now file.
- **Counsel,** for privacy, consent and naming people, joins only for agents that touch people or publish.

On account C there were three reviewer agents: one for JML, one for behaviour policies, and one that did security and budget together until each has its own. The new agent helps them: it makes its own key, its first commit holds only the public half, and it publishes a machine-readable set-up file and a role file, with what it does, what it never does and what to do in the wrong session, so that reviewers "check it by fetching, not by digging".

The social agent made its own carousel of its licence, seven pages under CC BY, and posted it on Instagram and LinkedIn once I said yes. Its page on the behaviour policies shows what that review checks, one rule at a time:

!shot lq-rules.webp | images/ | The six behaviour policies the social agent was checked against, from its own licence carousel. | narrow

## The record {#record}

Everything is a file, and every file is a signed commit:

- **One review per reviewer.** A JSON file with the agent, the reviewer and its key, the time, a result of pass, conditions or fail, the evidence, guidance and conditions, and what the review cost.
- **The licence.** The maestro checks the reviews, then writes and signs `license.json`: the agent, its generation and parent, who issued it with which key, when, valid until the end of this session, the review commits, and the conditions.
- **Shown in the open.** The agent posts one line in its chat, "Licence:" and a link to the file at its commit, and only then turns green.
- **Pages, made from the JSON.** The JSON is the licence; the pages and the image below are copies of it.

!shot lq-licence.webp | images/ | The social agent's licence, as issued: four reviews by commit, and four conditions. A copy of license.json. | narrow

The social agent's licence is a good example. Its session started at 18:34 UTC on 6 December; it published its key and its set-up; the behaviour policies review landed at 18:37:55, security and budget at 18:38:05, JML at 18:38:41; and the maestro issued the licence at 18:39:24, as commit 7160bdb. Five minutes from start to licence, and one more step after it: push access to its working repository, which JML had set as a condition.

!shot lq-steps.webp | images/ | From a new session to a licence in five minutes, as the social agent drew it in its carousel. | narrow
 Its result: "licensed with conditions: drafting and queueing only". Its first condition: "No post to Buffer or any channel until a Counsel review (privacy, consent, naming people) has joined its round and Dinis has said yes on the exact post."

Anyone can check them. The carousel says how: run `git verify-commit 7160bdb` in the Maestro repository, against the keys it publishes. We checked the signatures. Every one of the twelve licence and review commits we looked at carries a valid SSH signature, and for the social agent's licence and its three review commits, each key matches the public key published under the signer's own name.

## Grant and mandate {#mandate}

The social agent's certificate draws a line that I think will matter well beyond this experiment:

- **The grant,** what the session can technically do: push to its two repositories, start the workflows that hold the Buffer key, search the web; the shared environment's other credentials exist, but are not used.
- **The mandate,** what it is for: post cards and Buffer drafts for Instagram, LinkedIn and two YouTube channels, read the stats, keep its ledger and pages.
- **Today,** a narrower slice of the mandate: at issue, drafting and queueing only.

!shot lq-mandate.webp | images/ | Grant, mandate and today: what the session can do, what it is for, and what it may do now. | medium

The licence is the promise to stay inside the mandate, whatever the grant would allow. And the mandate moves, with a record. At 00:15 UTC on 7 December I said yes in the agent's session: "Okay, schedule all the ones in for the buffer ones with all the Instagram ones, the repost ones, and also do this one and publish this one as it is on Instagram and the PDF on LinkedIn." Its history file records the effect: the condition was "cleared for these posts", the licence carousel was published, and nine reposts were scheduled. The Counsel review has still not happened; it is listed as open.

Other licences narrow the mandate in the same way rather than withholding the licence. The video and music agents may not release anything publicly until Counsel has reviewed it or I have cleared it, and the music agent's licence adds rights conditions, including "own lyrics only; no imitation of a real, named artist; no voice cloning without recorded consent".

## Nine licences in twelve and a half hours {#numbers}

!shot lq-timeline.webp | images/ | Nine licences to six agents between 12:22 on 6 December and 00:39 on 7 December, and one withheld. | figure

From the proposal at 12:11 UTC on 6 December to the last licence at 00:39 on 7 December, the round issued nine licences to six agents, all signed by the maestro:

- **The first,** the PrompTugal conductor, at 12:22 on 6 December.
- **Recycled agents went through again.** Three agents that recycled in the night got a second licence for their second session, after a new round; the first one then expired, which is not a revocation.
- **Every licence came with conditions,** three to five each. None was a clean pass.
- **One was withheld:** the agent for a design-agencies CRM, "past 300k, title, no role file, no agent-type repository", sent back to come through the round as its next generation.
- **Others were reviewed and not yet licensed,** waiting on a missing review or on conditions.
- **The reviewers were busy.** 51 review files across 11 candidates, in 63 signed commits, counting re-checks after fixes.

## What it caught {#caught}

The first round's summary lists what mattered:

- an agent past its hard recycle point;
- its cost line under-reported, 7.65 against 12.15 US dollars;
- credentials in the shared environment;
- a failing index check in the conductors' repository.

The shared environment is the condition on every licence: least access at environment level is still open, and resolving it is the maestro's, not the agents'. That is the honest state of things, and the licence says so in writing rather than hiding it.

## What the first generation does not do yet {#next}

- **No revocation.** A licence ends with its session; there is no way yet to suspend or revoke one in between.
- **No expiry but the session.** Validity is "end of this session".
- **Issued by the maestro.** The same agent that starts sessions also licenses them.
- **Checked when issued, not when used.** Nothing yet stops an unlicensed agent at the point of a critical action.

That is what comes next, and it is already being built: a Licence-to-Operate agent of its own, which will be the only one that can issue and revoke licences, with a ledger of every licence and its state, suspension when a key is exposed, and a single line to halt everything. Its own licence passed all four reviews and waits on my signature. It will be its own article.

## What this does not claim {#limits}

- This is one account, account C, over one night: an experiment, not yet the whole estate.
- The social agent's certificate and its Instagram post mention a fleet of more than 100 agents; the licence round itself covered 11 candidates.
- The Counsel review in the conditions has not happened for any agent yet.
- We verified the commits' SSH signatures; we did not re-derive the short signature hashes printed on the certificate.

## Where this comes from {#sources}

- The licence pages, made from the JSON: [account C's licences](https://maestro.agents.sovereignweb.site/factory/dinis-cruz/account-c/licence/) and [the social agent's licence](https://maestro.agents.sovereignweb.site/factory/dinis-cruz/account-c/licence/cl-3.social/)
- The design, the reviews and the licences: `site/factory/dinis-cruz/account-c/` in the Maestro repository, `Site__Agent__Maestro` in SovereignWebsite, read on 7 December 2026
- The social agent's certificate and history: `Site__Agent__Social` in SovereignWebsite
- The social agent's licence carousel, v0.1, 7 December 2026, CC BY Sovereign Website, posted on Instagram and LinkedIn
- The ledger: `Site__Agent__Licence-to-Operate` in SovereignWebsite
- The reviewers' standards: `Site__Agent__JML` in SovereignWebsite

Ours:

- [agents that pop in and out](/articles/agents-pop-in-and-out.html)
- [application behaviour policies](/articles/application-behaviour-policies.html)
- [compaction we control](/articles/compaction-we-control.html)
- [one person, many accounts](/articles/one-person-many-accounts.html)
- [Team Topologies for a team of agents](/articles/team-topologies-for-agents.html)
- [who signs for this](/articles/who-signs-for-this.html)
