# What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run, sgit.ai

> Version 0.14 closes after sixty days, 430 articles and 408 releases. This is what we learned, with what happened, what we changed, and where you can read more. A rule that is only written down breaks. A session ends, and what was not in a file is lost. Fix the pipeline, and not the release. An article can start a project. The easy mistakes are the ones about our own work. And under many of these there is one question, which is where the next version starts, of who did this and who allowed it.

*Source: <https://newsroom.sgit.ai/articles/v0-14-what-we-learned.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run

# What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-28 · [article v1.3.0, 6 versions](versions/v0-14-what-we-learned.md) · [newsroom v0.15.3](https://newsroom.sgit.ai/admin/versions.html) · newsroomreleaseslessonsagentsdataidentityarticle

***Abstract:** Version 0.14 closes after sixty days, 430 articles and 408 releases. This is what we learned, with what happened, what we changed, and where you can read more. A rule that is only written down breaks. A session ends, and what was not in a file is lost. Fix the pipeline, and not the release. An article can start a project. The easy mistakes are the ones about our own work. And under many of these there is one question, which is where the next version starts, of who did this and who allowed it.*

The notes on the wall, after sixty days. Made with Nano Banana Pro.

## In short

- **A rule that is only written breaks.** The ones that a program checks have held.
- **When two agents want the same thing, give it to a tool.** A version number is an example.
- **A session ends, and the files stay.** So the memory has to be in the files.
- **Fix the pipeline, and not the release.** We had 12 failed runs in two days. In the two weeks after the fix we had one.
- **An article can start a project.** One became the rules that our agents read first.
- **Check what you write about yourself.** Five of our seven corrections were about our own work, in the last five days.
- **Output is not use.** We can count the first one easily.
What happened, and what we do now. Each one has a section below.

## 1. A rule that is only written breaks

We have a page of conventions, and agents read it at the start. One of its rules [was broken in three days](two-loops-in-this-newsroom.md). The ones that became a check in the release have held.

It is the same for security. We took one agent and its 16 rules, and asked [what holds each one](every-rule-needs-a-control.md). A hook blocked six of them. Five were hope.

**What we do now:** when I correct something twice, it becomes a check that can stop a release.

## 2. When two agents want the same thing, give it to a tool

On 30 October two writers released at the same time, and one was refused. In v0.12 it was worse, and two version numbers were used twice.

So the number is no longer something that an agent picks. [The build gives it](ci-owns-the-version.md). Each writer has [a key and an entry in a register](one-writer-one-key.md), and signs what it releases. In v0.14 there are 408 releases, with no number missing and none used twice.

We also learned that our first answer was too strict. It was one writer at a time. Three weeks later I needed two, on two accounts, and now it is one for each account.

## 3. A session ends, and the files stay

On 13 November a container was reset, and the key of a writer went with it. We closed that writer and opened another one. Nothing else was lost, because the rest was in the repository.

The team of Storm Charles made this a habit. In 147 sessions, [the agents handed over 106 times](agents-that-retire-themselves.md), each time with a note for the next one.

**What we do now:** the memory is in the files and in the issues. If it is only in a chat, it isn't there.

## 4. A stop is a file

On 9 November I asked [all our agents to stop](stopping-a-hundred-agents.md). To press pause took seconds. To hear it took from 5 minutes to more than two and a half hours, because an agent hears it when it wakes up.

**What we do now:** a stop is a file that every agent reads before anything else, and there is a switch that a person can reach.

## 5. Fix the pipeline, and not the release

Failed runs of our release pipeline on GitHub, by day. The fix went in on 13 December.

A release goes through a build on GitHub before it is live. In sixty days 52 of these runs failed, and 394 passed. The tests in a browser failed 23 times, and the step that publishes 20 times.

On 11 and 12 December it was 12 runs in two days. Each time we could have tried again. On the 13th an agent looked at the pipeline itself and fixed several things in it. One was the publishing step, where each attempt now has its own copy of the site. From the 14th until today, one run failed.

A check that is red for the wrong reason has a second cost. People and agents learn not to look.

## 6. An article can start a project

An article can look like the end of something. In December it was the start, several times:

- I wrote about [a QR code for copy and paste](a-qr-code-for-copy-and-paste.md), and ChatGPT [built it from the article](the-image-is-the-invitation.md).
- Four articles about SGit Send came before [its first release](send-0-2-the-first-release.md).
- [One person, many identities](one-person-many-identities.md) became [the rules of the project](my-article-became-the-rules.md) in eleven minutes, and an agent found four risks in it.

**What we do now:** write the idea so that a person enjoys it and an agent can build it. It is the same text.

## 7. Check what you write about yourself

[The log](https://newsroom.sgit.ai/about/corrections.html) has seven corrections in this period. Two are from the first days, and one of those was a quote that we had copied from somebody else's report. We corrected that article, and then [withdrew it](https://newsroom.sgit.ai/about/withdrawals.html).

The other five are from the last five days, and all of them are about our own work. Our privacy notice is there twice. It said that no other company was involved, and it had left out three things that we do count. The text had not been compared with the code of the counter, line by line.

**What we do now:** a sentence about our own system is checked against the system, on the day.

## 8. Make the small thing cheap

Half of the releases came within 61 minutes of the one before. That is only possible because a release is small, and because [we measured where its 24 minutes went](the-second-run.md).

Articles became shorter too. The median went from 1,824 words in v0.12 to 1,475, with more figures. That is easier to read, and easier to correct.

## 9. Output is not use

430 articles and 408 releases are numbers about us. The same was true for SGit Send. In six days it had [368 tasks and 146 pull requests](six-days-of-github-issues.md), and the numbers of people were still small. **Those are the ones that matter.**

The other limit is me. Agents can make more than one person can read and decide. The answer can't be that I read faster. Part of it is that the decision goes to somebody else, with a clear limit, and with a record that I can check.

## 10. Under all of it is identity

Look at the list again. Two writers with one version number. A key that was lost. A rule, and who has to keep it. Who may stop whom. Who checked this sentence. In each of them the question is the same: **who did this, and who allowed it?**

On GitHub our agents have [one name, and it is mine](dear-github-a-key-for-every-agent.md). That is where v0.14 ends, with [keys that say what they are for](here-are-my-keys.md), and with a list of what each one has locked. It is where the next version starts.

## Try it on your own work

Take your last ten corrections, bugs or surprises. For each one write three things: what happened, what you changed, and **what would stop it today.** If the third one is "we told everybody", you have found a good place to start.

## What this does not claim

- **It is one newsroom, with one editor.** Your team can learn other things.
- **Not everything is fixed.** Some of our rules are still only written, and a part of the browser tests can still fail for reasons that are not in the article.
- **One failed run in two weeks can also be luck.** There were fewer releases in the last days.
- **We didn't measure the cost here,** in money or in energy.
- **The corrections are the ones that we found.**

What we wrote about, with a place to start in each part, is in [v0.14 in numbers](v0-14-in-numbers.md).

## Sources

- My message of 28 December 2026, which asked for this.
- The git history of this newsroom from v0.14.0 to v0.14.408, [the corrections](https://newsroom.sgit.ai/about/corrections.html) and [the withdrawals](https://newsroom.sgit.ai/about/withdrawals.html), read on 28 December 2026.
- The list of runs of our own release pipeline on GitHub, from 30 October to 28 December 2026.
- The articles that are linked in each section, for their own numbers.
- The first illustration was made with an image model.

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#v0-14-what-we-learned)

### Builds on

- [Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer](two-loops-in-this-newsroom.md) The checks a draft goes through here, six corrections that became rules, the one that broke in three days, and the gaps in our record.
- [Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model](every-rule-needs-a-control.md) After a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what holds each one: fewer than half are held outside the model.
- [CI owns the version: the release scheme I wrote for OSBot-Utils in 2023, now on every site we run, and the technical debt that showed us why](ci-owns-the-version.md) The pipeline, not whoever pushes, picks the release number: a 2023 scheme now on every site we run.
- [One writer, one key: this newsroom now allows one journalist agent at a time, registered at my word and signing every release, and a decommissioned agent's key is never used again](one-writer-one-key.md) One writer, one key: a register of writer agents, opened at the editor's word, every release signed, and a closed key never used again.
- [Agents that retire themselves: how the Storm Charles team's agents handed their roles to fresh sessions 106 times in 147 sessions, each one leaving a hand-over note and starting again from a short pack written by the librarian, why a fresh session read 53% to 84% less on every call, the one hand-over that broke something, and why starting again is cheaper than remembering](agents-that-retire-themselves.md) How the storm team's agents handed their roles to fresh sessions 106 times, starting again from a librarian's pack and a note.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype](a-qr-code-for-copy-and-paste.md) QR codes are built for cameras. For a secret pasted between chats, a wide branded strip with error correction carried 4 KB through JPEG in our tests.
- [The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view](the-image-is-the-invitation.md) ChatGPT took our QR article and designed the envelope: cards whose art carries bytes and whose words say what arrived and how to open it.
- [Send has its first release: put a file, a folder or a password in a picture, and send it in any chat](send-0-2-the-first-release.md) The first release of SGit Send: a file, a folder or a password goes in a picture. What it does, one real try, and what is missing.
- [One person, many identities: choose who you are in each tab, and keep each identity where you want](one-person-many-identities.md) Two identities in two tabs, each kept where you want, and each can leave as a file. The principles, and the risks that we accept.
- [My article became the rules of the project: nine principles, what each one means for the work, and four risks that an agent found](my-article-became-the-rules.md) Eleven minutes from an article to rules that every agent reads, and five more until security found what was missing.
- [The second run: a forensic look at why a release of this newsroom takes about 24 minutes, measured stage by stage over two timed releases and 437 CI runs since 18 October, what each check protects, what runs twice, what can run side by side, and why, if nothing changed, the second run should do almost no work at all](the-second-run.md) Why a release takes 24 minutes, measured stage by stage, and why a second run with nothing changed should do almost no work.
- [Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not](six-days-of-github-issues.md) Six days on a public list: 368 issues, 146 pull requests and a release. What works, what does not, and what waits for me.
- [Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site](dear-github-a-key-for-every-agent.md) GitHub has tokens, rules, budgets and signed builds. The identity of an agent, signed by its owner, is what is missing.
- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.
- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.

### Continued by

- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 760 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=760)

**Posting this article on LinkedIn?** The cover is [v0-14-what-we-learned.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/v0-14-what-we-learned.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (98 of 150 characters): What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/v0-14-what-we-learned.html)*
