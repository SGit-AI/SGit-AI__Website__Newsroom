---
title: See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning
date: 2026-12-04
author: Dinis Cruz
author_url: about/index.html
summary: Yesterday, classifying our own agent incidents against OpenAI and MITRE's draft framework, I wrote that an Agent Behaviour Policy turns potential impact from a post-mortem into a forecast. That line deserves its own article, because it joins two things I have argued for years. The first is how I run incidents: P3s as P1s, because a near miss and a disaster have the same causes and the only difference is luck, and incidents are the best time to fix things. The second is weather. A weather service does not wait for the storm to land before it says anything; it forecasts what the storm could do and how likely that is, and people change their plans. Potential impact should work the same way. And it follows that the real major incident is not the storm with the biggest impact. It is the one that hit you without warning, because nobody saw it coming, nobody prepared, and nobody made a conscious decision about it.
version: v0.14.245
license: https://creativecommons.org/licenses/by/4.0/
tags: incidents, incident-response, risk, forecasting, weather, agents, abp, security, article
status: published
---

!shot inc-hero.webp | images/ | See the storm coming: the forecast on the screen, and the town already preparing. | figure

> **What came next.** On 20 December OpenAI reported a new incident, with a wedding in it. I look at what happened, and ask how many near misses there have been, in [a wedding and an open door](/articles/a-wedding-and-an-open-door.html).

> **Where to start.** Mike Miller asked what a new CISO does first. My answer is [the incidents that are already happening](/articles/start-with-the-incidents.html).

## In short {#in-short}

- **Potential impact should be a forecast,** made before anything happens, not a judgement reconstructed afterwards.
- **Weather services already work this way:** a warning rates what the weather could do and how likely it is, and asks people to act.
- **I run P3s as P1s,** because near misses and disasters share causes; the only difference is luck.
- **Incidents are the best time to fix things,** and a forecast lets you start before the storm lands.
- **The real major incident is the one you did not see coming.** Surprise is the severity that matters most.
- **For agents, the forecast can be written down:** an Agent Behaviour Policy lists what an agent can reach beyond its task, and what holds it.

## Where the line came from {#line}

Yesterday I tested [OpenAI and MITRE's draft framework for AI control incidents](/articles/classifying-our-own-control-incidents.html) against four of our own cases. The draft rates severity twice: actual impact, what happened, and potential impact, "the most serious additional or alternative outcome that could credibly have occurred". Potential impact has to be earned with "evidence of a feasible path" past the safeguards that held.

That is reasoning done after the event. But almost everything it needs exists before the event: what the agent was asked to do, what its keys can reach, and what stands in the way. Written down in an [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html), the same reasoning becomes a forecast for each agent. I wrote: "That turns potential impact from a post-mortem into a forecast." It is a bigger idea than one sentence in a review.

## A warning is a forecast of impact {#weather}

!shot inc-matrix.webp | images/ | Impact against likelihood, and three colours that each ask for an action. An illustration, not the Met Office's matrix. | figure

Weather services solved this problem a long time ago. Since 2011 the Met Office has used impact-based warnings: they "are issued based on the potential impacts of the weather rather than specific weather thresholds". Each warning places the weather on a matrix of impact and likelihood, and the colour comes from where it lands. In the Met Office's words, the aim is to help people understand "not just what the weather will be, but what it could do".

Each colour is a call to act, before the weather arrives:

- **Yellow:** "Check the forecast details and take steps to minimise impacts."
- **Amber:** "You should think about changing your plans and taking action to protect yourself and your property."
- **Red:** "you should take action now to keep yourself and others safe."

Warnings go out up to seven days ahead. And context changes the rating: the same strong winds that "may not warrant a warning" in winter can warrant one in summer, because what matters is the damage they could do, there and then.

That is exactly what potential impact should be in security: what this could do, how likely it is, in our context, and what we should change now. Not a number we argue about once the roof has gone.

We even explored this once, in my teams: showing potential incidents as weather reports. We can see the storm coming, so let's not wait for it to hit the ground before we do something about it.

## Two storms, the same wind {#two-storms}

!shot inc-two.webp | images/ | The same storm, seen and unseen: one with a forecast, a plan and a decision, one with none. | figure

There is a difference between being hit by a storm you saw coming and being hit by one you never saw.

With the first, you had a forecast. You closed the shutters, moved the car, cancelled the trip, or decided consciously to accept the risk and carry on. Whatever happened, it happened inside a decision someone made. You may still lose a fence, but you are not surprised, and the loss was priced in.

With the second, there was no forecast, so there was no plan and no decision. Nobody accepted the risk, because nobody knew it was there. That is the one that does lasting damage, and not only because the impact is bigger. It shows that your picture of the world was wrong.

So I would turn severity round. **A massive incident is an impact you were not aware of.** It hit you blind. The size of the impact matters, but the surprise matters as much, because the surprise is what tells you that your forecasting, your controls and your decisions were missing.

## What makes an incident big? {#quadrant}

!shot inc-quad.webp | images/ | Impact against foresight: seen and small is practice; unseen and big is the real major incident. | figure

Put impact on one axis and foresight on the other, and four kinds of event appear:

- **Seen coming, low impact: practice.** This is where P3s run as P1s live. The storm was small and forecast, so use it to rehearse.
- **Seen coming, high impact: a storm we prepared for.** Painful, but managed. Decisions were made, on the record, by people who owned them.
- **Not seen, low impact: a signal.** Nothing much broke, but the forecast missed it. Fix the forecast, because next time the same blind spot may carry a bigger storm.
- **Not seen, high impact: the real major incident.** The one a board will remember, and the one every other box exists to prevent.

The most useful box is the third one. A small surprise is cheap information about what your forecast cannot see.

## P3s as P1s {#p3-as-p1}

This joins up with how I have run incidents for years. I treat P3s as P1s: run minor incidents with the full major-incident process. As I put it in my incident handling series this February, "the systemic causes are the same. The only difference is luck." A near miss is the same failure, on a day when the wind dropped.

The idea is older than that series. In May 2023, under my slides for the CISO/CIO Inspired Summit, Nick Drage commented that he was "still really not sure about that 'P3s as P1s' methodology of yours", which is fair: it asks a lot of a team. But it pays back:

- **It builds muscle memory,** "that you'll need when a real P1 hits".
- **It creates focus:** "incidents create focus, alignment, and urgency that normal prioritisation can never achieve."
- **It gets things fixed:** "Incidents are not interruptions to productive work. Incidents ARE the most productive work."
- **It tells the truth:** "The incident didn't create the problem", it revealed it.

The weather view adds one thing. P3-as-P1 still waits for something to happen, even if it is small. A forecast lets you open the incident when the storm is on the radar, not when it reaches the coast. In July I wrote that for talking about risk, "the cleanest model to point at is meteorology": "a hurricane warning is a grounded alarm nobody calls alarmist". Incidents deserve the same: a grounded alarm, raised early, with the evidence for it.

## How we make the forecast for agents {#agents}

For our agents, the forecast is something we can actually write down, because an agent's world is smaller than an organisation's.

1. **The mandate:** what the agent was asked to do, in its [behaviour policy](https://abp.sgit.ai/what-is-an-abp/index.html).
2. **The reach:** everything its keys, tokens and grants let it touch, which is always more than the mandate.
3. **The gap:** each thing it could do beyond its task.
4. **What holds each row of the gap:** nothing, an expectation, a setting the agent's own account can change, or a boundary enforced above the agent ([the barriers](https://abp.sgit.ai/model/barriers/index.html)).

Rows held by a boundary drop out. Rows held by nothing, an expectation or a setting are the feasible paths: that is the potential-impact forecast, per agent, before anything runs. It is the same matrix as the weather: what could this do, how likely is it given what holds it, and what do we change now. Every row is also a risk someone has accepted, knowingly or not; the point of the forecast is that it is accepted knowingly, by a named person, for a stated time ([every risk is already accepted](/articles/every-risk-is-already-accepted.html)).

When something then happens, the classification is quick, and the most important question is easy to answer: was this in the forecast? If yes, it was a storm we prepared for. If no, it is the signal that matters most, whatever its size.

## What I would ask for {#asks}

- **Rate potential impact before deployment,** for every agent and every system with standing access, and publish the rating beside it.
- **Record foresight in every incident:** was this forecast, and who had accepted it? Make "not forecast" raise the severity.
- **Run small surprises as big ones.** P3s as P1s, because the causes are the same.
- **Borrow the warning colours:** a rating that always comes with an action, yellow to check, amber to change plans, red to act now.
- **Version 0.2 of the draft framework** could ask assessors to record whether the incident's potential impact had been forecast before it happened.

## What this does not claim {#limits}

- **The weather matrix illustration is ours,** drawn in the style of an impact and likelihood matrix; it is not the Met Office's own matrix, which changed its terms in October 2026.
- **Met Office quotes are from its pages** as read today; we did not check the newest matrix terms.
- **The quotes from my incident handling series** come from briefs published in February 2026 in our public repositories; the briefs were written with our AI agents.
- **Forecasting does not stop storms.** It changes who is surprised, and what they decided beforehand.
- **For agents, the forecast is only as good as the policy,** and reach that is not written down is not forecast.
- **The four illustrations were made with an AI image model;** every word in them was checked by hand.

## Where this comes from {#sources}

Met Office, [How are weather warnings categorised?](https://www.metoffice.gov.uk/blog/2025/how-are-weather-warnings-categorised) (21 July 2025, updated 1 October 2026), [Weather warnings guide](https://weather.metoffice.gov.uk/guides/warnings) and [Met Office weather warnings: how and why they are issued](https://www.metoffice.gov.uk/blog/2025/when-and-why-do-we-issue-weather-warnings) (11 June 2025, updated 1 October 2026). My incident handling series, February 2026: [the reading guide](https://github.com/DinisCruz/NotebookLM__Infographics-and-slides/blob/main/by-date/2026/Feb/12/v0.2.24__reading-guide__incident-handling-series/v0.2.24__reading-guide__incident-handling-series.md), [part 1, the P3-as-P1 philosophy](https://github.com/DinisCruz/NotebookLM__Infographics-and-slides/blob/main/by-date/2026/Feb/12/Incident%20handling%20part%201%20-%20v0.2.16__briefs__incident-philosophy-p3-as-p1/v0.2.16__briefs__incident-philosophy-p3-as-p1.md), [part 2, running it in practice](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/main/team/humans/dinis_cruz/briefs/02/13/incident-response/v0.2.23__briefs__incident-practice-running-p3-as-p1.md) and [part 3, the best time to fix things](https://github.com/DinisCruz/NotebookLM__Infographics-and-slides/blob/main/by-date/2026/Feb/12/Incident%20handling%20part%203%20-v0.2.16__briefs__incident-payoff-best-time-to-fix-things/v0.2.16__briefs__incident-payoff-best-time-to-fix-things.md). [Grounded alarm, not FUD](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/main/team/humans/dinis_cruz/briefs/07/05/agent-risk-thesis-and-communication/v0.33.44__strategy-brief__sg-send-risk-communication-grounded-alarm-not-fud-fear-certainty-proof.md) (5 July 2026). [Slides for CISO/CIO Inspired Summit](https://www.linkedin.com/posts/diniscruz_slides-for-cisocio-inspired-summit-activity-7066791238280048640-V7JI) (LinkedIn, May 2023), with Nick Drage's comment. OpenAI and MITRE's draft framework, as quoted in [classifying our own control incidents](/articles/classifying-our-own-control-incidents.html). Related: [every risk is already accepted](/articles/every-risk-is-already-accepted.html), [assume they get in](/articles/assume-they-get-in.html), [what can your agent reach?](/articles/what-can-your-agent-reach.html).
