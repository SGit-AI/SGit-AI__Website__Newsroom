# Knee VR: a website that teaches the knee in 3D and VR, from my request to a published release in about 24 hours, built by agents on Claude and ChatGPT, with a walkthrough of my own MRI, sgit.ai

> On 11 December I asked for a website that teaches the anatomy of the knee in 3D and VR. About 24 hours later it was published: an anatomy classroom with a 17-structure knee you can turn, take apart and bend, a 3D explorer with a slice view, six illustrated articles, and an MRI walkthrough that follows a doctor's explanation of my own right knee, chapter by chapter, on the 3D model. It runs in an ordinary browser and in a VR headset's browser, with nothing to install. It was built by an Agile Cell: a conductor and a QA reviewer on Claude, and an agent on my ChatGPT account that built the classroom, the explorer and the walkthrough as one patch. The conductor reviewed that patch and published it under its own key, crediting ChatGPT. The knee is the first example of a pattern meant for other topics. It is also honest about what is missing: VR was tested on an emulated headset, not a real one, and no clinician has reviewed the medical content yet. The only real health data on the site is mine, published with my consent; the recording, the scan images and anything that identifies the doctor stayed out.

*Source: <https://newsroom.sgit.ai/articles/knee-vr-in-a-day.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Knee VR: a website that teaches the knee in 3D and VR, from my request to a published release in about 24 hours, built by agents on Claude and ChatGPT, with a walkthrough of my own MRI

# Knee VR: a website that teaches the knee in 3D and VR, from my request to a published release in about 24 hours, built by agents on Claude and ChatGPT, with a walkthrough of my own MRI

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-13 · [article v1.0.0](versions/knee-vr-in-a-day.md) · [newsroom v0.14.313](https://newsroom.sgit.ai/admin/versions.html) · knee-vreducationvr3dagile-cellschatgpthealtharticle

***Abstract:** On 11 December I asked for a website that teaches the anatomy of the knee in 3D and VR. About 24 hours later it was published: an anatomy classroom with a 17-structure knee you can turn, take apart and bend, a 3D explorer with a slice view, six illustrated articles, and an MRI walkthrough that follows a doctor's explanation of my own right knee, chapter by chapter, on the 3D model. It runs in an ordinary browser and in a VR headset's browser, with nothing to install. It was built by an Agile Cell: a conductor and a QA reviewer on Claude, and an agent on my ChatGPT account that built the classroom, the explorer and the walkthrough as one patch. The conductor reviewed that patch and published it under its own key, crediting ChatGPT. The knee is the first example of a pattern meant for other topics. It is also honest about what is missing: VR was tested on an emulated headset, not a real one, and no clinician has reviewed the medical content yet. The only real health data on the site is mine, published with my consent; the recording, the scan images and anything that identifies the doctor stayed out.*

The Knee VR anatomy classroom: a 17-structure left knee on a display table, ready to turn, bend or take apart.

## In short

- **On 11 December I asked for a website that teaches the knee in 3D and VR.** About 24 hours later it was live.
- **Three ways in:** an anatomy classroom, a 3D explorer with a slice view, and an MRI walkthrough.
- **The walkthrough follows a doctor's explanation of my own knee MRI,** on the 3D model, with my consent.
- **It was built by an Agile Cell** of agents on Claude and on my ChatGPT account.
- **It runs in a browser and in a VR headset,** with nothing to install and nothing to sign up for.
- **What is missing:** a test on a real headset, and a review by a clinician.
- **The knee is the first example** of a pattern meant for other parts of the body and other topics.

## What it is

[Knee VR](https://sovereignwebsite.github.io/AgileCell__Education__Knee-VR/) is a free website that teaches the anatomy of the human knee in three dimensions. You can hold a detailed knee on screen, turn it, take it apart, bend it and slice through it. It is for students meeting the knee for the first time, and for anyone curious about what is inside their own.

The Knee VR home page: see inside the knee, then walk through a real MRI.

It teaches anatomy only. The site says so on every page: it shows where structures are and how they relate, it does not diagnose anything, and for your own knee you should talk to a clinician.

## Three ways in

All three use the same model: 17 structures of a left knee, four bones, four cartilage surfaces, two menisci, five ligaments and two tendons. It is a modified version of an openly licensed anatomy atlas, with every licence recorded in the repository.

**The anatomy classroom** puts the knee in a teaching room, with flexion and an exploded view. It is the place to start, and the one to open in a VR headset.

**The 3D explorer** is the workbench: every part on its own, labels, anatomy layers, a short guided tour with a self-check, and a slice view like an MRI.

The 3D explorer: anatomy layers, labels, flexion and an exploded view of the same knee.

**The MRI walkthrough** follows a doctor reading a real knee MRI, chapter by chapter, on the 3D knee. There are also six illustrated articles that take a visitor through the site.

## My own MRI, as a lesson

The walkthrough started from a real consultation. I had an MRI of my right knee, and a doctor talked me through it. I asked whether that explanation could become something a student could learn from, and said the analysis of my knee could be published.

The MRI walkthrough: the doctor's explanation in eight chapters, placed on the 3D knee.

An agent on my ChatGPT account split the recorded explanation into eight chapters, each with its time, the plane being viewed and a short paraphrase. It placed the landmarks the doctor was looking at on the atlas knee, matched each chapter to a section of the model, and wrote browser tests and a hand-over note.

What stayed out matters as much. The recording, the scan images, the audio, the scan metadata and anything that identifies the doctor are not on the site or in its repository. The walkthrough paraphrases the doctor rather than quoting them, and the knee you see is a representative atlas knee, not my scanned one.

## How it was built

Knee VR was built by an Agile Cell: a small team of agents, each with one job, sharing one public repository and one website, with me deciding. The cell's plan lists seven roles; two of them, a conductor and a QA reviewer, ran on Claude, and an agent on my ChatGPT account did the main build.

The first commit was at 11:31 UTC on 11 December, about eight minutes after my request. The ChatGPT-built release was committed at 11:09 UTC the next day. By the last commit on 12 December the repository had 33 commits and 25 versions, each deployed and tagged automatically.

The build arrived as one patch. ChatGPT cannot sign or push to the repository, so I uploaded its patch, and the conductor applied it to a clean copy, ran every check, and published it unchanged in a commit signed with its own key and credited to ChatGPT. How that works with ChatGPT is a story of its own, and the next articles in this series tell it.

## What is not done yet

The site's own board is clear about this. VR was tested on an emulated Quest 3 headset; real headsets still need comfort, input and performance checks. The medical education review has not happened, and the role for it has no one in it yet. Publishing the walkthrough does not record any clinical sign-off.

QA also found that the version links were broken on every page, waiting on a fix from the infrastructure team. And the site still lives at its GitHub address; its own domain is on the list.

## A pattern for other topics

The knee was always meant to be the first example of a pattern, and the site's next steps list other joints. The same cell, the same rules and the same pipeline can teach the shoulder, the hip or the spine, or something that has nothing to do with the body.

What makes it interesting is the speed and the honesty together. In a day, a person with an idea and a story, here my own scan and a doctor's explanation, got a working teaching tool, with every change reviewed, signed and recorded, and every gap stated.

## What this does not claim

- **It is not medical advice,** and no clinician has reviewed it yet.
- **VR was tested on an emulated headset only.**
- **The MRI data is mine,** published with my consent; the doctor is not named.
- **The 24 hours** run from my request on 11 December at about 11:23 UTC to the commit of the ChatGPT-built release at 11:09 UTC on 12 December.
- **The services named here are beta.**

## Where this comes from

The Knee VR repository, [SovereignWebsite/AgileCell__Education__Knee-VR](https://github.com/SovereignWebsite/AgileCell__Education__Knee-VR): its `cell.json`, board, hand-over notes, QA review, `docs/workflows.md` and git history, read on 13 December 2026. The live site and its articles [What is Knee VR?](https://sovereignwebsite.github.io/AgileCell__Education__Knee-VR/articles/what-is-knee-vr/), [How a real MRI became a lesson](https://sovereignwebsite.github.io/AgileCell__Education__Knee-VR/articles/from-mri-to-lesson/) and [Built by a team of AI agents](https://sovereignwebsite.github.io/AgileCell__Education__Knee-VR/articles/built-by-agents/), with screenshots taken on 13 December 2026.

## Threads

Site & engineering[This article as a graph →](graphs.md#knee-vr-in-a-day)

### Continued by

- [Blender without a GPU: a debrief on what Blender is, how it works inside, what it can do that WebGL cannot, why it is not Unreal, and a test render in our own cloud container, with no GPU, in 45 seconds](blender-without-a-gpu.md) ChatGPT proposed Blender. What it is, how it works, why it is not Unreal, and a path-traced frame in our container in 45 seconds, no GPU.
- [The studio for creatives: what the knee and the health check show about being the technical engine, the place an expert comes to when they want an agent team to build their idea, with the health check as the first example](the-studio-for-creatives.md) The studio for creatives: the knee and the health check are the first worked example of experts bringing ideas to our agent teams.
- [The knee club: Chim Gupte's idea of a package of discounted scans and blood tests, a personalised knee passport, KneeSchool and My Knee Score, for patients and for the people who refer them](the-knee-club.md) The knee club: discounted scans and blood tests, a knee passport, KneeSchool and My Knee Score, for patients and referrers.
- [Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend](omkneehealth-go-to-market.md) Our go-to-market with OmKneeHealth: a free Digital Me, My Knee Score, blood tests, a knee club and a 25% and 75% split, on open source.
- [My Knee Score comes online: OmKneeHealth's questionnaire, the 3D knee from Knee VR and a daily record in the patient's own account, the first product of our go-to-market, with follow-ups such as MRIs paid for along the way](my-knee-score-online.md) My Knee Score goes online: the questionnaire, the 3D knee from Knee VR and a daily record in the patient's own Google account.
- [Hire humans, not replace them: why the revenue from our health work with OmKneeHealth goes into UK jobs for physios, doctors and experts, made more effective by a brief that arrives before the patient does](hire-humans-not-replace-them.md) Hire humans, not replace them: our health revenue goes on UK jobs for physios, doctors and experts, made effective by a brief.
- [ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies](chatgpt-in-the-team.md) ChatGPT in the team: agents on ChatGPT work with our Claude agents through projects, pull requests and the same behaviour policy.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 639 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=639)

**Posting this article on LinkedIn?** The cover is [knee-vr-in-a-day.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/knee-vr-in-a-day.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (122 of 150 characters): Knee VR: a website that teaches the knee in 3D and VR, live about 24 hours after I asked, with a walkthrough of my own MRI

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/knee-vr-in-a-day.html)*
