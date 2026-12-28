---
title: The economics of a health cell: a 25% and 75% split of gross profit with OmKneeHealth, LLM costs counted from day one, no backend to run, and investors who like open source
date: 2026-12-13
author: Dinis Cruz
author_url: about/index.html
summary: The commercial side of what we are building with OmKneeHealth is a split of gross profit: 25% to RiskMandate, 75% to OmKneeHealth's company. Gross profit is calculated after the costs of delivering the service, and those include the LLMs, which are a real line in the numbers rather than a hidden subsidy. The reason this can become profitable quickly is the architecture: a static website, Google sign-in and storage in the person's own Google account, and no backend, so a new customer costs us close to nothing to serve. That changes who we want as investors: people who understand this model and like open source. This article sets out the model, what is counted, and what is not yet known. Nothing here has a price.
version: v0.14.313
license: https://creativecommons.org/licenses/by/4.0/
tags: strategy, economics, omkneehealth, riskmandate, open-source, investors, article
status: published
---

!shot econ-split.webp | images/ | Revenue, minus the costs of delivery (LLMs included), gives gross profit, split 25% RiskMandate and 75% OmKneeHealth. | concept

## In short {#in-short}

- **The split is of gross profit:** 25% to RiskMandate, 75% to OmKneeHealth's company.
- **Costs come off first,** and the LLMs we use are one of those costs.
- **No backend:** a static site, Google sign-in, data in the person's account.
- **So a new customer costs very little to serve,** and the product can become profitable quickly.
- **Investors we want:** people who understand the model and like open source.
- **No prices yet.** Every service named here is beta.

## The split {#split}

In our meeting on 13 December, Chim Gupte and I agreed how the business would work. We split the gross profit: 25% to RiskMandate, 75% to OmKneeHealth's company.

That ratio says something about who does what. OmKneeHealth brings the clinical expertise, the brand, the patients and the referrers. We bring the [technical engine](/articles/the-technical-engine.html): the agent teams, the templates, the open source code, the governance. The expertise is the scarce part, so three quarters of the profit goes to it.

## What counts as a cost {#costs}

Gross profit is revenue minus the costs of delivering the service. We want those costs to be visible, so the LLMs are in the numbers from the start: the agent time that builds and runs the product is a cost like any other, not something we hide.

For a sense of scale, the Knee VR cell's own planning estimated its conductor at about 10 to 30 US dollars a day, with a separate cap of 80 dollars for video services. That is a cell's build cost, not a price, but it shows the kind of number we are counting.

## Why it can be profitable quickly {#fast}

The architecture is the business model. [Digital Me](/articles/digital-me-free-and-open.html) is a static website: sign-in is Google's, and the data is stored in the person's own Google account, using the [pattern in this article](/articles/google-as-the-data-store.html). There is no backend, no database and no server we run.

So the cost of a new customer is close to zero. We do not pay to store their data or to serve their requests at scale. The cost that grows is the cost of building new things, and that is exactly what the revenue should fund.

## What we sell {#revenue}

Phase one is free, sponsored, with the ability to pay built in. The revenue comes from what follows: [My Knee Score](/articles/my-knee-score-online.html), follow-up purchases such as MRIs and products, and the [knee club](/articles/the-knee-club.html), which can be a subscription or a one-off. None of these has a price yet.

## The investors we want {#investors}

We will look for investors who understand this model and like open source. The code is public, the data is the customer's, and there is nothing to lock in; that is a strength for the people we want and a turn-off for the ones we do not.

The money is for people. The [next article](/articles/hire-humans-not-replace-them.html) explains why.

## What this does not claim {#limits}

- **There are no prices** and no revenue yet.
- **The split is what we agreed in a meeting,** not a signed contract.
- **"Close to zero" is about running costs;** it does not include support, clinical review or legal advice, which are real.
- **The LLM figures are a cell's planning estimate,** not measured spend for this product.

## Where this comes from {#sources}

My meeting with Chim Gupte and Thia on 13 December 2026; the Knee VR repository's `docs/role-split-proposal.md` and `now.md` for the cost estimates; the health check template's README and charter for the architecture ([SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check)), read on 13 December 2026.
