# We use LLMs to write software, not to be software: the numbers behind our film, about 5,000 times less energy to draw than to generate, and why every change widens the gap, sgit.ai

> We use LLMs to write software, not to be software. I think that is the right way to use them, and our studio's last film lets me put numbers on it. The film is 112.5 seconds long and every frame of it is drawn by code on the viewer's own device, the way games are drawn. By our estimate from published measurements, generating that picture with the largest open video model measured would take about 2,271 Wh, and with a mid-sized one about 480 Wh; a tablet draws ours in under half a watt-hour. That is about 5,000 times, or about 1,000 times for the smaller model: in percent, half a million percent more, not the 1,000% I first guessed. But the bigger gap is in the making, not the playing. The film had five cuts in 78 minutes, and every one of them, in a generated pipeline, is a full generation again, with retakes because the model does not do the same thing twice. Ours is recorded again. A small change is a few lines of code, and the LLM writes only those lines. The LLM work is in both columns, because a generated film still needs a script, prompts and reviews; with code it is paid once and its result keeps working. And this money was never in the system: without agents, a film like this would not exist at all. Every film also leaves parts behind, scenes, a player and tonight an embeddable player, so the next costs less. That is a Wardley map in practice: we commoditise the pieces and build higher on them.

*Source: <https://newsroom.sgit.ai/articles/llms-write-software-not-be-software.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / We use LLMs to write software, not to be software: the numbers behind our film, about 5,000 times less energy to draw than to generate, and why every change widens the gap

# We use LLMs to write software, not to be software: the numbers behind our film, about 5,000 times less energy to draw than to generate, and why every change widens the gap

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-29 · [article v1.0.0](versions/llms-write-software-not-be-software.md) · [newsroom v0.14.218](https://newsroom.sgit.ai/admin/versions.html) · llmsenergysustainabilityvideofilmwardley-mapscommoditisationdeterminismagentsstudiobuild-not-runarticle

***Abstract:** We use LLMs to write software, not to be software. I think that is the right way to use them, and our studio's last film lets me put numbers on it. The film is 112.5 seconds long and every frame of it is drawn by code on the viewer's own device, the way games are drawn. By our estimate from published measurements, generating that picture with the largest open video model measured would take about 2,271 Wh, and with a mid-sized one about 480 Wh; a tablet draws ours in under half a watt-hour. That is about 5,000 times, or about 1,000 times for the smaller model: in percent, half a million percent more, not the 1,000% I first guessed. But the bigger gap is in the making, not the playing. The film had five cuts in 78 minutes, and every one of them, in a generated pipeline, is a full generation again, with retakes because the model does not do the same thing twice. Ours is recorded again. A small change is a few lines of code, and the LLM writes only those lines. The LLM work is in both columns, because a generated film still needs a script, prompts and reviews; with code it is paid once and its result keeps working. And this money was never in the system: without agents, a film like this would not exist at all. Every film also leaves parts behind, scenes, a player and tonight an embeddable player, so the next costs less. That is a Wardley map in practice: we commoditise the pieces and build higher on them.*

One play of a 112-second film: about 5,000 times the energy to generate it as to draw it on a tablet.

## In short

- **We use LLMs to write software, not to be software.** The model writes the code and steps away; the code runs.
- **One play: about 5,000 times.** About 2,271 Wh to generate the picture of our 112.5-second film, against 0.45 Wh for a tablet to draw it. About 500,000% more, not 1,000%.
- **The making is where the gap really grows.** Five cuts in 78 minutes: each a full generation again in a generated pipeline, with retakes; each a recording again in ours.
- **A small change is a small cost.** A few lines of code, written by the LLM, then a play that costs a tablet's worth of power.
- **Code is deterministic.** The same code draws the same frame every time; there is no fighting the model for a second take.
- **The LLM cost is in both columns.** A generated film still needs a script, prompts and reviews. With code, that cost is paid once and its result keeps working.
- **This money was never in the system.** Without agents, this film would not exist.
- **Every film commoditises its parts.** Scenes, a player and, tonight, an embeddable player, so the next film costs less and we build higher.

## The positioning

I said it in the [film article](we-use-ai-to-write-the-film.md): we use AI to write the software, not to be the software. I think it deserves its own article, because it is a strategic position, not a slogan. There are two ways to use an LLM. You can put it in the line, so it runs every time the thing is used, for every user, and you pay for it again and again, in money, in energy and in non-determinism. Or you can use it to write code, and step away. Then what runs is plain code: deterministic, reviewable, cheap to run, and the same every time.

Our studio's films are a good example of the second way, because video is where the first way is most expensive. So I asked for the numbers.

## The film, played by the studio's player

This is the film, in its vertical cut, played by the embeddable player the studio built tonight. It is the same film as in the last article, and the player itself is part of the argument below.

*Film: We use AI to write the film, not to be the film: the vertical cut of v0.3, in the studio's own player.* [Open the player](https://studio.agents.sovereignweb.site/productions/embed/?film=build-not-run&cut=vertical)

## One play: about 5,000 times

The film, build-not-run v0.3, is 112.5 seconds long. Hugging Face measured open text-to-video models on one data-centre GPU in July 2025. The largest they tested took about 109 Wh for a 5.4-second clip, about 20 Wh for every second of video; a mid-sized one took about 26 Wh for 6.1 seconds, about 4.3 Wh a second. Stitching clips end to end, which is the cheapest way to make a long video this way, the picture of our film would take:

| The picture of the 112.5-second film | Energy | Against the tablet |
|---|---|---|
| Generated by the largest open video model measured | about 2,271 Wh | about 5,000 times |
| Generated by a mid-sized open video model | about 480 Wh | about 1,060 times |
| Drawn by code on a tablet, as games are drawn | under 0.45 Wh |  |

The tablet figure is an upper bound: an iPad Air with a 28.93 Wh battery, assumed to drain in two hours of drawing, which is about 14.5 W.

I first guessed this was a 1,000% difference. It is much more than that. 1,000% more is eleven times. About 5,000 times is about 500,000% more; put the other way, drawing the film uses about 0.02% of the energy of generating it. Against the smaller model, it is about 106,000% more, and drawing uses about 0.09%.

And stitching is the floor. The same researchers found that the energy of generating video grows quadratically with its length: double the length of one generation, and the cost roughly quadruples. Every second of consistency you ask for across a scene makes a generated film more expensive, not less.

## The making, not just the playing

This is where I think we have been underselling it. The table above is one play. Nobody makes a film in one play.

The making: five cuts of the film, generated again for each or drawn again for each, on a log scale.

The film had five cuts in 78 minutes, counted from the studio's repository: v0.1, v0.2 and v0.3 vertical, and v0.2 and v0.3 horizontal. In a generated pipeline, each cut is a full generation again, and a horizontal cut is a separate generation, because the framing is different. With every shot right first time, that is about 11.4 kWh with the largest model and about 2.4 kWh with the mid-sized one.

But generated shots are not right first time. A model asked for the same shot twice gives you two different shots, so you generate, look, and generate again: a hand is wrong, a word on screen is misspelt, the light changes between two shots that should match. If it takes three takes to keep one shot, an assumption I have labelled as such, it is about 34 kWh, or about 7.2 kWh with the smaller model.

Ours: if the film was played in full fifty times while it was being made, by the agents testing it, by the critic, the synthetic viewers and by me, again an assumption, that is about 23 Wh on a tablet. Every review, every retest, every "play it again from the start" costs a few tenths of a watt-hour.

## A small change is a small cost

When I ask for a little piece of the screen to change, a word, a colour, the timing of an animation, the cost with code is the cost of implementing that change in code. The LLM writes those few lines, not the film. Then the film plays again, deterministically, and costs what any play costs.

| One change: "make the type larger in the vertical layout" | Generated | Drawn by code |
|---|---|---|
| What has to run again | every shot with type in it, and every shot after that must still match | the few lines of code that set the type |
| Energy for the picture | about 20 Wh per second of affected video, with the largest model, before retakes | one play, under 0.45 Wh |
| Tokens | the prompts for each regenerated shot | the tokens to write the few lines |
| Can it break something else? | yes: the new shots may not match the old ones | the change is reviewable as a diff |

That change is a real one: at 23:24, the studio made the type larger in the portrait layout of the film's build scenes, in one commit.

## Deterministic, so no fighting the model

This is the part I care most about as an engineer. Our workflow is deterministic. The same code, asked for second four, draws exactly the same frame, every time; the film shows it, counting the pixels that differ between two draws, and there were none. So when something works, it stays working, and when we change one thing, only that thing changes.

A generated pipeline is the opposite. You change one shot and the next one no longer matches. You fix that one and the first one drifts. A lot of the time goes into fighting the model, and every round of that fight is another generation, paid for in full on a GPU.

## The LLM cost is in both columns

Our films are not free of AI cost, and I want to be precise about that. The agents' work, research, script, code, critique, is the one real cost we have, and we have not measured it for this film. But that cost does not belong only to our column. A generated film still needs research, a script, prompts for every shot, and reviews of every version, and today those are written with LLMs too. So the LLM work is roughly the same in both ways of making a film, or higher in the generated one, because of the retakes and the fighting.

The difference is what that work leaves behind. In a generated pipeline, the tokens produce a video file: if you want something different, you pay again. In ours, the tokens produce code. Once written, it runs for free, on every device, for every viewer, for every future film that uses it. And the LLM is not writing all the code all the time: most changes are a few lines.

## Faster is also cheaper

The film went from a start prompt at 22:41 to the cut I approved at 23:59. The work that is not in either chart, the machines and the people waiting, the sessions kept open, the reviews held for a day, all scale with time. A film made in 78 minutes uses less of all of that than one made in weeks. That is an argument, not a measurement, and I make it as one.

## This money was never in the system

Without agents, a film like this needs a researcher, a scriptwriter, a 3D programmer, a front-end developer and a tester, and I think weeks of their work. I could not justify that for a two-minute film about how we make films. So it would not have happened.

That matters for the argument about AI and jobs. We are not taking this money from anyone, because this money was never in the system in the first place. This is a kind of video that did not exist before, made because the cost of making it fell to where one person can say yes to it.

## Every film commoditises its parts

The last part of the argument is a Wardley map. Every film we make leaves its parts behind, and each part moves to the right of the map: from something built once for one film, to something shared, to something we no longer think about.

Every film pushes its parts to the right of the map: scenes, the player and the embeddable player.

- **Scenes.** The studio's lab has 31 scene programs, and films already share them.
- **One player.** Every feature built once for one film comes to all of them.
- **An embeddable player.** Tonight, I asked whether the studio could make a player I could embed in an iframe. It committed one at 00:23, and the vertical cut at 00:35, and this site used it in two articles the same night, including this one. That is the pattern in miniature: a new part, built once with LLMs, and from then on a commodity we build on.

So each new film costs less than the last: its own research, its own script and a few new scenes, on top of everything before it. That is what lets us build higher-order things, more films and better ones, because we are recycling the parts. This is how I think LLMs should be used strategically: not as a utility you rent on every play, but as the tool that turns your pieces into commodities you own.

## What this does not claim

- **The energy figures are estimates.** They are arithmetic on published measurements of short clips on one GPU, not a measurement of a generated film of this length.
- **Stitched clips are the cheapest case.** A single long generation would cost more, quadratically; stitching would also not give you a film that matches from shot to shot.
- **Three takes and fifty plays are assumptions.** The five cuts are counted from the studio's repository; the rest is labelled.
- **The tablet figure is an upper bound.** It assumes the battery drains in two hours; it was not measured.
- **The agents' work is not measured.** It is in both columns; it is not in the charts.
- **Faster means less energy is an argument.** It is not a measurement.
- **The map is drawn to show the idea.** It is not plotted from data.

If you are deciding where an LLM belongs in your product, in the line or in the making, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

My request of 29 November 2026, kept word for word under `admin/notes/2026-11-28__writer-13/` in this site's repository, written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. The film's numbers are from the studio's public repository, [Site__Agent__Studio](https://github.com/SovereignWebsite/Site__Agent__Studio), read on 29 November 2026: the cuts and their commit times, the type change at 23:24, the scenes in the lab, and the embeddable player's commits at 00:23 and 00:35; the length of v0.3 was measured in the studio's player. The film plays from the studio's embeddable player, `productions/embed` on the [studio's site](https://studio.agents.sovereignweb.site/productions/build-not-run/v0.3/). The energy sources: Julien Delavande, Sasha Luccioni and Régis Pierrard, [How Much Power does a SOTA Open Video Model Use?](https://huggingface.co/blog/jdelavande/text-to-video-energy-cost), Hugging Face, 2 July 2025; the same authors, [Video Killed the Energy Budget](https://arxiv.org/abs/2509.19222), arXiv, 23 September 2025; and Apple's [iPad Air technical specifications](https://support.apple.com/en-gb/119894) for the 28.93 Wh battery. The three charts were drawn by this site's agent from those numbers.

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#llms-write-software-not-be-software)

### Builds on

- [We use AI to write the film, not to be the film: drawn by code like a game, made in 78 minutes by an agile cell, and why it is greener](we-use-ai-to-write-the-film.md) Made by AI, not one frame generated by AI: a film drawn by code like a game, made in 78 minutes, and why that uses far less energy.

### Continued by

- [A Belgium of new emissions: Investigate Europe mapped 2,900 of Europe's data centres, and the other lever, needing less compute in the first place](a-belgium-of-new-emissions.md) Investigate Europe mapped 2,900 data centres: a Belgium of new emissions if the plans are built. The other lever is needing less compute.
- [Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents](humans-in-control-of-ai.md) A reply to the Prime Minister's call for AI safeguards: humans in control, and a walking tour of how one small team does it with its agents.
- [One campus could use Scotland's household electricity: a planned 1 GW data-centre campus against every home in Scotland, what a young viewer asked us, and what we think about the jobs](one-campus-scotlands-homes.md) A planned 1 GW Scottish campus, flat out, could use about as much electricity as every home in Scotland; what a young viewer asked, and the jobs.
- [Data centres are the wrong conversation: use AI to explore, turn what works into efficient code, run it on the compute we already have, and share it as open source](data-centres-are-the-wrong-conversation.md) Data centres are the wrong conversation: explore with AI, turn what works into code, run it on the compute we have, and share it as open source.
- [Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow](workflows-locked-in-code.md) A CRM for every cell on the file system, CRMs of CRMs, and workflows locked in code, so an agent finds no path to send an email outside the flow.
- [A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them](a-crm-to-run-agile-cells.md) Six pieces, in use or designed, CRM, email, twins, vaults, git and policies, and the Agile Cell management we can build above them, with workflows in code.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 540 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=540)

**Posting this article on LinkedIn?** The cover is [llms-write-software-not-be-software.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/llms-write-software-not-be-software.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (134 of 150 characters): We use LLMs to write software, not to be software: the numbers behind our film, about 5,000 times less energy to draw than to generate

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/llms-write-software-not-be-software.html)*
