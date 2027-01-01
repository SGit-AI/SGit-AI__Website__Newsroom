# Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market, sgit.ai

> Digital Me is the first thing we are taking to market with OmKneeHealth: a personal record of how you are, a questionnaire and a body that changes as you answer, whose data lives in your own Google account rather than on our servers. It started as a health check template, built by an Agile Cell of agents on Claude and ChatGPT in two days: live about 75 minutes after its repository was created, 108 commits and 58 versions later it had 18 questions in five areas, a body map that ties every question to parts of the body, a place to say where it hurts, and a link to share a report. When I tried it with my own Google account on the morning of 13 December, I sent eight notes; the body map and the admin page to override it were built within about half an hour. It will be free, sponsored by OmKneeHealth and RiskMandate, with the ability to pay built in from the start. It is open source, it has no backend, and it is not medical advice: today it asks for fictional answers, and no clinician monitors it.

*Source: <https://newsroom.sgit.ai/articles/digital-me-free-and-open.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market

# Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-13 · [article v1.0.0](versions/digital-me-free-and-open.md) · [newsroom v0.14.313](https://newsroom.sgit.ai/admin/versions.html) · digital-mehealthomkneehealthriskmandategoogleopen-sourceagile-cellsarticle

***Abstract:** Digital Me is the first thing we are taking to market with OmKneeHealth: a personal record of how you are, a questionnaire and a body that changes as you answer, whose data lives in your own Google account rather than on our servers. It started as a health check template, built by an Agile Cell of agents on Claude and ChatGPT in two days: live about 75 minutes after its repository was created, 108 commits and 58 versions later it had 18 questions in five areas, a body map that ties every question to parts of the body, a place to say where it hurts, and a link to share a report. When I tried it with my own Google account on the morning of 13 December, I sent eight notes; the body map and the admin page to override it were built within about half an hour. It will be free, sponsored by OmKneeHealth and RiskMandate, with the ability to pay built in from the start. It is open source, it has no backend, and it is not medical advice: today it asks for fictional answers, and no clinician monitors it.*

The health check behind Digital Me: sign in with Google, and your answers go to your own Drive.

## In short

- **Digital Me is a personal health record** whose data lives in your own Google account.
- **It is the first thing we take to market with OmKneeHealth,** sponsored by OmKneeHealth and RiskMandate.
- **Free, with the ability to pay built in,** and open source.
- **It was built in two days** by an Agile Cell of agents on Claude and ChatGPT.
- **My live test produced eight notes;** the body map was built within about half an hour.
- **It has no backend:** Google provides the login and the storage.
- **It is not medical advice,** and today it asks for fictional answers.

## What it is

Digital Me is the overall wellness part of what we are building: a place where a person records how they are, over time, and sees it on a body that changes as they answer. It is the base layer. The knee, the blood tests and whatever comes next sit on top of it.

It started as a [health check template](https://health-check.template.sovereignweb.site/): 18 questions in five areas, the answers encrypted and saved in the person's own Google Drive, a history to compare check-ups side by side, and a way to choose what to share at the next appointment.

The full check: 18 questions on one page, and a choice of where the answers go, demo or your own Google account.

## Two days, one Agile Cell

The template's repository was created at 21:09 UTC on 11 December, and the first version was live about 75 minutes later. By 11:05 UTC on 13 December it had 108 commits and 58 versions, each one built, tested and deployed.

The cell around it keeps its plan, backlog and record in a [second public repository](https://sovereignwebsite.github.io/AgileCell__Product__Health-Check/). A conductor on Claude leads and builds, other Claude agents review the code and scan it for security problems, and a team on my ChatGPT account designs and builds from pull requests. How ChatGPT fits in is its own article in this series.

## Eight notes in a morning

On the morning of 13 December I tried it with my own Google account, an hour before a meeting about it, and sent eight notes. Digital Me had to be visible all the time. Every question had to connect to one or more areas of the body, so that every answer changes something. A person should be able to say where it hurts. And I needed an admin page to see and override the mappings.

The cell wrote my notes down at 09:50 UTC. At 10:13 a body map tied every question to areas of the body, at 10:16 the body was visible in every mode and the admin mapping page was live, and by 10:33 a doctor's view opened a shared report on the same body. Each change was reviewed and signed before it went out.

The storage demo: five synthetic people, their answers encrypted in a simulated sheet, nothing sent anywhere.

## Your data, in your account

The site is static: no server, no database, no copy of anyone's answers. When you sign in with Google, the site asks for two narrow permissions: one for files it creates in your Drive, and one for a hidden folder only this app can see. The answers go into a spreadsheet in your Drive, encrypted; the key and settings go into the hidden folder.

That is the sovereignty point: the data is in the person's own account, and they can see it, export it, share a part of it, or delete it. It also means we hold very little ourselves, which is a large part of the business case. The [Google-as-data-store article](google-as-the-data-store.md) explains the pattern and its limits.

## Free, sponsored, with a way to pay

Digital Me will be free, sponsored by OmKneeHealth and RiskMandate, with the ability to pay built in from the start. The free record is what brings people in; the paid parts, such as the knee score's follow-ups, are where revenue comes from. The [strategy article](omkneehealth-go-to-market.md) puts the pieces together.

## What it is not, yet

It is a template for testing. It provides no medical advice, no clinician monitors it, and it asks for fictional answers and test accounts. Since 13 December it no longer asks for a passphrase, so its own privacy page says that Google, and anyone who can sign in to the account, can read the key and the answers. Before real people put real health data in it, that, the medical review and the data protection questions all need answers.

## What this does not claim

- **It is not medical advice,** and it is not yet ready for real health data.
- **The two-day figures** come from the template's git history, read on 13 December 2026.
- **The sponsorship and the ability to pay** are our plan; nothing is on sale yet.
- **The services named here are beta.**

## Where this comes from

The template, [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check): its README, privacy page, `site/js/store.mjs` and git history; the cell's record, [SovereignWebsite/AgileCell__Product__Health-Check](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check): its charter, `now.md` and the note of my live test, `docs/research/2026-12-13-dinis-live-feedback.md`; all read on 13 December 2026. The plan with OmKneeHealth is from my meeting of 13 December 2026.

## Threads

Startups & strategy[This article as a graph →](graphs.md#digital-me-free-and-open)

### Builds on

- [Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now](google-as-the-data-store.md) Google as the data store: sign in with Google, keep data in the person's own Drive, run no backend, and state the limits plainly.
- [Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend](omkneehealth-go-to-market.md) Our go-to-market with OmKneeHealth: a free Digital Me, My Knee Score, blood tests, a knee club and a 25% and 75% split, on open source.

### Continued by

- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [Digital Me in 3D: two days after the first article, the health check template has a rotating body you tap to rate from 0 to 10, every rating saved as its own encrypted entry in your Drive, and an Agile Cell of Claude and ChatGPT agents that took it from 58 versions to 205](digital-me-in-3d.md) Two days after the first article, Digital Me has a body you turn and tap to rate 0 to 10, each rating an encrypted entry in your own Drive.
- [The studio for creatives: what the knee and the health check show about being the technical engine, the place an expert comes to when they want an agent team to build their idea, with the health check as the first example](the-studio-for-creatives.md) The studio for creatives: the knee and the health check are the first worked example of experts bringing ideas to our agent teams.
- [The knee club: Chim Gupte's idea of a package of discounted scans and blood tests, a personalised knee passport, KneeSchool and My Knee Score, for patients and for the people who refer them](the-knee-club.md) The knee club: discounted scans and blood tests, a knee passport, KneeSchool and My Knee Score, for patients and referrers.
- [The economics of a health cell: a 25% and 75% split of gross profit with OmKneeHealth, LLM costs counted from day one, no backend to run, and investors who like open source](the-economics-of-a-health-cell.md) The economics of a health cell: 25% RiskMandate, 75% OmKneeHealth, of gross profit, with LLM costs counted and no backend to run.
- [Outreach for the health cell: our commercial and outreach plan with OmKneeHealth, who we talk to, in what order, what we measure, and the rule that people send the messages, not agents](outreach-for-the-health-cell.md) Outreach for the health cell: five audiences, what we offer and ask each, five measures, and a person sends every message.
- [Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend](omkneehealth-go-to-market.md) Our go-to-market with OmKneeHealth: a free Digital Me, My Knee Score, blood tests, a knee club and a 25% and 75% split, on open source.
- [My Knee Score comes online: OmKneeHealth's questionnaire, the 3D knee from Knee VR and a daily record in the patient's own account, the first product of our go-to-market, with follow-ups such as MRIs paid for along the way](my-knee-score-online.md) My Knee Score goes online: the questionnaire, the 3D knee from Knee VR and a daily record in the patient's own Google account.
- [Hire humans, not replace them: why the revenue from our health work with OmKneeHealth goes into UK jobs for physios, doctors and experts, made more effective by a brief that arrives before the patient does](hire-humans-not-replace-them.md) Hire humans, not replace them: our health revenue goes on UK jobs for physios, doctors and experts, made effective by a brief.
- [Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now](google-as-the-data-store.md) Google as the data store: sign in with Google, keep data in the person's own Drive, run no backend, and state the limits plainly.
- [ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies](chatgpt-in-the-team.md) ChatGPT in the team: agents on ChatGPT work with our Claude agents through projects, pull requests and the same behaviour policy.
- [Blood tests and the whole person: the third part of what we are building with OmKneeHealth, a person's blood profile kept with the rest of their record, used by everyone who looks after them, and tested again to see what changed](blood-tests-and-the-whole-person.md) Blood tests and the whole person: a blood profile in the same record, used by every professional, then tested again to see what changed.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 636 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=636)

**Posting this article on LinkedIn?** The cover is [digital-me-free-and-open.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/digital-me-free-and-open.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (114 of 150 characters): Digital Me, free and open: a personal health record in your own Google account, built in two days by an Agile Cell

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/digital-me-free-and-open.html)*
