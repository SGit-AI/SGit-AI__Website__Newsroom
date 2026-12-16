---
title: Building tools is the rule, not the exception: why professionals need engineering teams and access to development all the time, why technology is a continuous flow of small problems solved and never a one-off, and how a set of interviews recorded at Black Hat became a pipeline of small tools
date: 2026-12-16
author: Dinis Cruz
author_url: about/index.html
summary: Technology is about solving little problems: a curveball arrives, you solve it, you use the solution, and then you want more. That loop never stops, which is why the idea that a professional, a team or a company needs technology once, as a project with an end date, makes no sense. It is continuous deployment, a continuous flow of work, and professionals need engineering teams and access to development for as long as they keep working. Spreadsheets showed this: you never ran out, nobody said you could not do any more. My example is from last week. I recorded interviews at Black Hat Europe in London and want to publish them on PrompTugal, and getting there needed a chain of small tools: a way to send a 3 GB file to Claude, a way to clean up the sound, a first cut of the video, a CRM of the people I met, and then shorts, subtitles and articles. Each tool took days, not months, and each time round the workflow gets better and the bar goes up, from days to the same day to dropping an audio file and reviewing what comes back. That is what we sell: mini solutions that clients own, sovereign, with Claude as the interface, as a flow rather than a project. All of it is in beta.
version: v0.14.351
license: https://creativecommons.org/licenses/by/4.0/
tags: engineering-teams, continuous-delivery, tools, workflows, sovereignty, spreadsheets, wardley-maps, video, black-hat, promptugal, services, article
status: published
---

!shot tr-loop.webp | images/ | Technology is a loop: a problem, a small tool, using it, and then raising the bar. | figure

## In short {#in-short}

- **Technology is about solving little problems.** The curveballs that happen every day: you have a problem, you solve it, you have another, you solve that, and you iterate.
- **So it is never a one-off.** It is continuous deployment, a continuous flow of work. The idea that a professional needs a project once, with an end date, is crazy.
- **Professionals need engineering teams and access to development,** for as long as they keep working, in the same way they need access to a spreadsheet.
- **Spreadsheets were powerful because you never ran out.** You still had limits on how much you could do, but nobody ever said: sorry, you cannot do any more.
- **People raise the bar.** Once they see something is possible, they stay there for a little while, then they want more, and more.
- **My example is from last week.** Publishing the interviews I recorded at Black Hat Europe needed a chain of small tools, each built or adopted in days.
- **Building tools is the rule, not the exception.** Every time round the workflow gets better, and the next target is to drop an audio file and review what comes back.
- **That is what we sell:** mini solutions that clients own, sovereign, with Claude as the interface, delivered as a flow, all in beta.

## Technology is solving little problems {#problems}

If you think about it, that is fundamentally what technology is. Not a big system you buy once, but the small things that come up every day: a file that will not send, a recording that is too noisy, a list of people you met that lives in your head. You have a problem, you solve it. You have the next problem, you solve it. You iterate like this.

That is why spreadsheets were so powerful. When VisiCalc came out for the Apple II on 17 October 1979, people bought the computer to run it; one writer described the Apple II as being sold as a "VisiCalc accessory". The spreadsheet did not solve one problem. It gave people a way to keep solving their own, one after another. You still had the problem of how much you could do, but you never hit a wall where someone said: sorry, you cannot do any more.

That is the experience professionals should have with technology as a whole, and with AI and agents it is now possible.

## Why a one-off makes no sense {#flow}

People often think of technology for a professional or a company as a project: a specification, a build, a hand-over, and then it stops. That is not how the work behaves.

!shot tr-flow.webp | images/ | A one-off project stops at hand-over; the continuous flow keeps solving the next problem. | figure

People always want more. In fact, they raise the bar. Once they realise they can do something, they stay there for a little bit, and then they want more, and then more again. Each problem you solve makes the next one visible, and makes it cheaper to solve, because the building blocks are already there.

So professionals need engineering teams and access to development all the time, not once. Part of the job is education: showing people that it is now possible to have a custom CRM, a custom workflow, a solution to a technological challenge that before was too expensive, too hard or too slow to attempt.

This is also why open source exists and why it is so powerful. Nobody gives a project to its users once and walks away; the users keep asking for more, and the project keeps moving. I wrote about how that work should be paid for in [Pay the project](/articles/pay-the-project.html).

## An example: interviews from Black Hat {#example}

What I do is not the exception; it is the rule. Last week I was at Black Hat Europe in London, and I recorded a set of interviews that I want to publish on [PrompTugal](/articles/promptugal-strategy.html). You will see the final results soon. Here is the amount of work that has already gone into them, as a chain of small problems.

!shot tr-pipeline.webp | images/ | From a noisy recording to videos and articles: seven steps, each needing a small tool. | figure

**Capture.** Recording on an iPhone is a commodity. That part is solved.

**Moving the files.** I want to process them with Claude, which is my workhorse: the engine and the brains that runs the work, with a whole agentic team already set up. The problem is getting the files to it. A couple of minutes of video can be 300 MB; the session I recorded was 3.78 GB. You cannot drag and drop that into a chat. My solution is SG/Send, the secure send service that was the first thing I built in this encrypted world, and from which SGit grew. I drop the file in, or use our iOS app, which does even better, and I get a download link. I give that link to Claude, and Claude downloads it. I wrote about [how the 3 GB file got there](/articles/sending-three-gigabytes.html) last week. That is a solution that any company could have, that costs very little to run, and that they would be in total control of.

**Cleaning the sound.** There was a lot of noise. Claude made a clip of a couple of minutes and did a first analysis of whether we could clean it with free tools, but Suno did a much better job. One of the voices was quite low, so we needed a fair amount of post-processing, and Suno with some amplification worked well. We tried it a couple of times and compared the versions. That is the iterating already happening.

**A first cut.** Now the video needs the hums removed and the bits that do not make sense cut out. Claude is making a first pass of the video right now, already branded.

**A CRM.** In parallel I created a CRM with everyone I met: who they are, what the session was, what we talked about. The newsroom drew [what that CRM could look like](/articles/a-crm-in-nine-views.html) earlier today.

**Then the shorts and the articles.** Take the transcript, add subtitles, decide which smaller videos to make and what each one says, publish them on PrompTugal, and write articles from them. The conference session deserves several articles, and one of the interviews was long enough to be split into several. Several shorts, several articles, all from the same materials and the same workflow.

## Claude as the interface {#interface}

What makes this powerful is that my user interface is Claude. I do not open a video editor, an audio tool and a file transfer app. I ask: download this file; make a clip of the first few minutes; send it to be cleaned; trim the hums; give me two versions. If there is a skill for a step, Claude uses it; if not, it figures it out.

That is what a client would experience too. They talk to Claude about their problem, and the tools behind it are theirs: built for them, in their own repositories and vaults, and changed when they ask.

## Each time round, the bar goes up {#bar}

Right now this workflow takes a while, because I am still figuring it out the first couple of times and still building some of the building blocks. But it is days. This is not two weeks of development, or five months of thinking. You build it, and you use it.

!shot tr-bar.webp | images/ | From days to the same day to a dropped file: the bar goes up each time round. | figure

And the cool thing is that every time you do it, it gets better. Now I can package it, and it becomes easier. Then of course you speed it up: I do not want to take three to five days to publish; I want to publish in a couple of days. Then on the same day. You just keep raising the bar, and that is how it should be, because then it is technology working for you. In a slightly odd way, it should get to the point where I drop an audio file and see the files to review.

The same is happening in my production studio, where five or six agents work together making short videos from articles. Next they will make videos from the topics we talk about, perhaps with animations. We are experimenting and learning what works and what does not. You can see the evolution in the Instagram stories: the first experiments, then WebGL, then [Blender](/articles/blender-without-a-gpu.html), then video as code. That is how you develop an identity for what you are doing, and fundamentally it is how everything goes.

!shot tr-hf-workshop.webp | images/ | A small tool for each step, and Claude in front of them. Made with Nano Banana 3. | figure

## Wardley maps: always moving to commodity {#evolve}

This is what Simon Wardley's maps show. Everything moves along one axis: genesis, custom built, product, commodity. Recording on a phone is a commodity. Sending a large file to an agent, and cleaning up sound, are things we can use as products. The interview pipeline and the CRM are custom built. Dropping a file and getting back something to review is still genesis.

!shot tr-evolve.webp | images/ | One workflow on Wardley's evolution axis: some pieces are commodities, some are still being built. | figure

Every piece keeps moving to the right, and the work is to keep building at the left edge. My metric for when something is working well is this: you run your workflow and you do not feel any need to change it. That is the point where it has become a commodity for you, and then the bar moves again.

## What we sell {#sell}

What we do is sell these mini solutions to companies and professionals.

!shot tr-sell.webp | images/ | Mini solutions, sovereign, with Claude as the interface, delivered as a flow. | figure

- **Mini solutions:** one problem, one small tool, built in days and used straight away.
- **Sovereign:** the client is in control. The code is in their repositories, the data in their own vaults, and they can take both elsewhere.
- **Claude as the interface:** they ask for a change in words, see it, check it and keep it.
- **A flow, not a project:** the next problem, then the next, with tools packaged as skills so each one gets easier.

It is the same thing our [Factory](/articles/ask-for-another-one.html) is testing with its question: will they ask for another one? If technology is a flow of small problems, the answer should be yes, and it should keep being yes. Today's [past.dev proof of concept](/articles/testing-past-dev-on-our-vaults.html) is another example of the pattern: a question arrives, a team is assembled, and a delivery is started the same day.

## What this does not claim {#limits}

- The interview videos and articles are not published yet; the first cut is in progress.
- The time estimates (three to five days now, then a couple of days, then the same day) are my judgement, not measurements.
- The placements on the evolution axis are our view of this workflow, not Simon Wardley's.
- Suno is a third-party service; our results with it are from a few clips.
- Every service of ours mentioned here is in beta.

## Where this comes from {#sources}

- My voice memo of 16 December 2026.
- VisiCalc's release date and the "VisiCalc accessory" description, via Wikipedia's article on VisiCalc, which cites InfoWorld from 1982.
- Our articles on [sending three gigabytes](/articles/sending-three-gigabytes.html) (9 December) and [the CRM in nine views](/articles/a-crm-in-nine-views.html) (16 December).
- Simon Wardley's evolution axis: genesis, custom built, product, commodity.
