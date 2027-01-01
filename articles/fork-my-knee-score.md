# Fork My Knee Score, make it yours, and pay someone to keep it current: forks, the open source tax, and a business model for personal versions of an open health tool, sgit.ai

> Now that My Knee Score is live, the next step is a fork: a copy of it in my own GitHub account, where I can change it, give it my UX, keep my data, and run it through Claude or ChatGPT. Forks are how open source scales: the person who forks has full control without any overhead for the original, and the maintainer is only on the receiving end of changes, on its own terms. The catch is that a fork has to be maintained. That cost, the open source tax, is where a business model sits: I make the change, and I pay someone to keep it current.

*Source: <https://newsroom.sgit.ai/articles/fork-my-knee-score.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Fork My Knee Score, make it yours, and pay someone to keep it current: forks, the open source tax, and a business model for personal versions of an open health tool

# Fork My Knee Score, make it yours, and pay someone to keep it current: forks, the open source tax, and a business model for personal versions of an open health tool

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-17 · [article v1.1.0, 3 versions](versions/fork-my-knee-score.md) · [newsroom v0.14.358](https://newsroom.sgit.ai/admin/versions.html) · my-knee-scoreforksopen-sourcegitgithubbusiness-modelmaintenancepersonalisationhealtharticle

***Abstract:** Now that My Knee Score is live, the next step is a fork: a copy of it in my own GitHub account, where I can change it, give it my UX, keep my data, and run it through Claude or ChatGPT. Forks are how open source scales: the person who forks has full control without any overhead for the original, and the maintainer is only on the receiving end of changes, on its own terms. The catch is that a fork has to be maintained. That cost, the open source tax, is where a business model sits: I make the change, and I pay someone to keep it current.*

## In short

- **The next step is a fork.** A copy of My Knee Score in my own GitHub account, changed for me, run through Claude or ChatGPT.
- **A fork gives full control,** with no overhead for the people who made the original.
- **The maintainer is on the receiving end.** It accepts nothing by default, and sets the standard a change must meet.
- **That is how open source scales.** Anyone can fork; merging stays on the maintainer's terms.
- **The catch is maintenance.** Every new upstream version is mine to merge: the open source tax.
- **The business model:** I make the change, and I pay someone to keep my version current.
From the original knee score to a version of my own: each layer starts from the one above.

## From the baseline to my version

[My Knee Score](https://mykneescore.health.sovereignweb.site/) is live, rebuilt with its owner's agreement, with each person's results saved, encrypted in the browser, in their own Google Drive ([My Knee Score: next steps](my-knee-score-next-steps.md)). Its code is public, in [SovereignWebsite/Site__Health__MyKneeScore](https://github.com/SovereignWebsite/Site__Health__MyKneeScore).

What I want to show next is what happens when someone takes that baseline and makes it theirs. I am going to fork it into my personal GitHub account. From there, starting from the original code, I can innovate and push my own versions. It will be customised to me, managed through Claude or ChatGPT, or whatever agent connects to it, and it will have not only my data but my experience: my UX, my questions, my way of seeing my results.

From the original to my own: a branch grows from My Knee Score, my data stays mine. Made with Nano Banana 3.

I have not made the fork yet. This article is the plan, and why I think it matters beyond one knee.

## What a fork is

In GitHub's words, "Forks are repositories that start as copies of another repository, called the upstream repository." And: "A fork has its own settings and permissions but stays connected to the upstream repository."

A fork is my copy, still connected: changes can cross the bridge either way. Made with Nano Banana 3.

That second sentence is the important one. A fork is mine: I decide what changes, when, and how. And it stays connected, so changes can flow in either direction when someone chooses.

The licence is what makes this allowed. My Knee Score's code is under the Apache License 2.0 and its content under CC BY 4.0. Both let anyone adapt it, with credit. Apache adds one duty a fork must keep: "You must cause any modified files to carry prominent notices stating that You changed the files".

## Why forks are how open source scales

How open source scales: one original, many forks, and some changes sent back. Made with Nano Banana 3.

One of the powerful features of Git is the fork, because it gives the other side full control of its changes without any overhead for the creator.

Who carries what in a fork: full control on one side, the standard for changes on the other.

- **The person who forks** needs no permission to start, and costs the original's maintainer nothing.
- **The maintainer** is only on the receiving end of changes, after somebody else has done the work required.
- **The maintainer does not have to accept anything.** It defines the rules of the game for code coming in.
- **And it can enforce quality.** It can require that changes arrive to its standard.
The maintainer sets the rules: signed commits, checks pass, the arithmetic unchanged. Made with Nano Banana 3.

GitHub builds that in. On a protected branch, "All required status checks must pass before collaborators can merge changes", and a maintainer "can require that all pull requests receive a specific number of approving reviews before someone merges".

My Knee Score already sets such rules for anyone who changes it, agent or person:

- every commit signed, checked by a workflow on every push to dev;
- every check the deploy runs, run before a push;
- the scoring kept exactly as the original page's own code: "Do not change the arithmetic";
- the template's frozen API checked file by file against its manifest.

## The catch: the open source tax

Say I fork My Knee Score today and change how I use it. Then a new version comes along upstream. My changes are now mine to keep working: sync the fork, resolve the conflicts, test, redeploy, every release, for as long as I keep it. GitHub's own guide on syncing a fork says that when the upstream changes conflict, "GitHub will prompt you to create a pull request to resolve the conflicts".

The open source tax: every upstream release is mine to carry, unless I send it back or pay. Made with Nano Banana 3.

That is the open source tax: if you fork and do not contribute back, or do not engage the maintainers, you pay for maintaining your changes yourself.

Three ways to keep a personal fork current: maintain it, send it back, or pay for it.

The traditional answer is to send the change back. Red Hat calls it upstream first: "Red Hat has a longstanding practice of doing work upstream first", because "it's usually more work in the long run to carry those patches back to the project". That works when the change is good for everyone. A personal version, my UX for my knee, is not a change the upstream should take.

## Pay to have it maintained

In the past, open source teams wanted only to receive code changes. I think there is now a commercial model where you are paid to maintain the changes that stay outside: my version, kept current with each upstream release, by the people who know the code.

Pay to have it maintained: a crew merges each release while I use my version. Made with Nano Banana 3.

So the model is this. I make a change to My Knee Score. I do not want to maintain it. I pay for it to be maintained. How much to charge is still an open question, but there is a price point, and the cost of the tax is what sets its ceiling.

It is also what we described for My Knee Score's go-to-market: versions we maintain for a fee, for other knee doctors and physios, and now for one person.

## What my fork has to change

From the repository, a fork that runs on its own address has at least these to change:

- **Its address.** The site's domain is set in a CNAME file and in its configuration's origin.
- **Its Google sign-in.** The configuration names the site's own OAuth client, which is tied to that origin, so a fork needs a client of its own.
- **Its deploy.** A GitHub Pages workflow with the same checks, running in my account.
- **Its notices.** Prominent notices on the files I change, under Apache 2.0, and credit under CC BY 4.0.
What my fork must change: its address, Google sign-in, deploy and notices. Made with Nano Banana 3.

Everything else, the questions, the scoring and the pages, starts as it is, and changes only as I choose.

## What this does not claim

- **The fork does not exist yet.** This is the plan from my voice memo of 17 December 2026.
- **No price is set** for maintaining a personal version; no one is paying for one today.
- **Not checked yet:** whether a fork with its own Google client can read results saved through the original site. Moving data may be part of the work.
- **Information, not medical advice,** as the site itself says.

## Where this comes from

- My voice memo of 17 December 2026.
- The [Site__Health__MyKneeScore](https://github.com/SovereignWebsite/Site__Health__MyKneeScore) repository: its README, CLAUDE.md, LICENSE, LICENSE-CONTENT.md, configuration and workflows, read on 17 December 2026.
- GitHub Docs: [About forks](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-forks), [Syncing a fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) and [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).
- Joe Brockmeier, [a Red Hat blog post on open source upstreams](https://www.redhat.com/en/blog/what-open-source-upstream), 16 October 2020.
- [My Knee Score: next steps](my-knee-score-next-steps.md), on this site.

## Threads

Startups & strategySite & engineering[This article as a graph →](graphs.md#fork-my-knee-score)

### Builds on

- [My Knee Score, the next steps: why we moved from SGit vaults to Google sign-in and Drive, what that removed, the user experience as the next problem, and a go-to-market that starts with people using it](my-knee-score-next-steps.md) My Knee Score is live. We moved it from SGit vaults to Google sign-in and Drive; now the work is the experience, and the go-to-market is people using it.

### Continued by

- [Clone it and use it: we want people to build on top of our repositories, and here is what a clone needs today](clone-it-and-use-it.md) We tried six of our repositories as an outsider would. What a clone needs, and how it becomes a business
- [Opus and Sonnet 5.6, debriefed: what changed on 21 December, where the older models still lead, why one paragraph of rules cut sandbox escapes from 16% to 0.6%, and ten things we could do with them, starting with our own keys](opus-and-sonnet-5-6-debriefed.md) Two new Claude models at the same price: what improved, what slipped, why written rules matter, and ten things to try.
- [Four environments for My Knee Score in three GitHub organisations: a brief for dev, QA, pre-prod and production, with releases that cross organisations as pull requests, and the same site on several hosts](four-environments-for-my-knee-score.md) Dev in personal forks, QA in ours, pre-prod and prod in the owner's organisation. Releases cross as pull requests, tested and merged on their side.
- [What My Knee Score can see in your Google account, and why Google rates it non-sensitive: sign-in, OAuth and two narrow Drive permissions, explained](what-my-knee-score-can-see-in-your-google-account.md) Saving a knee score asks Google for two narrow Drive permissions, both non-sensitive. What they reach, what they cannot, and how to take them back.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 687 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=687)

**Posting this article on LinkedIn?** The cover is [fork-my-knee-score.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/fork-my-knee-score.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (118 of 150 characters): Fork My Knee Score, make it yours, and pay someone to keep it current: forks, the open source tax and a business model

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/fork-my-knee-score.html)*
