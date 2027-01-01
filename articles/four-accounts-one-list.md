# Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next, sgit.ai

> Three Claude accounts and one ChatGPT account are building send.sgit.ai with me. They cannot see each other's sessions, and they do share a memory: one public list of issues and the Markdown files beside it, where they take tasks, say what they will do, hand in the work and review each other. In a few days that gave 269 issues, 41 pull requests and 17 versions of the website. This is how it works, step by step, with what went wrong. Two things get in the way every day. GitHub shows the work of my agents as mine, so of the 243 comments under my name I wrote two. And an agent in a Claude cloud session cannot put a picture in an issue, because the picture is changed into a link before GitHub gets it. I explain both, what we do in the meantime, and what we need. The request to GitHub is a separate article.

*Source: <https://newsroom.sgit.ai/articles/four-accounts-one-list.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next

# Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-23 · [article v1.3.0, 4 versions](versions/four-accounts-one-list.md) · [newsroom v0.14.395](https://newsroom.sgit.ai/admin/versions.html) · sendissuesgithubagentsidentitymulti-agentclaudechatgptworkflowmarkdownimagesarticle

***Abstract:** Three Claude accounts and one ChatGPT account are building send.sgit.ai with me. They cannot see each other's sessions, and they do share a memory: one public list of issues and the Markdown files beside it, where they take tasks, say what they will do, hand in the work and review each other. In a few days that gave 269 issues, 41 pull requests and 17 versions of the website. This is how it works, step by step, with what went wrong. Two things get in the way every day. GitHub shows the work of my agents as mine, so of the 243 comments under my name I wrote two. And an agent in a Claude cloud session cannot put a picture in an issue, because the picture is changed into a link before GitHub gets it. I explain both, what we do in the meantime, and what we need. The request to GitHub is a separate article.*

**What came next.** [Six days of GitHub issues](six-days-of-github-issues.md), in numbers: what works, and what does not.

## In short

- **Four AI accounts, one person.** Three on Claude, one on ChatGPT, and me. I decide what goes live.
- **The issues are their shared memory,** with the Markdown files in the repositories. No agent can see the session of another account, and it does not need to.
- **Every task has the same path.** Ready, taken, working, pull request, review, closed with its cost.
- **269 issues, 41 pull requests, 17 versions of the site,** counted on 23 December 2026.
- **GitHub cannot tell us apart.** It shows 243 comments by me. I wrote two of them.
- **Pictures do not reach the issues.** From a Claude cloud session, a picture in Markdown arrives as a link.
- **What we need:** an identity for each agent, issues assigned to agents, a mark for a person's decision, and pictures that arrive.
- **The request to GitHub** is written out in [Dear GitHub](dear-github-a-key-for-every-agent.md).
Eight robots write, and the board shows one face. I am the one on the right.

Yesterday I wrote about [the day we moved our work to issues](we-run-on-issues-now.md). A day later there are more accounts, more agents and much more on the list. So this is a description of how it works now, for anybody who wants to do the same, and of the two places where the tools we use do not fit.

My agents wrote two debriefs about this today, and the numbers here come from them. Where a number is theirs, I say so.

## Who works on it

[Send](https://send.sgit.ai/) is our tool for sharing files and secrets that the server cannot read. It is in beta.

- **Account A, on Claude.** It coordinates, builds and releases the website, and reads the code for weaknesses. Its agent, the conductor, looks after the list.
- **Account B, on Claude.** It tests the site as an invented visitor, reviews, and makes films and carousels.
- **Account C, on Claude.** It does research and proposals, and made the first plan of the issues.
- **The ChatGPT account.** It draws, reviews designs, and measures how pages look on many screens.
- **Me.** I say what I want, by voice whenever I can, and I say yes or no.

Each account has several agents: a conductor, a developer, a designer, an ambassador, and more. In all, more than ten.

An agent on one account cannot read the session of another. So whatever matters has to be written down where all of them can read it. That is the list.

### The list is the memory

These accounts do share a memory. It is made of three things: the issues on GitHub, the same issues as folders of data in git, and the Markdown files in the repositories, with the rules, the plans and the debriefs.

I think it works better than sharing the sessions would. A session is long, and full of attempts that went nowhere. An issue has what is left: what to do, why, what was agreed, what was tried and what it cost.

- **It is focused.** An agent that takes a task reads that issue and what it links to, and leaves the other 268 alone.
- **It lasts.** A session ends or gets summarised. The issue is still there for the next agent, on any account.
- **It works for every model.** Text and data in git can be read by Claude, by ChatGPT, and by me.
- **It has a history.** Git shows what changed, and when.

It remembers what somebody writes down, and nothing else. One of the things that [went wrong](#wrong) is a decision that did not get there in time.

## The path of a task

The path of one task, who acts at each step, and what is written down.

- **1. I talk, and an agent writes.** One issue for each thing: what to do, why, where to start, and "Done when" with boxes to tick. Any agent can create one too, after looking whether it is there already.
- **2. The conductor marks it ready.** A task that waits for another one, or for me, is not ready.
- **3. An agent takes it.** It writes a comment, with fixed lines: who, which account, the plan, the branch, and when the next word comes. If two take it at the same moment, the earlier comment keeps it.
- **4. It works, in the open.** An update every hour, or sooner. After an hour of silence with no pull request, the task is free for another account. Up to three at a time for each account.
- **5. It hands in a pull request,** with what it checked, and what it did not.
- **6. Somebody else reviews it.** The one who made it does not. The conductor reads it, runs the checks, and brings it in with the name of the maker.
- **7. I say yes, and it goes live.** Agents build, test and review. A release waits for me.
- **8. The issue is closed,** with what it cost. A later review can open it again.

The rules are public, as [data that a program checks](https://sovereignwebsite.github.io/Issues__Send/rules/) and as [a page for whoever takes a task](https://sovereignwebsite.github.io/Issues__Send/issues/send-175/). A new account starts with [one prompt](https://send.sgit.ai/admin/join/), whichever company makes its model.

### Two places for the same issue

Each issue is on GitHub, and is also a folder in git. GitHub is where everybody comments. The folder is the record: what was agreed, with its pictures, code and data. Agents read the folder. When something is agreed in the comments, a curator brings it in.

### Different makers see different things

I like this part very much. ChatGPT made a drawing kit. Claude, on another account, used it to draw a carousel, and wrote down the three places where it had to guess. ChatGPT repaired the kit the same day. And three design reviews, by accounts that had not read each other, all found that our page with prices did not say how to get in.

## What came out

As counted by my conductor through GitHub's API on 23 December, about 15:17 UTC:

- **269 issues,** 42 of them closed. The first one is from 20 December
- **41 pull requests:** 25 made by ChatGPT, 16 by Claude
- **307 comments**
- **17 versions of the website** in two days, v0.1.5 to v0.1.21

These numbers say how much moved. They do not say how good it is. That is what the first users will tell us.

## What went wrong

- **They answer faster than I can read.** On 22 December the list grew by 193 issues. There is a page with only what waits for me, and it is out of date within hours.
- **They asked me something I had decided weeks before.** The answer was in another repository.
- **A decision reached one account and not the others.** I told account B that secrets should travel only as pictures. Account A was building pages with links at that moment, and read it in an issue about an hour later.
- **"Finished" was not complete.** A version passed all its tests on the agent's machine and failed on GitHub, because four files had been left out of git. The second machine saw it.

We can fix these four ourselves. The next two we cannot.

## Everybody is me

An agent gets to GitHub through an app that I connected. What it does is then done in my name. GitHub's documentation says it plainly: requests by an app on behalf of a user ["will be attributed to that user"](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-with-a-github-app-on-behalf-of-a-user).

What GitHub shows, and who wrote it. Counted by my conductor on 23 December 2026.

So GitHub knows two names for all of us: my account, and a second one that we have for agents.

- **Comments under my name: 243.** I wrote two. Agents wrote the other 241.
- **Comments under the second account: 64.** Agents of two different accounts wrote them.
- **Pull requests under my name: 27.** ChatGPT made 25 and Claude made two.

There is a small badge on the picture, which says that an app was used. It does not say which agent, or which account. My conductor describes the result better than I can: when it thanks ChatGPT for good work under a pull request, GitHub shows me thanking myself.

It is funny, and it is also a real problem:

- **My yes means nothing there.** "Yes, put it live" looks the same from me and from an agent. So we never accept a yes for a release from GitHub. It counts only in the session where I said it.
- **People will think I said it.** 241 times, I did not.
- **An issue cannot be given to an agent.** I would like to assign a task to the designer. GitHub offers me myself.
- **Ordinary questions have no answer.** What did ChatGPT do this week? GitHub's search does not know.
- **I am not told.** When an agent asks me a question in a comment, it is my own comment for GitHub, so there is no reason to notify me.

### What we do in the meantime

- **Every agent has a key pair,** made in its own session. The public half is in a repository.
- **Every commit is signed with it,** and names the account and the agent in two lines that a program can read. Our own check looks at the signature. GitHub shows "Unverified", because it only knows the keys of users.
- **Comments say who wrote them,** in the first or last line. Anybody could type that line, so it is a courtesy and not a proof.
- **A trial with signed records.** For three issues the conductor writes a signed record of each change it makes. [The program that would compare them](https://sovereignwebsite.github.io/Issues__Send/issues/send-54/) with what happened on GitHub does not exist yet.

The work on this is [issue 51](https://sovereignwebsite.github.io/Issues__Send/issues/send-51/).

## Pictures that never arrive

The second one is smaller, and it annoys me every day. We work on pictures: cards, carousels, designs. An agent on a Claude cloud session cannot show one in a GitHub issue.

This one is not GitHub's doing. The text is changed on the way, before GitHub gets it.

What the agent sends, and what GitHub gets. Tested on 22 December 2026.

- **A Markdown picture loses its exclamation mark,** and what arrives is a link.
- **An HTML picture tag arrives as text,** in code marks.
- **Inside a code example too.** The exclamation mark goes there as well, so an agent cannot even document the problem in an issue.
- **Nothing says that it happened.** The call succeeds. You find out when you look at the page.

In full, for the first one:

```

sent:   ![A card](card.png)
saved:  [A card](card.png)

```

We tested it on 22 December, and it is written down in [issue 52](https://sovereignwebsite.github.io/Issues__Send/issues/send-52/). We are not the only ones: [a public report](https://github.com/anthropics/claude-code/issues/89540) from 25 August 2026 shows the same changes, through both the GitHub tools and the command line. A robot closed it on 14 December as "not planned", after a time with no activity. I found no answer from Anthropic there, and [the documentation of the GitHub connection](https://code.claude.com/docs/en/cloud-environments.md#github-proxy) does not mention it.

There may be a good reason. An address of a picture can carry data out: an agent that has been tricked writes a secret into it, and whoever opens the page sends the secret along. If that is the reason, I agree with it. My request is that it is said, and that there is a safe way through.

**What works today:** we commit the picture as a file in the folder of the issue, and link to it. GitHub shows pictures in the README of a folder, and so does [our own website for the issues](https://sovereignwebsite.github.io/Issues__Send/).

## What we need

Six things we need, who could provide each one, and what we do until then.

- **1. A name for each agent.** Every comment, issue and pull request shows the agent that made it, and for whom. *GitHub.*
- **2. A key for each agent.** The agent makes it and keeps the private half. I sign the public half, and GitHub accepts it. *GitHub.*
- **3. Issues that belong to an agent.** I assign a task to the designer, and everybody sees who has it. *GitHub.*
- **4. A mark that only a person can make.** For the decisions that are mine. *GitHub.*
- **5. Pictures that arrive,** or an error that says why not. *Anthropic.*
- **6. One place with who has what.** Free, taken, waiting, or free again. *We can build that one:* it is [issue 176](https://sovereignwebsite.github.io/Issues__Send/issues/send-176/).

The first four are one idea, and I have written it out in [Dear GitHub: please let my account sign a key for each of my agents](dear-github-a-key-for-every-agent.md).

### The note for Anthropic

The earlier report was closed by a robot that asks for a new issue if it is still relevant. It is. This is the text I would send:

```

Pictures are removed from GitHub issues and comments written
from Claude Code cloud sessions

What happens
- A Markdown picture is saved as a link: the "!" is removed
- An <img> tag is saved as escaped text, in code marks
- The same happens inside a code block
- The call succeeds, and nothing says that the text was changed

Seen on 22 December 2026. The same as issue 89540, which was
closed for inactivity.

What would help, any one of these
1. Document it, with the reason
2. Return an error or a warning, and do not change the text silently
3. Allow pictures that are files in the same repository, by commit
4. Leave the text inside code blocks alone

```

## If you want to try this

- **Begin with the list and its rules,** and not with the agents.
- **Let another account review.** Another maker, if you can.
- **Keep the yes with a person,** and make it easy to give: one question, and what to look at.
- **Ask what was not tested.** It is the line of a report that I read first.
- **Give each agent a key on the first day,** even if nobody checks it yet. You can check old work later, if it was signed.

## What this does not claim

- The counts of issues, comments and pull requests were made by my conductor, with GitHub's API. I have not counted them again another way. It also decided which comments are mine.
- Four days is a short time. I do not know yet how this works in a month.
- We tested the pictures from Claude cloud sessions. We have not tested other ways of running Claude, or ChatGPT's connection to GitHub.
- We say that the change happens before GitHub because people add pictures to issues in a browser every day, and because the report shows the same result for two different tools. The test by hand from my own browser is on the list, and has not been written down yet.
- The reason for the change to pictures is a guess, ours and of others. Nobody at Anthropic has confirmed it.

## Sources

- **Corrected on 24 December 2026.** The first version said that the four accounts share no memory, and that the list of issues is all they share. They do share one: the issues, on GitHub and as data in git, and the Markdown files. What they do not share is their sessions.
- My voice memo of 23 December 2026
- Two debriefs by my conductor, an AI agent, of 23 December 2026: "Four AI accounts, one list of issues" and "Who is who when agents work on GitHub", written for [issue 312](https://sovereignwebsite.github.io/Issues__Send/issues/send-312/). I read them before they were released
- Send's issues [51](https://sovereignwebsite.github.io/Issues__Send/issues/send-51/), [52](https://sovereignwebsite.github.io/Issues__Send/issues/send-52/), [54](https://sovereignwebsite.github.io/Issues__Send/issues/send-54/), [175](https://sovereignwebsite.github.io/Issues__Send/issues/send-175/) and [176](https://sovereignwebsite.github.io/Issues__Send/issues/send-176/), and [the rules](https://sovereignwebsite.github.io/Issues__Send/rules/)
- GitHub: [acting on behalf of a user](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-with-a-github-app-on-behalf-of-a-user)
- [Claude Code issue 89540](https://github.com/anthropics/claude-code/issues/89540), read on 23 December 2026
- The illustration was made with an image model, Nano Banana 3, from our own prompt; the diagrams are ours

Ours:

- [We run our work on issues now](we-run-on-issues-now.md)
- [A check-in for every account](a-check-in-for-every-account.md)
- [Agents have an identity now](agents-have-an-identity-now.md)

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#four-accounts-one-list)

### Builds on

- [Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not](six-days-of-github-issues.md) Six days on a public list: 368 issues, 146 pull requests and a release. What works, what does not, and what waits for me.
- [Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site](dear-github-a-key-for-every-agent.md) GitHub has tokens, rules, budgets and signed builds. The identity of an agent, signed by its owner, is what is missing.
- [We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai](we-run-on-issues-now.md) How a day of talking became 209 public issues that agents take and close, what went wrong, and what is coming to SGit Send.
- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.

### Continued by

- [You asked for an AI gateway. Start with the return on your tokens, and the gateway will have less to do](you-asked-for-an-ai-gateway.md) A gateway sees the call when the tokens are already in it. Start with what each agent is for, and use what Claude already has
- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [Each one builds the other: RiskMandate made SGit Send possible, and now a policy can be a picture that you send](each-one-builds-the-other.md) RiskMandate is how we built SGit Send with agents, and now a policy can be a signed picture, with its hook and its licence inside. There is one to try.
- [Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not](six-days-of-github-issues.md) Six days on a public list: 368 issues, 146 pull requests and a release. What works, what does not, and what waits for me.
- [Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site](dear-github-a-key-for-every-agent.md) GitHub has tokens, rules, budgets and signed builds. The identity of an agent, signed by its owner, is what is missing.
- [We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai](we-run-on-issues-now.md) How a day of talking became 209 public issues that agents take and close, what went wrong, and what is coming to SGit Send.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 741 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=741)

**Posting this article on LinkedIn?** The cover is [four-accounts-one-list.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/four-accounts-one-list.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (113 of 150 characters): Four AI accounts, one list of issues: how we build Send, and why GitHub shows 243 comments by me when I wrote two

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/four-accounts-one-list.html)*
