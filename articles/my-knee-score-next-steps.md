# My Knee Score, the next steps: why we moved from SGit vaults to Google sign-in and Drive, what that removed, the user experience as the next problem, and a go-to-market that starts with people using it, sgit.ai

> My Knee Score is live at mykneescore.health.sovereignweb.site, a collaboration between OmKneeHealth, RiskMandate and Sovereign Website, and the first of several sites OmKneeHealth plans. It is a good example of how going to market is a long journey of learning. The first version ran on SGit vaults, which are a good fit for many things, but here they meant deploying and maintaining vaults in OmKneeHealth's own environment. The version live today uses Google sign-in, the hidden app data folder for the site's settings and key, and the person's own Google Drive for their answers, encrypted in the browser. That removes a server, a central database and the place to attack; what is left to protect is the source code and the CI pipeline. Removing that layer moves us to the next one: the experience of putting data in, seeing it over time, getting guidance and challenging the questions. That work is now in the hands of OmKneeHealth's team, with Claude. The go-to-market is getting people to use it, measuring traction and attrition, and making small changes every day.

*Source: <https://newsroom.sgit.ai/articles/my-knee-score-next-steps.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / My Knee Score, the next steps: why we moved from SGit vaults to Google sign-in and Drive, what that removed, the user experience as the next problem, and a go-to-market that starts with people using it

# My Knee Score, the next steps: why we moved from SGit vaults to Google sign-in and Drive, what that removed, the user experience as the next problem, and a go-to-market that starts with people using it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-16 · [article v1.0.0](versions/my-knee-score-next-steps.md) · [newsroom v0.14.352](https://newsroom.sgit.ai/admin/versions.html) · my-knee-scoreomkneehealthgo-to-marketgoogle-driveoauthhealthsovereign-websiteopen-sourceuser-experiencearticle

***Abstract:** My Knee Score is live at mykneescore.health.sovereignweb.site, a collaboration between OmKneeHealth, RiskMandate and Sovereign Website, and the first of several sites OmKneeHealth plans. It is a good example of how going to market is a long journey of learning. The first version ran on SGit vaults, which are a good fit for many things, but here they meant deploying and maintaining vaults in OmKneeHealth's own environment. The version live today uses Google sign-in, the hidden app data folder for the site's settings and key, and the person's own Google Drive for their answers, encrypted in the browser. That removes a server, a central database and the place to attack; what is left to protect is the source code and the CI pipeline. Removing that layer moves us to the next one: the experience of putting data in, seeing it over time, getting guidance and challenging the questions. That work is now in the hands of OmKneeHealth's team, with Claude. The go-to-market is getting people to use it, measuring traction and attrition, and making small changes every day.*

## In short

- **My Knee Score is live** at [mykneescore.health.sovereignweb.site](https://mykneescore.health.sovereignweb.site), built by OmKneeHealth, RiskMandate and Sovereign Website.
- **It is the first of several sites,** and the first step of a long journey.
- **The first version ran on SGit vaults.** For this case they added complexity we did not need.
- **The version live today uses Google:** sign-in, a hidden app data folder, and the person's own Drive for encrypted answers.
- **There is no central store of patients' data,** so no central place to hack. The CI pipeline becomes the target.
- **The next problem is the experience:** putting data in, seeing it over time, guidance, and challenging the questions.
- **The go-to-market is people using it,** with small changes every day, driven by OmKneeHealth's team.
My Knee Score: three partners, four Google and GitHub pieces, and a site whose last 50 changes span three days.

## Where we are

My Knee Score is a collaboration between us at RiskMandate, Sovereign Website, and [OmKneeHealth](https://www.omkneehealth.com), the knee health platform that Chim Gupte, a consultant knee surgeon in London, is building. I wrote about the plan in [Our go-to-market with OmKneeHealth](omkneehealth-go-to-market.md) and about the product in [My Knee Score comes online](my-knee-score-online.md).

It is now live. Ten questions about pain, movement and daily life, a score out of 100, guidance for each band, and, if you sign in with Google, a "My area" that shows your scores over time. Taking the test is free, needs no account, and saves nothing unless you sign in. If you want to give it a go, the address is above.

The home page of My Knee Score, version 0.1.41, on 16 December 2026.

It is the first of many. OmKneeHealth already has other sites, and the footer of My Knee Score links to two of them, mykneescan.com and kneelens.com. And it is a good example of something I keep seeing: making a site like this a success is a long journey, and this is the first step. What we have done so far is go to market, learn, and figure things out.

## The first version ran on vaults

The first version was built on SGit vaults, and that is how we started to work on it. Vaults are a great fit for many things, but here they added a level of complexity we did not need. To go to market, the vaults would have had to be deployed in OmKneeHealth's environment, and then someone there would have had to maintain them. I was creating an agentic team to do that. It worked, but it felt complex.

This is a good example of one effect of open source. When your technology is open source, you have a certain detachment from it. You do not try to shovel everything into it. If I had investment in SGit and my job was to push SGit, I would use SGit for everything, and anything that was not SGit would not interest me. That is not the case here. The question is which technology fits this problem.

The first version needed vaults in OmKneeHealth's environment; the second uses the person's own Google account.

## Google sign-in, app data and Drive

After a lot of research, and in hindsight it always looks obvious, the clean way to do this is the solution we have now. The site's own privacy page describes it:

- **Sign-in is Google's.** The site asks Google for the person's name, email and picture, the site's hidden app data folder, and "only the files this site makes in your Drive. It cannot see your other files."
- **The settings and the data key live in that hidden app data folder,** inside the person's own Drive.
- **Results go to a spreadsheet in the person's Drive,** one row per result, and each answer is "encrypted in your browser before it is saved".
- **The pages are static,** served from GitHub Pages, and the site has "no server of its own for your answers".

This solves a lot of problems at once. Login is solved. The data is protected by Google and by Google's sign-in, and it is in the account of the person it belongs to, who controls it. We have full provenance of the code and every change. We do not have to maintain a store of anyone's data, and a little more care is needed for the encrypted files that do sit in Drive.

My area: results kept in a spreadsheet in your own Google Drive, read in your browser.

## What is there to attack?

Because the data is mapped to each user and stays in their own account, there is no central location and no central place to hack. There is no back-end database of patients, and no back-end system holding everyone's answers.

That does not mean there is nothing to protect. The source code becomes, in a way, the main target, and the CI pipeline that publishes it becomes the only real one. When you compare that with many companies, whose pipeline is often not even on their radar, it is a much smaller thing to defend, and there are many ways to protect a pipeline. On My Knee Score you can already see some of them in the public change log: changes reviewed by separate agents, findings fixed with their review ids, and change control for each release.

A typical health app has a database to attack; here data stays in each person's Drive and the pipeline is the target.

## Remove a layer, meet the next one

Like everything I work on, when you remove one layer, you move to the next phase, and you find the next set of problems to solve.

What we have done is commoditise the data storage. We have commoditised scale too: there is no cost per user for us, so this scales very well. And we have identities for everybody.

In this first phase we are not adding the connection to the doctor. But that has now become an easy step, because connecting to a doctor is a case of sharing the data with the doctor, which can also be done with Google Drive. Again we would use Google's permission model. One design question comes with it: the answers are encrypted with a key in the person's app data folder, so sharing needs a way to share that key too.

Storage, sign-in, scale and sharing are handled by the platform; the experience is the next work.

## The next problem is the experience

The next challenge is the user experience. How do you present the data? How do you capture it? This is a questionnaire, so:

- Are you asking the same questions every time? Do you repeat them all every time?
- Do you see your previous values, and how do you see them over time?
- What other information do you give, and how do you give guidance?
- How do you make it easy to put data in?

Input is where I think the focus should be now. When I answered the questions myself, I wanted to challenge some of them. This question does not make sense to me; I want to answer a different one. That reaction is valuable, and today the site has no way to capture it.

## It is in their hands now

The good thing is that this is now driven by the customer: by Chim and his team. They are empowered to make these changes, and to use Claude on their side to manage the whole site. I provide the technology stack and some ideas. They provide the ideas that matter, they control the user interface, and they are the ones who deal with the patients.

The site already moves at this pace. Its public change log lists 50 changes between 14 and 16 December, from version 0.1.15 to 0.1.41, from a profile and scores typed in from a paper test to a trend that reads well over two years.

## Some ideas to start with

These are proposals, from me and Claude, for the team to take or leave. They are all about visibility, the experience, ease of use, analysis, the questions, and getting feedback on the questions.

Eight ideas for the next releases: input, trend, guidance and feedback; proposals, not built.

- **Previous answers beside each question,** so a retest is quicker. The test already offers answers from the last test as a starting point.
- **A quick check.** Three questions a day, with the full ten when something changes or every few weeks.
- **Challenge a question.** A button that says "this does not fit me", with room to write the question you would rather answer, kept in your own Drive and, if you agree, sent to the team.
- **Events on the trend.** Started physio, had an injection, had a fall, so the line has a story.
- **A reminder to retest.** The site's own guidance is to retest every two to four weeks during treatment.
- **Faster input.** One tap per question, or answering by voice.
- **Share with my physio,** when phase two comes, using a Drive permission.
- **What the team sees:** counts of visits, sign-ins and returns, and never the answers.

## The moat

The moat comes from the users: from having them, from the experience they have, from their trust, and from people recommending it to others.

And, like an artist, it comes from the story. This is driven by a doctor, a specialist knee surgeon who knows what he is talking about, with a local story behind it. That is powerful, and no amount of technology gives it to you.

## The go-to-market is people using it

The go-to-market strategy is to get people to use it. Then it is about whether other knee doctors and physiotherapists start recommending it, and about creating versions for them that we can maintain and charge a little for.

Technically, a version for another professional is cloning a repository. People think that is easy, and it is easy when you know how. But they have other things they want to do, which is where a maintained version earns its fee.

After that it is about getting traffic and understanding traction and attrition. Who comes, who comes back, who drops off and at which question. Then it is continuous small changes, every day, working with early users, students, enthusiasts and other professionals, getting their feedback, and iterating.

Use, measure, listen, change a little every day, and spread by recommendation, with pay per use built in.

The business model is built in too: pay per usage. The more you use, the more you draw down, and eventually you pay for it. It is the same mechanism we put on our other health websites, on this newsroom and on [PrompTugal](promptugal-strategy.md).

## What this does not claim

- **My Knee Score is not medical advice.** Its own pages say the score is an educational self-assessment, not clinically validated and not a diagnosis.
- **The site's details are quoted from its privacy page and change log,** read on 16 December 2026.
- **The ideas above are proposals,** not features, and OmKneeHealth decides what is built.
- **Phase one has no doctor connection.** Sharing with a doctor through Drive is a plan, and it needs a way to share the data key.
- **The pay-per-use mechanism is described as we use it elsewhere;** its prices for My Knee Score are not set here.
- **All of it is beta.**

## Where this comes from

My voice memo of 16 December 2026. The My Knee Score site, its privacy and track-progress pages and its public change log, read on 16 December 2026, and its repository on GitHub. Earlier articles on this site: [My Knee Score comes online](my-knee-score-online.md), [Our go-to-market with OmKneeHealth](omkneehealth-go-to-market.md) and [The knee club](the-knee-club.md).

## Threads

Startups & strategySite & engineering[This article as a graph →](graphs.md#my-knee-score-next-steps)

### Builds on

- [Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend](omkneehealth-go-to-market.md) Our go-to-market with OmKneeHealth: a free Digital Me, My Knee Score, blood tests, a knee club and a 25% and 75% split, on open source.
- [My Knee Score comes online: OmKneeHealth's questionnaire, the 3D knee from Knee VR and a daily record in the patient's own account, the first product of our go-to-market, with follow-ups such as MRIs paid for along the way](my-knee-score-online.md) My Knee Score goes online: the questionnaire, the 3D knee from Knee VR and a daily record in the patient's own Google account.
- [The strategy for PrompTugal.news, from its editor: revenue that pays journalists, contributors who keep earning from what they made, a newsroom that breaks news and is a source of data, Portuguese public data turned into feeds and APIs that people and LLMs can use, everything we make under Creative Commons, a London correspondent office, two languages, and Nieman Lab's 2027 predictions as the first example](promptugal-strategy.md) PrompTugal.news has one core principle: earn the revenue that pays its journalists, and release what it makes under Creative Commons for others to use.
- [The knee club: Chim Gupte's idea of a package of discounted scans and blood tests, a personalised knee passport, KneeSchool and My Knee Score, for patients and for the people who refer them](the-knee-club.md) The knee club: discounted scans and blood tests, a knee passport, KneeSchool and My Knee Score, for patients and referrers.

### Continued by

- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [What My Knee Score can see in your Google account, and why Google rates it non-sensitive: sign-in, OAuth and two narrow Drive permissions, explained](what-my-knee-score-can-see-in-your-google-account.md) Saving a knee score asks Google for two narrow Drive permissions, both non-sensitive. What they reach, what they cannot, and how to take them back.
- [Fork My Knee Score, make it yours, and pay someone to keep it current: forks, the open source tax, and a business model for personal versions of an open health tool](fork-my-knee-score.md) A fork gives full control at no cost to the original. The catch is maintaining it: the open source tax. Pay someone to keep your version current.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 682 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=682)

**Posting this article on LinkedIn?** The cover is [my-knee-score-next-steps.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/my-knee-score-next-steps.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (150 of 150 characters): My Knee Score, the next steps: from SGit vaults to Google sign-in and Drive, the experience as the next problem, and a go-to-market of people using it

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/my-knee-score-next-steps.html)*
