# Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps, sgit.ai

> On 8 February I made the first commit of an app that sends one encrypted file. On 31 December there are 520 public repositories that we could count, 90,679 commits from this year, 785 articles, and teams of agents that run every day. This is the year in numbers and in maps: the four tries that led to SGit Send, the themes of this newsroom month by month, how each product fed the next one, two Wardley maps, and how I went from carrying messages between agents to working with teams that wake, onboard and review each other.

*Source: <https://newsroom.sgit.ai/articles/wrapped-2026.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps

# Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.0.0](versions/wrapped-2026.md) · [newsroom v0.15.27](https://newsroom.sgit.ai/admin/versions.html) · year-in-reviewsgit-sendsgitriskmandateagent-teamsstrategywardley-mapsopen-sourcearticle

***Abstract:** On 8 February I made the first commit of an app that sends one encrypted file. On 31 December there are 520 public repositories that we could count, 90,679 commits from this year, 785 articles, and teams of agents that run every day. This is the year in numbers and in maps: the four tries that led to SGit Send, the themes of this newsroom month by month, how each product fed the next one, two Wardley maps, and how I went from carrying messages between agents to working with teams that wake, onboard and review each other.*

A year as one path, from an envelope to a picture with a key. Made with Nano Banana 3.

## In short

- **It started with one file.** On 8 February I made the first commit of SG/Send, an app that sends an encrypted file. The year ends with SGit Send, where a picture carries the file and the key can be a QR code. It took four tries.
- **520 public repositories that we could count,** in 12 accounts and organisations on GitHub. 212 of them are the home of one agent, and 71 belong to an agile cell.
- **A commit on 360 of the 365 days.** And 492 of those repositories started in November and December.
- **785 articles in this newsroom,** from 17 August to 30 December. The themes changed, and they fed each other.
- **From carrying messages to a team that runs.** In February I moved each brief by hand. In December agents wake each other, get onboarded, have a licence, and share one list of issues.
- **The strategy, in one line:** own less of the middle. A file in a picture needs no server of ours, and each part that we share serves several products.

## The year in numbers

The work is in public, so an agent could count it. It read the history of each public repository that it could list, and counted each commit once.

The year, counted from public repositories and from this site.

Many of the commits are the agents' own records: a message, a hand-over, a status. A big number says that a lot of work went through. It doesn't say that anybody uses the result. For several of these products we don't count use, or the numbers are small, and I have [written about that](what-riskmandate-ai-taught-us.md) too.

## The pulse

There are five days in the year without a commit: 1 January, 5 and 7 February, 16 May and 30 August. The size changed a lot. All of September has 422 commits, and December has 39,678. My pace didn't go up a hundred times. What changed is that the agents write down what they do, in repositories of their own.

Commits by month in the public repositories. A darker cell is a busier month for that group.

You can read the year in it. January has the libraries that I build on, and infographics. SG/Send and sgit carry the first half. In the summer the briefs turn to risk, and RiskMandate, VoiceDebrief and the sgit site start. In October this newsroom takes the energy. In November it is Web Summit, PrompTugal and the websites. In December it is the agent teams.

## Four tries at sending something

The same wish, four times: what each try was, and what it taught us.

**The first try was SG/Send.** The browser encrypts, the server stores what it can't read, and the key is never sent. It was live on 13 February, five days after the first commit. We had paying customers in March, and then: "Users buy credits, test once, and don't come back." It was [a platform without a workflow that needed it](from-send-to-sgit.md).

**The second try became something else.** To send a folder, you need versions. So in March we copied Git, with everything encrypted before it leaves the machine, and that became [sgit](https://sgit.ai/). This is the try that stayed. Vaults hold our articles, our agents' messages and our apps.

**The third try was the first idea with the new name.** In October send.sgit.ai went live, on the same kind of server. Every new sender needed an access key from us, by hand.

**The fourth try changed the question.** A [knee score](my-knee-score-next-steps.md) needed a private place for health answers, and we put them in [the person's own Google Drive](google-as-the-data-store.md). If that works for health, it works for a file. So [Send could run with no server of ours](send-with-no-server-of-ours.md). Then [the QR code took the key out of the link](move-the-qr-code-not-the-key.md), and the picture became the envelope. [The first release](send-0-2-the-first-release.md) came on Christmas Day. [SGit Send](https://send.sgit.ai/) is a beta. For now it does this:

- A secret or a file inside a picture, up to 20 MB, with no account.
- A bigger file through your own Drive, up to 100 MB.
- A letter that is signed, and that only one person can open.
- A small transfer through our server, with an access key. This is what is left of the first try.

It is a year of work to get to something that you can explain in one sentence: here is a picture, and here is its key.

## The themes

Ten themes, by their share of each month. Darker means a bigger share.

Four things stand out for me:

- **Governing agents is the constant.** Policies, licences and insurance are in 31% of the articles in October and November, and 28% in December.
- **Websites had their month.** 42% of November, after Web Summit, when [the site factory started to work](the-site-factory-works.md).
- **Running agent teams went from 8% to 25%,** when we went from a few agents to many.
- **SGit Send and health came in December,** together, because one gave the other its storage.

Ideas also come back. The data room and the vault were named in the briefs of February, before the features that made them. Personas come from The Cyber Boardroom, and personalised news from MyFeeds. Both are paused, and [the thinking stayed](not-a-straight-line.md).

That is what this newsroom is for. I speak into my phone, an agent checks it against the record, and the idea has a page, a date and a link. The next idea can then stand on it. From October to December there was a new article on 80 of the 92 days, and that steady pulse is what lets an idea change in public.

## How one thing feeds the next

How one product led to the next.

From the outside this can look like too many projects. From the inside, each one is the customer of another one:

- **sgit came from sending a folder,** and this newsroom keeps [its media and its demos](the-intersection.md) in vaults.
- **The newsroom helped RiskMandate.** Where to keep the key of a vault had been open for six months. Here we needed it badly enough to [solve it in two days](not-a-straight-line.md).
- **Web Summit gave us PrompTugal.** [Six people and around 250 agents](ten-days-at-web-summit.md) ran a newsroom for ten days, and [PrompTugal](promptugal-strategy.md) now covers Portugal.
- **Agile cells gave us websites.** [The cell is the unit](the-cell-is-the-unit.md): a small team for one piece of work. A [sovereign website](the-sovereign-website.md) is one of the things that a cell can make.
- **SGit Send and RiskMandate [build each other](each-one-builds-the-other.md).** A policy travels as a picture, and the team that makes the pictures works under a policy.

## Two maps

I use Wardley maps to see the game that I am in. The top is what a person sees. The right is what everybody already has.

February and March: one product, with our server under it.

In February everything went through a server that we had to run. It held other people's files, even if we couldn't read them. There was one product, so each part served only that one.

December: several products, on parts that they share and on things that everybody has.

By December the map had three changes:

1. **The bottom moved to other people.** Pictures, QR codes, the browser, your own Drive and GitHub are there already. A file that we never hold is a file that we don't have to protect.
2. **The middle is shared.** Keys, vaults, cells and licences each serve more than one product. When one of them gets better, several products do.
3. **The top got wider.** With a shared middle, a new product is a smaller step. That is how health and news could start so late in the year.

This is the innovate, leverage and commoditise pattern that I like so much in [Wardley maps](why-i-love-wardley-maps.md). We build the new part ourselves, and we lean on what is already everywhere.

## From running agents by hand to teams that run

Six steps in how I work with agents.

This is the part of the year that changed my own work.

**In February I was the messenger.** A voice memo became a brief, an agent did the work, and I carried the answer to the next one. It worked: agents wrote 38% of the app's commits in February, and [over 85% from September](from-send-to-sgit.md).

In January two thirds of the commits have my name. In December, 14 of 39,678 do.

This figure is the change in one picture. In March I made 970 commits with my own name, and it was a busy month. In December I made 14. I am as busy as I was. What I do now is talk, read, decide and say yes or no.

**In October the agents got a clock.** [Twelve agents](the-agent-team-as-it-runs.md), each with a brief and a behaviour policy, and a conductor that ran them four times a day.

**In November we found the limits.** Around 250 agent names, 224 sessions, and more than 60 working at once. So we had to learn [to stop](stopping-a-hundred-agents.md), and [to slow down](start-stop-slow-down.md): one sentence took us from 560 wakes a day to 76.

**In December they became an organisation.** [Messages replaced timers](the-conductors-are-conducting.md). A maestro looks after the conductors of an account. A new agent goes through joiners, movers and leavers, as a person does, and it gets [a licence to operate](the-first-licences-to-operate.md) before it works. On 5 December a count of our public repositories found [about 390 seats and 250 types of role](types-seats-and-sessions.md).

**And then they got a shared memory.** [We run on issues now](we-run-on-issues-now.md). [Four accounts](four-accounts-one-list.md), with AI from two companies, read the same list, and the one who makes something doesn't review it.

It works really well, and it is work. Agents have gone past each other, a stop order has arrived late, and [the list of issues grew faster than the work](six-days-of-github-issues.md). Each of those changed how we do it. What I look for now is the point where I stop being the queue.

## In the open

The repositories in these numbers are public. What we create here is Apache 2.0 for the code, and CC BY 4.0 for the texts, the formats and the pictures. So you can read how it was made, take it, and change it.

The open part also helped us. An article about [a QR code as an invitation](the-image-is-the-invitation.md) became something that ChatGPT built. [Another article became the rules](my-article-became-the-rules.md) that the agents of SGit Send read before a task. And when we get something wrong, [the correction](https://newsroom.sgit.ai/about/corrections.html) has a date too.

## What I take into 2027

- **Usage first.** We have built a lot. The next step is people who use it, and who tell us what doesn't work.
- **Own less of the middle.** Your picture, your Drive, your repository, your key.
- **Teams that need less of me.** The agents run at a regular pace now. I want to decide what matters, and not carry messages.
- **Keep the pulse.** Write it down, with a date, and let the idea change.

I said in October that [my two years with AI were the opposite of burning out](two-years-in-the-opposite.md). This year I have been as productive as I have ever been, and it has been an amazing one. Thank you to everybody who tried something, sent a comment, or told me that it didn't work.

If you want to try one thing from this year, [open SGit Send](https://send.sgit.ai/) and put a message in a picture for somebody.

## How we counted

- **My voice memo of 31 December 2026** asked for this article, with the maps and the themes.
- **Repositories:** the list that this site's agent could read on 31 December 2026, and those that our own articles name. The list stops at the 500 with the newer changes, so there can be more. By organisation or account: SovereignWebsite 314, PrompTugal 134, SovereignWeb-Site 24, SGit-AI 18, AgentiCCells 15, the-cyber-boardroom 5, owasp-sbot 3, VoiceDebrief 3, and one each in AgileCells, DinisCruz, Risk-Mandate and SHarness-AI. Each one has a commit from 2026. Private repositories are not in the numbers.
- **Kinds:** by name. An agent's home has "Agent" in its name, and a cell's starts with "AgileCell". A home says that the role exists, and not that an agent runs there today.
- **Commits:** those from 2026 in the main branch of each one, by commit id, by the date of the author. Five of the libraries and books are older than this year. Work on other branches isn't counted. For the SG/Send app this gives 4,434. An [earlier count](from-send-to-sgit.md), with the full log in October, had 4,476.
- **Names on commits:** 63,273 say Claude, 3,061 my name, and 12,615 GitHub Actions and other automatic ones. The others are agents with names of their own. A session that I started by hand can commit as Claude too.
- **Themes:** by tags and by words in the title, for 785 articles. One article can be in several themes, and 80 are in none.
- **The maps** are our judgement. The order of the tries, and the names of the six steps, are too.
- **The first half of the year** comes from the repositories and from articles that look back, because this newsroom started in August.

## Threads

Startups & strategyAgents & policyVaults & method[This article as a graph →](graphs.md#wrapped-2026)

### Builds on

- [What riskmandate.ai taught us: a great delivery system, and not enough people to deliver to](what-riskmandate-ai-taught-us.md) RiskMandate's website had good ideas and an amazing way to deliver them. It didn't have enough people who used it. What the record says, and what comes next.
- [From sending a file to sgit: eight months of SG/Send, told by its own briefs and commits, and how a file-sharing service became encrypted version control and vaults](from-send-to-sgit.md) Eight months of SG/Send, checked against its own briefs and commits: how file sharing became sgit and vaults, the pace, and what the market said.
- [My Knee Score, the next steps: why we moved from SGit vaults to Google sign-in and Drive, what that removed, the user experience as the next problem, and a go-to-market that starts with people using it](my-knee-score-next-steps.md) My Knee Score is live. We moved it from SGit vaults to Google sign-in and Drive; now the work is the experience, and the go-to-market is people using it.
- [Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now](google-as-the-data-store.md) Google as the data store: sign in with Google, keep data in the person's own Drive, run no backend, and state the limits plainly.
- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.
- [Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know](move-the-qr-code-not-the-key.md) Take the key out of the # in SGit Send's links: give people the site and a QR code, sealed to their public key, as pki.sgit.ai already does.
- [Send has its first release: put a file, a folder or a password in a picture, and send it in any chat](send-0-2-the-first-release.md) The first release of SGit Send: a file, a folder or a password goes in a picture. What it does, one real try, and what is missing.
- [The site factory works: three AgentiCCells sites made by hand, then one made by a commit in two minutes and thirty-nine seconds, live over https with a first version written by Claude Code, and the long list of what it took to make something that hard look easy](the-site-factory-works.md) Three AgentiCCells sites by hand, then one by a commit: live over https in 87 seconds, a first version by Claude Code at 159.
- [Not a straight line: working for RiskMandate by working on the newsroom, and why the thinking is never wasted](not-a-straight-line.md) Working on the newsroom solved RiskMandate's oldest problem in two days: progress is not a straight line, and the thinking is never wasted.
- [The intersection: SGit, SHarness, Agent Behaviour Policies, RiskMandate and AgentiCCells as one stack of separate companies, now with real customers, real usage and real examples, one ladder of offers on every site, and a plan to align them all](the-intersection.md) SGit, SHarness, ABP, RiskMandate and AgentiCCells as one stack of separate companies, with real usage and one ladder of offers on every site.
- [Ten days at Web Summit: what six people and around 250 agents built between 3 and 13 November, in order, and the series of articles that will tell each part](ten-days-at-web-summit.md) Six people and around 250 agents, ten days at Web Summit: what we built, in order, and the series that will tell it.
- [The strategy for PrompTugal.news, from its editor: revenue that pays journalists, contributors who keep earning from what they made, a newsroom that breaks news and is a source of data, Portuguese public data turned into feeds and APIs that people and LLMs can use, everything we make under Creative Commons, a London correspondent office, two languages, and Nieman Lab's 2027 predictions as the first example](promptugal-strategy.md) PrompTugal.news has one core principle: earn the revenue that pays its journalists, and release what it makes under Creative Commons for others to use.
- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [The sovereign website: a pivot brief for agenticcells.ai, what the site says today and what it should say next, sovereignty as the headline, a website you own, control, change and can run anywhere, the deliverables explained, the infographics to draw, five homepage designs to choose from, and the partner programme and examples that already prove it](the-sovereign-website.md) A pivot brief for agenticcells.ai: lead with sovereignty, show the deliverables, draw the infographics, and make five homepage designs.
- [Each one builds the other: RiskMandate made SGit Send possible, and now a policy can be a picture that you send](each-one-builds-the-other.md) RiskMandate is how we built SGit Send with agents, and now a policy can be a signed picture, with its hook and its licence inside. There is one to try.
- [Why I love Wardley maps: the best of ours, how I read one, and a map inside a map inside a map](why-i-love-wardley-maps.md) The best of our Wardley maps with their context, why the technique matters, one map read as a story, and a map inside a map inside a map.
- [The agent team as it runs: one person, twelve agents, encrypted vaults, and a mailbox nobody sends from](the-agent-team-as-it-runs.md) Twelve agents on dedicated accounts, encrypted vaults as the only memory, messages as files, a folder per person, and a mailbox nobody sends from.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake, 560 wakes a day cut to 76 with one sentence, 39 schedules changed in 30 seconds, three warnings from the seven-day limit handled, and 34 agents moved to a completely separate account in four hours, which is what sovereignty and resilience look like in practice](start-stop-slow-down.md) How a large agent team is started, stopped, slowed and moved to an isolated account: eighteen days, 8,027 commits, one hand brake.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.
- [We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai](we-run-on-issues-now.md) How a day of talking became 209 public issues that agents take and close, what went wrong, and what is coming to SGit Send.
- [Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not](six-days-of-github-issues.md) Six days on a public list: 368 issues, 146 pull requests and a release. What works, what does not, and what waits for me.
- [The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view](the-image-is-the-invitation.md) ChatGPT took our QR article and designed the envelope: cards whose art carries bytes and whose words say what arrived and how to open it.
- [My article became the rules of the project: nine principles, what each one means for the work, and four risks that an agent found](my-article-became-the-rules.md) Eleven minutes from an article to rules that every agent reads, and five more until security found what was missing.
- [Two years in, the opposite: an essay about burning out on AI that I could not buy, and why my two years of AI have been the most productive of my career](two-years-in-the-opposite.md) An essay about burning out on AI that I could not buy, three paragraphs and a subscription; and why my two years of AI were the opposite.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 788 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=788)

**Posting this article on LinkedIn?** The cover is [wrapped-2026.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/wrapped-2026.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (80 of 150 characters): Wrapped 2026: from one encrypted file to teams of agents, in numbers and in maps

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/wrapped-2026.html)*
