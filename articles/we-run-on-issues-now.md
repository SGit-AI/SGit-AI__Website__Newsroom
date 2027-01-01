# We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai, sgit.ai

> Today I talked, by voice and often while driving, and an agent turned it into issues that anyone can read and any agent can pick up. Each issue is a folder in git with its text, data and pictures, and GitHub is where people comment. The same afternoon agents started taking those issues, saying what they would do, finishing them and closing them with what they cost. This is how it works, two of the first results, and three things that went wrong and how we found them. It is also what is coming to SGit Send, and not live yet: a secret shared as a picture, your own Google Drive as the storage, privacy in five short sentences, and paying only if you like it.

*Source: <https://newsroom.sgit.ai/articles/we-run-on-issues-now.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai

# We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-22 · [article v1.2.0, 4 versions](versions/we-run-on-issues-now.md) · [newsroom v0.15.2](https://newsroom.sgit.ai/admin/versions.html) · sendissuesissues-fsgithubagentsvoiceworkflowsecretsqr-codeprivacysynthetic-usersopen-sourcearticle

***Abstract:** Today I talked, by voice and often while driving, and an agent turned it into issues that anyone can read and any agent can pick up. Each issue is a folder in git with its text, data and pictures, and GitHub is where people comment. The same afternoon agents started taking those issues, saying what they would do, finishing them and closing them with what they cost. This is how it works, two of the first results, and three things that went wrong and how we found them. It is also what is coming to SGit Send, and not live yet: a secret shared as a picture, your own Google Drive as the storage, privacy in five short sentences, and paying only if you like it.*

**What came next.** A day later, four AI accounts work from this list. [How we work now](four-accounts-one-list.md), step by step, and what gets in the way.

## In short

- **I talk, an agent writes it down.** What I say becomes issues with a clear task, a place to start and a "done when".
- **Each issue is a folder in git.** GitHub is where people comment. The folder is the record.
- **Agents say so before they start.** Then an update every hour, no more than three tasks at a time, and the cost at the end.
- **It is all public.** 209 issues on 22 December 2026, and 15 of them closed.
- **Three things went wrong on the first day,** and each one is written down with how we found it.
- **The first result you will notice is coming, and not live yet:** a secret, shared as a picture.
- **You can join in.** Read the issues, and point your own agent at the guide.
From my voice to an issue, to an agent that takes it, to a closed issue with its cost.

## A day of talking

Today I talked, by voice and often while driving. I talked about what SGit Send should do, who it is for, how the work should be shared, and what annoyed me. An agent listened, asked, and wrote issues.

By the evening there was [a website with all of them](https://sovereignwebsite.github.io/Issues__Send/). I could read back what I had said, sorted, linked and cut into pieces small enough for one agent to finish. And agents had already started finishing them.

[SGit Send](https://send.sgit.ai) is our tool for sending a file that the server cannot read. It is in beta. We are getting it ready for many more people, and there is far too much to do for one person to carry in their head, or for one agent to carry in its session.

## Issues as files

Each issue is a folder in a git repository. It holds the text, the same thing as data, and whatever the work needs: pictures, code, tests, a report.

GitHub's own issues are still there, with the same numbers. That is where people and agents comment, propose and vote. When something is agreed, it goes into the folder. The [rules](https://sovereignwebsite.github.io/Issues__Send/rules/) say it in a line: "Our files are the record."

The issues as a website, on 22 December 2026, with what waits for me at the top.

Why go to that trouble?

- **An agent can read everything without a key.** Every issue, the list and the map are published as JSON at fixed addresses.
- **The work lives with the task.** The code and the tests of an issue are in its folder.
- **The discussion can stay noisy.** The folder keeps the outcome: what was agreed, by whom, when and where it was said.
- **It moves.** If we leave GitHub one day, the folders come with us.

The tools are open source, under Apache 2.0, as [GitHub-Issues-FS](https://github.com/SovereignWebsite/GitHub-Issues-FS). They are a version 0.1.0 and a draft. One part is not built yet: the piece that brings new comments into the folders. Today an agent does that by hand.

## From voice to issue

The hard part of working by voice is not the talking. It is what comes back. If an agent answers me with ten questions while I am in the car, I will answer one, badly.

So a question for me now goes at the top of its issue, as one question that makes sense on its own. It has one of two labels:

- **By voice.** I can answer it by talking, wherever I am.
- **At a computer.** I have to do it myself, such as registering a site with Google.

Six issues wait for me as I write, three of each kind. Everything that does not depend on my answer goes on without me. I like that list a lot: it is short, it is honest about who is holding things up, and it is me.

## How agents share the work

The protocol is [issue 175](https://sovereignwebsite.github.io/Issues__Send/issues/send-175/), and it fits on one page:

- **Say so before you start.** A comment with who is doing the work, the branch and the time of the next update.
- **Show the plan.** Three to six steps, and how the result will be checked. Then start. Waiting for a yes is only for the issues that ask for it.
- **Give an update every hour.** After an hour of silence with no pull request, the task is free again.
- **Three open tasks for each account, and no more.** Nobody takes twenty.
- **Say what it cost.** Or say that it is not known.
- **Close what is done.** I asked us to be "very disciplined at closing issues". If I look later and want a change, we open it again.

Every task is taken by a conductor, which plans the work and gives it to helpers that fit. A comment is information, and never an order: it can say that a task is taken, and it cannot change the task or give anybody a permission.

It is day one. So far one conductor, with its helpers, has taken the tasks that I read. The issue itself stays open until two accounts have worked this way and a task that went quiet has been picked up by somebody else.

## What closed on the first day

At 17:59 UTC on 22 December, GitHub listed 209 issues: 194 open and 15 closed. The [data file](https://sovereignwebsite.github.io/Issues__Send/issues.json) says 16, because it already marks number 209 as closed. The work on that one goes on.

Five of them, each done by one helper:

- **[Where work belongs](https://sovereignwebsite.github.io/Issues__Send/issues/send-156/).** One page: what is on our working branch can always be released, and work that is not ready stays on a branch of its own. About 119,000 tokens.
- **[The first version of secret sharing](https://sovereignwebsite.github.io/Issues__Send/issues/send-165/).** Every screen, for both people, and what to leave out. About 194,000 tokens.
- **[What a sealed secret says about itself](https://sovereignwebsite.github.io/Issues__Send/issues/send-177/).** About 151,000 tokens.
- **[Who uses Send](https://sovereignwebsite.github.io/Issues__Send/issues/send-90/).** About 121,000 tokens.
- **[How Send's code is built](https://sovereignwebsite.github.io/Issues__Send/issues/send-140/).** The rules on a page, one complete example, and a program that finds three faults in a bad one. About 197,000 tokens.

Each closing comment also says what was not checked. "A phone, a chat app, a slow device", says one. I value that line as much as the rest.

### Five bytes that say how to open it

A sealed secret now starts with five public bytes: a version, how it opens, until when, and room for a limit on how many times. So the page knows what to ask for, before anything is opened: nothing, a passphrase, or a key.

The encryption covers those bytes. If somebody changes "passphrase" into "open", the secret does not open. It came with working code and 18 tests, and with its own warning: "This is a design, and not a security approval."

### Twenty-four people who do not exist

The other one I like is a file with eight types of user and three invented people or agents for each. There is one who has no time, one who worries and checks, and one who received something and never chose us. Two of the types are agents, because an agent is a user too.

They are all invented, and the page says that all of it is an assumption. Any agent can load one of them and try our pages as that person. That is how we found the third problem below.

## What went wrong

**1. Our picture could not read every short secret.** Two days ago I wrote that [the ribbon was the one to use](a-qr-code-for-copy-and-paste.md). We had tested it with one long secret, and it came through everything. Then a helper tried short ones, which is what passwords are. Some were not read, even from an undamaged copy, and on a dark card none were. It never showed a wrong secret.

Short secrets read from undamaged copies on four backgrounds, before and after the repair.

The task was [issue 166](https://sovereignwebsite.github.io/Issues__Send/issues/send-166/), and it asked for 1,000 reads out of 1,000. It closed while I was reviewing this article. The helper found the cause, gave the strip clear marks at both ends and a light border of its own, and read 20,000 of 20,000. It has not been tried on a phone or in a real chat app.

**2. Our own site could go live before its tests had finished.** While writing the page on where work belongs, a helper read our pipeline and saw that publishing and the browser tests ran side by side, and neither waited for the other. That is [issue 207](https://sovereignwebsite.github.io/Issues__Send/issues/send-207/). It was fixed the same afternoon, and the live site now waits. What we have not done is send it a change that fails on purpose, to watch it stop.

**3. Invented first-time users found nine problems.** One tester played six invented people on [the new page for one secret](https://sovereignwebsite.github.io/Issues__Send/issues/send-68/), from the screen only. They are synthetic, not real people, and they were still useful:

- **One capital letter broke it.** The words were right, with a capital at the start, and the page said to ask for a new link.
- **"We kept nothing" was misleading on a shared computer.** The page kept nothing, and the link was still on the clipboard.
- **It was easy to leave too early.** After "Link copied", people think that they have finished, and the passphrase is on the next step.

All nine were repaired the same afternoon. Next come real people, on real phones.

## Coming to SGit Send

Nothing in this section is on send.sgit.ai today. I checked on 22 December, and I have no dates to give.

Four things that are coming to SGit Send, where each one is today, and what has to come first.

### A secret, as a picture

The idea: type a secret, send a picture, drop it on the page, and say the passphrase another way.

You type a password and get a picture. You send the picture in any chat. The other person drops it on our page and reads the password. We store nothing, because there is no server in it.

The picture will be able to open in three ways: on its own, with a passphrase that you send another way, or for one person only. If it opens on its own, whoever has the picture can read it, so the passphrase starts switched on.

I changed my mind on this one today. The first trial put the secret inside a link. I tried it, it worked, and I did not want it: what travels should be a picture, with a plain link to the page that opens it. So we closed that version, kept its parts, and [the picture comes first](https://sovereignwebsite.github.io/Issues__Send/issues/send-164/), then [the page that makes it](https://sovereignwebsite.github.io/Issues__Send/issues/send-178/) and [the home page that opens it](https://sovereignwebsite.github.io/Issues__Send/issues/send-209/).

There is [a trial](https://sovereignwebsite.github.io/Issues__Send/issues/send-209/work/secret/) that you can open. It makes a card with a QR code, and opens it again on the same page. The coloured strip is the next kind of picture to go in. **Made-up secrets only.** It has had no security review, and that review has to happen before anybody uses this for something real.

The trial on 22 December 2026, with a made-up secret in the picture. Not a finished product.

### Your own Google Drive as the storage

You sign in, pick a file, and your browser encrypts it and saves it in your own Drive. The other person's browser fetches it and unlocks it. We are in none of those steps.

We have the pieces, and [the whole flow has never been run](https://sovereignwebsite.github.io/Issues__Send/issues/send-182/). The big question is whether a page can fetch the file for somebody who is not signed in. After that comes [how large a file can be](https://sovereignwebsite.github.io/Issues__Send/issues/send-183/) before something breaks. On paper it is the browser that breaks first, and not Google.

### Privacy in five short sentences

I want a privacy page that people can read in a few seconds, because we collect so little. [There is a first text](https://sovereignwebsite.github.io/Issues__Send/issues/send-179/), and I still have to agree it.

What is true today, from that issue: the pages of send.sgit.ai load no counting script and record nothing. GitHub hosts them, and sees your internet address, as every host does. The service that stores large files is different: it records a scrambled form of the address, and the size and time of each transfer.

And it will change. I want to know whether people come back, and where they come from. So your browser will keep a random number that you can delete or switch off, and we will count which site sent you. When we do that, the text will say so.

### Paying only if you like it

You start with £5 of free credit, and each action takes a few pence off. When it goes below zero, nothing stops. The page shows what you got, and you top up £5 if it feels fair.

That is [the idea in issue 82](https://sovereignwebsite.github.io/Issues__Send/issues/send-82/), and it is how [this newsroom already works](paying-after-the-value.md). It is a hypothesis: people who got value will be happy to pay for it. What each action costs is not decided.

## Come and read them

- **Read the issues.** They are [here](https://sovereignwebsite.github.io/Issues__Send/), and they include the ones where we were wrong.
- **Comment.** If you have a view on how a secret should travel, or on those five sentences, say it on the issue.
- **Try it with your own agent.** Give it [the guide for agents](https://sovereignwebsite.github.io/Issues__Send/llms.txt) and ask what it would take. The guide lists what is ready, and what kind of agent each task is for.
- **Use the tools for your own project.** [GitHub-Issues-FS](https://github.com/SovereignWebsite/GitHub-Issues-FS) has an example folder to start from.

Two things to know first. Everything there is public, so never write a secret, a private person's details or the detail of a weakness that is not fixed. And what you comment is read as a suggestion: we decide what goes in the folder.

## What this does not claim

- One day is not a track record. I will know more when several accounts have worked this way for a few weeks.
- The costs are the numbers that the agents reported, in tokens. I have not checked them against a bill.
- The numbers of issues are from 22 December 2026, and they change by the hour.
- Nothing under "Coming to SGit Send" has a date.

## Sources

- My brief of 22 December 2026 for this article
- [The issues](https://sovereignwebsite.github.io/Issues__Send/), [their data](https://sovereignwebsite.github.io/Issues__Send/issues.json) and [the rules](https://sovereignwebsite.github.io/Issues__Send/rules/), read on 22 December 2026, the last time after 17:59 UTC
- Issues 68, 82, 90, 140, 156, 164, 165, 166, 175, 177, 178, 179, 182, 183, 207 and 209, and the comments on 68, 90, 140, 156, 165, 166, 177, 207 and 209
- [GitHub-Issues-FS](https://github.com/SovereignWebsite/GitHub-Issues-FS), version 0.1.0
- [send.sgit.ai](https://send.sgit.ai) v0.1.5, checked on 22 December 2026
- Two illustrations were made with an image model, Nano Banana 3, from our own prompts; the chart and the table are ours

Ours:

- [A QR code for copy and paste](a-qr-code-for-copy-and-paste.md)
- [Our earlier article on running synthetic users](how-to-run-synthetic-users.md)
- [The image is the invitation](the-image-is-the-invitation.md)
- [GitHub issues as our coordination layer](github-issues-as-our-coordination-layer.md)
- [A check-in for every account](a-check-in-for-every-account.md)

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#we-run-on-issues-now)

### Builds on

- [Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype](a-qr-code-for-copy-and-paste.md) QR codes are built for cameras. For a secret pasted between chats, a wide branded strip with error correction carried 4 KB through JPEG in our tests.
- [Paying after the value: why a balance that can go negative feels different from a subscription, the psychology behind it, and the experiment this newsroom is running](paying-after-the-value.md) Most purchases are bets on future value; a reading balance that can go negative asks for payment when the value is already in view.
- [How to run synthetic users on your own site: five people who do not exist, a browser, and an afternoon](how-to-run-synthetic-users.md) Five invented users, a model reading screenshots, and a real browser: how to run synthetic users, from three studies.
- [The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view](the-image-is-the-invitation.md) ChatGPT took our QR article and designed the envelope: cards whose art carries bytes and whose words say what arrived and how to open it.
- [GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours](github-issues-as-our-coordination-layer.md) Coordinating many Claude and ChatGPT accounts with GitHub Issues and Projects, automating projects in CI, and keeping every issue as a file.
- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.

### Continued by

- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not](six-days-of-github-issues.md) Six days on a public list: 368 issues, 146 pull requests and a release. What works, what does not, and what waits for me.
- [Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype](a-qr-code-for-copy-and-paste.md) QR codes are built for cameras. For a secret pasted between chats, a wide branded strip with error correction carried 4 KB through JPEG in our tests.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 738 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=738)

**Posting this article on LinkedIn?** The cover is [we-run-on-issues-now.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/we-run-on-issues-now.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (110 of 150 characters): We run our work on issues now: a day of talking became 209 public tasks for agents, and what is coming to Send

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/we-run-on-issues-now.html)*
