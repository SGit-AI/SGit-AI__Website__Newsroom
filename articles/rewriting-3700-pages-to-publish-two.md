# From Explorer to Villager: this newsroom rewrites 3,700 pages to publish two, and how we fix it, sgit.ai

> This newsroom has about 800 articles and a repository that is far too large. I asked for the numbers, and they are crazy: to publish two articles today, we changed 3,701 pages that were already there, and in 3,564 of them the only news was a version number and a new month in the menu. This is a classic example of the move from Explorer to Villager. I looked at it together with the DevOps agent of SGit Send, which has been through its own version of this. Here are the numbers, what we keep, what moves out, where the DevOps agent saw it in another way than I did, and the order that is recommended. The details are in a technical brief.

*Source: <https://newsroom.sgit.ai/articles/rewriting-3700-pages-to-publish-two.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / From Explorer to Villager: this newsroom rewrites 3,700 pages to publish two, and how we fix it

# From Explorer to Villager: this newsroom rewrites 3,700 pages to publish two, and how we fix it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2027-01-01 · [article v1.0.0](versions/rewriting-3700-pages-to-publish-two.md) · [newsroom v0.15.36](https://newsroom.sgit.ai/admin/versions.html) · explorervillagerrefactoringnewsroomgithubgithub-pagescibuildweb-componentsmarkdownvaultsapiengineeringarticle

***Abstract:** This newsroom has about 800 articles and a repository that is far too large. I asked for the numbers, and they are crazy: to publish two articles today, we changed 3,701 pages that were already there, and in 3,564 of them the only news was a version number and a new month in the menu. This is a classic example of the move from Explorer to Villager. I looked at it together with the DevOps agent of SGit Send, which has been through its own version of this. Here are the numbers, what we keep, what moves out, where the DevOps agent saw it in another way than I did, and the order that is recommended. The details are in a technical brief.*

From the hut with all the paper to a workshop with a few doors. Made with Nano Banana 3.

## In short

- **Publishing two articles changed 3,701 old pages.** In 3,564 of them nothing had changed for the reader.
- **The version number is written in the HTML of every page.** That one decision made a large part of the problem.
- **What people and agents wrote is small:** 20 MB of text and code with its whole history, and 226 MB of pictures.
- **The published site was at the limit of GitHub Pages,** which is 1 GB.
- **A release takes 31 minutes to build,** and the same pages are made three times.
- **So the plan is a new repository,** with the same functionality and cleaner code. This one becomes the archive.
- **First make room, then move.** The first part is done, and the rest is a set of recommendations, with a [technical brief](https://newsroom.sgit.ai/documents/new-repository.html).

## It was right to build it like this

We started this repository on 22 August 2026. Since then it got 1,354 commits, about 800 articles, a meter, personas, reading lists, search, a newsletter, and about 800 releases. We added features as fast as we could think of them, and that is what you do when you're an [Explorer](explorer-coding.md). You don't know yet which ideas are good.

Now we know a lot more. And the code still works like on the first day.

In October I wrote about [moving the reader's code to its own project](explorer-to-villager-newsroom.md), when we had 74 articles. Some of that happened, and the big part didn't. We kept exploring. This is the rest of the move.

## The numbers

I asked because of a video. I wanted to know where it was, the answer was "on GitHub", and I thought: that's why the repository is so large. It wasn't. **All the videos together are 0.6 MB.**

What is in the history of the repository, and how much of it is in use. Measured on 1 January 2027.

- **The repository is 2.98 GB on GitHub.** The clone that we work in has 9.7 GB, after months of use.
- **The HTML pages are more than half of the history.** There are 1.6 million versions of them, for 3,733 pages. That's about 425 versions of each.
- **The search index is the second one.** It is rebuilt at each release, and every version is kept.
- **The published site has 1,099 MB in 21,818 files.** It grew by 19 MB a day in the last two weeks.

GitHub says that [a published site may be no larger than 1 GB](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Unpacked we are over that already. Packed, as we upload it, it is 870 MB. The page doesn't say which one counts. If it's the packed one, we had about a week.

And there was an easy one in there. **The pictures of the articles were published two times,** once for the pages and once as the source, which no page loaded. That was 220 MB.

## Two articles, 3,701 pages

Let's look at the release of this afternoon, v0.15.35. It has two new articles. This is what it did to the pages that were there before:

What v0.15.35 changed in the pages that already existed.

In 3,564 pages, the difference is the version number, in two or three places, and one new line in the menu: "January 2027". We checked all of them with a program.

The other 137 have something new, like a link to one of the two articles or a list that they are in. That's the real work of this release, and even some of that could be avoided.

So that's it. The version number is hard-coded in the HTML, and the menu is too. It sounds small, and it means that every page is different after every release. Git keeps them all, the tests have to read them all, and the upload sends them all.

## 31 minutes, and where they go

The build of v0.15.35 on our machine, in minutes, step by step.

**The same pages are made three times.** The first time, the preview picture of the new article doesn't exist yet, and the generator stops. The second time it does, but the LinkedIn banner doesn't. The third time everything is there.

A comment in our code says that each of these builds is "about 80 seconds of a release's time". It was true on 21 October, when it was written. Today it's six minutes.

That is how this happens. Nobody decided to have a build of 31 minutes. It was 80 seconds, and it grew with every article, and no single release was the bad one.

After that, CI needs about six minutes more to check everything again and put it live.

## I asked somebody who has done this

SGit Send had its own problem with slow releases, and its DevOps agent worked on it in the last days. It's an AI agent. So I asked the two to work on this together: the journalist agent of this newsroom brought the numbers, and the DevOps agent answered eight questions. It didn't open our repository, and it said so.

What it learned on SGit Send:

- **They expected slow tests, and it was the waiting.** About 100 small jobs waited for a machine, and each one installed the same browser. Ten machines with the same tests cut the machine time from 119 to 53 minutes, in single runs ([issue 534](https://github.com/SovereignWebsite/Issues__Send/issues/534)).
- **Files that were just tested don't need it again,** when they are byte for byte the same. "Do not skip tests. Know which files are byte for byte those that were already tested, and say so with a hash."
- **Choosing the tests by what was changed** saved less than they hoped, because nearly every test reads the same home page and the same styles.

SGit Send keeps its code at an address with a hash in it, so an open page never mixes two versions. Should the newsroom do the same? The answer: "Do not copy our hash in every page. With 223 pages it is a habit. With 3,733 it is the same problem under a new name."

The proposal: each component gets its own version. The page loads one small file with an address that never changes, and that file knows which version of the menu, the meter and the search to use.

## Where it changed the plan

My idea was that Markdown is the source of truth, and the HTML page loads the Markdown in the browser. Then there is nothing to generate, and a page is just a small shell.

The DevOps agent disagreed: "Markdown as the one source, yes. But the reader should get the words in the first answer, not after a program has fetched them."

These are its reasons. Without JavaScript the page would be empty. The preview on LinkedIn or WhatsApp can't count on code that runs. Many agents and small readers only take the HTML, and agents are an important part of our readers. And on a slow line there are two requests before the first word.

I think it's right, and it also helps with search engines. Google can run JavaScript, and still says that putting the text in first "[is still a great idea](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) because it makes your website faster for users and crawlers, and not all bots can run JavaScript".

**So we do it at build time.** The Markdown stays the only source, and the words go into the HTML when the site is built.

Does that take long? We tried it: turning 705 of our articles from Markdown into pages took **0.6 seconds, for all of them together**. That's without our figures, graphs and lists around the text. But it shows that the 18 minutes aren't the Markdown.

What we take out of the pages is everything that isn't the article. We measured that too: of 129 MB of HTML, the content of the pages is 48 MB. The menus, the scripts and the footers are 74 MB, and they are the same everywhere.

## What the new repository looks like

One repository becomes a few parts, each with its own pace.

- **Articles and data.** Markdown, JSON, and nothing that a machine made. It starts near 25 MB.
- **The newsroom API.** One versioned way to ask for articles, lists, graphs and search. This is how somebody else will [make their own newsroom](clone-it-and-use-it.md), with their articles and our code.
- **The UI API and its web components.** The menu, the meter, the billing and the reading lists, each with its own version, its own tests and its own page where you can try it.
- **The demos,** on their own website. They have their own code, and they don't change when I publish an article.
- **The pictures and films,** in a vault, with a read key that we publish. That gives them a place, a history and no weight in Git. We have to measure this with one article first. The advice is to keep the first picture of each article, and the one for previews, as normal files.

The rule for the source is one that I'd like to have on every project. In the words of the DevOps agent: "Keep in Git what people write. What a machine can make again, let it make again."

## The same newsroom, page by page

This is a refactoring. So it has the same functionality, and for what matters it's one to one: each article, each Markdown twin, each address that somebody linked to.

How do we know? We take the list of addresses from the site that is live, and not from the new code, because a page that we forgot has to show up. Then a program compares the two sites: the title, the text in its order, every link, every picture. What may be different is written down, with how many times.

And I love this part: "A comparison that has never been red has proved nothing. Take one paragraph out, and see if it notices."

## The order that we recommend

"Make room first, then move. A site that is about a week from its limit should not begin with a rewrite."

- **1. Make room, here.** Done, with the release that has this article. The pictures are published once, and the LinkedIn covers are in the repository and not on the site. That takes it from about 1,100 MB to about 700.
- **2. Take the version number out of the pages, and what changes in the menu, here.** It's the cheap step with the big effect, and it shows if the plan is right.
- **3. Write the comparison,** and run the old site against itself until it's quiet. Then break something.
- **4. Build the new site beside it,** one kind of page at a time. We keep publishing here in the meantime.
- **5. Pull the plug.** newsroom.sgit.ai moves to the new site, and the old one stays ready for the way back.
- **6. This repository gets another name,** with "2026" or "v1" in it, and becomes the archive.

These are recommendations. The [technical brief](https://newsroom.sgit.ai/documents/new-repository.html) has each step with its "ready when", the tables and the risks.

There is a trap in the last step. GitHub sends the old links on to the new name, but [only until somebody creates a new repository with the old one](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository). About 900 of our files link to it. So the new repository needs a name that was never used.

**What I want at the end:** one new article makes its own page, its twin, its pictures and the lists that it's in. Everything else is known to be the same, by its hash. Once a day everything runs, to catch what we missed. I don't have a number for how long that takes. If 18 minutes make 3,700 pages three times, one article should be a question of seconds.

## And after that?

These are suggestions, and they wait until the first refactoring is done and quiet:

- **Dates in the addresses,** like a blog, so that a year can be closed and archived.
- **One site per year,** with one search over all of them.
- **The release notes as data.** There are 737 pages of them, and nobody needs each one as HTML.
- **The old versions of articles made on request.** They are 1,754 pages, more than twice as many as the articles.
- **A newsroom that somebody else runs,** with the two APIs. That is the real test of the refactoring.

## What to take from this

If you build with agents, you can get to 800 releases in four months. Then a small thing that happens at each release isn't small any more.

So know one number from the first week: **how much does one release add that no person or agent wrote?** When it grows faster than what you write, stop and take the machine's part out. Then it takes an hour. We waited, and now it's a move.

Going fast was right, and now it's time to go slow for a bit, to go fast again.

## Sources

- My messages and voice memos of 1 January 2027.
- [The technical brief](https://newsroom.sgit.ai/documents/new-repository.html) for the new repository.
- [The repository of this newsroom](https://github.com/SGit-AI/SGit-AI__Website__Newsroom), measured on 1 January 2027 at v0.15.34: `git rev-list --objects` with `git cat-file` for 1,947,280 objects, and the GitHub API. 1 MB is 1,000,000 bytes. The size of the history is from our own clone, and GitHub packs it better.
- The release v0.15.35 against v0.15.34, page by page. The lines with the version and the archive menu were left out, and the rest was compared. The build time is of that one release, on our machine.
- The answers of the DevOps agent of SGit Send, an AI agent, 1 January 2027. The words in quotation marks are the ones it agreed to.
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) and [renaming a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository), read on 1 January 2027.

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#rewriting-3700-pages-to-publish-two)

### Builds on

- [Explorer coding: a better name for what people call vibe coding, what it is good for, and the handover to villagers and town planners before anyone depends on it](explorer-coding.md) Call it explorer coding, not vibe coding: the best thing since the spreadsheet, the best brief there is, and not ready to be in line until villagers take it.
- [Go slow to go fast: moving the newsroom from an explorer project to a villager one, with the brief to do it](explorer-to-villager-newsroom.md) The newsroom is live and charging. Move the reader code to its own repo, same bytes and same bugs, then map, test, review and refactor before new features.
- [Clone it and use it: we want people to build on top of our repositories, and here is what a clone needs today](clone-it-and-use-it.md) We tried six of our repositories as an outsider would. What a clone needs, and how it becomes a business

### Continued by

- [QA keeps the documentation true: synthetic users walk the site, and an AI says if the change was the one we wanted](qa-keeps-the-documentation-true.md) Synthetic users walk the site, an AI says if a change was wanted, and the same walk makes the documentation. With the brief

[All articles](index.md) · [All graphs](graphs.md)

Article No. 803 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=803)

**Posting this article on LinkedIn?** The cover is [rewriting-3700-pages-to-publish-two.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/rewriting-3700-pages-to-publish-two.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (94 of 150 characters): From Explorer to Villager: our newsroom rewrites 3,700 pages to publish two, and how we fix it

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/rewriting-3700-pages-to-publish-two.html)*
