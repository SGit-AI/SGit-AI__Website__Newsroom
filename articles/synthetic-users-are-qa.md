# Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours, sgit.ai

> We have used synthetic users for two months: invented visitors, each run by its own agent, driving a real browser through a site one screenshot at a time. They have found things every test had missed, from a product not named where it was sold to a JavaScript error on every page. But running them against the website is the smallest part of what they can do. Synthetic users are what QA should be doing: acting as the user. QA should write their briefs. They should catch broken workflows, replay every known bug and security issue until it is fixed, follow the documentation step by step and take its screenshots, guide readers like our Sherpa, and rehearse outreach. Their personas should cover not only roles but how people behave: the expert, the person with no time who just wants to send a file, the worried one, the one who cares about usability far more than security, which is a large part of our market. And each synthetic user should carry its own key pair, even a temporary one, signed by whoever created it, so we can tell their traffic from a person's and know whether it came from our website, GitHub Actions or a laptop. This article is also the brief for the agent that runs them.

*Source: <https://newsroom.sgit.ai/articles/synthetic-users-are-qa.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours

# Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-19 · [article v1.0.0](versions/synthetic-users-are-qa.md) · [newsroom v0.14.367](https://newsroom.sgit.ai/admin/versions.html) · synthetic-usersqapersonastestingdocumentationpkiagent-identitygoogle-sign-ingoogle-driveuxbriefarticle

***Abstract:** We have used synthetic users for two months: invented visitors, each run by its own agent, driving a real browser through a site one screenshot at a time. They have found things every test had missed, from a product not named where it was sold to a JavaScript error on every page. But running them against the website is the smallest part of what they can do. Synthetic users are what QA should be doing: acting as the user. QA should write their briefs. They should catch broken workflows, replay every known bug and security issue until it is fixed, follow the documentation step by step and take its screenshots, guide readers like our Sherpa, and rehearse outreach. Their personas should cover not only roles but how people behave: the expert, the person with no time who just wants to send a file, the worried one, the one who cares about usability far more than security, which is a large part of our market. And each synthetic user should carry its own key pair, even a temporary one, signed by whoever created it, so we can tell their traffic from a person's and know whether it came from our website, GitHub Actions or a laptop. This article is also the brief for the agent that runs them.*

## In short

- **Synthetic users are QA acting as the user.** Running them against the website is only the start.
- **They have a track record:** across three studies they found 18 and 31 issues, and a JavaScript error on every page that every test had missed.
- **Nine jobs, not one:** find confusion, catch broken workflows, replay known bugs and vulnerabilities, check the documentation, take its screenshots, guide readers, rehearse outreach, and be calibrated against real users.
- **QA writes their briefs,** so the personas reflect our real users, not our assumptions about them.
- **Personas need more than roles:** how technical, how hurried, how worried, and how much they care about security against getting the file across.
- **Every synthetic user gets a key pair,** even a temporary one, signed by whoever created it.
- **The signature says where it ran:** our website, GitHub Actions or someone's laptop. Their traffic is never mistaken for a person's.
- **The next test:** a free tier behind Google sign-in, with files in the user's own Drive. Synthetic users map it before anyone else does.
Six invented visitors queue at a shop door, each with a name badge and a small key. Made with Nano Banana 3.

## What we have so far

We described the method in [synthetic users for your website](synthetic-users-for-your-website.md): invented personas, each run by its own sub-agent, driving a real browser through a site one screenshot at a time, never reading the page's code. The rule that makes it work is that last part. As the first study's vault puts it: "An agent that drives a store by reading the DOM finds the buy button every time, and therefore finds no confusion, which is the only thing worth running this for."

It has earned its place:

- **store.sgit.ai:** five invented buyers, 43 screenshots, 18 findings, three of them costing a sale.
- **riskmandate.ai:** two of five readers took "Buy one, from £5" to mean buying insurance, and there was a JavaScript error on every page that every test had passed over.
- **This newsroom:** five readers, 62 steps, 31 findings, six blocking, including no way to contact anyone about a pilot ([how to run synthetic users](how-to-run-synthetic-users.md)).
- **Our no-server studio:** three personas caught a rounding slip that showed a simulated price of less than a penny ([inside the no-server studio](inside-the-no-server-studio.md)).

They have also shown their limit. The same studio run missed a bug in the vault viewer's sandbox, because the personas tested the product, not the place it ran: "Synthetic users test the product; a live check tests the place it runs." And every study says it first: "It is not user research."

## Synthetic users are what QA should be doing

The way I now see it, synthetic users are an extension of QA. QA's job has always been to act as the user before the user does. Synthetic users are our ability to do that at scale, every release, as many kinds of user as we can describe.

That changes who does what. QA should not just run the synthetic users; QA should write their briefs, and check that the personas behave the way our real users do: the paths they take, the words they use, where they hesitate. A synthetic user is only as good as its brief, and the brief is a QA artefact.

Nine jobs for a synthetic user; running against the website is only the first.

## Nine jobs, not one

- **1. Find confusion.** What they do today: where a page loses someone, the question it raises and does not answer.
- **2. Catch broken workflows.** Not only that a page loads, but that a person can get from "I want to send this" to "it arrived".
- **3. Replay known bugs.** Every open bug becomes a script a synthetic user can follow. While the bug is there, the run fails the way the bug report says. When it passes, the bug is fixed, and we know without anyone remembering to check.
- **4. Replay security issues.** The same for vulnerabilities: a synthetic user that reproduces the issue stays in the suite after the fix, so a regression is caught on the next release, not by an attacker. OWASP's guidance on authorisation tests makes the same point: "The value of an authorization regression suite is only realized if it prevents vulnerable code from merging" ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Regression_Testing_Cheat_Sheet.html)).
- **5. Check the documentation.** A synthetic user follows our instructions literally, step by step. If a step no longer matches the site, the documentation is wrong. We already do this for the help page: synthetic users "will walk these six steps every day, so the instructions stay true. They find what is broken; people find what is confusing" ([how to help](how-to-help.md)).
- **6. Take the documentation's screenshots.** They are already taking a screenshot at every step. Those are the documentation's pictures, current by construction.
- **7. Guide readers.** This is the Sherpa, the agent that "walks with the reader", answers feedback point by point and "keeps a friction log of what gets in readers' way and who can fix each" ([PHP daily, 23 October](php-daily-2026-10-23.md)). A synthetic user that has walked every path is the one that knows where people get lost.
- **8. Rehearse outreach.** Before an email goes to a real person, a synthetic version of that kind of reader can read it, click the link and say what they understood. We already let synthetic users push back on proposals in [our CRM](a-crm-for-us-and-our-agents.md).
- **9. Be calibrated against real users.** Synthetic users are a hypothesis about our users. Real sessions, real feedback and real traffic test it, and the personas are rewritten when they disagree. Small, repeated studies with real people are enough for this: Jakob Nielsen's advice is that "The ultimate user experience is improved much more by 3 studies with 5 users each than by a single monster study with 15 users" ([Nielsen Norman Group](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)).
A small tester walks a manual, photographing each step and flagging where the path breaks. Made with Nano Banana 3.

## Personas by behaviour, not only by role

Our first personas were roles: an executive, a security specialist, a business owner, a founder. Roles matter, and so do use cases. But people of the same role behave very differently, and the differences are what break a product. A persona should also say:

- **How technical:** from "I live in a terminal" to "I don't know what a browser extension is".
- **How much time:** from "I am evaluating this properly" to "I have thirty seconds, I just want to send something".
- **How worried:** from "I need to know exactly who can read this" to "I trust it if it works".
- **Security against usability:** from "security is the reason I am here" to "I don't care about the security, I care about getting the file across".

That last group is not a small one. For a lot of our market, usability comes before security. It is not that they do not care; it is that sending the file is the job, and security has to stay out of the way. What security gives us, in return, is the ability to be deployed in a great many places: a tool people trust is a tool organisations can allow. So the person who "just wants to send it" is a persona we should run on every release, and the worried expert is another, and the product has to work for both.

Two of the axes a persona needs besides its role: how technical, and security against getting the file across.

## A key for every synthetic user

Here is the part that ties this to the rest of our work. Every synthetic user should carry its own key pair. It can be temporary, for one run, but it exists, and its public half is signed by whoever created the synthetic user: a person, or the QA agent acting for a person.

This gives us three things:

- **We can always tell synthetic traffic from real traffic.** A synthetic user signs what it does. Our page counting, our support inbox and our analytics can separate the two, instead of real readers and our own tests being mixed in one number. The same idea is now arriving on the open web: Poppy, the Personal Agent Protocol, has agents sign a header on every request, and the IETF's Web Bot Auth draft "describes a protocol for identifying automated traffic using" HTTP message signatures ([Poppy and Mizal](poppy-and-mizal.md)).
- **We know where it ran.** The signature, or the key that signed it, says whether the run started from our website, from GitHub Actions on a release, or from someone's laptop. A run from CI on every release and a run a person started to reproduce a bug are different evidence, and should be recorded as such.
- **We know who is accountable.** A synthetic user is a non-human identity acting on someone's behalf. Its key points to the person or agent that created it, exactly as we argued in [agents are not people](agents-are-not-people.md).

We already have the pieces. Our writer agents sign every commit with their own key ([one writer, one key](one-writer-one-key.md)); each agent "makes its own key pair, and the private half never leaves it" ([agents have an identity now](agents-have-an-identity-now.md)); and pki.sgit.ai supports keys with "trust that runs both ways and has an end date" ([PKI everywhere](pki-everywhere.md)). A temporary key for a synthetic user is that, with a short end date. And because each run's record is signed, the vault that holds a study becomes evidence anyone can check, not just a folder of screenshots.

A creator signs each synthetic user's temporary key; the key says where it ran and whose it is.An inspector seals a card for each small tester before it leaves by one of three doors. Made with Nano Banana 3.

## The next test: a free tier, Google sign-in and your own Drive

A good use for all this is the product question we are working on now. With Google Drive added, a user has a place to keep the files they upload and the vaults they create, in their own account ([Google as the data store](google-as-the-data-store.md)). That makes something new possible: sending without our backend at all. One of the strengths of open source is that we can put the user experience first, and for some users the right experience is no server of ours in the path.

We would still charge for that, through the top-up from the web ([the top-up came after the value](the-top-up-came-after-the-value.md)). But it raises the hard question: how does a user get their first token, their first credential, without friction, and without the free part being abused?

- **A free start.** Some traffic to experiment with, so nobody has to pay before they know whether it works for them.
- **Abuse control.** Google sign-in as the gate. Each Google account has an identifier that is "unique among all Google Accounts and never reused", so a free allowance can be tied to it ([Google](https://developers.google.com/identity/openid-connect/openid-connect)). And Google polices its own accounts: through its Cross-Account Protection service it sends apps "security event notifications", including when an account is disabled for hijacking or as a bulk account ([Google](https://developers.google.com/identity/protocols/risc)). That is a control we do not have to build.
- **The credential.** After sign-in, the browser makes a key pair and the credit is bound to it, as we designed in [keys after payment](keys-after-payment.md).

This is where synthetic users earn their keep before launch. A persona who just wants to send a file walks the free path; a hurried one gives up at the first extra step; a careful one reads every permission Google shows; an abusive one tries to create twenty accounts. Each is a run, each run is signed, and the map of where each one succeeded or stopped is the design review.

A free start behind Google sign-in, files in the user's own Drive, and the top-up when it feels fair.

## The brief, for the agent that runs them

This article is also the brief for the agent that runs our synthetic users. To continue from here:

- **1. One persona file per behaviour, not only per role.** Add the four axes above to every persona, and add the "just send it" persona and the abusive one to the default set.
- **2. QA writes the briefs.** Each persona has a brief that says which real users it stands for and how we will check it against them.
- **3. A temporary key pair per synthetic user per run,** its public half signed by the creator, with the origin (website, GitHub Actions, local) in the signed record.
- **4. Sign the requests,** so our counting can tell synthetic traffic from real, and record the run's key in the study's vault.
- **5. Turn every open bug and every security finding into a replay script.** Keep it after the fix.
- **6. Walk the documentation literally,** fail on any step that no longer matches, and publish the screenshots it took.
- **7. Map the free tier** with Google sign-in and Drive storage, with the four behaviour personas and one abusive one.
- **8. Calibrate.** Compare each persona's path with real sessions, and rewrite the persona when they disagree.

## What this does not claim

- **Synthetic users are not user research.** Every word they say is written by a model. What counts as evidence is what the browser recorded.
- **They test the product, not always the place it runs.** A live check is still needed.
- **The key scheme is a design.** Our agents sign with their own keys today; synthetic users do not yet.
- **The free tier with Google sign-in is a plan.** Nothing here is live, and Google's controls are Google's, not a guarantee.
- **Calibration needs real users.** Without them, the personas are our assumptions, tested only against each other.

## Sources

- Earlier articles: [synthetic users for your website](synthetic-users-for-your-website.md), [how to run synthetic users](how-to-run-synthetic-users.md), [inside the no-server studio](inside-the-no-server-studio.md), [how to help](how-to-help.md), [PHP daily, 23 October](php-daily-2026-10-23.md), [a CRM for us and our agents](a-crm-for-us-and-our-agents.md)
- Keys and identity: [one writer, one key](one-writer-one-key.md), [agents have an identity now](agents-have-an-identity-now.md), [PKI everywhere](pki-everywhere.md), [agents are not people](agents-are-not-people.md), [Poppy and Mizal](poppy-and-mizal.md)
- Google: [Sign in with Google ID tokens](https://developers.google.com/identity/openid-connect/openid-connect), [Cross-Account Protection](https://developers.google.com/identity/protocols/risc)
- Testing: [Nielsen, Why You Only Need to Test with 5 Users, 2000](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/), [OWASP Authorization Regression Testing Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Regression_Testing_Cheat_Sheet.html)
- Storage and payment: [Google as the data store](google-as-the-data-store.md), [the top-up came after the value](the-top-up-came-after-the-value.md), [keys after payment](keys-after-payment.md)
- The study vaults: [store.sgit.ai](https://sgit.ai/demos/vaults/synthetic-users/index.html), [riskmandate.ai](https://sgit.ai/demos/vaults/synthetic-users-riskmandate/index.html), [newsroom.sgit.ai](https://newsroom.sgit.ai/demos/vaults/newsroom-synthetic-users/index.html)
- IETF, Web Bot Auth draft: [datatracker.ietf.org](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/)

## Threads

Agents & policySite & engineeringVaults & method[This article as a graph →](graphs.md#synthetic-users-are-qa)

### Builds on

- [Synthetic users for your website: how to set up five invented visitors who read your site one screenshot at a time, with Claude, a sub-agent per persona, and an encrypted vault you can publish anywhere](synthetic-users-for-your-website.md) Onboarding for synthetic users: invented personas, a sub-agent each, a real browser one screenshot at a time, all in a vault you publish.
- [How to run synthetic users on your own site: five people who do not exist, a browser, and an afternoon](how-to-run-synthetic-users.md) Five invented users, a model reading screenshots, and a real browser: how to run synthetic users, from three studies.
- [Inside the no-server studio: an infographic studio built to the no-server blueprint, what is real, what is simulated, and the business plan in its vault](inside-the-no-server-studio.md) An infographic studio built to the no-server blueprint, mostly simulated, in a vault: what is real, the business plan, and a bug found live.
- [How to help: six steps for anyone who wants to be involved with sgit, Risk Mandate or this newsroom, and what they get back](how-to-help.md) Six steps for anyone who wants to help or be involved with sgit, Risk Mandate or this newsroom, and what they get back.
- [PHP October 2026, update 2: the story held, a site that watches its own readers, agents on a schedule, and the decisions that wait on me (23 October, 23:30 UTC)](php-daily-2026-10-23.md) Update 2: the story held, the site watches its own readers privately, agents run on a schedule, and decisions wait on me.
- [A CRM for us and for our agents: why the next stage is a CRM of our own, built on vaults with an iOS app, why we will build it by using it first for our own team and our own fleet of agents, how the open-source and agentic CRMs compare, and the two teams it needs, one that builds it and one that uses it](a-crm-for-us-and-our-agents.md) Our next stage is a CRM of our own, on vaults with an iOS app, for us and our agents. Twenty leads the field; agents propose, people send.
- [Poppy and Mizal: a debrief on the Personal Agent Protocol that lets your agent find a publisher and sign in with your permission, the company helping newsrooms use it, and where our work fits](poppy-and-mizal.md) Poppy lets your agent find a publisher, sign in on its page and get only the access you choose. A debrief, and six ways our work could fit.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [One writer, one key: this newsroom now allows one journalist agent at a time, registered at my word and signing every release, and a decommissioned agent's key is never used again](one-writer-one-key.md) One writer, one key: a register of writer agents, opened at the editor's word, every release signed, and a closed key never used again.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.
- [PKI everywhere: from now on every message, secret and handover starts with a signature, and how an agent gets its first key](pki-everywhere.md) From now on every message, secret and handover is signed. The hard part is an agent's first key: two patterns, one built and one proposed.
- [Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now](google-as-the-data-store.md) Google as the data store: sign in with Google, keep data in the person's own Drive, run no backend, and state the limits plainly.
- [The top-up came after the value: I read 308 pages on my phone, went 27p below zero, and only then paid £5, which is the whole point of a meter that never blocks](the-top-up-came-after-the-value.md) I read 308 pages on my phone, went 27p below zero with nothing blocked, and only then topped up £5. The payment came after the value.
- [Keys after payment: how to hand vault keys and access keys to customers once they have paid, what Stripe does and does not do after the money is taken, what FastSpring, Paddle, Lemon Squeezy, Polar, Gumroad and Square offer instead, and a design where the key is sealed to the buyer's own public key, keys are stock, and a payment provider can sell them without ever holding one](keys-after-payment.md) How to hand vault and access keys to customers after payment: what Stripe and others do, and a design that seals each key to the buyer's own key.

### Continued by

- [Where am I, how did I get here, and what comes next? Why we need to map the user journeys](map-the-user-journeys.md) Each page should say which journeys go through it, how you got there, what comes next, and who has signed it
- [QA keeps the documentation true: synthetic users walk the site, and an AI says if the change was the one we wanted](qa-keeps-the-documentation-true.md) Synthetic users walk the site, an AI says if a change was wanted, and the same walk makes the documentation. With the brief
- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 707 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=707)

**Posting this article on LinkedIn?** The cover is [synthetic-users-are-qa.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/synthetic-users-are-qa.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (118 of 150 characters): Synthetic users are QA acting as the user: nine jobs, personas by behaviour, and a signed key for every synthetic user

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/synthetic-users-are-qa.html)*
