---
title: Fork My Knee Score, make it yours, and pay someone to keep it current: forks, the open source tax, and a business model for personal versions of an open health tool
date: 2026-12-17
author: Dinis Cruz
author_url: about/index.html
summary: Now that My Knee Score is live, the next step is a fork: a copy of it in my own GitHub account, where I can change it, give it my UX, keep my data, and run it through Claude or ChatGPT. Forks are how open source scales: the person who forks has full control without any overhead for the original, and the maintainer is only on the receiving end of changes, on its own terms. The catch is that a fork has to be maintained. That cost, the open source tax, is where a business model sits: I make the change, and I pay someone to keep it current.
version: v0.14.358
license: https://creativecommons.org/licenses/by/4.0/
tags: my-knee-score, forks, open-source, git, github, business-model, maintenance, personalisation, health, article
status: published
---

## In short {#in-short}

- **The next step is a fork.** A copy of My Knee Score in my own GitHub account, changed for me, run through Claude or ChatGPT.
- **A fork gives full control,** with no overhead for the people who made the original.
- **The maintainer is on the receiving end.** It accepts nothing by default, and sets the standard a change must meet.
- **That is how open source scales.** Anyone can fork; merging stays on the maintainer's terms.
- **The catch is maintenance.** Every new upstream version is mine to merge: the open source tax.
- **The business model:** I make the change, and I pay someone to keep my version current.

!shot fk-layers.webp | images/ | From the original knee score to a version of my own: each layer starts from the one above. | figure

## From the baseline to my version {#baseline}

[My Knee Score](https://mykneescore.health.sovereignweb.site/) is live, rebuilt with its owner's agreement, with each person's results saved, encrypted in the browser, in their own Google Drive ([My Knee Score: next steps](/articles/my-knee-score-next-steps.html)). Its code is public, in [SovereignWebsite/Site__Health__MyKneeScore](https://github.com/SovereignWebsite/Site__Health__MyKneeScore).

What I want to show next is what happens when someone takes that baseline and makes it theirs. I am going to fork it into my personal GitHub account. From there, starting from the original code, I can innovate and push my own versions. It will be customised to me, managed through Claude or ChatGPT, or whatever agent connects to it, and it will have not only my data but my experience: my UX, my questions, my way of seeing my results.

!shot fk-n-baseline.webp | images/ | From the original to my own: a branch grows from My Knee Score, my data stays mine. Made with Nano Banana 3. | figure

I have not made the fork yet. This article is the plan, and why I think it matters beyond one knee.

## What a fork is {#fork}

In GitHub's words, "Forks are repositories that start as copies of another repository, called the upstream repository." And: "A fork has its own settings and permissions but stays connected to the upstream repository."

!shot fk-n-fork.webp | images/ | A fork is my copy, still connected: changes can cross the bridge either way. Made with Nano Banana 3. | figure

That second sentence is the important one. A fork is mine: I decide what changes, when, and how. And it stays connected, so changes can flow in either direction when someone chooses.

The licence is what makes this allowed. My Knee Score's code is under the Apache License 2.0 and its content under CC BY 4.0. Both let anyone adapt it, with credit. Apache adds one duty a fork must keep: "You must cause any modified files to carry prominent notices stating that You changed the files".

## Why forks are how open source scales {#scales}

!shot fk-n-scale.webp | images/ | How open source scales: one original, many forks, and some changes sent back. Made with Nano Banana 3. | figure

One of the powerful features of Git is the fork, because it gives the other side full control of its changes without any overhead for the creator.

!shot fk-rules.webp | images/ | Who carries what in a fork: full control on one side, the standard for changes on the other. | figure

- **The person who forks** needs no permission to start, and costs the original's maintainer nothing.
- **The maintainer** is only on the receiving end of changes, after somebody else has done the work required.
- **The maintainer does not have to accept anything.** It defines the rules of the game for code coming in.
- **And it can enforce quality.** It can require that changes arrive to its standard.

!shot fk-n-maintainer.webp | images/ | The maintainer sets the rules: signed commits, checks pass, the arithmetic unchanged. Made with Nano Banana 3. | figure

GitHub builds that in. On a protected branch, "All required status checks must pass before collaborators can merge changes", and a maintainer "can require that all pull requests receive a specific number of approving reviews before someone merges".

My Knee Score already sets such rules for anyone who changes it, agent or person:

- every commit signed, checked by a workflow on every push to dev;
- every check the deploy runs, run before a push;
- the scoring kept exactly as the original page's own code: "Do not change the arithmetic";
- the template's frozen API checked file by file against its manifest.

## The catch: the open source tax {#tax}

Say I fork My Knee Score today and change how I use it. Then a new version comes along upstream. My changes are now mine to keep working: sync the fork, resolve the conflicts, test, redeploy, every release, for as long as I keep it. GitHub's own guide on syncing a fork says that when the upstream changes conflict, "GitHub will prompt you to create a pull request to resolve the conflicts".

!shot fk-n-tax.webp | images/ | The open source tax: every upstream release is mine to carry, unless I send it back or pay. Made with Nano Banana 3. | figure

That is the open source tax: if you fork and do not contribute back, or do not engage the maintainers, you pay for maintaining your changes yourself.

!shot fk-tax.webp | images/ | Three ways to keep a personal fork current: maintain it, send it back, or pay for it. | figure

The traditional answer is to send the change back. Red Hat calls it upstream first: "Red Hat has a longstanding practice of doing work upstream first", because "it's usually more work in the long run to carry those patches back to the project". That works when the change is good for everyone. A personal version, my UX for my knee, is not a change the upstream should take.

## Pay to have it maintained {#model}

In the past, open source teams wanted only to receive code changes. I think there is now a commercial model where you are paid to maintain the changes that stay outside: my version, kept current with each upstream release, by the people who know the code.

!shot fk-n-paid.webp | images/ | Pay to have it maintained: a crew merges each release while I use my version. Made with Nano Banana 3. | figure

So the model is this. I make a change to My Knee Score. I do not want to maintain it. I pay for it to be maintained. How much to charge is still an open question, but there is a price point, and the cost of the tax is what sets its ceiling.

It is also what we described for My Knee Score's go-to-market: versions we maintain for a fee, for other knee doctors and physios, and now for one person.

## What my fork has to change {#changes}

From the repository, a fork that runs on its own address has at least these to change:

- **Its address.** The site's domain is set in a CNAME file and in its configuration's origin.
- **Its Google sign-in.** The configuration names the site's own OAuth client, which is tied to that origin, so a fork needs a client of its own.
- **Its deploy.** A GitHub Pages workflow with the same checks, running in my account.
- **Its notices.** Prominent notices on the files I change, under Apache 2.0, and credit under CC BY 4.0.

!shot fk-n-changes.webp | images/ | What my fork must change: its address, Google sign-in, deploy and notices. Made with Nano Banana 3. | figure

Everything else, the questions, the scoring and the pages, starts as it is, and changes only as I choose.

## What this does not claim {#limits}

- **The fork does not exist yet.** This is the plan from my voice memo of 17 December 2026.
- **No price is set** for maintaining a personal version; no one is paying for one today.
- **Not checked yet:** whether a fork with its own Google client can read results saved through the original site. Moving data may be part of the work.
- **Information, not medical advice,** as the site itself says.

## Where this comes from {#sources}

- My voice memo of 17 December 2026.
- The [Site__Health__MyKneeScore](https://github.com/SovereignWebsite/Site__Health__MyKneeScore) repository: its README, CLAUDE.md, LICENSE, LICENSE-CONTENT.md, configuration and workflows, read on 17 December 2026.
- GitHub Docs: [About forks](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-forks), [Syncing a fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) and [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).
- Joe Brockmeier, [a Red Hat blog post on open source upstreams](https://www.redhat.com/en/blog/what-open-source-upstream), 16 October 2020.
- [My Knee Score: next steps](/articles/my-knee-score-next-steps.html), on this site.
