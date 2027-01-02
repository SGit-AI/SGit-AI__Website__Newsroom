# QA keeps the documentation true: synthetic users walk the site, and an AI says if the change was the one we wanted, sgit.ai

> I tried this years ago in a CI pipeline, with image comparison, and it didn't scale. The tools could tell me that the picture changed, and not if it was supposed to. Now an AI can look at both pictures, read what the release wanted to change, and tell me the difference. So the synthetic users that walk SGit Send can do three jobs in one walk: check that what always has to work still works, find the side effects, and make the documentation with its text, pictures and films. This is the idea, a small experiment with two real versions, and the brief for the team that builds it.

*Source: <https://newsroom.sgit.ai/articles/qa-keeps-the-documentation-true.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / QA keeps the documentation true: synthetic users walk the site, and an AI says if the change was the one we wanted

# QA keeps the documentation true: synthetic users walk the site, and an AI says if the change was the one we wanted

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2027-01-01 · [article v1.2.1, 4 versions](versions/qa-keeps-the-documentation-true.md) · [newsroom v0.15.39](https://newsroom.sgit.ai/admin/versions.html) · synthetic-usersqadocumentationtestingvisual-testingpersonassgit-sendvaultssemantic-graphsobservabilitybriefarticle

***Abstract:** I tried this years ago in a CI pipeline, with image comparison, and it didn't scale. The tools could tell me that the picture changed, and not if it was supposed to. Now an AI can look at both pictures, read what the release wanted to change, and tell me the difference. So the synthetic users that walk SGit Send can do three jobs in one walk: check that what always has to work still works, find the side effects, and make the documentation with its text, pictures and films. This is the idea, a small experiment with two real versions, and the brief for the team that builds it.*

They walk the page, QA compares, and the picture goes into the manual. Made with Nano Banana 3.

## In short

- **A synthetic user walks the site as a person would,** and takes a picture at each step.
- **The same walk does three jobs.** It checks the release, it finds the side effects, and it makes the documentation.
- **Comparing pixels didn't work for me.** Two loads of the same version of our home page differ in 19.5% of the pixels.
- **An AI can answer the better question:** was this supposed to change?
- **QA owns the documentation,** because QA is the team that has just checked it.
- **A short list of things always has to work.** That list is what gives us speed.
- **The text goes in Markdown and JSON, the pictures and films in a vault.**
- **This is also the brief** for the SGit Send team.

## The team that goes first

I always felt that the power of QA teams was never fully used. And when a company has to cut, QA tends to be one of the first teams to go. I think that's a waste. What they needed was a better mandate, and more technical capabilities.

I used to say that QA should have the top programmers, and not the main code. You can imagine how well that went.

But look at what a good QA team does. It's the sign-off before something goes live, and it answers three questions:

- **1. Does what matters still work?** The key features, and the principles that we agreed on.
- **2. Is the new thing there,** and does it look and behave as we wanted?
- **3. Did anything else change?** The side effects, and if the journey of the user is still in one piece.

To answer them, somebody has to walk through the product, as a user, for every release. That is a lot of work for people, and it's a job that synthetic users can do. I wrote in October that [synthetic users are QA acting as the user](synthetic-users-are-qa.md). This is the next step.

## What we learned this week

On 1 January we released v0.2.84 of [SGit Send](https://send.sgit.ai/). The automatic tests were green. I opened it on my phone, and I still didn't have a page that showed me, with real pictures, what works today.

So one of our agents wrote programs that go through eleven workflows: send a file to a friend, pass on a password, write a letter, open what you got. They press what a person sees, by its words, and they keep a picture of each step.

- **All eleven workflows worked,** from start to end, in 97 steps.
- **In 74 places the agent thought that a person would stop,** doubt, or be told two different things.

One example: you type a password, and no button is in sight. It's there, 681 pixels further down. The test that asks "is the button there?" says yes, and it's right.

So we still don't have our synthetic users completely right. We have had them for months, and these things were live. Everybody asked if the features work. Nobody walked the whole way and looked. [The findings are public](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-1324/work/cl-2.send.conductor/findings.md), and so are [the programs](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-1324/work/cl-2.send.crm/README.md).

The first one on that list was a sentence about a backup that said too much. It was repaired on the same day, in v0.2.85 and v0.2.86.

## Was it supposed to change?

I did a version of this before, as part of a CI pipeline. We took screenshots at each build, and used image comparison to discover by program what was different. It worked, and it didn't scale. Every small thing was an alarm, and somebody had to look at all of them.

The tools are good at what they do. Playwright has it built in, and its page says why it's hard: "[Browser rendering can vary](https://playwright.dev/docs/test-snapshots) based on the host OS, version, settings, hardware, power source", and more.

We tried it on our own pages. We took v0.2.83 and v0.2.84, and loaded v0.2.84 a second time to see what changes when nothing changed:

How many pixels differ, and what really changed. English pages, 390 pixels wide.

**The home page is different from itself.** Each visit has a new made-up name on it and another example, and everything below moves. By pixels, a reload and a release look the same: 19.5% and 19.6%.

And the other way around: on the password page the difference is 0.03%. It looks like nothing. But it's a menu entry that has another name now. "What you sent" became "Your files".

Then we gave the same pictures and words to an AI, together with the notes of the release:

The page that shows what SGit Send keeps, in v0.2.83 and v0.2.84.

- **Expected.** This page begins with three places and how much is in each. The release notes say that.
- **Expected, and it has a consequence.** The menu says "Your files" now. But in v0.2.84 the help page still says "open What you sent" to somebody who lost a link. The page exists, and the words in the menu don't match any more. So the documentation needs a change.
- **Not explained.** The same walk left 178 bytes in the browser with one version, and 138 with the other. The notes don't say why. It's probably fine, and it's a question for whoever made the change.

That's the answer that I wanted from the image comparison years ago. **A program finds the differences, and an AI says what they mean.** It only has to look at the pages that are different, so it's also cheap.

## One walk, three results

From a change to a release, and who does what.

For this to work, the AI needs to know what was supposed to change. So each change comes with a few lines, written by the developer or the agent before the walk: these pages, these words, this new step. Then there are only four answers:

- **Expected, and there.** Good. The documentation takes the new picture.
- **Expected, and missing.** The change isn't finished.
- **There, and not expected.** A side effect. Somebody says yes, or repairs it.
- **Something on the short list broke.** The release stops.

And when the walk is done, the documentation is done too. It already has the steps, the words and the pictures. Nobody has to open the site a second time to write a manual.

I'm not the first one to put tests and documentation together. [Doc Detective](https://doc-detective.com) says it very well: "If code is tested, docs should be too". What I want to add is the direction. The documentation isn't something that we test at the end. **It is what QA produces.**

## The short list

What always has to work? If I had to cut everything else, what is still the product?

This is where I'd start with SGit Send:

- **1. Send a small file,** and the friend can open it.
- **2. Pass on a password,** and it opens.
- **3. Open what somebody sent you,** on a phone that was never on our site.
- **4. Keep your persona,** and find it again tomorrow.
- **5. Take your things with you,** and delete them here.

It's the minimum viable product, as a list that a program can check. It has to stay short, because a list with 200 key features is no list.

**And it is what makes us fast.** When I know that these five work after every change, I don't have to be afraid of a release. We had several releases on some days of this week. That only makes sense if a program walks the important paths each time.

## A page for every screen

There is a page that I've been asking for: for each screen of the website, show me everything that we know about it. We started on this in December ([issue 89](https://github.com/SovereignWebsite/Issues__Send/issues/89)), and it was parked, also because nobody had the job of keeping it up to date.

Now there is somebody. It belongs on the QA site:

One page for each screen. A sketch, with what exists today and what is missing.

- **How it looks,** now and in each version before, with its films.
- **The stories.** Who comes here, from where, and what do they want?
- **The graph.** Which features, principles and other screens it's connected to.
- **The issues,** open and closed.
- **The numbers.** Is anybody using it?
- **What comes next.** The version that we are working on, on the same page and clearly marked.

That last one is powerful. The documentation of a feature can be there before the feature is. First it's the plan, then it's what we check in dev, and when it goes live it's the manual. It's the same page.

## Many users, many levels

This week I wrote that [everybody always has a persona](you-always-have-a-persona.md), and that [the website has levels](a-website-with-levels.md). So there isn't one website any more. It looks different for somebody who arrived a minute ago, and for somebody with a Google Drive and a model.

Nobody can check all of that by hand. With synthetic users, each one is a persona file: what they have, what they connected, which language, and what they want to do. The same walk runs with all of them.

We don't need every combination. The short list runs for every persona at every release. The rest runs where the change is, and everything runs once in a while.

## Then look at the real users

Synthetic users tell us that a path works. They don't tell us that anybody wants it. Nielsen Norman Group is clear about it: synthetic users "[cannot replace the depth and empathy](https://www.nngroup.com/articles/synthetic-users/) gained from studying and speaking with real people". I agree.

So the page for each screen also gets what we see in [our own counting](https://send.sgit.ai/about/privacy/). It counts steps and not people, and that is enough for a good question:

- **The walk works, and nobody uses it.** Is it too hard to find? Does anybody need it?
- **Many people arrive, and few finish.** Look at the pictures of the step where they stop.
- **Many people use it, and no walk has it.** Then the short list is wrong.

Each one is a hypothesis. We change something, the walk shows that it does what we wanted, and the numbers of next week say if it helped.

## Where it all lives

We have this problem right now. The repository of this newsroom is [far too large](rewriting-3700-pages-to-publish-two.md), and the pictures are a big part of it. So for the documentation we start the right way:

- **In Git:** the steps, the words, the personas and the results, as Markdown and JSON. They are small, and one can see what changed.
- **In a vault:** the pictures and the films. Anybody can read the vault of the public documentation, with its public read key. Each version is kept, so we can look back.
- **On its own website:** docs.send.sgit.ai, which the team is preparing. The plan is that it has the same version as the site. When a new version goes live, its documentation goes live with it.

## The brief, for the SGit Send team

You have a lot of this already. This is how I see the pieces together, and what I'd like next:

- **1. Take the eleven walks as the start** ([issue 1324](https://github.com/SovereignWebsite/Issues__Send/issues/1324)). They run on a closed copy, in about two minutes, and they write JSON.
- **2. Run them on every release candidate,** before it goes live and not after.
- **3. Agree on the short list.** My five are a proposal. When one of them breaks, the release stops.
- **4. Each pull request says what it will change:** the pages, the words, the new steps. A few lines in JSON.
- **5. Compare in two steps.** A program finds the steps where the words or the pictures differ. Fix what is random first, like the made-up name. Then an AI gets both pictures and the expected changes, and gives one of the four answers, with its reason.
- **6. QA signs off.** The AI proposes. A person or the QA agent says yes, and it's written down who.
- **7. Publish the documentation from the same walk,** with the pictures and films in a vault, and nothing of that in Git.
- **8. One persona file for each level,** and the same walks for each of them. The requests for synthetic users ([issue 210](https://github.com/SovereignWebsite/Issues__Send/issues/210)) can use the same files.
- **9. Bring back the page for each screen** ([issue 89](https://github.com/SovereignWebsite/Issues__Send/issues/89)), made from this data and not by hand. Add the next version, and the numbers.
- **10. Make the films from the same steps.** Start with one workflow.

**How we know that it works:** I open the documentation on my phone after a release. It shows me what is live, with real pictures. It tells me what changed, and what nobody expected. And I didn't have to ask.

## What can go wrong

- **An AI can be wrong about a picture.** That's why a program decides if the short list works, and the AI only explains the differences.
- **A synthetic user is patient.** It reads everything. Real people don't, so we still need them.
- **A copy isn't the real place.** The walks of today used Chromium at the size of a phone, with a pretended Google. A real iPhone, and a real chat that changes the picture, have to be tried too.
- **A picture can show too much.** The screens have keys and codes on them, made up for the walk. They have to be covered, and somebody checks that before they are published.

## And for your product

This works for any website that changes often. Write down the five things that always have to work. Let a program walk them, with a picture at each step. Let an AI compare it with what you wanted to change. Then publish the walk as your documentation.

If you have a QA team, give it to them. They've been waiting for this mandate for a long time.

## Sources

- My voice memo of 1 January 2027.
- [What we found when a program used SGit Send as a person would](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-1324/work/cl-2.send.conductor/findings.md) and [the walks](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-1324/work/cl-2.send.crm/README.md), by our AI agents, 1 January 2027. No person was asked, and no real phone was used.
- Our comparison of v0.2.83 and v0.2.84, 1 January 2027: copies of the published files, full pages in Chromium, 390 pixels wide, seven pages, no connection to anything else. A pixel counts as different when the grey value of the difference is more than 12 of 255.
- [The versions of SGit Send](https://send.sgit.ai/versions/), with their notes.
- [Visual comparisons in Playwright](https://playwright.dev/docs/test-snapshots), [Doc Detective](https://doc-detective.com), and [Synthetic Users, by Nielsen Norman Group](https://www.nngroup.com/articles/synthetic-users/).

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#qa-keeps-the-documentation-true)

### Builds on

- [Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours](synthetic-users-are-qa.md) Synthetic users are QA acting as the user: they catch bugs, replay known ones, check the docs, and each carries a signed key so we know its traffic.
- [You always have a persona: a website where nobody is anonymous and nobody has signed up](you-always-have-a-persona.md) No visitor, no sign-up. You open the page and you are somebody: a name, a pair of keys, and a place for what you make
- [A website with levels: if nobody plays level 1, nobody will ask for level 2](a-website-with-levels.md) Five levels, and every door is open. What opens the next one is a question that you ask, and the whole page changes with you
- [From Explorer to Villager: this newsroom rewrites 3,700 pages to publish two, and how we fix it](rewriting-3700-pages-to-publish-two.md) Two new articles changed 3,701 old pages, and in 3,564 only the version and the menu. The numbers, and the move to a new repository

### Continued by

- [Where am I, how did I get here, and what comes next? Why we need to map the user journeys](map-the-user-journeys.md) Each page should say which journeys go through it, how you got there, what comes next, and who has signed it

[All articles](index.md) · [All graphs](graphs.md)

Article No. 804 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=804)

**Posting this article on LinkedIn?** The cover is [qa-keeps-the-documentation-true.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/qa-keeps-the-documentation-true.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (103 of 150 characters): QA keeps the documentation true: synthetic users walk the site, and an AI says if the change was wanted

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/qa-keeps-the-documentation-true.html)*
