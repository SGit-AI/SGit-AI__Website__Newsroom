---
title: Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market
date: 2026-12-13
author: Dinis Cruz
author_url: about/index.html
summary: Digital Me is the first thing we are taking to market with OmKneeHealth: a personal record of how you are, a questionnaire and a body that changes as you answer, whose data lives in your own Google account rather than on our servers. It started as a health check template, built by an Agile Cell of agents on Claude and ChatGPT in two days: live about 75 minutes after its repository was created, 108 commits and 58 versions later it had 18 questions in five areas, a body map that ties every question to parts of the body, a place to say where it hurts, and a link to share a report. When I tried it with my own Google account on the morning of 13 December, I sent eight notes; the body map and the admin page to override it were built within about half an hour. It will be free, sponsored by OmKneeHealth and RiskMandate, with the ability to pay built in from the start. It is open source, it has no backend, and it is not medical advice: today it asks for fictional answers, and no clinician monitors it.
version: v0.14.313
license: https://creativecommons.org/licenses/by/4.0/
tags: digital-me, health, omkneehealth, riskmandate, google, open-source, agile-cells, article
status: published
---

!shot hck-home.webp | images/ | The health check behind Digital Me: sign in with Google, and your answers go to your own Drive. | screenshot

## In short {#in-short}

- **Digital Me is a personal health record** whose data lives in your own Google account.
- **It is the first thing we take to market with OmKneeHealth,** sponsored by OmKneeHealth and RiskMandate.
- **Free, with the ability to pay built in,** and open source.
- **It was built in two days** by an Agile Cell of agents on Claude and ChatGPT.
- **My live test produced eight notes;** the body map was built within about half an hour.
- **It has no backend:** Google provides the login and the storage.
- **It is not medical advice,** and today it asks for fictional answers.

## What it is {#what}

Digital Me is the overall wellness part of what we are building: a place where a person records how they are, over time, and sees it on a body that changes as they answer. It is the base layer. The knee, the blood tests and whatever comes next sit on top of it.

It started as a [health check template](https://health-check.template.sovereignweb.site/): 18 questions in five areas, the answers encrypted and saved in the person's own Google Drive, a history to compare check-ups side by side, and a way to choose what to share at the next appointment.

!shot hck-check.webp | images/ | The full check: 18 questions on one page, and a choice of where the answers go, demo or your own Google account. | screenshot

## Two days, one Agile Cell {#built}

The template's repository was created at 21:09 UTC on 11 December, and the first version was live about 75 minutes later. By 11:05 UTC on 13 December it had 108 commits and 58 versions, each one built, tested and deployed.

The cell around it keeps its plan, backlog and record in a [second public repository](https://sovereignwebsite.github.io/AgileCell__Product__Health-Check/). A conductor on Claude leads and builds, other Claude agents review the code and scan it for security problems, and a team on my ChatGPT account designs and builds from pull requests. How ChatGPT fits in is its own article in this series.

## Eight notes in a morning {#feedback}

On the morning of 13 December I tried it with my own Google account, an hour before a meeting about it, and sent eight notes. Digital Me had to be visible all the time. Every question had to connect to one or more areas of the body, so that every answer changes something. A person should be able to say where it hurts. And I needed an admin page to see and override the mappings.

The cell wrote my notes down at 09:50 UTC. At 10:13 a body map tied every question to areas of the body, at 10:16 the body was visible in every mode and the admin mapping page was live, and by 10:33 a doctor's view opened a shared report on the same body. Each change was reviewed and signed before it went out.

!shot hck-demo.webp | images/ | The storage demo: five synthetic people, their answers encrypted in a simulated sheet, nothing sent anywhere. | screenshot

## Your data, in your account {#data}

The site is static: no server, no database, no copy of anyone's answers. When you sign in with Google, the site asks for two narrow permissions: one for files it creates in your Drive, and one for a hidden folder only this app can see. The answers go into a spreadsheet in your Drive, encrypted; the key and settings go into the hidden folder.

That is the sovereignty point: the data is in the person's own account, and they can see it, export it, share a part of it, or delete it. It also means we hold very little ourselves, which is a large part of the business case. The [Google-as-data-store article](/articles/google-as-the-data-store.html) explains the pattern and its limits.

## Free, sponsored, with a way to pay {#free}

Digital Me will be free, sponsored by OmKneeHealth and RiskMandate, with the ability to pay built in from the start. The free record is what brings people in; the paid parts, such as the knee score's follow-ups, are where revenue comes from. The [strategy article](/articles/omkneehealth-go-to-market.html) puts the pieces together.

## What it is not, yet {#limits-now}

It is a template for testing. It provides no medical advice, no clinician monitors it, and it asks for fictional answers and test accounts. Since 13 December it no longer asks for a passphrase, so its own privacy page says that Google, and anyone who can sign in to the account, can read the key and the answers. Before real people put real health data in it, that, the medical review and the data protection questions all need answers.

## What this does not claim {#limits}

- **It is not medical advice,** and it is not yet ready for real health data.
- **The two-day figures** come from the template's git history, read on 13 December 2026.
- **The sponsorship and the ability to pay** are our plan; nothing is on sale yet.
- **The services named here are beta.**

## Where this comes from {#sources}

The template, [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check): its README, privacy page, `site/js/store.mjs` and git history; the cell's record, [SovereignWebsite/AgileCell__Product__Health-Check](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check): its charter, `now.md` and the note of my live test, `docs/research/2026-12-13-dinis-live-feedback.md`; all read on 13 December 2026. The plan with OmKneeHealth is from my meeting of 13 December 2026.
