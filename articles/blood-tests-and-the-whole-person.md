# Blood tests and the whole person: the third part of what we are building with OmKneeHealth, a person's blood profile kept with the rest of their record, used by everyone who looks after them, and tested again to see what changed, sgit.ai

> The third leg of what we are building with OmKneeHealth is about the whole person rather than one joint. Thia, who is working on the holistic side, described it in our meeting: a person's blood profile, full blood count, inflammatory markers, bone profile, omega and mineral levels, cholesterol and the lipid panel, vitamin D, kept in the same record as the rest of their data, so that every health professional involved in their care can use it. From there a supplement plan can be given, and the blood tested again to see what effect it had. That turns a one-off test into a loop. It fits the same architecture as Digital Me and My Knee Score: the data in the person's own account, the tools open source, nothing on our servers. It is also highly sensitive data, and this article is clear about what has to be true before real results go in.

*Source: <https://newsroom.sgit.ai/articles/blood-tests-and-the-whole-person.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Blood tests and the whole person: the third part of what we are building with OmKneeHealth, a person's blood profile kept with the rest of their record, used by everyone who looks after them, and tested again to see what changed

# Blood tests and the whole person: the third part of what we are building with OmKneeHealth, a person's blood profile kept with the rest of their record, used by everyone who looks after them, and tested again to see what changed

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-13 · [article v1.0.0](versions/blood-tests-and-the-whole-person.md) · [newsroom v0.14.313](https://newsroom.sgit.ai/admin/versions.html) · blood-testshealthomkneehealthdigital-meholistic-healthdataarticle

***Abstract:** The third leg of what we are building with OmKneeHealth is about the whole person rather than one joint. Thia, who is working on the holistic side, described it in our meeting: a person's blood profile, full blood count, inflammatory markers, bone profile, omega and mineral levels, cholesterol and the lipid panel, vitamin D, kept in the same record as the rest of their data, so that every health professional involved in their care can use it. From there a supplement plan can be given, and the blood tested again to see what effect it had. That turns a one-off test into a loop. It fits the same architecture as Digital Me and My Knee Score: the data in the person's own account, the tools open source, nothing on our servers. It is also highly sensitive data, and this article is clear about what has to be true before real results go in.*

The health check product cell, whose record and pipeline the blood test work would join.

## In short

- **The third leg is the whole person:** the blood profile, kept with the rest of the record.
- **Full blood count, inflammatory markers, bone profile, omega and mineral levels, lipids, vitamin D.**
- **Every professional looking after the person can use it,** with the person's say.
- **A supplement plan, then a retest,** turns one test into a loop that shows what changed.
- **Same architecture:** the person's own account, open source, nothing on our servers.
- **It is special category health data,** and that sets conditions before real results go in.

## The whole person

The knee is where we start, but a knee belongs to a person. Thia, who is working on the holistic side of what we are building, described the third leg in our meeting on 13 December: look at the overall health of the patient, not only the joint.

The information that would matter is the blood profile: the full blood count, inflammatory indices, the bone profile, omega levels, mineral levels, cholesterol and the lipid panel, and vitamin D. Today those results tend to sit in separate letters, portals and inboxes.

## One record, many professionals

Put into the same record as the person's [Digital Me](digital-me-free-and-open.md) and their [knee score](my-knee-score-online.md), the blood profile can be used by every health professional involved in looking after them: the surgeon, the physiotherapist, the GP, the nutritionist. Each one starts from the same data, rather than asking for it again.

The person decides who sees what. The pattern we already have shares a chosen part of the record with one named reader, as a separate file, and nothing else.

## Test, change, test again

The part I like is the loop. From the results, a supplement plan can be given. Then the blood is tested again, and the record shows what effect the plan had on the person's overall health.

That is the same idea as the daily knee record: data captured over time, so that a decision can be checked against what actually happened. It also connects to the club Chim described, where discounted blood tests are part of the package.

## Sensitive data

Blood results are health data, which UK data protection law treats as a special category. Keeping them in the person's own Google account reduces what we hold, but it does not make the questions go away. Before real results go in, we need a clinical review of what the record shows and suggests, clear consent, an encryption design where Google cannot read the results, and advice on our obligations.

Until then, this part is a plan. The architecture is ready for it; the governance has to catch up first.

## What this does not claim

- **Nothing here is built yet** for blood results; this is the plan we agreed on 13 December 2026.
- **Thia's description is paraphrased,** not quoted.
- **It is not medical advice,** and supplement plans would come from qualified professionals.
- **The services named here are beta.**

## Where this comes from

My meeting with Chim Gupte and Thia on 13 December 2026; the health check template's sharing and storage design in [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check), read on 13 December 2026; the [ICO's guide to special category data](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/).

## Threads

Startups & strategy[This article as a graph →](graphs.md#blood-tests-and-the-whole-person)

### Builds on

- [Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market](digital-me-free-and-open.md) Digital Me: a free, open source personal health record in your own Google account, built in two days, the first thing we take to market.
- [My Knee Score comes online: OmKneeHealth's questionnaire, the 3D knee from Knee VR and a daily record in the patient's own account, the first product of our go-to-market, with follow-ups such as MRIs paid for along the way](my-knee-score-online.md) My Knee Score goes online: the questionnaire, the 3D knee from Knee VR and a daily record in the patient's own Google account.

### Continued by

- [The knee club: Chim Gupte's idea of a package of discounted scans and blood tests, a personalised knee passport, KneeSchool and My Knee Score, for patients and for the people who refer them](the-knee-club.md) The knee club: discounted scans and blood tests, a knee passport, KneeSchool and My Knee Score, for patients and referrers.
- [Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend](omkneehealth-go-to-market.md) Our go-to-market with OmKneeHealth: a free Digital Me, My Knee Score, blood tests, a knee club and a 25% and 75% split, on open source.
- [Hire humans, not replace them: why the revenue from our health work with OmKneeHealth goes into UK jobs for physios, doctors and experts, made more effective by a brief that arrives before the patient does](hire-humans-not-replace-them.md) Hire humans, not replace them: our health revenue goes on UK jobs for physios, doctors and experts, made effective by a brief.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 634 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=634)

**Posting this article on LinkedIn?** The cover is [blood-tests-and-the-whole-person.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/blood-tests-and-the-whole-person.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (124 of 150 characters): Blood tests and the whole person: a blood profile in the patient's own record, used by every professional, then tested again

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/blood-tests-and-the-whole-person.html)*
