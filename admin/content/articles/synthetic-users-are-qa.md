---
title: Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours
date: 2026-12-19
author: Dinis Cruz
author_url: /about/index.html
summary: We have used synthetic users for two months: invented visitors, each run by its own agent, driving a real browser through a site one screenshot at a time. They have found things every test had missed, from a product not named where it was sold to a JavaScript error on every page. But running them against the website is the smallest part of what they can do. Synthetic users are what QA should be doing: acting as the user. QA should write their briefs. They should catch broken workflows, replay every known bug and security issue until it is fixed, follow the documentation step by step and take its screenshots, guide readers like our Sherpa, and rehearse outreach. Their personas should cover not only roles but how people behave: the expert, the person with no time who just wants to send a file, the worried one, the one who cares about usability far more than security, which is a large part of our market. And each synthetic user should carry its own key pair, even a temporary one, signed by whoever created it, so we can tell their traffic from a person's and know whether it came from our website, GitHub Actions or a laptop. This article is also the brief for the agent that runs them.
version: v0.14.367
license: https://creativecommons.org/licenses/by/4.0/
tags: synthetic-users, qa, personas, testing, documentation, pki, agent-identity, google-sign-in, google-drive, ux, brief, article
status: published
---

## In short {#in-short}

- **Synthetic users are QA acting as the user.** Running them against the website is only the start.
- **They have a track record:** across three studies they found 18 and 31 issues, and a JavaScript error on every page that every test had missed.
- **Nine jobs, not one:** find confusion, catch broken workflows, replay known bugs and vulnerabilities, check the documentation, take its screenshots, guide readers, rehearse outreach, and be calibrated against real users.
- **QA writes their briefs,** so the personas reflect our real users, not our assumptions about them.
- **Personas need more than roles:** how technical, how hurried, how worried, and how much they care about security against getting the file across.
- **Every synthetic user gets a key pair,** even a temporary one, signed by whoever created it.
- **The signature says where it ran:** our website, GitHub Actions or someone's laptop. Their traffic is never mistaken for a person's.
- **The next test:** a free tier behind Google sign-in, with files in the user's own Drive. Synthetic users map it before anyone else does.

!shot su-n-queue.webp | images/ | Six invented visitors queue at a shop door, each with a name badge and a small key. Made with Nano Banana 3. | figure

## What we have so far {#so-far}

We described the method in [synthetic users for your website](/articles/synthetic-users-for-your-website.html): invented personas, each run by its own sub-agent, driving a real browser through a site one screenshot at a time, never reading the page's code. The rule that makes it work is that last part. As the first study's vault puts it: "An agent that drives a store by reading the DOM finds the buy button every time, and therefore finds no confusion, which is the only thing worth running this for."

It has earned its place:

- **store.sgit.ai:** five invented buyers, 43 screenshots, 18 findings, three of them costing a sale.
- **riskmandate.ai:** two of five readers took "Buy one, from £5" to mean buying insurance, and there was a JavaScript error on every page that every test had passed over.
- **This newsroom:** five readers, 62 steps, 31 findings, six blocking, including no way to contact anyone about a pilot ([how to run synthetic users](/articles/how-to-run-synthetic-users.html)).
- **Our no-server studio:** three personas caught a rounding slip that showed a simulated price of less than a penny ([inside the no-server studio](/articles/inside-the-no-server-studio.html)).

They have also shown their limit. The same studio run missed a bug in the vault viewer's sandbox, because the personas tested the product, not the place it ran: "Synthetic users test the product; a live check tests the place it runs." And every study says it first: "It is not user research."

## Synthetic users are what QA should be doing {#qa}

The way I now see it, synthetic users are an extension of QA. QA's job has always been to act as the user before the user does. Synthetic users are our ability to do that at scale, every release, as many kinds of user as we can describe.

That changes who does what. QA should not just run the synthetic users; QA should write their briefs, and check that the personas behave the way our real users do: the paths they take, the words they use, where they hesitate. A synthetic user is only as good as its brief, and the brief is a QA artefact.

!shot su-jobs.webp | images/ | Nine jobs for a synthetic user; running against the website is only the first. | 1600 | figure

## Nine jobs, not one {#jobs}

- **1. Find confusion.** What they do today: where a page loses someone, the question it raises and does not answer.
- **2. Catch broken workflows.** Not only that a page loads, but that a person can get from "I want to send this" to "it arrived".
- **3. Replay known bugs.** Every open bug becomes a script a synthetic user can follow. While the bug is there, the run fails the way the bug report says. When it passes, the bug is fixed, and we know without anyone remembering to check.
- **4. Replay security issues.** The same for vulnerabilities: a synthetic user that reproduces the issue stays in the suite after the fix, so a regression is caught on the next release, not by an attacker. OWASP's guidance on authorisation tests makes the same point: "The value of an authorization regression suite is only realized if it prevents vulnerable code from merging" ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Regression_Testing_Cheat_Sheet.html)).
- **5. Check the documentation.** A synthetic user follows our instructions literally, step by step. If a step no longer matches the site, the documentation is wrong. We already do this for the help page: synthetic users "will walk these six steps every day, so the instructions stay true. They find what is broken; people find what is confusing" ([how to help](/articles/how-to-help.html)).
- **6. Take the documentation's screenshots.** They are already taking a screenshot at every step. Those are the documentation's pictures, current by construction.
- **7. Guide readers.** This is the Sherpa, the agent that "walks with the reader", answers feedback point by point and "keeps a friction log of what gets in readers' way and who can fix each" ([PHP daily, 23 October](/articles/php-daily-2026-10-23.html)). A synthetic user that has walked every path is the one that knows where people get lost.
- **8. Rehearse outreach.** Before an email goes to a real person, a synthetic version of that kind of reader can read it, click the link and say what they understood. We already let synthetic users push back on proposals in [our CRM](/articles/a-crm-for-us-and-our-agents.html).
- **9. Be calibrated against real users.** Synthetic users are a hypothesis about our users. Real sessions, real feedback and real traffic test it, and the personas are rewritten when they disagree. Small, repeated studies with real people are enough for this: Jakob Nielsen's advice is that "The ultimate user experience is improved much more by 3 studies with 5 users each than by a single monster study with 15 users" ([Nielsen Norman Group](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)).

!shot su-n-manual.webp | images/ | A small tester walks a manual, photographing each step and flagging where the path breaks. Made with Nano Banana 3. | figure

## Personas by behaviour, not only by role {#personas}

Our first personas were roles: an executive, a security specialist, a business owner, a founder. Roles matter, and so do use cases. But people of the same role behave very differently, and the differences are what break a product. A persona should also say:

- **How technical:** from "I live in a terminal" to "I don't know what a browser extension is".
- **How much time:** from "I am evaluating this properly" to "I have thirty seconds, I just want to send something".
- **How worried:** from "I need to know exactly who can read this" to "I trust it if it works".
- **Security against usability:** from "security is the reason I am here" to "I don't care about the security, I care about getting the file across".

That last group is not a small one. For a lot of our market, usability comes before security. It is not that they do not care; it is that sending the file is the job, and security has to stay out of the way. What security gives us, in return, is the ability to be deployed in a great many places: a tool people trust is a tool organisations can allow. So the person who "just wants to send it" is a persona we should run on every release, and the worried expert is another, and the product has to work for both.

!shot su-axes.webp | images/ | Two of the axes a persona needs besides its role: how technical, and security against getting the file across. | 1600 | figure

## A key for every synthetic user {#keys}

Here is the part that ties this to the rest of our work. Every synthetic user should carry its own key pair. It can be temporary, for one run, but it exists, and its public half is signed by whoever created the synthetic user: a person, or the QA agent acting for a person.

This gives us three things:

- **We can always tell synthetic traffic from real traffic.** A synthetic user signs what it does. Our page counting, our support inbox and our analytics can separate the two, instead of real readers and our own tests being mixed in one number. The same idea is now arriving on the open web: Poppy, the Personal Agent Protocol, has agents sign a header on every request, and the IETF's Web Bot Auth draft "describes a protocol for identifying automated traffic using" HTTP message signatures ([Poppy and Mizal](/articles/poppy-and-mizal.html)).
- **We know where it ran.** The signature, or the key that signed it, says whether the run started from our website, from GitHub Actions on a release, or from someone's laptop. A run from CI on every release and a run a person started to reproduce a bug are different evidence, and should be recorded as such.
- **We know who is accountable.** A synthetic user is a non-human identity acting on someone's behalf. Its key points to the person or agent that created it, exactly as we argued in [agents are not people](/articles/agents-are-not-people.html).

We already have the pieces. Our writer agents sign every commit with their own key ([one writer, one key](/articles/one-writer-one-key.html)); each agent "makes its own key pair, and the private half never leaves it" ([agents have an identity now](/articles/agents-have-an-identity-now.html)); and pki.sgit.ai supports keys with "trust that runs both ways and has an end date" ([PKI everywhere](/articles/pki-everywhere.html)). A temporary key for a synthetic user is that, with a short end date. And because each run's record is signed, the vault that holds a study becomes evidence anyone can check, not just a folder of screenshots.

!shot su-keys.webp | images/ | A creator signs each synthetic user's temporary key; the key says where it ran and whose it is. | 1600 | figure

!shot su-n-seal.webp | images/ | An inspector seals a card for each small tester before it leaves by one of three doors. Made with Nano Banana 3. | figure

## The next test: a free tier, Google sign-in and your own Drive {#free-tier}

A good use for all this is the product question we are working on now. With Google Drive added, a user has a place to keep the files they upload and the vaults they create, in their own account ([Google as the data store](/articles/google-as-the-data-store.html)). That makes something new possible: sending without our backend at all. One of the strengths of open source is that we can put the user experience first, and for some users the right experience is no server of ours in the path.

We would still charge for that, through the top-up from the web ([the top-up came after the value](/articles/the-top-up-came-after-the-value.html)). But it raises the hard question: how does a user get their first token, their first credential, without friction, and without the free part being abused?

- **A free start.** Some traffic to experiment with, so nobody has to pay before they know whether it works for them.
- **Abuse control.** Google sign-in as the gate. Each Google account has an identifier that is "unique among all Google Accounts and never reused", so a free allowance can be tied to it ([Google](https://developers.google.com/identity/openid-connect/openid-connect)). And Google polices its own accounts: through its Cross-Account Protection service it sends apps "security event notifications", including when an account is disabled for hijacking or as a bulk account ([Google](https://developers.google.com/identity/protocols/risc)). That is a control we do not have to build.
- **The credential.** After sign-in, the browser makes a key pair and the credit is bound to it, as we designed in [keys after payment](/articles/keys-after-payment.html).

This is where synthetic users earn their keep before launch. A persona who just wants to send a file walks the free path; a hurried one gives up at the first extra step; a careful one reads every permission Google shows; an abusive one tries to create twenty accounts. Each is a run, each run is signed, and the map of where each one succeeded or stopped is the design review.

!shot su-free.webp | images/ | A free start behind Google sign-in, files in the user's own Drive, and the top-up when it feels fair. | 1600 | figure

## The brief, for the agent that runs them {#brief}

This article is also the brief for the agent that runs our synthetic users. To continue from here:

- **1. One persona file per behaviour, not only per role.** Add the four axes above to every persona, and add the "just send it" persona and the abusive one to the default set.
- **2. QA writes the briefs.** Each persona has a brief that says which real users it stands for and how we will check it against them.
- **3. A temporary key pair per synthetic user per run,** its public half signed by the creator, with the origin (website, GitHub Actions, local) in the signed record.
- **4. Sign the requests,** so our counting can tell synthetic traffic from real, and record the run's key in the study's vault.
- **5. Turn every open bug and every security finding into a replay script.** Keep it after the fix.
- **6. Walk the documentation literally,** fail on any step that no longer matches, and publish the screenshots it took.
- **7. Map the free tier** with Google sign-in and Drive storage, with the four behaviour personas and one abusive one.
- **8. Calibrate.** Compare each persona's path with real sessions, and rewrite the persona when they disagree.

## What this does not claim {#limits}

- **Synthetic users are not user research.** Every word they say is written by a model. What counts as evidence is what the browser recorded.
- **They test the product, not always the place it runs.** A live check is still needed.
- **The key scheme is a design.** Our agents sign with their own keys today; synthetic users do not yet.
- **The free tier with Google sign-in is a plan.** Nothing here is live, and Google's controls are Google's, not a guarantee.
- **Calibration needs real users.** Without them, the personas are our assumptions, tested only against each other.

## Sources {#sources}

- Earlier articles: [synthetic users for your website](/articles/synthetic-users-for-your-website.html), [how to run synthetic users](/articles/how-to-run-synthetic-users.html), [inside the no-server studio](/articles/inside-the-no-server-studio.html), [how to help](/articles/how-to-help.html), [PHP daily, 23 October](/articles/php-daily-2026-10-23.html), [a CRM for us and our agents](/articles/a-crm-for-us-and-our-agents.html)
- Keys and identity: [one writer, one key](/articles/one-writer-one-key.html), [agents have an identity now](/articles/agents-have-an-identity-now.html), [PKI everywhere](/articles/pki-everywhere.html), [agents are not people](/articles/agents-are-not-people.html), [Poppy and Mizal](/articles/poppy-and-mizal.html)
- Google: [Sign in with Google ID tokens](https://developers.google.com/identity/openid-connect/openid-connect), [Cross-Account Protection](https://developers.google.com/identity/protocols/risc)
- Testing: [Nielsen, Why You Only Need to Test with 5 Users, 2000](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/), [OWASP Authorization Regression Testing Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Regression_Testing_Cheat_Sheet.html)
- Storage and payment: [Google as the data store](/articles/google-as-the-data-store.html), [the top-up came after the value](/articles/the-top-up-came-after-the-value.html), [keys after payment](/articles/keys-after-payment.html)
- The study vaults: [store.sgit.ai](https://sgit.ai/demos/vaults/synthetic-users/index.html), [riskmandate.ai](https://sgit.ai/demos/vaults/synthetic-users-riskmandate/index.html), [newsroom.sgit.ai](https://newsroom.sgit.ai/demos/vaults/newsroom-synthetic-users/index.html)
- IETF, Web Bot Auth draft: [datatracker.ietf.org](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/)
