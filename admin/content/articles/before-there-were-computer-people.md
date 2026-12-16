---
title: Before there were computer people: Bret Victor's talk set in 1973, the mathematicians, engineers, biologists and musicians who invented computing, what the cloud did to operations people, and why the poets, musicians, scientists and teachers who are allergic to AI need a voice in it now
date: 2026-12-16
author: Dinis Cruz
author_url: about/index.html
summary: One of my favourite talks is Bret Victor's The Future of Programming, given in 2013 as if it were 1973. It shows that the first generation of computing was built by people from everywhere else, because there were no computer people yet: mathematicians, engineers, a biologist who played jazz guitar, a writer of "poetical science". Much of the innovation came before the 1980s; then a few companies won, and their vision of the future is the one we got. Now many people, young people included, are allergic to AI: in 2026 only 22% of Gen Z said it made them excited, and 31% said angry. When the cloud came, we thought we no longer needed operations people, and we were wrong. If the scientists, poets, musicians, engineers and teachers are not involved in AI, they will not have a voice in it, and they should.
version: v0.14.344
license: https://creativecommons.org/licenses/by/4.0/
tags: ai, history-of-computing, bret-victor, creativity, gen-z, devops, cloud, musicians, teachers, voice, article
status: published
---

!shot bv-ideas.webp | images/ | In 1973 the future of programming was wide open: four ideas already shown, what won, and my reading of now. | figure

## In short {#in-short}

- **One of my favourite talks** is Bret Victor's The Future of Programming. He gave it in July 2013, presenting as if it were 1973, with an overhead projector.
- **The first generation of computing was built by people from everywhere else,** because there were no computer people yet: mathematicians, engineers, a biologist who played jazz guitar, and Ada Lovelace's "poetical science".
- **"Nobody knew what programming was supposed to be,"** Victor says of that time, "so they just, like, tried everything."
- **We think the innovation happened in the 1980s and 1990s. A lot of it came before.** Then a few companies won, and their vision of the future is the one we got.
- **Today many people are allergic to AI,** including the new generation. In 2026 only 22% of young Americans said AI made them excited, down from 36%, and 31% said angry.
- **If they are not involved, they will not have a voice,** and they need to have one.
- **We have made this mistake before.** With the move to the cloud we were told about "NoOps", and operations people were pushed aside; we needed them, and they came back as SRE and platform engineering.
- **The scientists, poets, musicians, engineers and teachers should have a massive voice in AI,** and today they do not.
- **This is the 1973 moment again.** The tools are new enough that nobody knows what they are supposed to be, so the people who try everything now will shape them.

## A talk from 1973 {#talk}

One of my favourite presentations is Bret Victor's The Future of Programming. He gave it at DBX, Dropbox's first developer conference, in San Francisco on 9 July 2013. But he gave it as if it were 1973: dressed as an engineer of the time, with transparencies on an overhead projector, talking to "programmers of automatic computing machines" about where computing was going next.

From 1973, he looked forward at four ideas that had already been shown to work:

- **Direct manipulation of data,** instead of coding. Ivan Sutherland's Sketchpad, from his 1963 thesis, let you draw on a screen and set constraints on the drawing.
- **Goals and constraints,** instead of procedures. Carl Hewitt's PLANNER and Prolog let you say what you wanted, and the system worked out how.
- **Spatial representations,** instead of text dumped in files. Doug Engelbart's NLS demo in 1968, RAND's GRAIL, which recognised handwriting, and Smalltalk at Xerox PARC.
- **Concurrency,** instead of sequential programs. Hewitt's actor model, in 1973.

The joke of the talk is that from 2013 we know what happened next: we kept coding, in procedures, in text files, one step at a time. As Victor says, in character: "I'm totally confident that in forty years we won't be writing code in text files."

## Nobody knew what programming was {#nobody-knew}

What I love about the talk is what it says about the people. In the 1960s and early 1970s, "it was still early enough that nobody knew what programming was," Victor says. "Nobody knew what programming was supposed to be. And they knew they didn't know, so they just, like, tried everything."

And the reason they did not know is that there were no computer people yet. The first US department of computer science, by Purdue's own account, was set up in October 1962. So the first generation of computer scientists were the mathematicians, the engineers, the musicians, the poets: everybody else.

!shot bv-pioneers.webp | images/ | Before there were computer people: mathematics, radar, biology, jazz guitar and "poetical science". | figure

- **Ada Lovelace,** in the 1840s, asked for "poetical science", and wrote about what Babbage's engine could do beyond numbers.
- **The six women who programmed the ENIAC** were recruited because the Army was looking for women mathematics majors, and were hired as "computers". The ENIAC first ran on 10 December 1945.
- **Grace Hopper** had a PhD in mathematics from Yale, in 1934.
- **Doug Engelbart** was a Navy radar technician in the Second World War, where he read Vannevar Bush's "As We May Think".
- **Margaret Hamilton** studied mathematics and philosophy, and her first programs, in 1959, predicted the weather for a meteorologist at MIT.
- **Alan Kay** took a degree in mathematics and molecular biology, and worked as a professional jazz guitarist.

!shot bv-hf-1973.webp | images/ | Before there were computer people: a lab where mathematics, music, poetry, engineering and biology meet. | concept

That mix is why there was so much innovation. People brought ideas from their own fields, because there was no field of computing to tell them what was normal.

## The winners' vision {#winners}

We tend to think the innovation happened in the 1980s and 1990s. But a lot of it happened before. Xerox created PARC in 1970, and by 1973 it had the Alto; PARC developed the graphical user interface, Ethernet and laser printing. The graphical interface reached the mass market through Apple's Lisa and Macintosh, and later Windows. And, in the words of the Computer History Museum, "Many PARC ideas never became successful commercial products."

What happened is that a whole bunch of companies won, and their vision of the future is the one that happened. Victor's point is that this hardens into dogma: "Once you grow up with dogma, it's really hard to break out of it." His closing warning is the one I keep coming back to: "The real tragedy would be if people forgot that you could have new ideas about programming models in the first place."

## Allergic to AI {#allergic}

I think we are at a similar moment with AI, and something is going wrong. There is a lot of allergy to AI, across generations, including the new generation, which I find interesting.

!shot bv-voices.webp | images/ | Allergic to AI and still using it: young people angrier and less excited, musicians worried about income. | figure

- **Young people are less excited and more angry.** Gallup and the Walton Family Foundation asked young Americans, aged 14 to 29, in early 2026: 22% said AI made them excited, down from 36% the year before; 18% hopeful, down from 27%; 31% angry, up from 22%; and 42% anxious.
- **And yet they use it.** In the same survey, 51% used generative AI at least once a week.
- **The public is more worried than the experts.** In Pew's 2024 survey, 51% of the US public were more concerned than excited about AI, against 15% of AI experts. By June 2025, 50% of US adults were more concerned than excited, up from 37% in 2021, and 61% of adults under 30 said AI would make people worse at thinking creatively.
- **Musicians fear for their income.** In a survey reported in January 2026, 76% of PRS for Music members said AI could hurt their livelihoods, and in a study by the ISM, 73% of musicians said unregulated generative AI threatened their ability to earn a living.

I understand the allergy. But the problem is this: if they are not involved, they are not going to have a voice. And they need to have a voice.

## We did this with the cloud {#cloud}

We have made this mistake before. With the move to the cloud, many people thought we would not need operations people anymore.

!shot bv-noops.webp | images/ | The cloud did not make operations people disappear: from NoOps in 2011 to SRE and platform engineering. | figure

- **In April 2011,** Forrester published "Augment DevOps With NoOps", subtitled "DevOps Is Good, But Cloud Computing Will Usher In NoOps".
- **In 2012,** John Allspaw, then at Etsy, called NoOps the "dumbest marketing term ever coined in my field."
- **In 2016,** Google published Site Reliability Engineering, its book on how it runs production systems.
- **In 2020,** LinkedIn ranked site reliability engineer as the fifth emerging job in the US, growing 34% a year.
- **Gartner predicted** that by 2026, 80% of large software engineering organisations would have platform engineering teams, up from 45% in 2022.

The DevOps and operations people were kicked aside, because we thought we did not need them anymore. Of course we do: they are critically needed. And a lot of the pain of the early cloud years came from building without them.

## The voices AI is missing {#voices}

So I think we have a problem now. There are a lot of voices, scientists, poets, musicians, engineers, teachers, that should have a massive voice in how AI is built and used, and they do not.

!shot bv-hf-voices.webp | images/ | Pull up a chair: the teachers, musicians, poets, scientists, engineers and operations people AI is missing. | concept

If they stay out, the people who are in the room will build the future, and their vision will be the one that happens, as it did after 1973. If they come in, they bring what the first generation of computing had: people from other fields, with other ideas, who do not know what the tools are supposed to be, and so try everything.

That is what I have been writing about in music: [the musician as a producer](/articles/it-was-not-ai-that-took-the-musicians-money.html), choosing from [a thousand versions of a song](/articles/a-thousand-versions-of-a-song.html), and our agents researching Portuguese traditions so they are [not lost](/articles/a-library-of-songs-voices-and-accents.html). It is what I want for the new generation, in [Generation ZX](/articles/generation-zx.html), and for every professional who is [already a developer](/articles/you-are-a-developer.html) without calling it that.

## This is the 1973 moment {#now}

Victor's four ideas look different from 2026. Saying what you want, and letting the system work out how, is what we now do with agents. Many agents working at once is concurrency. Views of the same data, as diagrams and canvases instead of text, are what agents can now build in an afternoon. That is my reading, not his, but I think his ideas are back on the table.

And the tools are new enough that nobody knows what they are supposed to be. That is the moment when the people from everywhere else matter, because the dogma has not formed yet. As Victor put it: "The most dangerous thought that you can have as a creative person is to think that you know what you're doing."

## What this does not claim {#limits}

- **Victor's talk is a performance,** set in 1973 but given in 2013; the quotes are from a transcript of the video, and the four ideas are as listed on his reference page.
- **The "now" column is my reading,** not Victor's; he made his case about programming in 2013, not about AI agents.
- **Not every pioneer came from outside;** Ivan Sutherland, for example, was an electrical engineer, as were many others.
- **Purdue's claim to the first department** is its own, though widely accepted.
- **The Gen Z figures are for the US,** from one survey series, and the age ranges differ slightly between the two years.
- **Forrester's report said operations people must adapt,** not that they vanish; the stronger claims of NoOps came from the debate around it.
- **Gartner's 80% is a forecast** for large organisations, not a measured result.
- **I found no survey of teachers** on being left out of AI decisions; that part is my view.

## Where this comes from {#sources}

My voice memo of 16 December 2026. The facts were checked on 16 December 2026 by a research agent of this site:

- Bret Victor, [The Future of Programming](https://vimeo.com/71278954), video, and [references](https://worrydream.com/dbx/); Dropbox, [the DBX agenda](https://dropbox.tech/developers/dbx-conference-agenda); Slashdot, [Back to the future of programming](https://developers.slashdot.org/story/13/08/09/1641249/back-to-the-future-of-programming), 9 August 2013.
- The Marginalian, [Ada Lovelace and poetical science](https://www.themarginalian.org/2014/12/10/ada-lovelace-walter-isaacson-innovators/); APS News, [the ENIAC's first program](https://www.aps.org/apsnews/2022/11/eniac-first-top-secret-program); Yale, [Grace Murray Hopper](https://president.yale.edu/biography-grace-murray-hopper); IEEE Computer Society, [Doug Engelbart](https://history.computer.org/pioneers/engelbart.html); MIT News, [Margaret Hamilton](https://news.mit.edu/2026/margaret-hamilton-computing-pioneer-dies-1007); Lemelson-MIT, [Alan Kay](https://lemelson.mit.edu/resources/alan-kay); Purdue, [history of computer science](https://cs.purdue.edu/history/).
- Computer History Museum, [Xerox PARC](https://www.computerhistory.org/revolution/input-output/14/348); IEEE Spectrum, [the graphical user interface](https://spectrum.ieee.org/graphical-user-interface).
- Gallup, [Gen Z's AI adoption steady, but skepticism climbs](https://news.gallup.com/poll/708224/gen-z-adoption-steady-skepticism-climbs.aspx), 8 April 2026; Pew Research, [the public and AI experts](https://www.pewresearch.org/internet/2025/04/03/how-the-us-public-and-ai-experts-view-artificial-intelligence/), 3 April 2025, and [how Americans view AI](https://www.pewresearch.org/science/2025/09/17/how-americans-view-ai-and-its-impact-on-people-and-society/), 17 September 2025; CMU, [creator concerns over AI](https://completemusicupdate.com/uk-government-needs-to-urgently-address-creator-concerns-over-ai-say-two-new-studies/), 30 January 2026.
- Forrester, [Augment DevOps With NoOps](https://www.forrester.com/report/Augment-DevOps-With-NoOps/RES59203), 26 April 2011; InfoQ, [NoOps](https://www.infoq.com/news/2012/03/NoOps), 16 March 2012; Google, [Site Reliability Engineering](https://research.google/pubs/pub45305/); WEF, [LinkedIn's top emerging jobs of 2020](https://www.weforum.org/stories/emerging-technologies/the-us-s-top-15-emerging-jobs-of-2020-according-to-linkedin/); Gartner, [what is platform engineering](https://www.gartner.com/en/articles/what-is-platform-engineering).

On this site: [a thousand versions of a song](/articles/a-thousand-versions-of-a-song.html), [it was not AI that took the musicians' money](/articles/it-was-not-ai-that-took-the-musicians-money.html), [Generation ZX](/articles/generation-zx.html), [you are a developer](/articles/you-are-a-developer.html) and [programming, taught upside down](/articles/programming-taught-upside-down.html).
