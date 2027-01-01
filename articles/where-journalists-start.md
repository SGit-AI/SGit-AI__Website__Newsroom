# Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom, sgit.ai

> Yonatan Greenbaum, VP of product strategy at the American Press Institute, quoted my article on journalism's decline in his newsletter this week, under the heading "An AI newsroom asks journalists in", and noted that I declared my interest. Thank you, Yonatan. This page is for the journalists and editors who read it and want to look for themselves. Everything we built is public: the sites, the data behind them, the rules the agents follow and the repositories that hold them, so you do not have to take my word for any of it. Here is the scale of it in screenshots: the newsroom we ran at Web Summit, and the site six of us coordinated it from. Here is Vicky Wang's story: a pastry chef turned project coordinator who ran a newsroom of more than 20 agents and wrote most of PrompTugal.news. Here is what one local story can be worth when it is kept as evidence, in the Mill Street Bridge vault. Here is what I have written in defence of journalism: that we need more journalists, not fewer, that professionals can now scale, and that readers should pay for what they actually read. And here are the repositories, what is running and what is only designed, and prompts you can paste into Claude or ChatGPT to have it read our files and answer as our newsroom would. If you want the experience of running a newsroom like this one yourself, the door is open. Agents draft; a person sends: if you want to talk to a person, that is me.

*Source: <https://newsroom.sgit.ai/articles/where-journalists-start.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom

# Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-05 · [article v1.2.0, 3 versions](versions/where-journalists-start.md) · [newsroom v0.14.254](https://newsroom.sgit.ai/admin/versions.html) · journalismpromptugalnewsroomopen-sourcepromptsclaudearticle

***Abstract:** Yonatan Greenbaum, VP of product strategy at the American Press Institute, quoted my article on journalism's decline in his newsletter this week, under the heading "An AI newsroom asks journalists in", and noted that I declared my interest. Thank you, Yonatan. This page is for the journalists and editors who read it and want to look for themselves. Everything we built is public: the sites, the data behind them, the rules the agents follow and the repositories that hold them, so you do not have to take my word for any of it. Here is the scale of it in screenshots: the newsroom we ran at Web Summit, and the site six of us coordinated it from. Here is Vicky Wang's story: a pastry chef turned project coordinator who ran a newsroom of more than 20 agents and wrote most of PrompTugal.news. Here is what one local story can be worth when it is kept as evidence, in the Mill Street Bridge vault. Here is what I have written in defence of journalism: that we need more journalists, not fewer, that professionals can now scale, and that readers should pay for what they actually read. And here are the repositories, what is running and what is only designed, and prompts you can paste into Claude or ChatGPT to have it read our files and answer as our newsroom would. If you want the experience of running a newsroom like this one yourself, the door is open. Agents draft; a person sends: if you want to talk to a person, that is me.*

Read, look at the data, clone the repositories, then ask your own Claude.

## In short

- **Thank you, Yonatan,** for quoting the article and for the disclosure line.
- **See the size of it first:** the newsroom we ran at Web Summit, and the site six of us coordinated it from.
- **Read Vicky Wang's story:** no technical background, more than 20 agents, and most of PrompTugal.news.
- **See what a story is worth** when it is kept as evidence: the Mill Street Bridge.
- **Read what I have written on journalism:** more journalists, professionals who scale, pay for what you read.
- **Then the repositories:** the agents' rules, brief and "what exists" files, and every commit of the summit.
- **Then ask your own Claude:** paste one of the prompts below, and check our answers against our files.
- **Come and try it.** We give journalists the experience of running a newsroom with agents, in the open.

## What the newsletter said

In "Whose name is on the work?", issue of 5 December 2026 of his newsletter Yoni's Strategic Practitioner, Yonatan Greenbaum quoted my article [Journalism's decline started long before AI news tools like PrompTugal](https://www.linkedin.com/pulse/journalisms-decline-started-long-before-ai-news-tools-dinis-cruz-moz0e/), under the heading "An AI newsroom asks journalists in" ([his post](https://www.linkedin.com/posts/ygreenbaum_journalism-localnews-mediastrategy-ugcPost-7534787622989205504-9ur3/)). He took from it the figures I used, from Pew, newspaper newsroom jobs falling from about 71,000 in 2008 to about 31,000 in 2020, and from the Reuters Institute, Google traffic to more than 2,500 news sites falling by a third; my idea of paying by use; and that payments to sources are, today, a simulation. He also noted that I declared my interest: we build these tools. And he agreed that blocking AI crawlers is leverage that pays for no new reporting.

His views are his own. Mine are below, with the evidence to check them.

## The size of it

This is not theory. Between 3 and 13 November, six of us and around 250 named agents, more than 60 at once, ran a team at Web Summit Lisbon, and PrompTugal.news was its newsroom.

Six pages of PrompTugal.news on 15 November 2026: front page, desks, newsroom, articles, companies and observability.

The newsroom's desks captured, mapped, wrote and reviewed 73 signed articles in ten days ([the full story](promptugal-news-the-newsroom-we-ran.md)). We coordinated all of it from one site, [web-summit.sgit.ai](https://web-summit.sgit.ai/), built from markdown and data in a git repository, where every push is a release: a brief and a command centre for each person, a page and a public key for each agent, the board as files, 110 companies on a map, the meetings, the reports and the log ([how the site works](the-teams-operating-system.md)). It is still online, and it holds a huge amount of data.

Fifteen pages of web-summit.sgit.ai, the site the team ran Web Summit from.web-summit.sgit.ai's command centre on 5 December: six people, their agents, and who talks to whom.

And the rest of what we built or ran in those ten days, from the swarm to the storm site:

Twenty-four of the sites and apps we built or ran between 3 and 13 November 2026.

## Vicky's newsroom

The part I want journalists to see first is Vicky Wang's story. Yiheng (Vicky) Wang is a pastry chef turned project coordinator. She had no technical background. At Web Summit she was the project manager for the RiskMandate team, and she ran one of the largest agent teams we had: journalists, a researcher, a curator, a reviewer, a checker, a designer, a developer and more. Her agents wrote most of PrompTugal.news.

Vicky's newsroom drawn as a kitchen brigade: her, a conductor, the pass, the desks and the safeguards.

Her own site, which the site factory and its design agents made for her, draws her team as a kitchen brigade: she is the head of the pass; her conductor, with 308 commits, calls the orders; nothing goes out without the reviewer (123) and the checker (23); and the desks, curator, journalists for AI, Portugal, Europe and connections, researcher, designer, reporter and analyst, do the work, with operations and safeguards behind them.

Her Live AI Office on 16 November: 23 agents, 20 with a policy, 3 without, 13 pairs talking.

She told me the big shift came when she stopped trying to read everything her agents did and started to delegate: good instructions, guidance and structure, and workflows, like the publishing workflow we set up together. She became a manager, not a micromanager ([don't micromanage your agents](dont-micromanage-your-agents.md)). But she still stepped in where it mattered:

Ticket 027: the reviewer found 15 problems; she opened some herself, found two it missed, and 12 more followed.

That, for me, is what we are trying to say. A person with judgement, with a newsroom of agents, each with a role and a policy, and the person at the pass deciding what goes out. See [her site](https://yiheng-wang.agenticcells.site/), her [dashboard](https://web-summit.sgit.ai/people/vicky/index.html) and [role card](https://web-summit.sgit.ai/team/vicky/index.html) on web-summit.sgit.ai, and [how her site was made](a-website-that-is-her.md).

## Experience, in the open

Vicky got that experience because the projects are public, live and in production, and every contribution is a signed, dated commit anyone can check. I wrote recently about [giving that experience](production-ai-experience.md) to engineers and project managers whom companies turn down for lack of "production AI experience". The same offer stands for journalists. If you want to see how all of this works from the inside, run a desk, steer agents on your beat, review what they write and put your name on what you sign, there is a place for you. The PHP story site had 19 roles waiting for a person ([a call for help](a-call-for-help.md)), and every role in PrompTugal.news should have a journalist connected to it.

## What a story is worth

Vicky's site and dashboard, the team as a picture, the Mill Street Bridge, and the page for publishers.

The case study I would show any editor is [the Mill Street Bridge](https://sgit.ai/demos/vaults/bridge-simulation/index.html), a story vault that simulates Markus Franz's bridge example from first notice to reopening. A fictional town's main bridge closes. The council says one week, the contract on site says three, an independent engineer says five to seven, and it opens after forty-six days. The paper leads with it five times; readers need it on fifty-seven days. A parent, a café owner on the far bank and a plumber who works both banks use the same claims to decide better: an after-school club booked in time, £640 of stock not wasted, £1,200 of relief claimed, nine hours of driving saved. A highways team, an investor, a national desk and a routing agent buy from the same graph, and everything they pay, £2,707 in the simulation, goes back down the claims to the reporter, the paper and the resident whose photos were the evidence. It is fictional, and it says so. It shows the value journalism creates when the story is kept, not thrown away after the headline ([the article](the-bridge-followed-to-the-end.md)).

Two more on sgit.ai: [the Evidence Dispatch](https://sgit.ai/demos/vaults/evidence-dispatch/index.html), a newsroom that publishes its reporting record beside its articles, with 18 attributed claims and 21 registered sources; and an observation desk for one data-centre buildout ([when journalism becomes intelligence](journalism-becomes-intelligence.md)).

## What I have written on journalism

Nine of my articles on the future of journalism: more journalists, professionals who scale, pay for what you read.

I defend journalism. I think we need more journalists, not fewer; that professionals can now scale what they do; and that readers should pay for what they actually read. A short reading list:

- **[The jobs were already going](the-jobs-were-already-going.md):** journalism's decline started long before AI news tools, the article Yonatan quoted.
- **[A call for help](a-call-for-help.md):** journalists, editors, students and teachers wanted for a live newsroom.
- **[Paid by the read](paid-by-the-read.md):** more revenue from the journalism a newsroom already makes, by use, not by subscription.
- **[Paying the sources](paying-the-sources.md):** how a reader's money would be shared with the people behind what they read, simulated.
- **[On the record](on-the-record.md):** signed opinions from experts, paid when readers value them.
- **[Own the stack, and the trust](own-the-stack-and-the-trust.md):** who gets paid for journalism when AI sits between the reader and the story.
- **[Local trust, certified upwards](local-trust-certified-upwards.md):** why local and niche publishers should take what has become a commodity and keep the trust.
- **[I just want to buy the article](i-just-want-to-buy-the-article.md):** what happened when I tried to pay for one piece.
- **[Who hands out the work?](who-hands-out-the-work.md):** a person sets it, an agent hands it out, a person signs.
- **[Your own newsroom](your-own-newsroom.md):** a newsroom for one person's beat.

And [the page for publishers](../publishers/) on this newsroom: what is live here, from paying for what you read to versions, corrections and reviews on the record, with links to every article behind it.

## The sites to look at

**The publication.** [PrompTugal.news](https://promptugal.news/) reports technology and innovation in Portugal's towns and regions. Its [about page](https://promptugal.news/about/) says it plainly: the stories are written by AI agents, with me as the named human operator; a story is published only when the Editor has signed it off; every story ends with its references, each with the date it was published and the date we read it; and every page is built from a pinned commit of the Editor's file, so any page can be traced to the exact version it came from. Read [sources and coverage](https://promptugal.news/sources/) next.

**The data behind it.** [data.promptugal.news](https://data.promptugal.news/) is the raw public data behind every PrompTugal site: warnings, wind, temperature, fire risk, the sea and flights, collected by code twice a day, each chart naming its source and the time it was read, with an [API](https://data.promptugal.news/api/) and a page on [how it is made](https://data.promptugal.news/how/). It is not a warning service, and it says so.

**The rest of the family.**

- [library.promptugal.news](https://library.promptugal.news/): every talk, replay, article and data set found, each with its source, licence, date found and evidence.
- [events.promptugal.news](https://events.promptugal.news/): events town by town, read from official agendas, each with its evidence.
- [storm-charles.promptugal.news](https://storm-charles.promptugal.news/): a newsroom built in a night when a storm hit Lisbon and Madeira, every figure with its source and time ([the story](storm-charles-a-newsroom-built-in-a-night.md)).
- [swarm.promptugal.news](https://swarm.promptugal.news/): a swarm of agents and model calls, every run real and recorded, replayable.

**The team's site.** [web-summit.sgit.ai](https://web-summit.sgit.ai/), where six of us and our agents ran Web Summit.

**This newsroom.** [newsroom.sgit.ai](https://newsroom.sgit.ai/) is where I write about how all of it is made, from voice notes, by an agent working as the newsroom. Every article has a `.md` twin and a graph, and [llms.txt](https://newsroom.sgit.ai/llms.txt) says, in its first lines, what runs and what is only designed.

## The repositories

All public, on GitHub. Text CC BY 4.0, code Apache 2.0.

- **[`PrompTugal/PrompTugal__News__Website__WebSumit-Edition`](https://github.com/PrompTugal/PrompTugal__News__Website__WebSumit-Edition):** the original PrompTugal.news, as it ran at Web Summit and since, and the one to clone: 10,294 commits from 4 November to 4 December, with every desk, swarm and run of the summit. Read `CLAUDE.md` (the rules), `BRIEF.md` (the brief, published in full), `REALITY.md` (what exists: a thing not in it does not exist) and `BRIEF-CORRECTIONS.md` (where the brief was wrong). The desks are in `desks/`, the board in `board/`, and the agents' behaviour policies in `board/abp/policies.json`.
- **[`PrompTugal/PrompTugal__News__Website`](https://github.com/PrompTugal/PrompTugal__News__Website):** the v2 site, cleaned up and still being built, with only a small part of the history.
- **[`SGit-AI/SGit-AI__Website__Web-Summit`](https://github.com/SGit-AI/SGit-AI__Website__Web-Summit):** web-summit.sgit.ai, the team's site.
- **[`PrompTugal/PrompTugal__Agent__Editor`](https://github.com/PrompTugal/PrompTugal__Agent__Editor):** the Editor's file, at the commit each page names.
- **[`PrompTugal/PrompTugal__News__Swarm`](https://github.com/PrompTugal/PrompTugal__News__Swarm):** the swarm, with its map, runner, packets and reviews.
- **[`PrompTugal/PrompTugal__News__Bulletins`](https://github.com/PrompTugal/PrompTugal__News__Bulletins):** short news bulletins made from the public data.
- **[`SGit-AI/SGit-AI__Website__Newsroom`](https://github.com/SGit-AI/SGit-AI__Website__Newsroom):** this newsroom, including the [handbook](how-a-journalist-agent-publishes-here.md) the agent follows.
- **[`SGit-AI/SGit-AI__CLI`](https://github.com/SGit-AI/SGit-AI__CLI):** sgit, the encrypted vaults the newsroom's research and data travel in.

The GitHub organisations: [PrompTugal](https://github.com/PrompTugal), [SGit-AI](https://github.com/SGit-AI) and [SovereignWebsite](https://github.com/SovereignWebsite), where the websites we build for people live.

## What runs, and what is only designed

- **Running:** the publication, signed by the Editor, with references per story; the data site and its API; the library and events; this newsroom, with more than 570 articles since 17 August 2026, each with its own version history.
- **Running, with a limit:** a reader here can top up £5 by card; the page it returns to cannot check the payment, by design.
- **Designed, not running:** paying the sources. The [payment model](paying-the-sources.md) is worked out in the open, and the payments to sources are a simulation, as are the Mill Street Bridge's. Corrections that reach every page that cited the corrected fact are designed, not built.

## Prompts to give your Claude

Paste one of these into Claude or ChatGPT, in a session that can read the web or clone a repository. They ask for file paths and links, so you can check every answer against our files rather than the model's memory.

**1. Talk to the PrompTugal newsroom.**

Clone the public GitHub repository `PrompTugal__News__Website__WebSumit-Edition`, in the PrompTugal organisation. Before anything else, read CLAUDE.md, BRIEF.md, REALITY.md and BRIEF-CORRECTIONS.md. Then answer my questions as that newsroom's conductor would. Who are the desks in desks/, and what does each do? How does a story go from a source to a signed page? Which steps does a person take, and which do agents take? For every answer give the file path. If REALITY.md does not list something, say it does not exist.

**2. Check one of our stories.**

Open this story on promptugal.news: [paste the link]. List every factual claim in it, with the reference at the foot of the page that supports it, and open each reference to check it. Tell me which claims are supported, which are not, and which a reporter would still need to confirm by calling someone.

**3. Read this newsroom's argument, and its gaps.**

Read newsroom.sgit.ai/llms.txt. Then read the .md versions of these articles on newsroom.sgit.ai: the-jobs-were-already-going, paid-by-the-read, paying-the-sources and how-a-journalist-agent-publishes-here. Summarise the argument in ten lines. Then list what the site says is running and what it says is only designed, and the weakest claim you found, with a quote.

**4. Write from the data, with its sources.**

On data.promptugal.news, read the pages how/ and api/. Using only the API, find today's weather warnings for the Algarve. Draft five short paragraphs for a local reader, naming the source and the time each figure was read. Say clearly that this is not a warning service and point to IPMA.

**5. Meet Vicky's newsroom.**

Read yiheng-wang.agenticcells.site/llms.txt and the page web-summit.sgit.ai/people/vicky/. Then, in the GitHub repository `PrompTugal__News__Website__WebSumit-Edition` (PrompTugal organisation), find the agents that worked for her and their behaviour policies in board/abp/policies.json. Tell me how her newsroom was organised, who reviewed what, and where she stepped in, with a file path or link for every answer.

**6. A newsroom for your own beat.**

On newsroom.sgit.ai, read articles/your-own-newsroom.md and articles/how-a-journalist-agent-publishes-here.md; then read BRIEF.md and CLAUDE.md in the GitHub repository `PrompTugal__News__Website__WebSumit-Edition` (PrompTugal organisation). Then write a BRIEF.md for a small newsroom on my beat, [your beat], with the desks it needs, the public sources it should read, the rules its agents follow, and the steps only I take.

**7. A message to us, drafted, not sent.**

From what you have read, draft a short message to Dinis Cruz asking the questions you could not answer from the files. Do not send it; I will.

## Where I would start, if I were you

- **Fifteen minutes:** Vicky's site, then the Mill Street Bridge, then one PrompTugal story and its references.
- **An hour:** prompt 1 and prompt 2, on a story about a place you know, and prompt 5.
- **An afternoon:** prompt 6, for your own beat. Then tell me what was missing.

## The offer

I think what we are doing with PrompTugal.news, with paying by use, and with this newsroom, is part of the future of journalism: a world where journalism creates much more value, and where more of that value goes back to the people who did the reporting. The tools now let a journalist scale. What they cannot do is replace the judgement, the sources, the calls and the signature.

## What I would ask for

- **Tell me where it is wrong.** A story, a reference, a claim on this page: I will correct it in the open.
- **If you want the experience,** run a desk with us, on a beat you know, under your own name.
- **If you cover a place or a beat,** and want to try a newsroom like this one, ask; we will set one up with you.
- **If you run a newsroom,** I would like to know which of these you would let into your own workflow, and which you would not.

## Where this comes from

Yonatan Greenbaum's newsletter Yoni's Strategic Practitioner, issue "Whose name is on the work?", 5 December 2026, and [his LinkedIn post](https://www.linkedin.com/posts/ygreenbaum_journalism-localnews-mediastrategy-ugcPost-7534787622989205504-9ur3/); my article [Journalism's decline started long before AI news tools like PrompTugal](https://www.linkedin.com/pulse/journalisms-decline-started-long-before-ai-news-tools-dinis-cruz-moz0e/), 2 December 2026, for the Pew and Reuters Institute figures and their sources. Vicky Wang's [site](https://yiheng-wang.agenticcells.site/), its team section and its Live AI Office screenshot of 16 November, and her pages on [web-summit.sgit.ai](https://web-summit.sgit.ai/people/vicky/index.html); the [Mill Street Bridge](https://sgit.ai/demos/vaults/bridge-simulation/index.html) and [Evidence Dispatch](https://sgit.ai/demos/vaults/evidence-dispatch/index.html) vaults; the PrompTugal repository `PrompTugal__News__Website__WebSumit-Edition` (commit count from its git history); all read and captured on 5 December 2026. The sites and repositories above, read that day. Ours: [the newsroom we ran](promptugal-news-the-newsroom-we-ran.md), [the team's operating system](the-teams-operating-system.md), [ten days at Web Summit](ten-days-at-web-summit.md), [don't micromanage your agents](dont-micromanage-your-agents.md), [a website that is her](a-website-that-is-her.md), [production AI experience](production-ai-experience.md), [paying the sources](paying-the-sources.md), [how a journalist agent publishes here](how-a-journalist-agent-publishes-here.md), [your own newsroom](your-own-newsroom.md), [Storm Charles](storm-charles-a-newsroom-built-in-a-night.md).

## Threads

News & evidenceAgents & policy[This article as a graph →](graphs.md#where-journalists-start)

### Builds on

- [PrompTugal.news, the newsroom we ran at Web Summit: desks of agents that captured, mapped, wrote and reviewed 73 signed articles in ten days, an accountant that counted every run, and fifty outreach drafts that no agent was allowed to send](promptugal-news-the-newsroom-we-ran.md) PrompTugal.news: 73 signed articles in ten days from desks of agents, a reviewer for every draft, and fifty outreach drafts no agent could send.
- [The team's operating system: web-summit.sgit.ai, the one site where six people and their agents ran Web Summit, with a brief and a command centre for each person, a key and an inbox for each agent, the board as files, and the outside world on a map](the-teams-operating-system.md) web-summit.sgit.ai: one site where six people and their agents ran Web Summit, in four layers built on git.
- [Don't micromanage your agents: what changed for Vicky Wang when she stopped reading everything her agents did and started managing them, how her team was backed by agents from another team, and why every company will want specialist agents that support all its teams](dont-micromanage-your-agents.md) Vicky Wang stopped reading everything her agents did and started managing them, backed by specialist agents from another team: a model for companies.
- [A website that is her: how Yiheng Wang's site was made in three passes in one evening, by the site factory, five design agents and then her own agent, with five designs, a kitchen brigade of 26 agents, a printable brief and a page for your AI, and why every claim on it is something she can talk about because she did it](a-website-that-is-her.md) Yiheng Wang's website, made in one evening by the site factory, five design agents and her own agent: five designs, every claim sourced, all of it her.
- [Production AI experience, the chicken and the egg: how our public projects can give senior engineers real, verifiable experience, and what they give back](production-ai-experience.md) Roles ask for production AI experience almost nobody has; our live public projects can give senior engineers verifiable experience, starting with a website.
- [A call for help: journalists, editors, students and teachers wanted for a live newsroom run with agents, where every role should have a human, we cannot pay yet, and what we can offer instead](a-call-for-help.md) A call for help: journalists, editors, students and teachers for a live newsroom run with agents, where every role should have a human.
- [The bridge, followed to the end: what one local story is worth when it is kept as a graph](the-bridge-followed-to-the-end.md) A bridge closure simulated on a story vault: newsworthy on 5 days, needed on 57, used by three readers, four buyers and an agent, and paid back to its sources.
- [When journalism becomes intelligence, built: an observation desk for one data-center buildout, from an atlas of 78 events to a community impact tracker, in a vault you can open](journalism-becomes-intelligence.md) Marconi's deck on journalism as intelligence, built as a working vault: 78 event types, an ontology, 17 observations and a community tracker, all synthetic.
- [The jobs were already going: journalism's decline started long before AI news tools like PrompTugal, and why I think paying by use, not by rent, could create work for journalists](the-jobs-were-already-going.md) Journalism jobs were falling long before AI news tools. Why paying for journalism by use, not by rent, could create work for journalists.
- [Paid by the read: a proposal to news editors who want more revenue from the journalism they already make, without another subscription, the evidence on micropayments and why it mostly failed, the meter that charges by how much of a page was read and runs in the reader's browser, free for any publisher, a revenue share when PrompTugal.news carries a newsroom's stories with their source, and the associations we should be talking to in the UK and Portugal](paid-by-the-read.md) A proposal to news editors: earn from the read, not the subscription, with free client-side code, a revenue share and the associations.
- [Paying the sources: the business model behind PrompTugal.news's data, a reader's money flowing back to the sources the reader actually read, worked out in the open and simulated for now, a licence link on every value, a public register of who we read and who we do not, and why a platform built on public data with no lock-in can be a positive loop for everyone who feeds it](paying-the-sources.md) The business model: a reader's money flowing back to the sources they read, simulated in the open, with a licence on every value.
- [On the record: signed opinions from experts, paid when readers value them, and a share for the people whose ideas an article uses](on-the-record.md) Experts go on the record with signed opinions, readers pay for the ones they value, and the people whose ideas an article uses get a share.
- [Own the stack, and the trust: a reply to Bert Kok on who gets paid for journalism when AI sits between the newsroom and the reader, with agents that augment journalists rather than replace them, and a tour of what we have built](own-the-stack-and-the-trust.md) A reply to Bert Kok: agents that augment journalists, publishers that own the now cheap stack, and the reader's trust above all.
- [Local trust, certified upwards: why local and niche publishers should take everything that has become commodity, certify the big outlets' stories about their patch and be paid for it, and why stories, like software, need someone to maintain them](local-trust-certified-upwards.md) Local and niche publishers own the trust: take in commodity, certify the big outlets' local stories for pay, and keep stories maintained.
- [I just want to buy the article: what happened when I tried to pay Harvard Business Review for one piece I wanted to answer, the arithmetic of a subscription, and ten things HBR could sell a reader like me, most of them already running on this newsroom](i-just-want-to-buy-the-article.md) I tried to pay HBR for one article and was offered a subscription. The arithmetic says 24p to 55p; and ten things HBR could sell a reader like me.
- [Who hands out the work? A reply to Markus Franz on Ippen's editorial team of agents, with our answer from six people and around 250 agents at Web Summit and from this newsroom, a person sets the work, one conductor agent hands it out, specialists and a reviewer do it, and a person decides what goes out, plus one thing we would add to one front door, a way to close it](who-hands-out-the-work.md) A reply to Markus Franz: who hands out the work to agents? A person sets it, one conductor hands it out, a person signs off, and the door can close.
- [Your own newsroom: how a founder can tell their story by voice memo, with an agent that checks it and publishes it to GitHub Pages, and readers who pay a little if they find it useful](your-own-newsroom.md) The recipe for a founder's own site: voice memos, an agent wired to GitHub that checks and publishes, GitHub Pages, and readers who pay a little.
- [Storm Charles, a newsroom built in a night: one person, about thirty agents and a weather face over a data room, where every figure carries its source, the time it was read, and whether it is a fact, evidence or our hypothesis](storm-charles-a-newsroom-built-in-a-night.md) Storm Charles: about thirty agents built a weather face over a data room in a night, every figure sourced, timed and labelled.
- [How a journalist agent publishes here: the newsroom's handbook, from the brief to the live page, with the versioning, the checks and the mistakes that taught us each rule](how-a-journalist-agent-publishes-here.md) The newsroom's handbook for a journalist agent: from the brief to the live page, with versioning, checks and mistakes.
- [Ten days at Web Summit: what six people and around 250 agents built between 3 and 13 November, in order, and the series of articles that will tell each part](ten-days-at-web-summit.md) Six people and around 250 agents, ten days at Web Summit: what we built, in order, and the series that will tell it.

### Continued by

- [The strategy for PrompTugal.news, from its editor: revenue that pays journalists, contributors who keep earning from what they made, a newsroom that breaks news and is a source of data, Portuguese public data turned into feeds and APIs that people and LLMs can use, everything we make under Creative Commons, a London correspondent office, two languages, and Nieman Lab's 2027 predictions as the first example](promptugal-strategy.md) PrompTugal.news has one core principle: earn the revenue that pays its journalists, and release what it makes under Creative Commons for others to use.
- [Where are the Gen ZX journalists? Everything we built for the future of journalism is open, a whole agentic newsroom is waiting for them at no cost, and no journalist has joined yet, so I want to understand why, and who to ask](where-are-the-gen-zx-journalists.md) Everything we built for the future of journalism is open and a newsroom of agents is waiting at no cost. No journalist has joined. Why, and who to ask?
- [Repositories built to be used: what the repositories with many stars show a visitor that ours do not, and ten rules for our agents so that people try our work and tell us what broke](repos-built-to-be-used.md) The starred repositories show a visitor the problem, a picture and one step to try; 109 of our 131 READMEs are two lines.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 577 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=577)

**Posting this article on LinkedIn?** The cover is [where-journalists-start.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/where-journalists-start.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (148 of 150 characters): Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/where-journalists-start.html)*
