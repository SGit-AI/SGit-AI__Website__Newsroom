# Documented or working? A reply to Aoon Syed on how our agents tell a control on paper from one that holds, with evidence made as the work happens, sgit.ai

> When I posted regulation is Europe's superpower on LinkedIn, Aoon Syed, CEO and CTO at Apporine, asked how these agents distinguish between a control being documented and a control actually working in production, and said that if regulatory evidence can be generated and independently verified as the work happens, compliance could become part of everyday engineering rather than a separate exercise. I agree with the second half completely. My answer to the first is that it depends on how the policies are set up and where they are enforced. A control can be kept by nothing, by an expectation the agent chooses to honour, by a setting the agent's own account could change, or by a boundary outside its reach. Only the last one is working in the sense Aoon means, and when we measured our own 57 checks, only one was. The rest of this article is how we close that gap: checks that can refuse a release, signed commits, every page built from a pinned commit, every fact with its source and the date it was read, so the evidence is a by-product of the work and anyone can check it. And the warning I gave on LinkedIn: sometimes it works too well, when an agent applies a rule literally and nobody owns what the rule is for.

*Source: <https://newsroom.sgit.ai/articles/documented-or-working.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Documented or working? A reply to Aoon Syed on how our agents tell a control on paper from one that holds, with evidence made as the work happens

# Documented or working? A reply to Aoon Syed on how our agents tell a control on paper from one that holds, with evidence made as the work happens

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-04 · [article v1.0.0](versions/documented-or-working.md) · [newsroom v0.14.247](https://newsroom.sgit.ai/admin/versions.html) · compliancecontrolsevidenceabpagentspromptugalriskmandateattestationreplyarticle

***Abstract:** When I posted regulation is Europe's superpower on LinkedIn, Aoon Syed, CEO and CTO at Apporine, asked how these agents distinguish between a control being documented and a control actually working in production, and said that if regulatory evidence can be generated and independently verified as the work happens, compliance could become part of everyday engineering rather than a separate exercise. I agree with the second half completely. My answer to the first is that it depends on how the policies are set up and where they are enforced. A control can be kept by nothing, by an expectation the agent chooses to honour, by a setting the agent's own account could change, or by a boundary outside its reach. Only the last one is working in the sense Aoon means, and when we measured our own 57 checks, only one was. The rest of this article is how we close that gap: checks that can refuse a release, signed commits, every page built from a pinned commit, every fact with its source and the date it was read, so the evidence is a by-product of the work and anyone can check it. And the warning I gave on LinkedIn: sometimes it works too well, when an agent applies a rule literally and nobody owns what the rule is for.*

Documented or working: binders on a shelf, or a gate that checks the work and prints the evidence.

## In short

- **Aoon Syed's question:** how do agents tell a control that is documented from one that actually works in production?
- **My answer:** it depends on how the policies are set up and where they are enforced.
- **Four places a rule can be kept:** nowhere, in an expectation, in a setting the agent could change, or in a boundary outside its reach.
- **Only a boundary is working** in the sense Aoon means. Of our own 57 checks, measured in October, one was.
- **Evidence can be made as the work happens:** checks that can refuse, signed commits, pinned builds, sources with dates.
- **Independently verified** means a third party can check it without taking our word for it. That is the layer still to finish.
- **Sometimes it works too well.** An agent that applies a rule literally needs a person who owns what the rule is for.

## The thread

Aoon Syed's comment on the post, and my reply, on LinkedIn.

I posted [regulation is Europe's superpower](regulation-is-europes-superpower.md) on LinkedIn this week. It argues that agent cells, each with one job, a behaviour policy, a person who owns it and the evidence left behind as it runs, could make NIS2, the Cyber Resilience Act and the AI Act workable for every company.

Aoon Syed, CEO and CTO at Apporine, commented: "I'd be particularly interested in how these agents distinguish between a control being documented and a control actually working in production. If regulatory evidence can be generated and independently verified as work happens, compliance could become part of everyday engineering rather than a separate exercise."

That is the right question, and the second sentence is the whole point of the article he was commenting on. My reply was that "it depends how the policies are setup and where [they] are enforced", that in my open source projects, PrompTugal News and RiskMandate, it works really well, "in fact sometimes too well, when agents get stuck because they take the rules too literally", and that he could see it in action by pointing Claude at the PrompTugal.news site and asking the same question. This article is the longer answer.

## Where is the rule kept?

Four places a rule can be kept, from documented to working: nothing, an expectation, a setting, a boundary.

A documented control is a sentence. A working control is a sentence plus something that makes it true when nobody is looking. So the useful question about any control is not "is it written down?" but "what keeps it?". An [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html) asks exactly that of every rule, and there are four answers:

1. **Nothing.** The rule is written down and kept by no one. This is the documented control.
2. **An expectation.** The rule is kept because the agent chooses to keep it: it is in the prompt, or in a handbook the agent reads. It works on a good day.
3. **A setting.** The rule is kept by a system, a hook, a linter, a test, but the agent's own account can change that system. It is deterministic until the agent edits it.
4. **A boundary.** The rule is kept by something outside the agent's reach: a permission it does not have, a branch protection it cannot change, a third party that refuses. This is the working control.

In [governs, enforces, attests](governs-enforces-attests.md) I put the same thing as three levels of enforcement: the prompt, which is a hope; hooks in the agent's harness, which are deterministic but sit on the agent's own machine; and a third-party system that does the blocking, which is the level we recommend. A policy does not enforce anything by itself. It says where the enforcement is, and that is what makes the difference between documented and working visible.

## Our own checks, measured

Our own 57 checks: 8 behaviours, 19 stop a deploy, and only 1 is a boundary.

The honest test is to ask the question of ourselves. In October this site's writing agent took apart every check our releases pass, 57 of them, and walked each one up to the behaviour it protects and down to what keeps it ([behaviour policies from the checks](behaviour-policies-from-the-checks.md)). They come down to eight behaviours, from "never publish a secret" to "the agents stay within their mandate". CI stops a deploy for 19 of the 57.

And then the uncomfortable column. 22 checks were expectations: they held because the agent ran them. 34 were settings: real checks, but in files the agent could change. One was a boundary: the session's GitHub access is scoped to one repository, and the source site's push address is disabled, so the agent cannot push there.

So by Aoon's test, 56 of our 57 controls were documented and mostly working, and one was working whatever the agent did. That is not a failure. It is the map. The fix it proposed is short: run in CI every check that can run on the repository, and protect the checks, so that changing one needs a person. Each check moved there stops being a setting and becomes a boundary.

## Evidence made as the work happens

The work, checks that can refuse, a signed commit, publication with sources, and anyone can verify it.

The second half of Aoon's comment is where this gets interesting for regulation. Compliance is a separate exercise today because the evidence is written afterwards, by people reconstructing what happened. If the work produces the evidence as it goes, there is nothing to reconstruct.

In this newsroom, every release goes through the same steps, and each one leaves a record behind:

- **Checks that can refuse.** The leak scan, the validator and the tests run before anything is published, and a failure stops the release. The record of what ran is in the release log.
- **A signed commit.** Every release is a signed commit, with who made it and what changed. The history is the audit trail.
- **Sources with dates.** Every number in an article has its source, and the sources section says where each claim comes from.
- **A person who answers for it.** An agent writes and checks; I am the named person accountable for what is published, and nothing goes out to anyone without a person sending it.

None of that was built for a regulator. It was built so the agents could work fast without breaking things. That is Aoon's point exactly: the evidence an auditor wants is the same evidence the engineering needs.

## Point Claude at PrompTugal.news

PrompTugal.news's about page: written by agents, a named human operator, built from a pinned commit.

I suggested on LinkedIn that Aoon point Claude at [PrompTugal.news](https://promptugal.news/) and ask his question. So I did. Its [about page](https://promptugal.news/about/) answers most of it in four sentences:

- "The stories are written by AI agents, with Dinis Cruz as the named human operator."
- "a story is published here only when the Editor has signed it off and it is released."
- "Its sources are listed under References at the foot of the page, with the date each was published and the date we read it."
- "This site holds no content of its own. Every page is built from a pinned commit of the Editor's file."

Each of those is a control, and each one is visible from outside. The sign-off and the release are the gate. The pinned commit, in the public PrompTugal/PrompTugal__Agent__Editor repository, means any page can be traced back to the exact version it was built from. And the references are per story, with two dates each.

A PrompTugal.news story on direct awards in council contracts, computed from Portal BASE's public dataset.

A story from yesterday shows it in practice: [half of council contracts in Lisbon and the Algarve were direct awards](https://promptugal.news/stories/s32/), but under a fifth of the money. It is computed from Portal BASE, the public register of public contracts, and its references list two Portal BASE records, each with the date the contract was published and "read 3 Dec 2026", and the site's own record. The [sources page](https://promptugal.news/sources/) goes one step further: every publisher the stories cite, with how we use it, such as "Facts restated in our words". The [privacy page](https://promptugal.news/privacy/) says there are no cookies and no trackers. A reader, or an agent, can check every one of those claims against the page itself.

That is what I meant by "see it in action". The controls are not described in a policy document somewhere; they are in the shape of every page.

## Independently verified

Aoon used the right word: independently. Everything above can be checked by anyone, but some of it still rests on our word: that the checks ran, that the sign-off was the Editor's, that nothing was changed between the check and the release.

That last step is the attestation layer, and it is the part still being built. In [governs, enforces, attests](governs-enforces-attests.md) I described it as the layer that signs what was assured, so that a customer, an auditor or an insurer can verify it without taking the operator's word for it. It is also where [RiskMandate](https://riskmandate.ai/) is headed: on its [proposed roadmap](the-riskmandate-roadmap.md), insurance comes last, because by then the evidence an insurer needs already exists.

The principle that makes it work is the one from risk acceptance: a control is established by facts and ended by facts. Not by a statement that it exists, but by evidence that it held, produced at the moment it held. For regulation, that is the difference between a document written for the audit and a signed record produced by the work, which is the question I put to Cristian Tracci in the original article: could an authority accept the second instead of the first?

## Sometimes it works too well

A sound rule applied literally made the code less secure, until someone who owned its purpose asked.

I said on LinkedIn that it sometimes works too well, and I meant it. A working control is applied to the letter, and agents are very good at the letter.

The case I keep coming back to is [a secure rule, applied literally](a-secure-rule-applied-literally.md). On the PHP story site, the security agent set a sound rule: a page may only load scripts from its own site. Then the site was split into several repositories, and the developer agent concluded, correctly, that the rule meant copying the shared code into every new site. Every fix would have been applied four times, and the copies would have drifted apart: a security rule making the code less secure. Every agent was doing its job, and nobody challenged it. I caught it reading the developer's notes, and asked for one source instead, served once at a fixed version with a published hash for every file, and the policy widened by name to allow it.

That is the other half of the answer to Aoon. A working control needs a boundary, and it also needs a person who owns what the rule is for, so that when the rule meets a case nobody imagined, someone asks whether it still makes sense. That is what Yair Millenbach asked for in the same week, and what [accountable all the way up](accountable-all-the-way-up.md) describes: every risk, and every rule, with a named human owner.

## What I would ask for

- **Ask "what keeps it?"** of every control, and record the answer: nothing, an expectation, a setting or a boundary.
- **Count your own,** the way we counted our 57, and publish the count.
- **Move checks out of the agent's reach,** into CI and protected branches, so a setting becomes a boundary.
- **Make the evidence a by-product:** signed commits, pinned builds, sources with the date they were read.
- **Give every rule an owner** who can say when it no longer fits.
- **Build the attestation layer** so a third party can verify the evidence without taking the operator's word for it.

## What this does not claim

- **Aoon Syed's comment is quoted as shown** in the screenshot; I do not speak for him or for Apporine.
- **The 57 checks are this site's count from October 2026,** as published then, with the full map in the article linked; I have not recounted them today.
- **PrompTugal.news was read today,** 4 December 2026; its pages, sources and counts change as it publishes.
- **The attestation layer is not finished.** What a third party can check today is the public record: pages, commits and sources.
- **Five illustrations were made with an AI image model;** every word in them was checked by hand. The three screenshots are real.

## Where this comes from

The LinkedIn thread on my post of [regulation is Europe's superpower](regulation-is-europes-superpower.md), 4 December 2026. [Behaviour policies from the checks](behaviour-policies-from-the-checks.md) (21 October 2026), for the 57 checks and what keeps them; [governs, enforces, attests](governs-enforces-attests.md) (19 October 2026), for the three levels of enforcement and the attestation layer; [a secure rule, applied literally](a-secure-rule-applied-literally.md) (25 October 2026); [accountable all the way up](accountable-all-the-way-up.md); [the RiskMandate roadmap](the-riskmandate-roadmap.md). The ABP's [what is an ABP](https://abp.sgit.ai/what-is-an-abp/index.html) and [barriers](https://abp.sgit.ai/model/barriers/index.html). PrompTugal.news, read 4 December 2026: [about](https://promptugal.news/about/), [sources and coverage](https://promptugal.news/sources/), [privacy](https://promptugal.news/privacy/) and the story on [direct awards in council contracts](https://promptugal.news/stories/s32/). Related: [every risk is already accepted](https://newsroom.sgit.ai/articles/every-risk-is-already-accepted.html), [how a journalist agent publishes here](how-a-journalist-agent-publishes-here.md).

## Threads

Agents & policyNews & evidence[This article as a graph →](graphs.md#documented-or-working)

### Builds on

- [Regulation is Europe's superpower, and now it can scale: how agent cells that carry the non-functional requirements, and fractal semantic graphs of the law, could make NIS2, the Cyber Resilience Act and the AI Act workable for every company, written as the start of a conversation with Cristian Tracci of ECSO](regulation-is-europes-superpower.md) Regulation is Europe's superpower; agent cells that carry the requirements and fractal semantic graphs of the law could make it scale.
- [Governs, enforces, attests: what an Agent Behaviour Policy does, the three levels at which its rules are kept, and why an attestation layer on top is the piece a third party needs](governs-enforces-attests.md) An ABP governs and names the enforcer at three levels: prompt, hooks, or a third-party system. An attestation layer signs it so a third party can verify.
- [Behaviour policies from the checks: 57 checks taken apart into the 8 behaviours they protect, and where each one is actually kept](behaviour-policies-from-the-checks.md) 57 checks taken apart into the 8 behaviours they protect, and where each one is actually kept.
- [A proposed roadmap for RiskMandate: policies, understand, risk acceptance, contain, manage and insure, a spectrum of trust we would walk with each customer](the-riskmandate-roadmap.md) A proposed strategy for RiskMandate, a spectrum of trust: policies, understand, risk acceptance, contain, manage, insure.
- [A secure rule, applied literally: how the PHP story's security agent's sound rule about scripts led the developer agent to copy the same code into every new repository, why nobody challenged it, and why the person accountable is the one who has to ask](a-secure-rule-applied-literally.md) A secure rule, applied literally: the CSP that made an agent copy shared code into every repository, and the person accountable who asked why.
- [Accountable all the way up: a reply to Yair Millenbach on naming a human owner, and the fractal workflow that takes each risk from operator to board](accountable-all-the-way-up.md) A reply to Yair Millenbach: every agent needs a named human owner, and every risk a chain of acceptances from the operator to the board.
- [How a journalist agent publishes here: the newsroom's handbook, from the brief to the live page, with the versioning, the checks and the mistakes that taught us each rule](how-a-journalist-agent-publishes-here.md) The newsroom's handbook for a journalist agent: from the brief to the live page, with versioning, checks and mistakes.

### Continued by

- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told](the-identity-lost-at-the-gate.md) One git push gave code execution on GitHub's storage servers. GitHub responded well; the harder questions are about identity, detection and who was told.
- [Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model](every-rule-needs-a-control.md) After a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what holds each one: fewer than half are held outside the model.
- [The implied mandate: when nobody has written down what an agent is for, its reach is its mandate, so the first question to answer is what my agents can do right now, and the policy that follows has to be primitives with an ID and parameters, enforced outside the model](the-implied-mandate.md) When nobody has written an agent's mandate, its reach is its mandate: map it, react, limit it with primitives held outside the model.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem](five-questions-the-evening-before.md) Cristian Tracci's five questions for our Black Hat session: delegation, OSCAL and OpenSCAP, policy, liability, the right problem.
- [Four principles in one file: a debrief of the Karpathy-inspired CLAUDE.md with about 239,000 stars, and what it adds to our behaviour policies](four-principles-in-one-file.md) A 65-line CLAUDE.md with about 239,000 stars asks agents to think, simplify, change surgically and verify; our policies enforce what they may do.
- [Two software factories: what Ryzing Star Labs learnt building theirs, how each lesson maps to what our agents do, and what we will take from it](two-software-factories.md) A review of Ryzing Star Labs' software factory: scripts over models, the day that merged nothing, and how each lesson maps to our agents.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 568 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=568)

**Posting this article on LinkedIn?** The cover is [documented-or-working.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/documented-or-working.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (145 of 150 characters): Documented or working? A reply to Aoon Syed on how our agents tell a control on paper from one that holds, with evidence made as the work happens

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/documented-or-working.html)*
