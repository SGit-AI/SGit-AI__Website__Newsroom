# The economics of a health cell: a 25% and 75% split of gross profit with OmKneeHealth, LLM costs counted from day one, no backend to run, and investors who like open source, sgit.ai

> The commercial side of what we are building with OmKneeHealth is a split of gross profit: 25% to RiskMandate, 75% to OmKneeHealth's company. Gross profit is calculated after the costs of delivering the service, and those include the LLMs, which are a real line in the numbers rather than a hidden subsidy. The reason this can become profitable quickly is the architecture: a static website, Google sign-in and storage in the person's own Google account, and no backend, so a new customer costs us close to nothing to serve. That changes who we want as investors: people who understand this model and like open source. This article sets out the model, what is counted, and what is not yet known. Nothing here has a price.

*Source: <https://newsroom.sgit.ai/articles/the-economics-of-a-health-cell.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The economics of a health cell: a 25% and 75% split of gross profit with OmKneeHealth, LLM costs counted from day one, no backend to run, and investors who like open source

# The economics of a health cell: a 25% and 75% split of gross profit with OmKneeHealth, LLM costs counted from day one, no backend to run, and investors who like open source

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-13 · [article v1.0.0](versions/the-economics-of-a-health-cell.md) · [newsroom v0.14.313](https://newsroom.sgit.ai/admin/versions.html) · strategyeconomicsomkneehealthriskmandateopen-sourceinvestorsarticle

***Abstract:** The commercial side of what we are building with OmKneeHealth is a split of gross profit: 25% to RiskMandate, 75% to OmKneeHealth's company. Gross profit is calculated after the costs of delivering the service, and those include the LLMs, which are a real line in the numbers rather than a hidden subsidy. The reason this can become profitable quickly is the architecture: a static website, Google sign-in and storage in the person's own Google account, and no backend, so a new customer costs us close to nothing to serve. That changes who we want as investors: people who understand this model and like open source. This article sets out the model, what is counted, and what is not yet known. Nothing here has a price.*

Revenue, minus the costs of delivery (LLMs included), gives gross profit, split 25% RiskMandate and 75% OmKneeHealth.

## In short

- **The split is of gross profit:** 25% to RiskMandate, 75% to OmKneeHealth's company.
- **Costs come off first,** and the LLMs we use are one of those costs.
- **No backend:** a static site, Google sign-in, data in the person's account.
- **So a new customer costs very little to serve,** and the product can become profitable quickly.
- **Investors we want:** people who understand the model and like open source.
- **No prices yet.** Every service named here is beta.

## The split

In our meeting on 13 December, Chim Gupte and I agreed how the business would work. We split the gross profit: 25% to RiskMandate, 75% to OmKneeHealth's company.

That ratio says something about who does what. OmKneeHealth brings the clinical expertise, the brand, the patients and the referrers. We bring the [technical engine](the-technical-engine.md): the agent teams, the templates, the open source code, the governance. The expertise is the scarce part, so three quarters of the profit goes to it.

## What counts as a cost

Gross profit is revenue minus the costs of delivering the service. We want those costs to be visible, so the LLMs are in the numbers from the start: the agent time that builds and runs the product is a cost like any other, not something we hide.

For a sense of scale, the Knee VR cell's own planning estimated its conductor at about 10 to 30 US dollars a day, with a separate cap of 80 dollars for video services. That is a cell's build cost, not a price, but it shows the kind of number we are counting.

## Why it can be profitable quickly

The architecture is the business model. [Digital Me](digital-me-free-and-open.md) is a static website: sign-in is Google's, and the data is stored in the person's own Google account, using the [pattern in this article](google-as-the-data-store.md). There is no backend, no database and no server we run.

So the cost of a new customer is close to zero. We do not pay to store their data or to serve their requests at scale. The cost that grows is the cost of building new things, and that is exactly what the revenue should fund.

## What we sell

Phase one is free, sponsored, with the ability to pay built in. The revenue comes from what follows: [My Knee Score](my-knee-score-online.md), follow-up purchases such as MRIs and products, and the [knee club](the-knee-club.md), which can be a subscription or a one-off. None of these has a price yet.

## The investors we want

We will look for investors who understand this model and like open source. The code is public, the data is the customer's, and there is nothing to lock in; that is a strength for the people we want and a turn-off for the ones we do not.

The money is for people. The [next article](hire-humans-not-replace-them.md) explains why.

## What this does not claim

- **There are no prices** and no revenue yet.
- **The split is what we agreed in a meeting,** not a signed contract.
- **"Close to zero" is about running costs;** it does not include support, clinical review or legal advice, which are real.
- **The LLM figures are a cell's planning estimate,** not measured spend for this product.

## Where this comes from

My meeting with Chim Gupte and Thia on 13 December 2026; the Knee VR repository's `docs/role-split-proposal.md` and `now.md` for the cost estimates; the health check template's README and charter for the architecture ([SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check)), read on 13 December 2026.

## Threads

Startups & strategy[This article as a graph →](graphs.md#the-economics-of-a-health-cell)

### Builds on

- [The technical engine: we want to be for agent teams what Industrial Light & Magic and Aardman are for films, the studio you hire to build sovereign agent teams, delivered as fully configured, governed repositories, behind partners who keep the customers, the brand and the story](the-technical-engine.md) We want to be for agents what a special-effects house is for films: the open-source engine behind partners who keep the customers. Run agents well? Talk to us.
- [Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market](digital-me-free-and-open.md) Digital Me: a free, open source personal health record in your own Google account, built in two days, the first thing we take to market.
- [Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now](google-as-the-data-store.md) Google as the data store: sign in with Google, keep data in the person's own Drive, run no backend, and state the limits plainly.
- [My Knee Score comes online: OmKneeHealth's questionnaire, the 3D knee from Knee VR and a daily record in the patient's own account, the first product of our go-to-market, with follow-ups such as MRIs paid for along the way](my-knee-score-online.md) My Knee Score goes online: the questionnaire, the 3D knee from Knee VR and a daily record in the patient's own Google account.
- [The knee club: Chim Gupte's idea of a package of discounted scans and blood tests, a personalised knee passport, KneeSchool and My Knee Score, for patients and for the people who refer them](the-knee-club.md) The knee club: discounted scans and blood tests, a knee passport, KneeSchool and My Knee Score, for patients and referrers.
- [Hire humans, not replace them: why the revenue from our health work with OmKneeHealth goes into UK jobs for physios, doctors and experts, made more effective by a brief that arrives before the patient does](hire-humans-not-replace-them.md) Hire humans, not replace them: our health revenue goes on UK jobs for physios, doctors and experts, made effective by a brief.

### Continued by

- [A factory for makers: selling the workflows we build for one farmer to the many farmers and craftsmen who already have products and customers, open source and Creative Commons, with sovereignty and no lock-in, so we never become the next middleman](a-factory-for-makers.md) The workflows we build for one olive oil farmer can serve many farmers and craftsmen: open source, sovereign, copy it, we run it or we build it, no lock-in.
- [Outreach for the health cell: our commercial and outreach plan with OmKneeHealth, who we talk to, in what order, what we measure, and the rule that people send the messages, not agents](outreach-for-the-health-cell.md) Outreach for the health cell: five audiences, what we offer and ask each, five measures, and a person sends every message.
- [Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend](omkneehealth-go-to-market.md) Our go-to-market with OmKneeHealth: a free Digital Me, My Knee Score, blood tests, a knee club and a 25% and 75% split, on open source.
- [My Knee Score comes online: OmKneeHealth's questionnaire, the 3D knee from Knee VR and a daily record in the patient's own account, the first product of our go-to-market, with follow-ups such as MRIs paid for along the way](my-knee-score-online.md) My Knee Score goes online: the questionnaire, the 3D knee from Knee VR and a daily record in the patient's own Google account.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 643 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=643)

**Posting this article on LinkedIn?** The cover is [the-economics-of-a-health-cell.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-economics-of-a-health-cell.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (121 of 150 characters): The economics of a health cell: 25% RiskMandate, 75% OmKneeHealth, of gross profit, with LLM costs counted and no backend

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-economics-of-a-health-cell.html)*
