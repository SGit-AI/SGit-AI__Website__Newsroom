---
title: Blood tests and the whole person: the third part of what we are building with OmKneeHealth, a person's blood profile kept with the rest of their record, used by everyone who looks after them, and tested again to see what changed
date: 2026-12-13
author: Dinis Cruz
author_url: about/index.html
summary: The third leg of what we are building with OmKneeHealth is about the whole person rather than one joint. Thia, who is working on the holistic side, described it in our meeting: a person's blood profile, full blood count, inflammatory markers, bone profile, omega and mineral levels, cholesterol and the lipid panel, vitamin D, kept in the same record as the rest of their data, so that every health professional involved in their care can use it. From there a supplement plan can be given, and the blood tested again to see what effect it had. That turns a one-off test into a loop. It fits the same architecture as Digital Me and My Knee Score: the data in the person's own account, the tools open source, nothing on our servers. It is also highly sensitive data, and this article is clear about what has to be true before real results go in.
version: v0.14.313
license: https://creativecommons.org/licenses/by/4.0/
tags: blood-tests, health, omkneehealth, digital-me, holistic-health, data, article
status: published
---

!shot hck-cell.webp | images/ | The health check product cell, whose record and pipeline the blood test work would join. | screenshot

## In short {#in-short}

- **The third leg is the whole person:** the blood profile, kept with the rest of the record.
- **Full blood count, inflammatory markers, bone profile, omega and mineral levels, lipids, vitamin D.**
- **Every professional looking after the person can use it,** with the person's say.
- **A supplement plan, then a retest,** turns one test into a loop that shows what changed.
- **Same architecture:** the person's own account, open source, nothing on our servers.
- **It is special category health data,** and that sets conditions before real results go in.

## The whole person {#whole}

The knee is where we start, but a knee belongs to a person. Thia, who is working on the holistic side of what we are building, described the third leg in our meeting on 13 December: look at the overall health of the patient, not only the joint.

The information that would matter is the blood profile: the full blood count, inflammatory indices, the bone profile, omega levels, mineral levels, cholesterol and the lipid panel, and vitamin D. Today those results tend to sit in separate letters, portals and inboxes.

## One record, many professionals {#record}

Put into the same record as the person's [Digital Me](/articles/digital-me-free-and-open.html) and their [knee score](/articles/my-knee-score-online.html), the blood profile can be used by every health professional involved in looking after them: the surgeon, the physiotherapist, the GP, the nutritionist. Each one starts from the same data, rather than asking for it again.

The person decides who sees what. The pattern we already have shares a chosen part of the record with one named reader, as a separate file, and nothing else.

## Test, change, test again {#loop}

The part I like is the loop. From the results, a supplement plan can be given. Then the blood is tested again, and the record shows what effect the plan had on the person's overall health.

That is the same idea as the daily knee record: data captured over time, so that a decision can be checked against what actually happened. It also connects to the club Chim described, where discounted blood tests are part of the package.

## Sensitive data {#sensitive}

Blood results are health data, which UK data protection law treats as a special category. Keeping them in the person's own Google account reduces what we hold, but it does not make the questions go away. Before real results go in, we need a clinical review of what the record shows and suggests, clear consent, an encryption design where Google cannot read the results, and advice on our obligations.

Until then, this part is a plan. The architecture is ready for it; the governance has to catch up first.

## What this does not claim {#limits}

- **Nothing here is built yet** for blood results; this is the plan we agreed on 13 December 2026.
- **Thia's description is paraphrased,** not quoted.
- **It is not medical advice,** and supplement plans would come from qualified professionals.
- **The services named here are beta.**

## Where this comes from {#sources}

My meeting with Chim Gupte and Thia on 13 December 2026; the health check template's sharing and storage design in [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check), read on 13 December 2026; the [ICO's guide to special category data](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/).
