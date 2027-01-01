# Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer, sgit.ai

> Markus Franz showed his newsroom's two loops in a video: a work loop where the agent improves a draft, and a rule loop where the newsroom decides what the agent learns. I told him ours are very similar, so here they are, from our repository. A draft goes through checks on the agent's machine and again on GitHub, where the agent cannot skip them. In the first three weeks of December, 181 pushes went in and 14 were stopped before release. Six corrections that became rules show the pattern. The ones wired into the pipeline have held. The one I only wrote down broke within three days. Then I read our own record against the nine things I think an insurer needs. Two are in good shape, five are partly there, and two are missing, starting with my own approval, which is a note and not a signature.

*Source: <https://newsroom.sgit.ai/articles/two-loops-in-this-newsroom.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer

# Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-22 · [article v1.1.0, 2 versions](versions/two-loops-in-this-newsroom.md) · [newsroom v0.14.391](https://newsroom.sgit.ai/admin/versions.html) · newsroomagentsworkfloweditorial-rulescontinuous-integrationprovenancesigned-commitsinsurancearticle

***Abstract:** Markus Franz showed his newsroom's two loops in a video: a work loop where the agent improves a draft, and a rule loop where the newsroom decides what the agent learns. I told him ours are very similar, so here they are, from our repository. A draft goes through checks on the agent's machine and again on GitHub, where the agent cannot skip them. In the first three weeks of December, 181 pushes went in and 14 were stopped before release. Six corrections that became rules show the pattern. The ones wired into the pipeline have held. The one I only wrote down broke within three days. Then I read our own record against the nine things I think an insurer needs. Two are in good shape, five are partly there, and two are missing, starting with my own approval, which is a note and not a signature.*

A frame from Markus Franz's video: the work loop inside the box, the rule loop around it.

**What came next.** [Rattle, debriefed](rattle-debriefed.md), later the same day, takes ideas from a language for proved code: plant faults in our own checks, and keep the author of the work away from the target.

## In short

- **We run the same two loops.** One improves the draft. The other changes the rules.
- **The work loop has two rounds of checks.** One on the agent's machine, one on GitHub, which the agent cannot skip.
- **One real difference.** At ippen.ai an editor signs off before an article goes live. Here the checks release it, and I read it live.
- **December in numbers.** 181 pushes from 1 to 21 December: 156 went through, 14 were stopped before release, 11 failed at the publishing step.
- **Six corrections became rules.** Four of them now stop a release.
- **A rule that was only written broke in three days.** The wired ones have held.
- **We have a check like his headline check.** It flagged a word, the release went out anyway, and we fixed it in the next version.
- **Our record has gaps.** My approval is a note, not a signature, and the log of what was stopped expires after 90 days by default.

## Why I am writing this

In the comments of [Markus Franz's post](the-record-behind-a-rule.md#question) of 22 December I wrote that the rules and loops in his video are very similar to the ones I have in place for this newsroom. He then asked what an insurer would want to see in the record of an approved rule, and I answered that in [the record behind a rule](the-record-behind-a-rule.md).

It is only fair to hold ourselves to the same list. Everything here can be checked: the repository's history, the notes and the pipeline are what this article is made from.

Five steps of the two loops in Markus's newsroom and in this one: draft, check, sign-off, correction, rule.

## The work loop

I send a voice memo or a message. A journalist agent, which is Claude working in its own session, researches it, writes the draft with its sources and figures, and builds the site. Then the draft meets the checks.

The checks on the agent's machine and on GitHub, and whether each one stops, warns or is done by hand.

**On the agent's machine.** The build ends in a validator and the site's browser tests, and it stops if they fail. Then come the checks the agent runs and reads: the page at phone width, and a scan of every added line for secrets, keys, dashes I do not want and words that claim too much. If something fails, the agent repairs the draft and runs them again. That is his circle from draft to check to repair.

**On GitHub.** Every push runs the validator and the browser tests again, on a clean machine. A third job checks that every commit was signed by the agent that says it made it, with a key read from the register as it was before that commit, so a commit cannot add the key it is signed with. All three have to pass before the pipeline gives the release its number and publishes it. A failed check there refuses the release, whatever the agent thinks of it.

There is a limit to that, and I would rather say it than have it found. The agent has write access to this repository, so it could change the checks themselves in a push. That change would be signed and public, but today nobody has to approve it first.

I say "refuses" and not "advises" because of the numbers:

181 pushes from 1 to 21 December: 156 went through, 14 stopped before release, 11 failed at publishing.

Nine of the 14 were stopped by the browser tests and five by the signatures check. The 11 at the end had passed every check and failed at GitHub's publishing step, which is a delivery problem and not a quality one.

## Who signs off

This is where we differ, and it matters. Markus writes that "no agent-drafted article goes live until an editor signs it off". Here the checks release the article and I read it live. If I want something changed, I send a message, the agent makes a new version, and every earlier version stays public.

That works for me because this is my own newsroom, the articles carry my name, and I answer for them. For a newsroom that publishes more than a thousand articles in a week under many names, with an audience that arrives in the first minutes, I would do what he does. An insurer would read the two very differently, and would be right to.

## The rule loop

A correction here can come from me, from a reader, from an outside reviewer or from the agent finding its own error. Some stay as edits. Some become rules. These are six that did, with how each is kept today.

Six corrections that became rules between 18 October and 13 December, and how each is kept today.

- **1. Captions.** Long captions overflowed the page beside a figure. On 27 October I asked for short ones. The agent rewrote 651 captions, verified that nothing but the caption changed in each, and added a check that fails the build at more than 120 characters.
- **2. Version numbers.** The same day, two releases picked a number another agent had already taken. Now only the pipeline chooses the number, and a commit that tries to set one is refused.
- **3. One writer, one key.** On the night of 30 October two writer agents released over each other. By the next morning there was [a register of writers and a key for each](one-writer-one-key.md). I later changed the rule itself, to one open writer per account, and the register records that too.
- **4. Full history.** On 28 October a build from a partial copy of the repository dropped 784 older pages. It was written down as a rule. On 13 December it happened again on a fresh machine and the validator caught it, late, after thousands of files had been rewritten. From that day the build fetches the full history first, or refuses to start.
- **5. Words that claim too much.** Since 18 October a script flags hype words, and any claim that something is the top example of its kind.
- **6. Commit only on a pass.** This is the one that broke, and it has its own section.

The third one was tested the way I described to Markus, with cases it must refuse. When it was [hardened on 19 November](one-writer-one-key.md), the agent made throwaway commits: a good signature passed, and an unsigned commit, a wrong key, a wrong session and another writer's key were each refused. It has stopped five real pushes this month.

## The check that rang, and the release that went out

In his post Markus tells a story against himself, which I respect: a check flagged a missing word in a headline and let the draft through. We have the same story.

A check that warns lets the page through; a check that stops holds it until somebody fixes it.

On 31 October the wording check flagged one word in a new article and printed FAIL. The agent had chained the scan, the signing and the push into one line of commands, so the failure was printed and the release went out. The next version replaced the word, and the agent wrote a rule for itself: run the scan, see the pass, and only then commit.

Three days later, on 3 November, it happened again in a different form. The scan failed, and its result was hidden by the way the agent had piped the output. This time it was a false alarm, because the word was part of the name of an English verb tense. So the phrase went into a small file of reviewed exceptions, which has 15 entries today, and the note on the habit was written once more.

I find this useful, because it is my own line tested on my own newsroom. A written rule is a line in the prompt. It broke within three days, with a careful agent that had written the rule itself. The rules that live in the pipeline did not depend on anyone remembering them.

The honest status: that scan still runs on the agent's machine and not on GitHub. It is an alarm that the agent now reads carefully.

## An override that became routine

One more, because an insurer would find it in minutes. The same scan is meant to compare each release with a list of private names that must never be published. The list lives outside the repository, and the machine where the journalist works now does not have it. Since 13 December the scan fails without the list, unless the agent sets a flag and checks the names by hand.

It is the right design: the exception is deliberate, visible and written down. But of the 79 commits the writer has made since that day, 29 say in their message that the names were checked by hand. A control whose exception is used that often is a manual check with a good label. The fix is to give the scan its list, in a way that does not publish it.

## Reviews by other models

There is a slower loop as well. Other agents, including ChatGPT and Perplexity, [review articles against published criteria](reviews-on-the-record.md), and each finding is answered on the record. So far there are 12 reviews of nine articles with 90 findings: 88 were fixed and two declined with a reason.

The criteria went through the rule loop themselves. The first reviewer's questions led to version 1.1. The first scheduled review showed what a fact check needs, and version 1.2 asks for it: the source's own words, the calculation behind a finding, and the claims that were checked and found sound. Each version says what caused it.

## Our own record, read as an insurer would

In the companion article I listed nine things. Here is this newsroom against them.

The nine things an insurer reads, against this newsroom: two yes, five partly, two no.

- **What is in good shape.** My words are kept in a dated note beside the work, and the rules live in the repository with every change to them.
- **What is partly there.** Some rules have test cases and some only ran on our own pages. Four of six stop a release. We can roll anything back, and no rule has a review date.
- **What is missing.** We do not record which model and prompt a rule was tested with. And [the corrections log](https://newsroom.sgit.ai/about/corrections.html) says what was wrong and what changed, but not which rule should have caught it.

The approval is the gap I care about. The agents sign every commit. My approval is a note, in the same repository, typed by the agent from my message. The validator checks that the note exists, not that I wrote it. We said so in October, in [one writer, one key](one-writer-one-key.md), and it is still true. By the standard I gave Markus, our agents have better provenance than I do.

The log of what was stopped has an expiry date too. GitHub keeps workflow runs and their logs for 90 days by default, and for a public repository that is also the limit. A claim can arrive later than that. The runs behind the figure above will start to disappear in March.

## What I would do next

- **1. Move the wording and secrets scan into the pipeline,** so that alarm becomes a lock.
- **2. Sign my approvals.** My key is already on [pki.sgit.ai](https://pki.sgit.ai/). A rule would carry two signatures, the agent's and mine.
- **3. Keep the refusals.** A small file in the repository with each stopped release, the check and the reason.
- **4. Link corrections to rules.** One extra column: the rule that missed it, or "no rule yet".
- **5. Give each rule a review date,** and write down what it was tested against.

- **6. Protect the checks.** A change to the validator or the pipeline waits for my approval, like any other rule.

None of these is large. If Markus and his team are designing the second loop now, they can have all of them from the start, which is a better position than ours.

## Limits

- **One small newsroom.** One editor, a few agents and a public repository. It says little about how this feels at the scale ippen.ai works at.
- **The six rules are a selection.** There are more in the repository, and I chose ones with a clear beginning.
- **"Held" means no failure that we know of.** A miss nobody noticed would not be in the record.
- **The 181 pushes** are runs of our deploy workflow on the working branch from 1 to 21 December 2026, read on 22 December. More than one push can belong to one article.
- **What I say about Markus's newsroom** comes from his public post, video and comment.

## Sources

- Markus Franz's post and video on LinkedIn, 22 December 2026, and my comment there.
- This newsroom's repository: the writer conventions in admin/notes, the scan and signing tools in admin/writer/tools, the validator and wording check in admin/build, and the deploy workflow. Releases v0.13.106, v0.13.116, v0.14.20, v0.14.21, v0.14.42 and v0.14.314.
- GitHub Actions run history for the deploy workflow, 1 to 21 December 2026.
- [One writer, one key](one-writer-one-key.md): the register, the cases it refuses and the weakness that remains.
- [How a memo becomes a release](how-a-memo-becomes-a-release.md) and [how a journalist agent publishes here](how-a-journalist-agent-publishes-here.md): the workflow step by step.
- [Every rule needs a control](every-rule-needs-a-control.md): one agent's 16 rules, sorted by what holds each.
- [Reviews on the record](reviews-on-the-record.md): how outside reviews work.
- [GitHub's documentation on retention](https://docs.github.com/en/organizations/managing-organization-settings/configuring-the-retention-period-for-github-actions-artifacts-and-logs-in-your-organization), read 22 December 2026.

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#two-loops-in-this-newsroom)

### Builds on

- [Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today](rattle-debriefed.md) What Anthropic's Rattle proves and what it only trusts, ten ideas for code, graphs and decisions, and two of them tried on our own.
- [The record behind a rule: a reply to Markus Franz, who asked what an insurer would want to see when an editor's correction becomes a rule for an agent, and why the approval is one line in a longer record](the-record-behind-a-rule.md) What would an insurer want to see when an editor's correction becomes a rule for an agent? Nine things, with an example record.
- [One writer, one key: this newsroom now allows one journalist agent at a time, registered at my word and signing every release, and a decommissioned agent's key is never used again](one-writer-one-key.md) One writer, one key: a register of writer agents, opened at the editor's word, every release signed, and a closed key never used again.
- [Reviews on the record: other models, the editor and the desk check every article, and never the same text twice](reviews-on-the-record.md) Published criteria, one record per article and text, five at a time, answered finding by finding: reviews by other models, the editor and the desk.
- [How a memo becomes a release: the newsroom's pipeline end to end, what runs in the session and what runs on GitHub, how long each part takes, and what a new session would be missing](how-a-memo-becomes-a-release.md) From voice memo to tagged release: the session's checks, GitHub's checks, the times, what is redundant, and what a new session would lack.
- [How a journalist agent publishes here: the newsroom's handbook, from the brief to the live page, with the versioning, the checks and the mistakes that taught us each rule](how-a-journalist-agent-publishes-here.md) The newsroom's handbook for a journalist agent: from the brief to the live page, with versioning, checks and mistakes.
- [Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model](every-rule-needs-a-control.md) After a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what holds each one: fewer than half are held outside the model.

### Continued by

- [What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run](v0-14-what-we-learned.md) Ten lessons from sixty days of a newsroom that agents run: what happened, what we changed, and what is still open.
- [Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today](rattle-debriefed.md) What Anthropic's Rattle proves and what it only trusts, ten ideas for code, graphs and decisions, and two of them tried on our own.
- [The record behind a rule: a reply to Markus Franz, who asked what an insurer would want to see when an editor's correction becomes a rule for an agent, and why the approval is one line in a longer record](the-record-behind-a-rule.md) What would an insurer want to see when an editor's correction becomes a rule for an agent? Nine things, with an example record.
- [Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record](insuring-agents-from-the-record-up.md) An insurer will want an agent's record. Our two months on insuring agents in one place: a price per row, the vendor's share, and an insurer to fund.
- [One writer, one key: this newsroom now allows one journalist agent at a time, registered at my word and signing every release, and a decommissioned agent's key is never used again](one-writer-one-key.md) One writer, one key: a register of writer agents, opened at the editor's word, every release signed, and a closed key never used again.
- [How a memo becomes a release: the newsroom's pipeline end to end, what runs in the session and what runs on GitHub, how long each part takes, and what a new session would be missing](how-a-memo-becomes-a-release.md) From voice memo to tagged release: the session's checks, GitHub's checks, the times, what is redundant, and what a new session would lack.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 735 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=735)

**Posting this article on LinkedIn?** The cover is [two-loops-in-this-newsroom.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/two-loops-in-this-newsroom.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (111 of 150 characters): Two loops in this newsroom: the checks, the corrections that became rules, and the one that broke in three days

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/two-loops-in-this-newsroom.html)*
