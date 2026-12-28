---
title: Show me the delta: my car asked me to accept 40,000 words of new terms on its dashboard, the change list named three features, and the changes I would not have expected were not on it
date: 2026-12-19
author: Dinis Cruz
author_url: /about/index.html
summary: On 19 December my car's screen told me that Kia had changed its Terms of Use and Privacy Notice, and asked me to review them. Review meant scrolling, on the car's screen, through documents that together run to about 40,000 words, roughly two hours and forty minutes of reading. Then Agree or Disagree. Kia did publish a short "What's new?" list: Pet Mode, Pet Mode Monitoring and Dash Cam. When we compared the published versions, we found other changes that list does not mention. Trip summaries are now kept for one year instead of 90 days. A new feature builds highlights from a year of driving data. Paid subscriptions are now permanently removed if the connected services are switched off. The privacy notice has no change list at all. My opinion is that presenting changes this way should be illegal. Companies should be required to show the delta, what changed since the version I accepted, in a few lines, with the changes I would not expect at the top, and what saying No would cost me. European regulators already ask for much of this in guidance. It should be a rule, and it should be checkable by machines, so that my own agent can read the changes for me.
version: v0.14.369
license: https://creativecommons.org/licenses/by/4.0/
tags: terms-of-use, privacy, consumer-rights, gdpr, connected-cars, transparency, ux, regulation, machine-readable-terms, opinion, article
status: published
---

## In short {#in-short}

- **My car asked me to accept new terms.** The screen offered the full Terms of Use and Privacy Notice, then Agree or Disagree.
- **That is about 40,000 words.** At an ordinary reading speed, two hours and forty minutes, on a car screen.
- **The change list named three features.** Pet Mode, Pet Mode Monitoring and Dash Cam.
- **We found other changes it did not name.** Trip summaries kept for a year, not 90 days; paid subscriptions lost for good if the services are switched off; a feature built on a year of driving data.
- **The privacy notice had no change list.** It lists new recipients of data for security incidents.
- **My view: this should be illegal.** A change to terms should come as a delta: what changed, what I would not expect, and what No costs.
- **Regulators already ask for much of this.** In guidance. It should be a rule.
- **Make it machine-readable.** Then my own agent can read the changes and tell me which ones matter to me.

!shot kt-n-scroll.webp | images/ | A driver at a red light as the dashboard spills an endless scroll of legal text. Made with Nano Banana 3. | figure

## What the screen showed {#screen}

On Saturday 19 December, at 15:24, a pop-up appeared over the map on my car's screen.

!shot kt-popup.webp | images/ | The pop-up over the map: "We have changed our Terms of use and Privacy notice. Review the change(s)?" | 1600 | figure

"Review the change(s)" did not show changes. It opened a screen called Activate UVO with two links: Terms of use and Privacy notice, and Cancel or Next.

!shot kt-terms.webp | images/ | The Terms of Use on the car screen, with Cancel, Disagree and Agree below the first paragraph. | 1600 | figure

The Terms of Use opened at the top of the whole document. The first paragraph says the update takes effect for existing customers in November 2026, and that "you will need to agree to the updated Terms of Use and acknowledge the Privacy Notice to continue using our Services." The buttons were there from the first screen: Cancel, Disagree, Agree.

!shot kt-reset.webp | images/ | Further down: the services need unrestricted internet, and a hard reset after seven days with the ignition off. | 1600 | figure

Scrolling down, the terms explain that the services need "unrestricted access to the internet", and that if the car is switched off for more than seven days, a "hard reset" is needed: hold the reset button "for five seconds using a pen". That clause is not new; it is in the earlier versions too. It is the kind of thing a reader finds only by scrolling.

!shot kt-privacy.webp | images/ | The privacy notice, last updated November 2026, opening on its table of contents, with Cancel or Continue. | 1600 | figure

The privacy notice opened on its table of contents, with Cancel or Continue. After agreeing, the screen said: "Activating UVO service... Please wait. System is not operational during this time."

!shot kt-activating.webp | images/ | After Agree: "System is not operational during this time." | 1600 | figure

## A wall of 40,000 words {#wall}

Kia publishes the same documents online. The November 2026 Terms of Use PDF is 28,334 words; the privacy notice is 11,574. The terms include local-law sections for several countries, so a UK reader does not need all of it, but the screen does not say which parts apply.

!shot kt-wall.webp | images/ | 40,000 words of terms against a 27-word change list: about 2 hours 40 minutes against 7 seconds. | 1600 | figure

At 250 words a minute, the reading speed McDonald and Cranor used in their 2008 study, that is about 113 minutes for the terms and 46 for the privacy notice. Their study estimated that reading privacy policies would cost "approximately 201 hours a year" per American internet user, for policies averaging a few thousand words. Kia's two documents are more than ten times the length of the long policy in that study.

Nobody reads this. Obar and Oeldorf-Hirsch tested it: in their study, 74% skipped the privacy policy, and those who opened the terms spent an average of 51 seconds on them. In their working paper, 98% missed clauses that gave away data to the NSA and employers, and a first-born child as payment.

## What actually changed {#delta}

Kia did put a short list at the top of the Terms of Use. It reads: "What's new? In this latest update we implemented the following changes: New Section 4.2.1.1.2. Pet Mode; New Section 4.2.1.4.13. Pet Mode Monitoring; New Section 4.2.1.8. Dash Cam". That is 27 words, and it is not what the car showed first.

We compared the November 2026 Terms of Use with the December 2025 version, and the November 2026 Privacy Notice with the June 2026 one, all downloaded from Kia's own site.

!shot kt-delta.webp | images/ | Kia's change list named three new features; our comparison found other changes it did not name. | 1600 | figure

- **Trip history, from 90 days to a year.** The December 2025 terms described My Trips as a summary "for the last 90 days" of every journey, with average and maximum speed. The new terms say "(for 1 year)".
- **A year of driving, summarised.** A new feature: "Kia Wrapped provides customers with personalized insights and highlights based on their vehicle usage and driving data collected through Kia Connect services over one-year period." The new privacy notice does not mention Kia Wrapped or the Dash Cam by name.
- **Subscriptions that can disappear.** The old terms said a paid upgrade would be "interrupted" and would "continue to run once the connected car services are re-enabled." The new terms say: "All subscriptions will be permanently and irreversibly removed and cannot be reinstated, even in the event of a subsequent reactivation of the connected services."
- **Ending part of the service.** The agreement can now be terminated partially or as a whole, by either party, with a month's notice, and a good reason now includes "discontinuation of the Service, either in part or as a whole". The UK has its own wording for the second clause.
- **New recipients in the privacy notice.** Kia Corporation and Kia EU, "where necessary to detect, analyse and investigate security incidents", based on legitimate interests. The privacy notice has no change list.

Some of these changes may be reasonable. A year of trip history may be what many drivers want. The point is that I would not have known, and these are the changes I would not have expected.

## My view: this should be illegal {#opinion}

Showing a person 40,000 words and a button, when what they need is the difference, should not be allowed. It is a choice, and it puts the cost of finding the change on the person with the fewest means to find it.

!shot kt-screen.webp | images/ | Our mock-up of a delta screen: the changes in five lines, the surprising ones first, and what No costs. | 1600 | figure

This is what I would have wanted on the screen. We built it from Kia's published documents. It is not Kia's screen, and Kia may weigh the changes differently. It shows what is possible.

!shot kt-rules.webp | images/ | Six rules for changing terms: delta first, flag the unexpected, say what No costs, not while driving. | 1600 | figure

- **1. Delta first.** Show what changed since the version I accepted, in a few lines, before the full text.
- **2. Flag the unexpected.** Longer retention, new recipients of my data, money I could lose: these go at the top, marked.
- **3. Say what No costs.** Kia's terms say that if I do not accept, it reserves "the right to terminate the agreement with 6 weeks' notice". That belongs on the screen, next to the Disagree button.
- **4. Not while driving.** Ask when the car is parked, or send it to the phone.
- **5. Keep every version, with a readable diff.** Anyone should be able to see what changed between any two versions.
- **6. Make it machine-readable.** So my agent can read every change for me, and tell me only about the ones that matter to me.

## What the rules already say {#law}

Much of this is already in European guidance. It is not yet a clear, enforceable duty to show a delta.

- **GDPR and UK GDPR, Article 12.** Information must be given "in a concise, transparent, intelligible and easily accessible form, using clear and plain language".
- **The European data protection guidelines on transparency (WP260).** Because existing users will only glance at notices of change, the guidelines say changes must be communicated in a way that ensures the recipients actually notice them. Telling people to check the notice regularly is "considered not only insufficient but also unfair". The controller "should also explain what will be the likely impact of those changes on data subjects". Whether a change is material depends on "how unexpected/ surprising the change would be", and people "should not be taken by surprise".
- **The ICO.** Make sure "you clearly bring to people's attention any uses of data that may be unexpected, or could have significant effects on them."
- **The Consumer Rights Act 2015.** A written term must be "transparent": "expressed in plain and intelligible language and it is legible", and where a term could mean two things, the meaning that favours the consumer prevails. Its grey list includes terms "enabling the trader to alter the terms of the contract unilaterally without a valid reason which is specified in the contract."
- **The EU Digital Services Act.** It does not cover cars, but it shows the direction: very large online platforms must provide "a concise, easily-accessible and machine-readable summary of the terms and conditions".
- **The EU Data Act.** For connected products, information should be given to the user again when it changes, "including where the purpose for which those data are to be used changes". It does not apply in Great Britain.

The guidance describes what I am asking for. What is missing is a rule that says: when you change the terms, show the delta first, in a standard form, and keep every version.

## The screen in the car {#car}

This happened on the screen I use for the map. The Highway Code, rule 150, says: "Do not be distracted by maps or screen-based information (such as navigation or vehicle management systems) while driving or riding." Kia's own US manual says: "To use the screen or buttons requiring multiple steps, first stop your vehicle." Accepting 40,000 words of terms is a task of many steps. A request to read them belongs on the phone, or on a parked car.

## Where this fits {#ours}

We have written about this before. [A terms analysis engine](/articles/a-terms-analysis-engine.html) reads licences and terms for symmetry. [Meta's new terms and the news](/articles/meta-terms-and-the-news.html) and [take it or leave it](/articles/take-it-or-leave-it.html) argued for terms that machines can read. The fix here is the same. If a terms change came as a short, signed, machine-readable delta, my agent could tell me in one line: your trip history will now be kept for a year; your subscriptions are at risk if you switch off connected services.

!shot kt-n-lens.webp | images/ | A magnifying glass picks out three highlighted lines in a long, faded legal document. Made with Nano Banana 3. | figure

## What this does not claim {#limits}

- **This is my opinion, not legal advice.** I am not saying Kia broke any law.
- **Our comparison has limits.** We compared Kia's English master documents, not a UK-only file, which we could not find. A Terms of Use version between December 2025 and November 2026 may exist.
- **We did not ask Kia.** Kia may have reasons for each change, and may show the changes differently elsewhere, such as in its app.
- **Reading times are estimates.** They use 250 words a minute and the whole document, including sections for other countries.
- **The Obar figures** come from their working paper, as quoted in a submission to Canada's privacy commissioner.

## Sources {#sources}

- Kia: [downloads page](https://connect.kia.com/eu/downloads/), [Terms of Use, November 2026](https://connect.kia.com/content/dam/kia-uvo/global/assets/legal-documents/kia-connect-tou/november-2026/RU26.2_CCS%20ToU_EN.pdf), [Terms of Use, December 2025](https://connect.kia.com/content/dam/kia-uvo/global/assets/kia-connect-tou-08-12-2025/Kia%20Connect_Terms%20of%20Use_122025_EN.pdf), [Privacy Notice, November 2026](https://connect.kia.com/content/dam/kia-uvo/global/assets/legal-documents/kia-connect-pn/november-2026/CCS_PN_EN.pdf), [Privacy Notice, June 2026](https://connect.kia.com/content/dam/kia-uvo/global/assets/legal-documents/kia-connect-pn/may-2026/Kia%20Connect_PN-English-Master.pdf), [US infotainment manual](https://ownersmanual.kia.com/ivi/ccNC_Lite/AV/USA/English/Systemoverview_intro.html)
- Law and guidance: [UK GDPR Article 12](https://www.legislation.gov.uk/eur/2016/679/article/12), [WP260 transparency guidelines](https://ec.europa.eu/newsroom/article29/redirection/document/51025), [ICO on drafting privacy information](https://cy.ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/how-should-we-draft-our-privacy-information/), [Consumer Rights Act 2015, Part 2](https://www.legislation.gov.uk/ukpga/2015/15/part/2), [Schedule 2](https://www.legislation.gov.uk/ukpga/2015/15/schedule/2), [Digital Services Act](https://publications.europa.eu/resource/celex/32022R2065), [Data Act](https://publications.europa.eu/resource/celex/32023R2854)
- Reading: [McDonald and Cranor, 2008](https://lorrie.cranor.org/pubs/readingPolicyCost-authorDraft.pdf), [Obar, submission to the OPC](https://www.priv.gc.ca/en/about-the-opc/what-we-do/consultations/completed-consultations/consultation-on-consent-under-pipeda/submissions-received-for-the-consultation-on-consent/sub_consent_11/)
- Driving: [Highway Code, rules 103 to 158](https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158)
- Our earlier articles: [a terms analysis engine](/articles/a-terms-analysis-engine.html), [Meta's new terms and the news](/articles/meta-terms-and-the-news.html), [take it or leave it](/articles/take-it-or-leave-it.html)
- The photos: my own, of my car's screen, 19 December 2026, cropped to the screen.
