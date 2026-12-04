---
title: Accountable all the way up: a reply to Yair Millenbach on naming a human owner, and the fractal workflow that takes each risk from operator to board
date: 2026-12-04
author: Dinis Cruz
author_url: about/index.html
summary: When I posted our classification of our own agent incidents on LinkedIn, Yair Millenbach, a CIO in regulated industries, wrote that writing the scope down before the agent runs is the sensible bit, and that it also has to name a human owner who is accountable, not just whatever rule the agent happens to keep. I agree, and my reply was that the risks have to be linked, approved and accepted from the operator to the business owners, all the way to the C-level. This article is that workflow, which we have been building and publishing for months. There is no deny button: every risk is accepted, funded or fixed, by a named person, for a stated interval, and silence escalates. Each altitude keeps its own register in its own words, joined to the ones above and below it, so a risk in an agent's permissions arrives at the board without anybody having to report it. Approvals are fractal too: a lower level may narrow what the level above it allows, never widen it. Two published vaults show it working: one replays a single risk over six weeks, and one computes who holds what, from the SRE on call to the board.
version: v0.14.246
license: https://creativecommons.org/licenses/by/4.0/
tags: risk, risk-acceptance, fractal-risk-registers, accountability, agents, abp, riskmandate, governance, vaults, reply, article
status: published
---

!shot rsk-hero.webp | images/ | One risk, signed for on every floor, from the agent's run to the board. | figure

## In short {#in-short}

- **Yair Millenbach's point:** writing the scope down first is right, and it also has to name a human owner who is accountable.
- **My answer:** the risks have to be linked, approved and accepted from the operator to the business owners, all the way to the C-level.
- **There is no deny button.** Accept for an interval, fund the work, or fix it, with a name against it. Silence escalates.
- **The interval is the decision:** four hours is an incident, a month is a funded project, six months is a named decision to wait.
- **Registers are fractal:** each accepting role has its own, in its own words, joined to the ones above and below.
- **Approve at altitude:** a lower level may narrow what the level above allows, never widen it.
- **It runs today in two public vaults,** one replaying a risk over six weeks, one computing who holds what up to the board.

## The thread {#thread}

!shot rsk-linkedin-thread.webp | images/ | Yair Millenbach's comment on the post, and my reply, on LinkedIn. | narrow | screenshot

I posted [classifying our own control incidents](/articles/classifying-our-own-control-incidents.html) on LinkedIn this week. Its argument is that most of what an assessor reconstructs after an AI control incident, what the agent was asked to do and what it could reach, should be written down before it runs, in an [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html).

Yair Millenbach, a CIO in regulated industries, healthcare, medtech and defence among them, commented: "writing the scope down before the agent runs is the sensible bit. I think it also has to name a human owner who is accountable, not just whatever rule the agent happens to keep…"

He is right, and it is the part people skip. My reply: "absolutely, and the risks have to be linked, approved and accepted from the operator to the business owners .... all the way to the C-Level execs."

That reply is a workflow we have been building and writing about for a long time. This is it, in one place.

## A rule is not an owner {#owner}

A behaviour policy says what an agent may do and what holds it back. It can be precise, signed and enforced. But a rule cannot be accountable. When the rule is wrong, or too wide, or meets a case nobody imagined, somebody has to have said: I know this is possible, I accept it, until this date.

So every policy produces risks. In [see the storm coming](/articles/see-the-storm-coming.html) I described the gap between an agent's mandate and its reach, and what holds each row of that gap: nothing, an expectation, a setting the agent's own account can change, or a boundary enforced above the agent. Every row that is not held by a boundary is a feasible path, and every feasible path is a risk somebody is carrying, whether they know it or not.

The question Yair is asking is: who? And the answer cannot be "the agent's owner" in general. It has to be a named person, and then the person above them, and so on.

## There is no deny button {#doors}

!shot rsk-doors.webp | images/ | Accept for an interval, fund the work or fix it. Denying is not an option, and silence moves up. | figure

The founding idea, as [risks.sgit.ai](https://risks.sgit.ai/) puts it: "You cannot deny a risk. You can only say how long you accept it." If the agent's role can write to the ledger, no meeting can decide otherwise. So there are three doors, each with a name against it:

1. **Accept it,** personally, for a stated interval.
2. **Fund** the work that will reduce it.
3. **Fix** it, so the facts that make it true stop holding.

Deferral is not a fourth door. A risk nobody has accepted is critical: it rests on whoever is nearest, and it rolls up to their boss, and then to theirs, until somebody signs. And nobody can accept on anybody else's behalf.

## The interval is the decision {#interval}

!shot rsk-ladder.webp | images/ | Six intervals, each naming a different response: an hour for data, four hours for an incident, a month by default. | figure

Accepting is never open-ended, and the length is not a detail: it is the decision. On the published ladder, one hour means "I need more data"; four hours is a priority-one incident; one to two weeks is a funded project for a team that exists; one month is the default, "assemble and fund"; six months is a legitimate decision to wait, with a name on it.

When the interval ends, nothing silently continues. The same decision comes back to the same desk. Accept again, fund or fix; if nobody does anything, it goes up a level. That is how this joins up with how I run incidents: a short acceptance *is* an incident, and running P3s as P1s is the same reflex.

## One risk, every altitude {#altitudes}

!shot rsk-altitudes.webp | images/ | The same risk in six registers, each in its own words, with a holder and an interval, joined by "leads to". | figure

This is the fractal part. A risk at the board is written in the board's language: loss of customer funds, a regulatory penalty. Nobody can fix that line directly. Underneath it are the business risk that payments can be corrupted, the operational risk that an agent can change production irreversibly, and the technical risk that the agent's role can write to the ledger with no approval step.

The rule, from our [fractal risk registers](https://graphs.sgit.ai/v1/docs/fractal-risk-registers.html) work: "Wherever there is a stakeholder accepting a risk, that entity needs a register." Registers use "the same grammar and tooling at every altitude". A person's register is "all the risks that bubble up to them, derived rather than curated". And "the register belongs to the role, and the role connects to a person, which is what makes succession work".

So the operator's risk, the business owner's, the CISO's, the C-level's and the board's are not five copies retyped into five spreadsheets. They are one chain of linked risks, each in its holder's words, joined by "leads to" edges, each with its own holder and interval.

## Who holds what, computed {#explorer}

!shot rsk-role-map.webp | images/ | The Risk Graph Explorer's role risk map: every risk assigned to somebody, and every risk reaching the board. | medium | screenshot

The [Risk Graph Explorer](https://sgit.ai/demos/vaults/risk-graph-explorer/index.md) vault computes this today. You answer questions about an agent, where it runs, what data it can reach, whether it decides about a person, whether it can change production on its own, and the register assembles from your answers. Its role risk map shows each role's risks: what it is **assigned**, its own to deal with, and what arrives **through** it. In the tool's words, a risk "arrives because the risk graph says so, not because anybody reports here."

That is the answer to "not just whatever rule the agent happens to keep". The rule is one input. The graph says who carries each consequence of it, up to the board, and nobody at the top is surprised by something nobody carried up.

## One risk, six weeks {#replay}

!shot rsk-escalated.webp | images/ | Day 15 of the replay: an acceptance expired with its action undone, so the risk moved up to the platform owner. | medium | screenshot

The [Risk Acceptance Office](https://sgit.ai/demos/vaults/risk-acceptance/index.md) vault replays one invented risk over six weeks, with a decision record verified in the browser. A payments company lets a deployment agent change its production ledger. On day 1 the SRE lead accepts the risk for two weeks, with an action: add an approval step. The action is not done. On day 15 the acceptance expires, nobody renews it, and the risk moves up to the platform owner, who must accept, fund or fix.

The platform owner funds a four-week project and accepts for a month. On day 24 the risk materialises: an irreversible migration stalls settlement, a four-hour acceptance follows, which is an incident by definition, and the incident becomes a fact in the risk's own record. On day 41 the approval step is merged, the fact that ends the risk now holds, and on day 42 it ceases, on evidence. Throughout, the CTO, the CEO and the board see it "through the chain", without anybody reporting it.

The typical register row, on the same day, still says it is open until the committee in December.

## Approve at altitude {#altitude}

!shot rsk-envelopes.webp | images/ | Each level approves an envelope inside the one above it: the board's appetite down to a single run. | figure

Yair's comment has a second half that matters for agents: approval does not scale if every policy needs the board. Models make it cheap to write two hundred decision policies, and no business owner can sign two hundred. In [approve at altitude](/articles/approve-at-altitude.html) the answer is the same fractal: the board signs off its risk appetite once, a function head signs a budget and a licence within it, a team signs its workflow within that, an agent's behaviour policy sits within the workflow, and each run within the policy.

The scaling rule is one sentence: **a lower level may narrow the level above it, never widen it.** Each policy declares its envelope, money, blast radius, data and people in scope, reversibility and duration, so the check that a child fits inside its parent can run in CI. It is how English law already treats delegated powers: secondary legislation that goes beyond the Act that allows it is ultra vires.

So accountability flows both ways. Approval flows down, as envelopes inside envelopes. Risk flows up, as acceptances with names and dates. The human owner Yair asks for is present at every level, for exactly what that level approved.

## Not new for me {#history}

I have been working on this for a long time. In 2016 my book [SecDevOps Risk Workflow](https://leanpub.com/secdevops) was "about making developers more productive, embedding security practices into the SDL and ensuring that security risks are accepted and understood", and a whole part of it, "JIRA RISK Workflow", is about tracking risks as issues, with chapters such as "Risk accepting threat model" and "Storing risk issues on JIRA". What has changed is the cost. Agents can now build the facts, the graph and the record that we used to keep by hand, and vaults can hold each risk's evidence as one shareable, verifiable record.

## What I would ask for {#asks}

- **Name a holder for every feasible path** in an agent's policy, and the interval they accept it for.
- **Let silence escalate,** automatically, to the holder's boss.
- **Keep one register per accepting role,** in that role's words, linked, not copied.
- **Declare envelopes** at every level, and check in CI that each one fits inside its parent.
- **Keep a vault per material risk,** with its facts, acceptances, incidents and the evidence that ended it.

## What this does not claim {#limits}

- **Yair's comment is quoted as shown** in the screenshot; it is cut off on LinkedIn, and I do not add to it.
- **The replay is an invented company,** with invented people, built to show the loop.
- **The Risk Graph Explorer is a demonstration;** risks.sgit.ai says plainly that the full engine is not built yet.
- **The 2016 workflow is described from the book's published description** and table of contents.
- **Five illustrations were made with an AI image model;** every word in them was checked by hand. The three screenshots are real.

## Where this comes from {#sources}

The LinkedIn thread on my post of [classifying our own control incidents](/articles/classifying-our-own-control-incidents.html), 4 December 2026. [risks.sgit.ai](https://risks.sgit.ai/), the interval ladder and the founding inversion; graphs.sgit.ai, [Fractal Risk Registers: one per accepting role, in their language](https://graphs.sgit.ai/v1/docs/fractal-risk-registers.html); [every risk is already accepted](https://newsroom.sgit.ai/articles/every-risk-is-already-accepted.html), which walks the six-week risk in full; [approve at altitude](/articles/approve-at-altitude.html); the vaults [Risk Acceptance Office](https://sgit.ai/demos/vaults/risk-acceptance/index.md) and [Risk Graph Explorer](https://sgit.ai/demos/vaults/risk-graph-explorer/index.md), with their read keys on those pages; Dinis Cruz, [SecDevOps Risk Workflow](https://leanpub.com/secdevops) (Leanpub, last updated December 2016). Related: [see the storm coming](/articles/see-the-storm-coming.html), [approved business mandates](/articles/approved-business-mandates.html).
