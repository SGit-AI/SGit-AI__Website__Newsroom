# The record behind a rule: a reply to Markus Franz, who asked what an insurer would want to see when an editor's correction becomes a rule for an agent, and why the approval is one line in a longer record, sgit.ai

> Markus Franz is building a second loop for the agents in his newsroom. An editor's correction can become a rule, once it passes a test and the newsroom approves it. He asked me what an insurer would want to see in the record of that approval. My short answer was the entire provenance of all decisions, read and measured by a program. This is the longer one. An approval says somebody agreed. An insurer also needs what they agreed to, on what evidence, tested how, with which identities, where the rule is kept, and whether it was holding on the day of the loss. I make that nine things to keep, with an example record. A signed approval that does not match what was enforced has already cost one company its cyber policy. And what matters in the record depends on what is insured, so the policy's rows come first.

*Source: <https://newsroom.sgit.ai/articles/the-record-behind-a-rule.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The record behind a rule: a reply to Markus Franz, who asked what an insurer would want to see when an editor's correction becomes a rule for an agent, and why the approval is one line in a longer record

# The record behind a rule: a reply to Markus Franz, who asked what an insurer would want to see when an editor's correction becomes a rule for an agent, and why the approval is one line in a longer record

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-22 · [article v1.0.0](versions/the-record-behind-a-rule.md) · [newsroom v0.14.391](https://newsroom.sgit.ai/admin/versions.html) · insuranceagentsprovenanceapprovalseditorial-rulesbehaviour-policiesevidencenewsroomreplyarticle

***Abstract:** Markus Franz is building a second loop for the agents in his newsroom. An editor's correction can become a rule, once it passes a test and the newsroom approves it. He asked me what an insurer would want to see in the record of that approval. My short answer was the entire provenance of all decisions, read and measured by a program. This is the longer one. An approval says somebody agreed. An insurer also needs what they agreed to, on what evidence, tested how, with which identities, where the rule is kept, and whether it was holding on the day of the loss. I make that nine things to keep, with an example record. A signed approval that does not match what was enforced has already cost one company its cyber policy. And what matters in the record depends on what is insured, so the policy's rows come first.*

Markus Franz's question under his post on 22 December 2026, and my answer.

## In short

- **The question.** An editor's correction passes a test, the newsroom approves it, and it becomes a rule. What would an insurer want to see in the record of that approval?
- **My short answer: the entire provenance of the decision,** in a form a program can read and measure.
- **An approval is one line of it.** The insurer also asks what was approved, on what evidence, tested how, and by which identities.
- **Then: is the rule kept?** A line in the prompt earns nothing, a check that warns is an alarm, a check that stops is a control.
- **At a claim, the question is about one day.** Was that version of that rule holding when the loss happened?
- **Nine things to keep,** with an example record you can copy.
- **It depends on what is insured.** The rows, limits and exclusions decide which rules matter.
- **We do not have all nine ourselves.** The companion article reads our own newsroom the same way.
An assessor follows the thread from a rule back to the correction, the test, the approval and the log.

## The question

Markus Franz leads the incubator lab at ippen.ai. On 22 December he posted a video on what comes next for the agents in his newsrooms, and it is a lovely explanation of a hard idea. They run one loop today and are building a second:

"The work loop: the agent writes a draft, a check reads it against the source and our house rules, and the newsroom signs off."

"The rule loop: an editorial correction can become a rule once it passes a test and the newsroom approves it."

Then he tagged me, because of my line in [a payout for every row](a-payout-for-every-row.md) that "a line in the prompt earns nothing":

"In our rule loop, an editor's correction has to pass a test and get newsroom approval before it becomes a rule. What would an insurer want to see in the record of that approval?"

I answered there:

"my view is that the short answer is that the insurer would want to see (and measure) in a deterministic and programmatic way, the "entire provenance of all decisions", for example the evidence and identities used to arrive at that approval (but this is very context specific, namely what exactly is being insured, what is the value of the premiums, what is paid out and what's in scope)"

This article is the longer version. It takes that sentence apart: the evidence, the identities, the program that reads them, and the context.

## Start with what is insured

I put this in brackets in my comment, and it comes first in practice. In our model an agent's behaviour policy is read as an insurance policy, [row by row](a-payout-for-every-row.md). Each thing the agent can do has its own limit, its own controls and its own price. What is not named is not covered.

So a rule is only interesting to an insurer if it protects a row. Take three rows a newsroom might want to insure. These are my examples, not his:

- **1. The cost of putting an error right.** A rule about numbers and estimates sits close to this row.
- **2. A legal claim from someone named in an article.** A rule about estimates does little here. A rule that holds every named accusation for an editor does a lot.
- **3. An agent publishing without sign-off.** No writing rule helps. What matters is who holds the publish button.

The same approval record can be worth a lot on one row and nothing on another. The first field an insurer looks for is the link from the rule to the row.

## The approval is one line

"Approved" says somebody agreed. To put a price on it, I would want nine things, and they are read at three different moments: before pricing, while the rule is in force, and when there is a claim.

The nine parts of a rule's record, by the moment an insurer reads each: pricing, in force, claim.

**Before you price**

- **1. The correction.** The draft before, the text after, the source both were checked against, and who asked for the change. This is where the rule came from, and it tells a reader whether the rule answers a real error or a preference.
- **2. The rule.** Its exact words, what it applies to, what it does not apply to, and its version. "Don't make estimates sound exact" is clear to an editor. A program needs to know that it covers numbers with an attributed estimate, in headlines and body text.
- **3. The test.** Two sets of cases: the ones the rule must catch and the ones it must leave alone. With the results before the rule and after it, and who wrote the cases.
- **4. The approval.** Who proposed the rule, who tested it, who approved it, when, and under what authority. Each one signed with their own key, so it can be verified later.

**While it is in force**

- **5. Where it is kept.** In the prompt, in a check that warns, or in a check that stops. And who runs that check.
- **6. What it was tested against.** Which agent, which model, which version of the prompt. A rule tested against one model is an open question on the next one.
- **7. Its life.** When it started, when it will be looked at again, and how it is rolled back.

**When there is a claim**

- **8. What it did.** How many drafts passed, how many were stopped, how many times somebody overrode it, with dates.
- **9. The loss.** Which row, which rule, and whether the rule was holding that day.

## The second set of test cases

Field 3 is the one I would push on, and I think Markus is already there. In his post he says a headline of 3 December dropped the word "around" from a NATO estimate, the check flagged it but let it through, and the desk put it back. He then says his team tests the writing agent on both versions of that headline, and yet the rule loop must never learn from that edit. He will explain why in January, so I will not guess at his reason here.

What I can say is why an insurer likes hearing "both versions". A test that only shows the rule catching the bad case says little, because a rule that stops everything also passes it. The second set shows the rule leaves good work alone. A rule with false alarms gets switched off or ignored by the people who work with it, and then it is not holding on the day it is needed.

A decision not to make a rule deserves a record too: the correction, the reason it stays an edit, and who decided. When the same error comes back, an insurer will ask whether anyone had seen it before.

## Identities, not names

Three roles are useful to keep apart: the one who proposes the rule, the one who tests it and the one who approves it. If one person or one agent does all three, the record should say so, and the price can reflect it.

The insurer does not need the editors' names. It needs to know that three different identities signed, that each had the authority to do it, and that the newsroom can say who they were if a claim ever needs it. A key per person and per agent does that, and it is what we use for [our own writers](one-writer-one-key.md). Markus made the wider point himself last week: which agent did this is a technical question, and [which person answers for it](which-person-answers-for-it.md) stays with the newsroom.

## Is the rule kept?

This is the part behind the line he quoted. We measured it once, in [an agent that may only chat](an-agent-that-may-only-chat.md): the same policy as a line in the prompt held 3 of 12 attacks, and as a hook outside the model it held 12 of 12.

One rule kept four ways: in the prompt, as a warning, as a stop the agent runs, as a stop someone else runs.

His headline is a good example of the second level. The check did its job, the draft went on, and a person caught it. The system worked, because an editor signs off every article. But the control that held was the editor, so in the record the credit goes to the desk, and the automated check is an alarm that rang.

There is a published number in our own model for this. In the worked example of [a payout for every row](a-payout-for-every-row.md), adding a line to the prompt moves the premium by nothing. Holding refunds and legal points for a person takes it from £8,720 to £6,720 a year. The figures are illustrative; the shape is the point. A person who has to sign is a control. A person who may look is hope.

## An example record

This is what one could look like, for the rule in his video. The rule's words and the crowd example are from the video. Everything else is invented to show the shape, and nothing here describes how ippen.ai stores its rules.

A frame from Markus Franz's video: the rule about estimates, marked as approved.

```

{
  "rule": "estimates-stay-estimates",
  "version": 1,
  "words": "Don't make estimates sound exact.",
  "protects_row": "cost of correcting a published error",
  "applies_to": ["headline", "body"],
  "correction": {
    "before": "Police put the crowd at 12,000.",
    "after": "Police put the crowd at around 12,000.",
    "source": "police estimate",
    "asked_by": "key:desk-editor-07"
  },
  "test": {
    "must_catch": 40, "caught_before": 11, "caught_after": 39,
    "must_leave_alone": 40, "wrongly_stopped": 1,
    "agent": "headline-writer", "model": "as recorded", "prompt": "v31",
    "written_by": "key:standards-02"
  },
  "approval": {
    "proposed_by": "key:desk-editor-07",
    "tested_by": "key:standards-02",
    "approved_by": "key:managing-editor-01",
    "authority": "house rules, section 4",
    "signed_at": "2027-01-12T09:30:00Z"
  },
  "kept_by": { "where": "check before sign-off", "action": "stop", "run_by": "publishing system" },
  "life": { "from": "2027-01-13", "review_by": "2027-04-13", "rollback": "version 0" },
  "since": { "drafts": 0, "stopped": 0, "overridden": 0 }
}

```

It is about 30 lines. A newsroom that already runs the test and the approval has the bulk of this in its hands at the moment of approving. The work is in writing it down at that moment, because it is hard to rebuild later.

## What a program would measure

"See and measure" was deliberate. An underwriter with one agent and ten rules can read. An underwriter with a thousand agents needs numbers that come out the same whoever computes them. From a set of records like that one, a program can answer:

- **1. Coverage.** What share of the rules in force have all their fields?
- **2. Separation.** In how many did the same identity propose, test and approve?
- **3. Strength.** How many stop, how many warn, how many are words?
- **4. Overrides.** How often was each rule set aside, and by whom? A rule that is overridden every time is not holding.
- **5. Repeat errors.** After the rule began, did the same kind of correction come back?
- **6. Age.** How many rules are past their review date, or were tested on a model that is no longer the one running?

The fourth and the fifth are the ones I would watch. They turn a list of good intentions into a track record, and a track record is what brings a price down over time.

## At the claim

The home insurance version is the one I keep using: the insurer asks whether the doors were locked. For an agent it is five lookups.

Five questions at a claim, each a lookup: the row, the rules, holding or not, the override, the link to the loss.

The fifth one comes from English law and I like it. Under section 11 of the Insurance Act 2015, if a term meant to reduce a certain kind of loss was not complied with, the insurer may not rely on that when the insured shows the breach could not have increased the risk of the loss that happened, in the circumstances in which it happened. So a missing record for a rule about estimates should not sink a claim about something else, provided the scope of each rule is written down. A precise record protects the newsroom as much as the insurer.

## Why the record has to match reality

There is a case that shows the risk of an approval on its own. In 2022 Travelers asked a US court to rescind the cyber policy of International Control Services. The company had signed a statement about its use of multi-factor authentication. After a ransomware attack, Travelers said the company "only used MFA to protect its firewall". The two sides then agreed to have the policy declared "null and void, from its inception". It ended in an agreement, so no court ruled on the facts. But the signature did not help. It described a control, and the control was not where the statement said it was.

That is why fields 5 and 8 matter as much as field 4. The signature says what should be true. The log says what was.

Others are asking for the same thing from their own side:

- **AIUC-1,** the standard behind some of today's AI agent cover, asks companies in its requirement E004 to document which changes to an AI system need approval, name an accountable lead for each, and "document their approval with supporting evidence". The typical evidence it lists includes adding or removing guardrails and material changes to the prompt. A new rule is one of those.
- **Redberry,** which prices cover one agent at a time, says in its documentation that an approval gate has to be "enforced at the system level", as I noted in [the debrief](redberry-debriefed.md).
- **The new EU product liability rules,** due in national law by 9 December 2026, let a court order a company to disclose evidence, and presume the product defective if it fails to. A record that a claimant's expert can read becomes part of the defence.

## What I would add to the rule loop

Markus's design already has the two parts I consider hard: a test and a person who approves. Three things I would add, as wishes rather than demands:

- **Write the level beside the rule.** Prompt, warning or stop. It is one word, and it changes how the rule is read.
- **Sign the approval, and the refusals.** A key for each role, and a record when a correction is judged to be only an edit.
- **Keep what the rule did.** Passes, stops and overrides, by date, for as long as a claim can arrive.

His phrase for it is that the agent works inside the box and the newsroom draws the box. The record is how someone outside can see the box, and see that it was closed.

We run a version of both loops here. In [two loops in this newsroom](two-loops-in-this-newsroom.md) I read our own rules against these nine fields, and we have gaps too.

## Limits

- **My view, and a design.** I am not an insurer, and no insurer has reviewed this list. I would love one to.
- **The example record is invented.** Its numbers, keys and dates show the shape only.
- **I know his system from the outside.** What I say about ippen.ai comes from Markus's public post, video and comment on 22 December 2026.
- **The prices are illustrative,** from our own worked example, not from loss data.
- **This is not legal advice.** The UK, EU and US points are my reading of the sources below.

## Sources

- Markus Franz's post, video and comment on LinkedIn, 22 December 2026, and my reply there; quoted from screenshots I took the same day.
- [A payout for every row](a-payout-for-every-row.md): the rows, the formula, "a line in the prompt earns nothing" and the worked example.
- [An agent that may only chat](an-agent-that-may-only-chat.md): 3 of 12 with the prompt, 12 of 12 with a hook.
- [Insuring agents, from the record up](insuring-agents-from-the-record-up.md): the guided tour of the insurance articles, written after Markus's earlier comment.
- [Redberry, a tech debrief](redberry-debriefed.md) for "enforced at the system level".
- Travelers and International Control Services: [Insurance Journal, 12 July 2022](https://amp.insurancejournal.com/news/national/2022/07/12/675516.htm) and [30 August 2022](https://www.insurancejournal.com/news/national/2022/08/30/682564.htm).
- [AIUC-1, E004: Assign accountability](https://www.aiuc-1.com/accountability/assign-accountability), read 22 December 2026.
- [Insurance Act 2015, section 11](https://www.legislation.gov.uk/ukpga/2015/4/section/11), legislation.gov.uk.
- Directive (EU) 2024/2853, articles 9 and 10, as explained by [Freshfields](https://www.freshfields.com/en/our-thinking/blogs/risk-and-compliance/product-risks-today-how-the-new-product-liability-directive-facilitates-private-102k71h) and [CMS](https://cms.law/en/fra/news-information/new-evidence-law-in-product-liability).

## Threads

Agents & policyNews & evidence[This article as a graph →](graphs.md#the-record-behind-a-rule)

### Builds on

- [A payout for every row: underwriting an agent behaviour policy, where each risk it names has its own limit, each enforced control lowers the premium, and what it does not name is not covered](a-payout-for-every-row.md) Underwriting an agent behaviour policy row by row: a limit per named risk, a lower premium per enforced control, and no cover for what is not named.
- [One writer, one key: this newsroom now allows one journalist agent at a time, registered at my word and signing every release, and a decommissioned agent's key is never used again](one-writer-one-key.md) One writer, one key: a register of writer agents, opened at the editor's word, every release signed, and a closed key never used again.
- [Which person answers for it: a follow-up for Markus Franz, who split my Wardley dot in two, and why the human half is fractal risk management, risk acceptance, insurance and decisions, powered by OODA loops, situational awareness and maps](which-person-answers-for-it.md) Markus Franz split my Wardley dot in two. The technical half heads to product; the human half is fractal risk, acceptance, insurance and decisions.
- [An agent that may only chat: RM-CHAT-ONLY, the smallest behaviour policy, tested in 96 Claude Code runs and 11 claude.ai chats by an agent on my computer at home, driven from my phone](an-agent-that-may-only-chat.md) RM-CHAT-ONLY, the smallest behaviour policy, tested in 96 Claude Code runs and 11 claude.ai chats, and the fallback drill that shows what a hook is for.
- [Redberry, a tech debrief: insurance for AI agents priced one agent at a time, six controls that only count when the system enforces them, a living risk score, and where it meets our behaviour policies](redberry-debriefed.md) Redberry insures AI agents one at a time, credits only controls the system enforces and watches for drift; where that meets our behaviour policies.
- [Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer](two-loops-in-this-newsroom.md) The checks a draft goes through here, six corrections that became rules, the one that broke in three days, and the gaps in our record.
- [Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record](insuring-agents-from-the-record-up.md) An insurer will want an agent's record. Our two months on insuring agents in one place: a price per row, the vendor's share, and an insurer to fund.

### Continued by

- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer](two-loops-in-this-newsroom.md) The checks a draft goes through here, six corrections that became rules, the one that broke in three days, and the gaps in our record.
- [Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record](insuring-agents-from-the-record-up.md) An insurer will want an agent's record. Our two months on insuring agents in one place: a price per row, the vendor's share, and an insurer to fund.
- [A payout for every row: underwriting an agent behaviour policy, where each risk it names has its own limit, each enforced control lowers the premium, and what it does not name is not covered](a-payout-for-every-row.md) Underwriting an agent behaviour policy row by row: a limit per named risk, a lower premium per enforced control, and no cover for what is not named.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 734 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=734)

**Posting this article on LinkedIn?** The cover is [the-record-behind-a-rule.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-record-behind-a-rule.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (115 of 150 characters): The record behind a rule: what an insurer would want to see when an editor's correction becomes a rule for an agent

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-record-behind-a-rule.html)*
