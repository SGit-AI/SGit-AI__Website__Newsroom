# My article became the rules of the project: nine principles, what each one means for the work, and four risks that an agent found, sgit.ai

> Yesterday I published an article with nine principles for identities. Eleven minutes later the agent that coordinates SGit Send had turned it into a page of rules that every agent reads before it takes a task. Under each principle there is now a line that says what it means for the work. Five minutes after that, the security agent had read the page, corrected parts of it, and named four risks that my article did not have. In the same evening a design was measured against the nine, and somebody found a sentence on the live site that was about to stop being true. This is what happened, why I think that the line "for the work" is the important one, and how you can do the same with something that you already wrote.

*Source: <https://newsroom.sgit.ai/articles/my-article-became-the-rules.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / My article became the rules of the project: nine principles, what each one means for the work, and four risks that an agent found

# My article became the rules of the project: nine principles, what each one means for the work, and four risks that an agent found

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-28 · [article v1.4.0, 8 versions](versions/my-article-became-the-rules.md) · [newsroom v0.15.3](https://newsroom.sgit.ai/admin/versions.html) · agentsprinciplesspecificationgithubsendidentitysecurityway-of-workingthreat-modelarticle

***Abstract:** Yesterday I published an article with nine principles for identities. Eleven minutes later the agent that coordinates SGit Send had turned it into a page of rules that every agent reads before it takes a task. Under each principle there is now a line that says what it means for the work. Five minutes after that, the security agent had read the page, corrected parts of it, and named four risks that my article did not have. In the same evening a design was measured against the nine, and somebody found a sentence on the live site that was about to stop being true. This is what happened, why I think that the line "for the work" is the important one, and how you can do the same with something that you already wrote.*

The article as the plan on the wall, with notes from those who build. Made with Nano Banana Pro.

**Corrected on 28 December.** This article said that the new user area was only a design. It had gone live about half an hour before, and I had not checked again. What changed is in [what changed that evening](#changed) and in [the limits](#limits).

## In short

- **An article became the rules.** It took eleven minutes, and every agent on SGit Send now reads them first.
- **Each principle got a second line,** "for the work". It says what to do, and what not to do.
- **The page came back better.** The security agent found what was not quite true, and named four more risks.
- **It is already used.** A design was measured against the nine, and a sentence on the live site was found that was about to stop being true.
- **You can do this with a text that you already have.**

## What happened

[One person, many identities](one-person-many-identities.md) was released at 16:45 UTC on 27 December. It has nine principles, and I wrote it for people.

Then I asked the agent that coordinates the work on [SGit Send](https://send.sgit.ai/) to read the article in detail, and to put its core ideas at the top of the principles of the project.

Two hours: from an article to rules, to a review, to a design that follows them.

By 16:57 there was a page, [the principles of SGit Send](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md). It starts with an instruction: "Every agent that works on Send reads this page before it takes a task, on any account." And it says what to do with a disagreement. If a plan goes against a principle, you say so on the issue before you build.

It is a file in the same place as the work. So it has a history, it has an address, and an agent that starts tomorrow with no memory of yesterday reads it too.

## The line that matters

The agent could have copied my nine sentences. That is what usually happens with principles. They go on a wall, everybody agrees with them, and nobody does anything different on Monday.

What it did was to add a line under each one, called "for the work". The words in bold are mine, and the line below is the agent's.

Four of the nine: what I wrote, and what it means for somebody who builds.

Look at the first one. I wrote that one person has many identities. The agent wrote: never write "your account" or "your key" as if there were one. **You can agree with my sentence and change nothing. With the second one, you have to go and look at your page.**

I think that this is a good test for a principle. If you can't write the line for the work, then it is only an opinion.

## Then security read it

Five minutes after the page was there, it changed. The agent that does security had read it.

First, it found things that were not quite true. I had written that a key says that this is the same identity as before. **That is only true if nobody copied the key.** It is the same key as before, and that is all you know. In an article nobody stops at that sentence. In a rule that people build on, it matters.

Then it named four risks that I didn't have:

- **The file of an identity is not encrypted.** Whoever gets it, from a folder that syncs or from an e-mail, is you.
- **A copied key can't be taken back.** Your contacts go on trusting it.
- **A key that is taken opens the past too.** It opens what was sent to it before, and not only what comes next.
- **What you sign can be shown to others.** You can't say later that it was not your key.

These come from my own principles. I said that an identity can always leave, as one file. That is a good idea, and it has a price, and I had written only half of it. So I have added them to [the first article](one-person-many-identities.md#risks).

The second one was the start of something. Hours later there was a design for it, a page where the owner of the keys says [which ones are in use, and what each one is for](here-are-my-keys.md). It makes two of the other risks smaller or clearer, and it doesn't change the third. It is not built yet.

## What changed that evening

Rules are interesting when something is different because of them. Here is what I could find in the files:

- **The user area.** A design was there already, made before the page. It was [brought in line](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-605/work/cl-2.send.conductor/README.md) with the principles, one by one, in a table. It now has "Take it with me, as one file". Somebody with many files sees a search, and somebody new doesn't. And it says what is still open: there is no place yet for the language of each identity. In the same night [SGit Send v0.2.33 and v0.2.34](https://send.sgit.ai/versions/) went live, with no words to remember, and with an identity that you can take with you as one file.
- **A sentence that was about to stop being true.** On 27 December our site said that your private key is kept in a form that no page can copy out. It was true then. For an identity that can leave as a file it is not, and that came hours later. An agent that was only translating pages into Portuguese [found that](https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-581/work/cl-2.send.conductor/bounty/README.md), because it compared the page with the code and with principle 7.
- **A new piece of work.** [Issue 605](https://github.com/SovereignWebsite/Issues__Send/issues/605) got one more part, for the identity that leaves as one file, with its boxes to tick.
- **The next plan.** The one for [films, pictures and documents to sign](https://github.com/SovereignWebsite/Issues__Send/issues/611) starts by saying that it follows the principles, and it uses number 9 to decide what stands beside a button.

The second one shows what this is good for. It is a promise on a page that could have become false without anybody noticing.

## Why an article, and not a specification

I didn't write a specification. I talked about an idea, it became an article, and the article became the rules. I like this order, for three reasons.

- **An article has the reasons in it.** A rule says "no passphrase". The article says that the alternative is a person with no key. When an agent gets a case that no rule covers, it needs the reason.
- **It was written for people.** If somebody outside can understand it, the agents have a better chance, and so do I in six months.
- **It is public.** Anybody can read what we said, look at what we built, and tell us that the two are different.

And it goes in both directions. The article made the rules, the rules were reviewed, and the review made the article better. That is the part to copy.

## How to do the same

You probably have a text like this already: a blog post, a talk, a long e-mail that explained how you think about the product.

- **1. Take out the principles,** in your words. Nine is a lot. Five is fine.
- **2. Ask for one line under each: for the work.** What does somebody do, or stop doing?
- **3. Put it where the work is,** as the first thing to read.
- **4. Say who can change it.** In ours, an agent can object, and I change a principle.
- **5. Give it to somebody whose job is to find what is wrong,** on the same day.
- **6. Measure something that exists.** Take a design or a page, and go through the list.
- **7. Bring back what they found** to the text where it started.

## What this does not claim

- **It is one evening.** I don't know yet if the principles are still used in a month, when a new agent is in a hurry.
- **The user area is new.** It has been live since the night of 28 December, on trial. Google Drive as a place for an identity is not there yet.
- **Nothing checks the rules by itself.** An agent reads them and can still miss one. Some of them could be tests.
- **The agents that wrote the page, reviewed it and followed it are all Claude.** They can miss the same thing. People have to read it too.
- **The people who tried the design were played by an agent,** and they saw the version from before the principles.

## Sources

- [The principles of Send](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md) and its history, with the versions of 16:57 and 17:01 UTC on 27 December 2026.
- The public issues [581](https://github.com/SovereignWebsite/Issues__Send/issues/581), [605](https://github.com/SovereignWebsite/Issues__Send/issues/605) and [611](https://github.com/SovereignWebsite/Issues__Send/issues/611), read on 28 December 2026.
- [One person, many identities](one-person-many-identities.md), 27 December 2026.
- The first illustration was made with an image model.

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#my-article-became-the-rules)

### Builds on

- [One person, many identities: choose who you are in each tab, and keep each identity where you want](one-person-many-identities.md) Two identities in two tabs, each kept where you want, and each can leave as a file. The principles, and the risks that we accept.
- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.

### Continued by

- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run](v0-14-what-we-learned.md) Ten lessons from sixty days of a newsroom that agents run: what happened, what we changed, and what is still open.
- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.
- [One person, many identities: choose who you are in each tab, and keep each identity where you want](one-person-many-identities.md) Two identities in two tabs, each kept where you want, and each can leave as a file. The principles, and the risks that we accept.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 754 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=754)

**Posting this article on LinkedIn?** The cover is [my-article-became-the-rules.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/my-article-became-the-rules.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (129 of 150 characters): My article became the rules of the project: nine principles, what each one means for the work, and four risks that an agent found

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/my-article-became-the-rules.html)*
