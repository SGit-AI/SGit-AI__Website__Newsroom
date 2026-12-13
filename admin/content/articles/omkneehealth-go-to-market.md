---
title: Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend
date: 2026-12-13
author: Dinis Cruz
author_url: about/index.html
summary: On 13 December I met Chim Gupte and Thia to agree how we take what we have built to market. This article ties the plan together and links to an article on each part. Phase one is a free Digital Me, a personal health record in the person's own Google account, sponsored by OmKneeHealth and RiskMandate, with the ability to pay built in. Then My Knee Score: a questionnaire, a 3D knee and a daily record, with follow-ups such as MRIs and products. Thia's blood profile brings in the whole person. Chim's knee club packages it for patients and referrers. Commercially, we split gross profit 25% to RiskMandate and 75% to OmKneeHealth's company, with LLM costs counted. Phase one has no doctor connection and runs on synthetic data until the governance is in place. It is all open source, and it is about hiring people.
version: v0.14.313
license: https://creativecommons.org/licenses/by/4.0/
tags: strategy, go-to-market, omkneehealth, riskmandate, health, open-source, article
status: published
---

!shot gtm-map.webp | images/ | The plan: Digital Me first, then My Knee Score and blood tests, packaged as a club, on the person's own record. | concept

## In short {#in-short}

- **Phase one:** a free [Digital Me](/articles/digital-me-free-and-open.html), in the person's own Google account.
- **Then:** [My Knee Score](/articles/my-knee-score-online.html), with a 3D knee and a daily record.
- **The whole person:** [blood tests](/articles/blood-tests-and-the-whole-person.html), tested again to see what changed.
- **The package:** a [knee club](/articles/the-knee-club.html) for patients and referrers.
- **The money:** [25% RiskMandate, 75% OmKneeHealth](/articles/the-economics-of-a-health-cell.html), of gross profit.
- **The purpose:** to [hire humans](/articles/hire-humans-not-replace-them.html), not replace them.

## Where we are {#where}

In about two days, agent teams built [Knee VR](/articles/knee-vr-in-a-day.html), a site that teaches the knee in 3D and VR, and a health check that stores a person's answers in their own Google account. [ChatGPT joined the team](/articles/chatgpt-in-the-team.html) along the way. On 13 December, Chim Gupte, the consultant knee surgeon behind [OmKneeHealth](https://www.omkneehealth.com), Thia, who works on the holistic side, and I met to agree how we take this to market. This is the map; each part has its own article.

## Phase one: Digital Me {#phase-one}

The first thing we take to market is an official Digital Me: a record of a person's overall wellness, in their own Google account. It is free, sponsored by OmKneeHealth and RiskMandate, with the ability to pay built in from the start. It is open source, and it uses [Google as the data store](/articles/google-as-the-data-store.html), so there is no backend. Chim and I both have contacts at Google, and we want to get Google involved.

Phase one has no connection to a doctor. That keeps it a personal record, not a clinical service.

## Then: My Knee Score {#knee-score}

Next comes [My Knee Score](https://mykneescore.com): OmKneeHealth's questionnaire, the 3D knee, and a place for the person to capture data every day. From there, follow-ups: MRIs, products and recommendations. After the knee, the back and the ankle.

## The whole person {#whole}

Thia's part is the blood profile, kept in the same record so that every professional caring for the person can use it, with a supplement plan and a retest to see what changed.

## The club {#club}

Chim's idea packages it all: discounted scans and blood tests, a personalised knee passport, KneeSchool, My Knee Score and the data storage, as a subscription or a one-off, for patients and for the referrers who send them.

## The business {#business}

We split gross profit 25% to RiskMandate and 75% to OmKneeHealth's company, with the costs of delivery, LLMs included, counted first. With no backend, a new customer costs very little to serve, so this can become profitable quickly. We will look for investors who understand that and like open source.

## The people {#people}

Chim and I are both based in the UK. These are UK companies creating UK jobs, and the money is for physios, doctors and experts, who start from a brief rather than a blank page.

## Commercial and outreach {#outreach}

The [outreach plan](/articles/outreach-for-the-health-cell.html) covers five audiences: users, referrers, Google, investors and other experts. Phase one measures users, daily users, returning users, follow-ups and feature requests, and how people understand the questions compared with what their data shows. Agents draft and track; people send every message.

## Liability and data {#liability}

Keeping the data in the person's own account, and being open about what the product does, reduces what we hold and what we promise. It does not make health data less sensitive. Under UK data protection law it is special category data, and since the passphrase was removed on 13 December, Google can read the answers. Before real health data goes in, we need:

- a clinical review of what the product shows and suggests;
- clear consent and privacy terms;
- an encryption design where Google cannot read the answers;
- legal advice on our obligations, and on liability.

Until then, the live sites use synthetic data only.

## Bigger than the knee {#studio}

This is also the first worked example of the [studio model](/articles/the-studio-for-creatives.html): an expert brings an idea; agent teams build it.

## What this does not claim {#limits}

- **This is a plan agreed in a meeting,** not a signed contract.
- **Nothing has a price,** and there is no revenue yet.
- **Nobody outside the team has been approached** under this plan.
- **Chim's and Thia's words are paraphrased,** not quoted.
- **The services named here are beta.**

## Where this comes from {#sources}

My meeting with Chim Gupte and Thia on 13 December 2026; the Knee VR and health check repositories in the [SovereignWebsite](https://github.com/SovereignWebsite) organisation, read on 13 December 2026; [omkneehealth.com](https://www.omkneehealth.com), [mykneescore.com](https://mykneescore.com) and [kneeschool.com](https://kneeschool.com); the [ICO's guide to special category data](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/).
