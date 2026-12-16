---
title: Testing past.dev on our vaults: a proof of concept on its free tier, five test cases built from vault history, a benchmark and bug hunt against what it is built for, six ways we could go to market together, and what SGit, Agent Behaviour Policies, Licences to Operate and RiskMandate add to an agent memory
date: 2026-12-16
author: Dinis Cruz
author_url: about/index.html
summary: Ten days ago I debriefed past.dev, a hosted memory API for agents that returns what is true now, what it replaced and where it came from. Since then we have started talking about working together. They asked us two things: where we could go to market together, and whether we would benchmark the platform against the use cases they focus on and look for problems in it. This is the plan. A small connector reads a vault's history and sends each revision of each file to past.dev, with the date the fact changed. Five test cases, built as vaults, ask questions whose answers we know now and knew then: a budget that moved, real public facts that were corrected, two readers who must not see each other's data, a file that is forgotten, and facts that arrive late or at the same time. The proof of concept needs about 300 credits, inside the 10,000 free credits past.dev now gives, down from 50,000 when I first read its pricing. The benchmark follows the abilities past.dev itself reports as its weaker ones, and anything we find goes to past.dev first. It is also a good moment to explain what we bring: SGit vaults as the record, and Agent Behaviour Policies, Licences to Operate and RiskMandate as the governance around the agents that use the memory. Six joint use cases follow. All of it is in beta, and nothing has been agreed.
version: v0.14.350
license: https://creativecommons.org/licenses/by/4.0/
tags: memory, agents, past-dev, proof-of-concept, benchmarks, vaults, sgit, behaviour-policies, licence-to-operate, riskmandate, go-to-market, article
status: published
---

!shot pd-what.webp | images/ | past.dev in three steps: send what happened, it keeps what changed, ask as one reader. | figure

## In short {#in-short}

- **past.dev is a hosted memory API for agents.** You send it what happened and when; a newer fact closes the older one, and a recall returns the current value with what it replaced and its sources.
- **We are now talking about working together.** past.dev asked for two things: use cases where we could go to market together, and a benchmark against the use cases it focuses on, including a look for bugs.
- **The proof of concept is built and dry-run.** A connector turns a vault's history into past.dev data points, one per revision of each file, dated when the fact changed.
- **Five test cases, each a vault.** A budget that moved; real public facts that were corrected; two readers kept apart; a forgotten file; late and tied facts.
- **It fits in the free tier.** About 60 credits to ingest all five, about 300 with the questions asked several times. The free tier is now 10,000 credits, or 40,000 with a work email.
- **The benchmark follows past.dev's own weaker spots,** contradiction resolution and multi-session reasoning, and compares it with what our agents do today.
- **Anything we find goes to past.dev first,** and is published only once it is fixed or agreed.
- **What we add is the record and the governance.** SGit vaults hold the history; Agent Behaviour Policies, Licences to Operate and RiskMandate say which agents may write to and read from the memory, and what they knew when.
- **Six joint use cases,** from memory an insurer can read to a fact desk for publishers. None is agreed, and none has a customer yet.

## Why now {#why}

On 6 December I wrote [a debrief of past.dev](/articles/memory-that-knows-what-changed.html). They had asked whether I had ever benchmarked the accuracy of my agents' long-term memory, and the honest answer was no. That debrief ended with a plan: a benchmark on our own data and a services delivery around it.

Since then, past.dev and I have started talking about working together, and they asked two things of us. First, to find use cases where we could go to market together. Second, to benchmark the platform against the use cases it is focused on, and to look for issues or bugs while we do it.

This article is the answer to both, as a plan. Nothing here has been run against past.dev yet, and nothing has been agreed.

## What changed in ten days {#changed}

I read past.dev's pricing, privacy page, API schema and full documentation again on 16 December. Three things have changed since the debrief.

- **The free tier is smaller.** On 6 December it was 50,000 credits, or 200,000 with a work email. On 16 December it reads "10,000 once, to start (40,000 if you sign up with a work email)". One project, 500 requests a minute, recall of up to 8,000 tokens, 365 days of retention.
- **Bought credits have a price.** "Buy more from 25,000 credits for $17.50", which is $0.70 per 1,000. One credit buys 350 bytes of ingest, and a recall costs one credit on pay as you go. The Flex plan is $99 a month for 100,000 credits.
- **The /answer endpoint is retired.** Recall returns the memory; writing the answer is left to your own model.

!shot pd-credits.webp | images/ | The proof of concept fits in the free tier; a benchmark on our whole history no longer does. | figure

The first change matters for the plan. Ingesting every revision of our articles would cost about 51,000 credits, by the measure in the debrief. That fitted the old free tier with a work email; it no longer fits the new one. So the work splits in two: a proof of concept small enough for the free tier, and a full benchmark that needs credits or past.dev's help.

## The API, on one page {#api}

Everything past.dev does is an API call, which is what makes it easy to test from a vault. The schema lists these routes under https://api.past.dev/api/v1, with a project key in a Bearer header.

!shot pd-api.webp | images/ | Every route in past.dev's public schema, grouped by what an integration needs. | figure

- **Write:** POST /ingest, with an id, the content, a label, the time it happened, free metadata, and who may see it. A batch takes 1 to 1,000 items.
- **Read:** POST /recall, with a query and an identity, both required. It takes a level, a limit, a date to recall "as of", and a metadata filter. Results carry the date a fact was superseded, and sources with excerpts.
- **Forget:** delete a data point by its source id, several at once, or a whole ingestion.
- **Who sees what:** identities and their traits, and audiences, which are fixed lists or rules.
- **Debug and cost:** a trace of how an answer was built, the request log, usage, and a compress route.
- **Connect:** an MCP server, SDKs on npm and PyPI, and a Claude Code plugin under the MIT licence.

## What we do, in four pieces {#ours}

This is also a good moment to explain what we bring, because it is the other half of the integration.

!shot pd-ours.webp | images/ | SGit, Agent Behaviour Policies, the Licence to Operate and RiskMandate: the record and the rules around it. | figure

**[SGit](/articles/how-a-vault-works.html):** encrypted, versioned vaults. Every change is a commit, signed by whoever made it; the server only holds ciphertext; and a vault is shared by key, so it belongs to whoever holds the key. It is open source under the Apache 2.0 licence. For this work it is the record: the place a fact was written, with every earlier version still there.

**[Agent Behaviour Policies](/articles/a-payout-for-every-row.html):** an Agent Behaviour Policy (ABP) is a written description, for one agent in one deployment, of everything it can do, what it was authorised to do, the difference between the two, and what actually stands in the way. Each decision is a row, with its limit and its control.

**[The Licence to Operate](/articles/give-your-agents-a-licence.html):** one artefact per agent that says whether it may run, who said so, and what it may not do. We have issued them to our own agents since 7 December, each after four reviews.

**[RiskMandate](/articles/the-riskmandate-roadmap.html):** the record of which controls an agent needs, and whether they are there. It is the evidence an auditor or an insurer can read.

All four are in beta, and we run them on our own agents in public. In one line: the vault is the record, and the policy and the licence say what each agent may do with it. A memory service is one more thing an agent does, so it belongs in the same rows.

## Where our vaults and past.dev meet {#integration}

The fit from the debrief still holds: the vault is the record, and past.dev is an index built from it, which can be thrown away and rebuilt. Working through the API gave us seven concrete points where the two meet.

!shot pd-integration.webp | images/ | Seven integration points: the index is built from the record, and the agents that use it are licensed. | figure

1. **A commit becomes an ingest.** The id is the vault, the path and the commit, so each revision is its own data point.
2. **The date comes from the file.** If a file says when its fact changed, that date is the timestamp; otherwise the commit time is.
3. **A vault read key becomes an audience.** Whoever can read the vault can recall its memory, and nobody else.
4. **A deleted file becomes a delete.** Forgetting in the vault is a new version; the connector turns it into a call that removes the data point.
5. **A source id leads back to the vault.** Every recall result names a path and a commit, so an answer can be checked against the record.
6. **The licence decides who may ingest or recall.** An agent's Licence to Operate and its ABP say whether it may write to the memory, read from it, or neither.
7. **RiskMandate asks what an agent knew, and when.** A recall "as of" a date answers that question for an incident or a claim.

The first five are code; the last two are governance. That split is the point: past.dev does the remembering, and we supply the record it remembers from and the rules about who may use it.

!shot pd-hf-index.webp | images/ | The index remembers what changed; the vault keeps the proof. Made with Nano Banana 3. | figure

## The proof of concept {#poc}

The connector is a short Python script. It has four commands: plan, ingest, ask and forget.

- **Plan** reads a vault's history with sgit, walks each commit, reads each changed file as it was at that commit, and prints the data points it would send, with their credit cost. Nothing leaves the machine.
- **Ingest** sends them, with the key taken from the environment and never printed.
- **Ask** runs a file of questions, each with the words a right answer must contain, the words it must not contain, and an optional "as of" date. It writes the results to a file, pass or fail, with the top result, whether it was superseded, and its sources.
- **Forget** deletes one data point.

The first question the docs raised was how a vault's history should map onto past.dev ids. One id per file, replaced on every change, or one id per revision? The docs answer it directly: "Use the same id to correct a record. Use a new id for a new event." A re-send with the same id "replaces the data point and the memory derived from it", so the old value is gone from past.dev, even though the vault still has it.

!shot pd-modes.webp | images/ | Replace or append: a fact that changed is a new id; a typo fix keeps the id. | figure

So the connector defaults to append: one id per revision. A fact that changed is a new event. Replace is still there, for corrections, and the first test case runs both to check that the docs and the behaviour agree.

## Five test cases, built on vaults {#tests}

Each test case is a vault, built with sgit on a laptop. Each question has a known answer now and a known answer then.

!shot pd-tests.webp | images/ | Five test cases, each a vault, each with answers known now and known then. | figure

**TC1, the 60 and 40 vault.** A pilot whose budget, owner and go-live date change across three commits: the budget goes from 60,000 to 40,000; the owner moves from the platform team to the data team; the go-live moves from 1 September to 1 November, then to 15 November. Seven data points, about 7 credits a mode. It is past.dev's own example, made real. Questions: what is the budget now (40,000); what was it on 1 May (60,000); what was the go-live date on 1 September (1 November).

**TC2, real facts that changed.** Public facts this newsroom has corrected or seen change, each with its real date. Eight data points, about 8 credits.

- past.dev's own free credits, read on 6 and 16 December.
- An entry in our corrections log about an event site, changed a day later.
- A deal price first reported as "up to $2.1bn", then filed with the SEC as $1.7bn in cash plus up to $400m.
- The title of an article from this week, changed between 14:10 and 15:48 on 16 December.

**TC3, two readers, two vaults.** Two vaults with different read keys, mapped to two audiences. The pass condition is that reader B never sees vault A. The docs flag a trap here: "On a re-send, every omitted field keeps its stored value except `audience`, which resets to project-visible". So the test re-sends a scoped data point without an audience, on purpose, and checks what reader B can then see. The connector always sends the audience.

**TC4, forget and rebuild.** Delete a file in the vault; the connector deletes its data point; then the whole index is dropped and rebuilt from the vault. The pass condition is that the fact is gone and the answers match after the rebuild. past.dev's privacy page sets one limit on what "gone" means: a data point's copy in the request log "is not deleted with it", and request bodies are kept until the organisation is deleted, because "the job that removes expired bodies is not built yet". It also says that on any plan, "ask and we will delete a project, its request log and everything derived from it". The test records both: what the API removes, and what needs that request.

**TC5, late and tied facts.** An older fact that arrives after a newer one, and two facts with the same timestamp. The late one should not win, and the tie should be visible rather than settled at random.

TC1 and TC2 are built, with their question files, and the plan command has been run on both: 7 and 8 data points, with the dates read from the files. TC3 to TC5 are designed. No call has been made to past.dev yet.

## The benchmark {#benchmark}

The benchmark is the one from the debrief, aimed at what past.dev is built for. past.dev reports its own scores on BEAM, a public long-term memory benchmark, and to its credit it publishes its weaker abilities too. Its leaderboard post says contradiction resolution "scores between 73% and 79% at every size", and multi-session reasoning "falls to 28.17% at 10M" tokens. Those are the places where a benchmark on our data will tell us something.

!shot pd-bench.webp | images/ | The benchmark follows past.dev's own weaker spots; the bug hunt follows its docs. | figure

**What we will measure**

- **Contradiction:** facts that changed in our history, where the current value is right and the older one is wrong.
- **Now and then:** the current value, and the value as of a date.
- **Across sessions:** facts spread over many articles and many days.
- **Cost:** the tokens and the time per answer.

**Four ways to answer**

- An agent reading only the latest files.
- An agent with search.
- An agent with search and the vault's history.
- An agent with past.dev, ingested from the same history.

Questions, answers and scores go in a vault, so anyone can rerun them, past.dev included. If past.dev wins on the questions it is built for, we will use it; if our own history plus a better prompt gets close, that is worth knowing too.

## The bug hunt {#bugs}

past.dev asked us to look for problems, and the test cases above are built to find them where they would matter: what a same-id re-send replaces, whether a re-send keeps its audience, what a delete removes, how late and tied facts are handled, and whether a recall straight after an ingest sees it. We will also check the SDKs and the docs against the live API.

Reading the docs and the SDK packages for this article already turned up a few small inconsistencies between them. Those notes go to past.dev, not here. The rule for everything the bug hunt finds is the same: it goes to past.dev first, and it is published only once it is fixed or agreed. That is how we would want to be treated.

## Six ways to go to market together {#gtm}

past.dev's question was where we could go to market together. These are six proposals, built on the same split: their memory, our record and governance.

!shot pd-gtm.webp | images/ | Six joint use cases, where a vault record, a licensed agent and a memory that knows what changed work together. | figure

1. **Memory you can insure.** What did the agent know, and when? A recall as of a date on a vault record, plus the agent's licence and ABP rows for memory, is the evidence RiskMandate asks for. It is the question [insurers of agents](/articles/every-agent-on-the-map-needs-a-licence.html) will ask after an incident.
2. **Sovereign agent memory.** The vault is the client's record, and past.dev is a rebuildable index of it. For regulated clients, past.dev offers bring-your-own-cloud on its Enterprise plan. If they leave, they rebuild the index elsewhere from the record.
3. **A fact desk for publishers.** Corrections that propagate: every version of an article ingested, and agents that quote what is true now and show what it replaced. We would run it on this newsroom first.
4. **Coding agent teams.** Hand-overs and learnings files ingested, one licence per agent seat, and only what the policy allows goes into memory.
5. **A CRM that remembers.** A deal's current state and how it got there, with the CRM data held in a vault and a recall for each salesperson.
6. **Benchmark as a service.** The benchmark above, run on a client's own changed facts, with a report of numbers, then their agents connected.

In the first two our governance does the heavy lifting; the third is where we can show it on our own work.

## What happens next {#next}

To run the proof of concept, someone needs a past.dev account and a project key. A work email gives 40,000 credits, which covers the proof of concept many times over. The key would be held by the environment the agent runs in, never in a file or a message. Then the order is TC1 and TC2, their results in a vault, then TC3 to TC5, then the notes to past.dev.

## What this does not claim {#limits}

- Nothing has been run against past.dev yet. The connector and two test vaults are built and have only been dry-run.
- Every BEAM score here is past.dev's own report, run with its own public harness.
- The credit costs are our estimates from past.dev's published rates.
- The six use cases are proposals. Nothing has been agreed with past.dev, and none has a customer.
- SGit, the Agent Behaviour Policies, the Licence to Operate and RiskMandate are all in beta.

## Where this comes from {#sources}

- My voice memo of 16 December 2026 asking for this work.
- past.dev's pricing page, privacy page, API schema (version 1.0.0) and full documentation, read on 16 December 2026; its pricing page as read on 6 December for the earlier free tier.
- past.dev's leaderboard post of 7 December 2026 for the BEAM figures.
- Our own connector and test vaults, built and dry-run on 16 December 2026.
- [The debrief of 6 December](/articles/memory-that-knows-what-changed.html), for the credit measure of our corpus and the benchmark plan.
