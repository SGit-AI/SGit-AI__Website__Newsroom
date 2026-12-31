---
title: Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps
date: 2026-12-31
author: Dinis Cruz
author_url: about/index.html
summary: On 8 February I made the first commit of an app that sends one encrypted file. On 31 December there are 520 public repositories that we could count, 90,679 commits from this year, 785 articles, and teams of agents that run every day. This is the year in numbers and in maps: the four tries that led to SGit Send, the themes of this newsroom month by month, how each product fed the next one, two Wardley maps, and how I went from carrying messages between agents to working with teams that wake, onboard and review each other.
version: v0.15.27
license: https://creativecommons.org/licenses/by/4.0/
tags: year-in-review, sgit-send, sgit, riskmandate, agent-teams, strategy, wardley-maps, open-source, article
status: published
---

!shot wr-cover.webp | images/ | A year as one path, from an envelope to a picture with a key. Made with Nano Banana 3. | figure

## In short {#in-short}

- **It started with one file.** On 8 February I made the first commit of SG/Send, an app that sends an encrypted file. The year ends with SGit Send, where a picture carries the file and the key can be a QR code. It took four tries.
- **520 public repositories that we could count,** in 12 accounts and organisations on GitHub. 212 of them are the home of one agent, and 71 belong to an agile cell.
- **A commit on 360 of the 365 days.** And 492 of those repositories started in November and December.
- **785 articles in this newsroom,** from 17 August to 30 December. The themes changed, and they fed each other.
- **From carrying messages to a team that runs.** In February I moved each brief by hand. In December agents wake each other, get onboarded, have a licence, and share one list of issues.
- **The strategy, in one line:** own less of the middle. A file in a picture needs no server of ours, and each part that we share serves several products.

## The year in numbers {#numbers}

The work is in public, so an agent could count it. It read the history of each public repository that it could list, and counted each commit once.

!shot wr-numbers.webp | images/ | The year, counted from public repositories and from this site. | 1600 | figure

Many of the commits are the agents' own records: a message, a hand-over, a status. A big number says that a lot of work went through. It doesn't say that anybody uses the result. For several of these products we don't count use, or the numbers are small, and I have [written about that](/articles/what-riskmandate-ai-taught-us.html) too.

## The pulse {#pulse}

There are five days in the year without a commit: 1 January, 5 and 7 February, 16 May and 30 August. The size changed a lot. All of September has 422 commits, and December has 39,678. My pace didn't go up a hundred times. What changed is that the agents write down what they do, in repositories of their own.

!shot wr-pulse.webp | images/ | Commits by month in the public repositories. A darker cell is a busier month for that group. | 1600 | figure

You can read the year in it. January has the libraries that I build on, and infographics. SG/Send and sgit carry the first half. In the summer the briefs turn to risk, and RiskMandate, VoiceDebrief and the sgit site start. In October this newsroom takes the energy. In November it is Web Summit, PrompTugal and the websites. In December it is the agent teams.

## Four tries at sending something {#tries}

!shot wr-tries.webp | images/ | The same wish, four times: what each try was, and what it taught us. | 1600 | figure

**The first try was SG/Send.** The browser encrypts, the server stores what it can't read, and the key is never sent. It was live on 13 February, five days after the first commit. We had paying customers in March, and then: "Users buy credits, test once, and don't come back." It was [a platform without a workflow that needed it](/articles/from-send-to-sgit.html).

**The second try became something else.** To send a folder, you need versions. So in March we copied Git, with everything encrypted before it leaves the machine, and that became [sgit](https://sgit.ai/). This is the try that stayed. Vaults hold our articles, our agents' messages and our apps.

**The third try was the first idea with the new name.** In October send.sgit.ai went live, on the same kind of server. Every new sender needed an access key from us, by hand.

**The fourth try changed the question.** A [knee score](/articles/my-knee-score-next-steps.html) needed a private place for health answers, and we put them in [the person's own Google Drive](/articles/google-as-the-data-store.html). If that works for health, it works for a file. So [Send could run with no server of ours](/articles/send-with-no-server-of-ours.html). Then [the QR code took the key out of the link](/articles/move-the-qr-code-not-the-key.html), and the picture became the envelope. [The first release](/articles/send-0-2-the-first-release.html) came on Christmas Day. [SGit Send](https://send.sgit.ai/) is a beta. For now it does this:

- A secret or a file inside a picture, up to 20 MB, with no account.
- A bigger file through your own Drive, up to 100 MB.
- A letter that is signed, and that only one person can open.
- A small transfer through our server, with an access key. This is what is left of the first try.

It is a year of work to get to something that you can explain in one sentence: here is a picture, and here is its key.

## The themes {#themes}

!shot wr-themes.webp | images/ | Ten themes, by their share of each month. Darker means a bigger share. | 1600 | figure

Four things stand out for me:

- **Governing agents is the constant.** Policies, licences and insurance are in 31% of the articles in October and November, and 28% in December.
- **Websites had their month.** 42% of November, after Web Summit, when [the site factory started to work](/articles/the-site-factory-works.html).
- **Running agent teams went from 8% to 25%,** when we went from a few agents to many.
- **SGit Send and health came in December,** together, because one gave the other its storage.

Ideas also come back. The data room and the vault were named in the briefs of February, before the features that made them. Personas come from The Cyber Boardroom, and personalised news from MyFeeds. Both are paused, and [the thinking stayed](/articles/not-a-straight-line.html).

That is what this newsroom is for. I speak into my phone, an agent checks it against the record, and the idea has a page, a date and a link. The next idea can then stand on it. From October to December there was a new article on 80 of the 92 days, and that steady pulse is what lets an idea change in public.

## How one thing feeds the next {#feeds}

!shot wr-fits.webp | images/ | How one product led to the next. | 1600 | figure

From the outside this can look like too many projects. From the inside, each one is the customer of another one:

- **sgit came from sending a folder,** and this newsroom keeps [its media and its demos](/articles/the-intersection.html) in vaults.
- **The newsroom helped RiskMandate.** Where to keep the key of a vault had been open for six months. Here we needed it badly enough to [solve it in two days](/articles/not-a-straight-line.html).
- **Web Summit gave us PrompTugal.** [Six people and around 250 agents](/articles/ten-days-at-web-summit.html) ran a newsroom for ten days, and [PrompTugal](/articles/promptugal-strategy.html) now covers Portugal.
- **Agile cells gave us websites.** [The cell is the unit](/articles/the-cell-is-the-unit.html): a small team for one piece of work. A [sovereign website](/articles/the-sovereign-website.html) is one of the things that a cell can make.
- **SGit Send and RiskMandate [build each other](/articles/each-one-builds-the-other.html).** A policy travels as a picture, and the team that makes the pictures works under a policy.

## Two maps {#maps}

I use Wardley maps to see the game that I am in. The top is what a person sees. The right is what everybody already has.

!shot wr-map-feb.webp | images/ | February and March: one product, with our server under it. | 1600 | figure

In February everything went through a server that we had to run. It held other people's files, even if we couldn't read them. There was one product, so each part served only that one.

!shot wr-map-dec.webp | images/ | December: several products, on parts that they share and on things that everybody has. | 1600 | figure

By December the map had three changes:

1. **The bottom moved to other people.** Pictures, QR codes, the browser, your own Drive and GitHub are there already. A file that we never hold is a file that we don't have to protect.
2. **The middle is shared.** Keys, vaults, cells and licences each serve more than one product. When one of them gets better, several products do.
3. **The top got wider.** With a shared middle, a new product is a smaller step. That is how health and news could start so late in the year.

This is the innovate, leverage and commoditise pattern that I like so much in [Wardley maps](/articles/why-i-love-wardley-maps.html). We build the new part ourselves, and we lean on what is already everywhere.

## From running agents by hand to teams that run {#agents}

!shot wr-agents.webp | images/ | Six steps in how I work with agents. | 1600 | figure

This is the part of the year that changed my own work.

**In February I was the messenger.** A voice memo became a brief, an agent did the work, and I carried the answer to the next one. It worked: agents wrote 38% of the app's commits in February, and [over 85% from September](/articles/from-send-to-sgit.html).

!shot wr-hands.webp | images/ | In January two thirds of the commits have my name. In December, 14 of 39,678 do. | 1600 | figure

This figure is the change in one picture. In March I made 970 commits with my own name, and it was a busy month. In December I made 14. I am as busy as I was. What I do now is talk, read, decide and say yes or no.

**In October the agents got a clock.** [Twelve agents](/articles/the-agent-team-as-it-runs.html), each with a brief and a behaviour policy, and a conductor that ran them four times a day.

**In November we found the limits.** Around 250 agent names, 224 sessions, and more than 60 working at once. So we had to learn [to stop](/articles/stopping-a-hundred-agents.html), and [to slow down](/articles/start-stop-slow-down.html): one sentence took us from 560 wakes a day to 76.

**In December they became an organisation.** [Messages replaced timers](/articles/the-conductors-are-conducting.html). A maestro looks after the conductors of an account. A new agent goes through joiners, movers and leavers, as a person does, and it gets [a licence to operate](/articles/the-first-licences-to-operate.html) before it works. On 5 December a count of our public repositories found [about 390 seats and 250 types of role](/articles/types-seats-and-sessions.html).

**And then they got a shared memory.** [We run on issues now](/articles/we-run-on-issues-now.html). [Four accounts](/articles/four-accounts-one-list.html), with AI from two companies, read the same list, and the one who makes something doesn't review it.

It works really well, and it is work. Agents have gone past each other, a stop order has arrived late, and [the list of issues grew faster than the work](/articles/six-days-of-github-issues.html). Each of those changed how we do it. What I look for now is the point where I stop being the queue.

## In the open {#open}

The repositories in these numbers are public. What we create here is Apache 2.0 for the code, and CC BY 4.0 for the texts, the formats and the pictures. So you can read how it was made, take it, and change it.

The open part also helped us. An article about [a QR code as an invitation](/articles/the-image-is-the-invitation.html) became something that ChatGPT built. [Another article became the rules](/articles/my-article-became-the-rules.html) that the agents of SGit Send read before a task. And when we get something wrong, [the correction](https://newsroom.sgit.ai/about/corrections.html) has a date too.

## What I take into 2027 {#next}

- **Usage first.** We have built a lot. The next step is people who use it, and who tell us what doesn't work.
- **Own less of the middle.** Your picture, your Drive, your repository, your key.
- **Teams that need less of me.** The agents run at a regular pace now. I want to decide what matters, and not carry messages.
- **Keep the pulse.** Write it down, with a date, and let the idea change.

I said in October that [my two years with AI were the opposite of burning out](/articles/two-years-in-the-opposite.html). This year I have been as productive as I have ever been, and it has been an amazing one. Thank you to everybody who tried something, sent a comment, or told me that it didn't work.

If you want to try one thing from this year, [open SGit Send](https://send.sgit.ai/) and put a message in a picture for somebody.

## How we counted {#sources}

- **My voice memo of 31 December 2026** asked for this article, with the maps and the themes.
- **Repositories:** the list that this site's agent could read on 31 December 2026, and those that our own articles name. The list stops at the 500 with the newer changes, so there can be more. By organisation or account: SovereignWebsite 314, PrompTugal 134, SovereignWeb-Site 24, SGit-AI 18, AgentiCCells 15, the-cyber-boardroom 5, owasp-sbot 3, VoiceDebrief 3, and one each in AgileCells, DinisCruz, Risk-Mandate and SHarness-AI. Each one has a commit from 2026. Private repositories are not in the numbers.
- **Kinds:** by name. An agent's home has "Agent" in its name, and a cell's starts with "AgileCell". A home says that the role exists, and not that an agent runs there today.
- **Commits:** those from 2026 in the main branch of each one, by commit id, by the date of the author. Five of the libraries and books are older than this year. Work on other branches isn't counted. For the SG/Send app this gives 4,434. An [earlier count](/articles/from-send-to-sgit.html), with the full log in October, had 4,476.
- **Names on commits:** 63,273 say Claude, 3,061 my name, and 12,615 GitHub Actions and other automatic ones. The others are agents with names of their own. A session that I started by hand can commit as Claude too.
- **Themes:** by tags and by words in the title, for 785 articles. One article can be in several themes, and 80 are in none.
- **The maps** are our judgement. The order of the tries, and the names of the six steps, are too.
- **The first half of the year** comes from the repositories and from articles that look back, because this newsroom started in August.
