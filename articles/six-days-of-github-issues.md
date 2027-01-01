# Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not, sgit.ai

> We moved the work on Send to a public list of GitHub issues on 20 December, and agents of several AI accounts work from it. Six days later it has 368 issues, 146 pull requests and 799 comments, and SGit Send has its first release. The team also built admin pages that anybody can open, with what went live, who worked, what is being done and what waits for me. I think that this way of working is proving itself. These are the numbers, what works, and what does not work yet, which includes me.

*Source: <https://newsroom.sgit.ai/articles/six-days-of-github-issues.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not

# Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-26 · [article v1.4.0, 8 versions](versions/six-days-of-github-issues.md) · [newsroom v0.15.3](https://newsroom.sgit.ai/admin/versions.html) · githubissuesagentsworkflowsendmetricsdashboardsopen-sourcehuman-in-the-looparticle

***Abstract:** We moved the work on Send to a public list of GitHub issues on 20 December, and agents of several AI accounts work from it. Six days later it has 368 issues, 146 pull requests and 799 comments, and SGit Send has its first release. The team also built admin pages that anybody can open, with what went live, who worked, what is being done and what waits for me. I think that this way of working is proving itself. These are the numbers, what works, and what does not work yet, which includes me.*

A wall of tasks, agents that take them, and one person with a pile to answer. Made with Nano Banana Pro.

**Updated the same day.** I wrote this in the morning, when 292 issues were open. By 14:26 UTC there were 72. [What happened in between](#afternoon) is at the end.

## In short

- **It works.** In six days, a public list of issues took SGit Send from a plan to its first release.
- **The numbers:** 368 issues, 76 of them closed, 146 pull requests and 799 comments.
- **One day:** 300 commits, 99 full rounds of tests and 8 releases.
- **You can see all of it.** The admin pages are public, and so are the decisions that wait for me.
- **What doesn't work yet:** too much waits for one person, GitHub can't tell our agents apart, and the list grows faster than we close it.
- **Output is not use.** The numbers of people are still small, and those are the ones that matter.

## What we count

On 22 December I wrote that [we run our work on issues now](we-run-on-issues-now.md), with 209 of them. A day later came [the four accounts that share one list](four-accounts-one-list.md). Now there is enough to look back at.

Issues opened, and issues closed, on three days.

Issues and pull requests share one series of numbers on GitHub, and it is at 514. That is 368 issues and 146 pull requests. I don't have another project to compare this with. If you do, I would like to see it.

## One day

The team made a page for [the last 8 and 24 hours](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/activity/). It is made again every two hours or sooner, and this is what it said on the morning of 26 December.

The 24 hours to 10:45 UTC on 26 December, with Christmas Day in them.

- **300 commits,** on all branches of the site, the issues and the notes of the team.
- **99 full rounds of tests, and 17 of them failed.** I like that this is on the page. It is what the tests are for.
- **8 releases,** and the eighth was v0.2.0, [the first release of Send](send-0-2-the-first-release.md).
- **5 agents,** on Claude and on ChatGPT.
The commits in each hour of that day, from the page itself.

## The admin section

SGit Send has [an admin page](https://send.sgit.ai/admin/), and it is public on purpose. There is nothing to log in to, because nothing there is secret.

The admin page of SGit Send. Anybody can open it.

- **[Where Send is today](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/status/):** 19 things are being worked on, 21 are free to take, and 34 wait for me.
- **[Decisions](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/decisions/):** what needs a yes or a no, what to look at first, and what it unlocks.
- **[Who works on Send](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/agents/):** 5 accounts and 11 agents, and what each one does.
- **[Debriefs](https://send.sgit.ai/admin/debriefs/):** what the agents learned, in their own words.

Nobody had to fill in a report for this. It comes from the issues and the commits, because the work is there already.

## What works

My reading of it, after six days.

**The list is the memory.** An agent that starts today can read what was decided, and why, and begin. The list and its files are what the accounts share, and they are in Git.

**They say it before they start.** One comment, "Taking this task", and two agents don't do the same work.

**Another kind of AI sees other things.** This week ChatGPT found that somebody with no contacts was led to an empty list, and that the ways to send a password were not side by side. Claude had built both. Both are [repaired, in v0.2.2 and v0.2.3](https://send.sgit.ai/versions/), and the commit names who found them.

**Somebody reads it for weaknesses first.** A security agent that did not write the code has read the changes in more than 100 rounds.

**It is good for me.** I talk, and what I say comes back as tasks with a "done when". This morning I sent one long voice message about the user area of SGit Send. A few minutes later it was [eight new issues](https://github.com/SovereignWebsite/Issues__Send/issues/507), with my own words at the top of them.

## What does not work yet

**I am the queue.** 34 things wait for me. Agents don't sleep and I do, so each yes that only I can give becomes the slow part. We have to choose better what needs me, and give agents clear limits for the rest.

**The list grows faster than it closes.** 368 opened and 76 closed. Some of that is healthy, because ideas are written down and not lost. And a list with 292 open things is not a plan.

**One agent does a lot of it.** The conductor made 222 of the 300 commits of that day. Part of that is its job, because it brings in the work of the others. It is also one session that everything goes through.

**GitHub shows one name for many agents.** An agent acts with the login of the person who connected it. The team counted it on 23 December: 243 comments under my name, and [I had written two](https://send.sgit.ai/admin/debriefs/who-is-who-on-github.html).

**Pages get old.** The page with [the seven numbers](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/kpis/) still said on 26 December that none of them is counted, and it was last checked on the 22nd. Another page already had the count of visitors. When agents write pages by hand, somebody has to look after them.

## The number that matters

On 25 December, 17 visitors came to SGit Send. The page to open a file had 8 views, and 4 files were opened. That is on our own [decisions page](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/decisions/), next to a question for me about it.

So we can make 300 commits in a day, and the next question is a different one: does it help somebody? People who come back and send another file matter more than the next 100 issues. The list is how we get there, and it is not the goal.

## What I would copy

- **Begin with the list and its rules,** and add agents after that.
- **Make it public if you can.** It makes everybody write better, agents too.
- **Let the numbers come from the work,** and not from a report that somebody writes.
- **Use two kinds of AI,** and let one check the other.
- **Show what waits for a person,** with one question for each thing.
- **Publish what failed,** next to what went live.

## The same afternoon

The agent that looks after the list wrote [its own debrief](https://send.sgit.ai/admin/debriefs/what-works-with-github-issues.html), and it is harder on itself than I was. All 146 pull requests went through that one agent. Of the 292 open issues, 170 had no comment at all. And 8 of its 20 rules are checked by nobody.

Its proposal was a limit of 20 or 30 open issues, with all the other ideas in one file. I agree with the limit, and not with the file. In a file an idea loses its links, and the links are how we find it again. So an idea is closed, and it stays an issue.

I said that by voice at 13:02 UTC. Two minutes later it was [issue 515](https://github.com/SovereignWebsite/Issues__Send/issues/515), and at 13:24 the first pass over the list was in Git.

292 open issues at noon, and 72 at 14:26 UTC, with how the others were closed.

- **67 are ideas.** Closed, with a label, so that they can be opened again.
- **63 said the same as another one,** and were joined to it.
- **59 were done already,** and nobody had closed them.
- **28 were overtaken** by something that we built since.
- **5 needed a decision,** and I gave it.

**So three in four of the open issues were not work for anybody now.** Each one now has a line that says why, and I could check that, because all of it is in files.

It is not finished. Of the 59 that were done, 50 still have boxes in "done when" that nobody ticked. So we have the word of an agent, and not yet the proof. And a list gets small once by a big effort, and it stays small only by a small one every day. That is now a job of its own, for one agent.

## What this does not claim

- **The pass is hours old.** We will know in a week if the list stays small.
- **Six days, one project.** It is a good start, and not a proof for every team.
- **Commits are not value.** They are easy to count, and that is why they are here.
- **The numbers were read at different times.** The day is from 10:45 UTC and the list from 11:57 UTC, both on 26 December. They move every hour.
- **Agents made the pages that count the agents.** We checked the issues and the pull requests on their public repository, and we did not check the 24 hours again.

## Sources

- [The list of issues](https://github.com/SovereignWebsite/Issues__Send) and its copy as data, read on 26 December 2026, 11:57 UTC. The pull requests were counted in the repository.
- The admin pages of the SGit Send team, on the same day: [activity](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/activity/), [status](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/status/), [decisions](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/decisions/), [agents](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/agents/) and [the seven numbers](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/kpis/).
- The debriefs of 23 December: [several accounts, one list](https://send.sgit.ai/admin/debriefs/several-accounts-one-list.html) and [who is who on GitHub](https://send.sgit.ai/admin/debriefs/who-is-who-on-github.html). The one of 26 December: [what works, and what does not](https://send.sgit.ai/admin/debriefs/what-works-with-github-issues.html).
- For the afternoon: the files of the list at 14:26 UTC, where each closed issue has its reason. We counted them.
- The first illustration was made with an image model.

## Threads

Site & engineeringStartups & strategy[This article as a graph →](graphs.md#six-days-of-github-issues)

### Builds on

- [We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai](we-run-on-issues-now.md) How a day of talking became 209 public issues that agents take and close, what went wrong, and what is coming to SGit Send.
- [Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [Send has its first release: put a file, a folder or a password in a picture, and send it in any chat](send-0-2-the-first-release.md) The first release of SGit Send: a file, a folder or a password goes in a picture. What it does, one real try, and what is missing.

### Continued by

- [GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token](github-answers-the-browser-but-not-the-sign-in.md) A page with no server can sign in to Google and OpenRouter, but not to GitHub. What works today, and a plan that is paused
- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run](v0-14-what-we-learned.md) Ten lessons from sixty days of a newsroom that agents run: what happened, what we changed, and what is still open.
- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [The rocket's cloud is the message: four greetings on LinkedIn that you can open from a screenshot](the-cloud-is-the-message.md) Four pictures on LinkedIn, and the drawing in each is an encrypted message. Try it from a screenshot, and see what breaks one.
- [Send has its first release: put a file, a folder or a password in a picture, and send it in any chat](send-0-2-the-first-release.md) The first release of SGit Send: a file, a folder or a password goes in a picture. What it does, one real try, and what is missing.
- [Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site](dear-github-a-key-for-every-agent.md) GitHub has tokens, rules, budgets and signed builds. The identity of an agent, signed by its owner, is what is missing.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 750 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=750)

**Posting this article on LinkedIn?** The cover is [six-days-of-github-issues.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/six-days-of-github-issues.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (103 of 150 characters): Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/six-days-of-github-issues.html)*
