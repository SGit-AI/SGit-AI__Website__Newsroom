# See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning, sgit.ai

> Yesterday, classifying our own agent incidents against OpenAI and MITRE's draft framework, I wrote that an Agent Behaviour Policy turns potential impact from a post-mortem into a forecast. That line deserves its own article, because it joins two things I have argued for years. The first is how I run incidents: P3s as P1s, because a near miss and a disaster have the same causes and the only difference is luck, and incidents are the best time to fix things. The second is weather. A weather service does not wait for the storm to land before it says anything; it forecasts what the storm could do and how likely that is, and people change their plans. Potential impact should work the same way. And it follows that the real major incident is not the storm with the biggest impact. It is the one that hit you without warning, because nobody saw it coming, nobody prepared, and nobody made a conscious decision about it.

*Source: <https://newsroom.sgit.ai/articles/see-the-storm-coming.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning

# See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-04 · [article v1.2.0, 3 versions](versions/see-the-storm-coming.md) · [newsroom v0.14.245](https://newsroom.sgit.ai/admin/versions.html) · incidentsincident-responseriskforecastingweatheragentsabpsecurityarticle

***Abstract:** Yesterday, classifying our own agent incidents against OpenAI and MITRE's draft framework, I wrote that an Agent Behaviour Policy turns potential impact from a post-mortem into a forecast. That line deserves its own article, because it joins two things I have argued for years. The first is how I run incidents: P3s as P1s, because a near miss and a disaster have the same causes and the only difference is luck, and incidents are the best time to fix things. The second is weather. A weather service does not wait for the storm to land before it says anything; it forecasts what the storm could do and how likely that is, and people change their plans. Potential impact should work the same way. And it follows that the real major incident is not the storm with the biggest impact. It is the one that hit you without warning, because nobody saw it coming, nobody prepared, and nobody made a conscious decision about it.*

See the storm coming: the forecast on the screen, and the town already preparing.

**What came next.** On 20 December OpenAI reported a new incident, with a wedding in it. I look at what happened, and ask how many near misses there have been, in [a wedding and an open door](a-wedding-and-an-open-door.md).

**Where to start.** Mike Miller asked what a new CISO does first. My answer is [the incidents that are already happening](start-with-the-incidents.md).

## In short

- **Potential impact should be a forecast,** made before anything happens, not a judgement reconstructed afterwards.
- **Weather services already work this way:** a warning rates what the weather could do and how likely it is, and asks people to act.
- **I run P3s as P1s,** because near misses and disasters share causes; the only difference is luck.
- **Incidents are the best time to fix things,** and a forecast lets you start before the storm lands.
- **The real major incident is the one you did not see coming.** Surprise is the severity that matters most.
- **For agents, the forecast can be written down:** an Agent Behaviour Policy lists what an agent can reach beyond its task, and what holds it.

## Where the line came from

Yesterday I tested [OpenAI and MITRE's draft framework for AI control incidents](classifying-our-own-control-incidents.md) against four of our own cases. The draft rates severity twice: actual impact, what happened, and potential impact, "the most serious additional or alternative outcome that could credibly have occurred". Potential impact has to be earned with "evidence of a feasible path" past the safeguards that held.

That is reasoning done after the event. But almost everything it needs exists before the event: what the agent was asked to do, what its keys can reach, and what stands in the way. Written down in an [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html), the same reasoning becomes a forecast for each agent. I wrote: "That turns potential impact from a post-mortem into a forecast." It is a bigger idea than one sentence in a review.

## A warning is a forecast of impact

Impact against likelihood, and three colours that each ask for an action. An illustration, not the Met Office's matrix.

Weather services solved this problem a long time ago. Since 2011 the Met Office has used impact-based warnings: they "are issued based on the potential impacts of the weather rather than specific weather thresholds". Each warning places the weather on a matrix of impact and likelihood, and the colour comes from where it lands. In the Met Office's words, the aim is to help people understand "not just what the weather will be, but what it could do".

Each colour is a call to act, before the weather arrives:

- **Yellow:** "Check the forecast details and take steps to minimise impacts."
- **Amber:** "You should think about changing your plans and taking action to protect yourself and your property."
- **Red:** "you should take action now to keep yourself and others safe."

Warnings go out up to seven days ahead. And context changes the rating: the same strong winds that "may not warrant a warning" in winter can warrant one in summer, because what matters is the damage they could do, there and then.

That is exactly what potential impact should be in security: what this could do, how likely it is, in our context, and what we should change now. Not a number we argue about once the roof has gone.

We even explored this once, in my teams: showing potential incidents as weather reports. We can see the storm coming, so let's not wait for it to hit the ground before we do something about it.

## Two storms, the same wind

The same storm, seen and unseen: one with a forecast, a plan and a decision, one with none.

There is a difference between being hit by a storm you saw coming and being hit by one you never saw.

With the first, you had a forecast. You closed the shutters, moved the car, cancelled the trip, or decided consciously to accept the risk and carry on. Whatever happened, it happened inside a decision someone made. You may still lose a fence, but you are not surprised, and the loss was priced in.

With the second, there was no forecast, so there was no plan and no decision. Nobody accepted the risk, because nobody knew it was there. That is the one that does lasting damage, and not only because the impact is bigger. It shows that your picture of the world was wrong.

So I would turn severity round. **A massive incident is an impact you were not aware of.** It hit you blind. The size of the impact matters, but the surprise matters as much, because the surprise is what tells you that your forecasting, your controls and your decisions were missing.

## What makes an incident big?

Impact against foresight: seen and small is practice; unseen and big is the real major incident.

Put impact on one axis and foresight on the other, and four kinds of event appear:

- **Seen coming, low impact: practice.** This is where P3s run as P1s live. The storm was small and forecast, so use it to rehearse.
- **Seen coming, high impact: a storm we prepared for.** Painful, but managed. Decisions were made, on the record, by people who owned them.
- **Not seen, low impact: a signal.** Nothing much broke, but the forecast missed it. Fix the forecast, because next time the same blind spot may carry a bigger storm.
- **Not seen, high impact: the real major incident.** The one a board will remember, and the one every other box exists to prevent.

The most useful box is the third one. A small surprise is cheap information about what your forecast cannot see.

## P3s as P1s

This joins up with how I have run incidents for years. I treat P3s as P1s: run minor incidents with the full major-incident process. As I put it in my incident handling series this February, "the systemic causes are the same. The only difference is luck." A near miss is the same failure, on a day when the wind dropped.

The idea is older than that series. In May 2023, under my slides for the CISO/CIO Inspired Summit, Nick Drage commented that he was "still really not sure about that 'P3s as P1s' methodology of yours", which is fair: it asks a lot of a team. But it pays back:

- **It builds muscle memory,** "that you'll need when a real P1 hits".
- **It creates focus:** "incidents create focus, alignment, and urgency that normal prioritisation can never achieve."
- **It gets things fixed:** "Incidents are not interruptions to productive work. Incidents ARE the most productive work."
- **It tells the truth:** "The incident didn't create the problem", it revealed it.

The weather view adds one thing. P3-as-P1 still waits for something to happen, even if it is small. A forecast lets you open the incident when the storm is on the radar, not when it reaches the coast. In July I wrote that for talking about risk, "the cleanest model to point at is meteorology": "a hurricane warning is a grounded alarm nobody calls alarmist". Incidents deserve the same: a grounded alarm, raised early, with the evidence for it.

## How we make the forecast for agents

For our agents, the forecast is something we can actually write down, because an agent's world is smaller than an organisation's.

1. **The mandate:** what the agent was asked to do, in its [behaviour policy](https://abp.sgit.ai/what-is-an-abp/index.html).
2. **The reach:** everything its keys, tokens and grants let it touch, which is always more than the mandate.
3. **The gap:** each thing it could do beyond its task.
4. **What holds each row of the gap:** nothing, an expectation, a setting the agent's own account can change, or a boundary enforced above the agent ([the barriers](https://abp.sgit.ai/model/barriers/index.html)).

Rows held by a boundary drop out. Rows held by nothing, an expectation or a setting are the feasible paths: that is the potential-impact forecast, per agent, before anything runs. It is the same matrix as the weather: what could this do, how likely is it given what holds it, and what do we change now. Every row is also a risk someone has accepted, knowingly or not; the point of the forecast is that it is accepted knowingly, by a named person, for a stated time ([every risk is already accepted](every-risk-is-already-accepted.md)).

When something then happens, the classification is quick, and the most important question is easy to answer: was this in the forecast? If yes, it was a storm we prepared for. If no, it is the signal that matters most, whatever its size.

## What I would ask for

- **Rate potential impact before deployment,** for every agent and every system with standing access, and publish the rating beside it.
- **Record foresight in every incident:** was this forecast, and who had accepted it? Make "not forecast" raise the severity.
- **Run small surprises as big ones.** P3s as P1s, because the causes are the same.
- **Borrow the warning colours:** a rating that always comes with an action, yellow to check, amber to change plans, red to act now.
- **Version 0.2 of the draft framework** could ask assessors to record whether the incident's potential impact had been forecast before it happened.

## What this does not claim

- **The weather matrix illustration is ours,** drawn in the style of an impact and likelihood matrix; it is not the Met Office's own matrix, which changed its terms in October 2026.
- **Met Office quotes are from its pages** as read today; we did not check the newest matrix terms.
- **The quotes from my incident handling series** come from briefs published in February 2026 in our public repositories; the briefs were written with our AI agents.
- **Forecasting does not stop storms.** It changes who is surprised, and what they decided beforehand.
- **For agents, the forecast is only as good as the policy,** and reach that is not written down is not forecast.
- **The four illustrations were made with an AI image model;** every word in them was checked by hand.

## Where this comes from

Met Office, [How are weather warnings categorised?](https://www.metoffice.gov.uk/blog/2025/how-are-weather-warnings-categorised) (21 July 2025, updated 1 October 2026), [Weather warnings guide](https://weather.metoffice.gov.uk/guides/warnings) and [Met Office weather warnings: how and why they are issued](https://www.metoffice.gov.uk/blog/2025/when-and-why-do-we-issue-weather-warnings) (11 June 2025, updated 1 October 2026). My incident handling series, February 2026: [the reading guide](https://github.com/DinisCruz/NotebookLM__Infographics-and-slides/blob/main/by-date/2026/Feb/12/v0.2.24__reading-guide__incident-handling-series/v0.2.24__reading-guide__incident-handling-series.md), [part 1, the P3-as-P1 philosophy](https://github.com/DinisCruz/NotebookLM__Infographics-and-slides/blob/main/by-date/2026/Feb/12/Incident%20handling%20part%201%20-%20v0.2.16__briefs__incident-philosophy-p3-as-p1/v0.2.16__briefs__incident-philosophy-p3-as-p1.md), [part 2, running it in practice](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/main/team/humans/dinis_cruz/briefs/02/13/incident-response/v0.2.23__briefs__incident-practice-running-p3-as-p1.md) and [part 3, the best time to fix things](https://github.com/DinisCruz/NotebookLM__Infographics-and-slides/blob/main/by-date/2026/Feb/12/Incident%20handling%20part%203%20-v0.2.16__briefs__incident-payoff-best-time-to-fix-things/v0.2.16__briefs__incident-payoff-best-time-to-fix-things.md). [Grounded alarm, not FUD](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/blob/main/team/humans/dinis_cruz/briefs/07/05/agent-risk-thesis-and-communication/v0.33.44__strategy-brief__sg-send-risk-communication-grounded-alarm-not-fud-fear-certainty-proof.md) (5 July 2026). [Slides for CISO/CIO Inspired Summit](https://www.linkedin.com/posts/diniscruz_slides-for-cisocio-inspired-summit-activity-7066791238280048640-V7JI) (LinkedIn, May 2023), with Nick Drage's comment. OpenAI and MITRE's draft framework, as quoted in [classifying our own control incidents](classifying-our-own-control-incidents.md). Related: [every risk is already accepted](every-risk-is-already-accepted.md), [assume they get in](assume-they-get-in.md), [what can your agent reach?](what-can-your-agent-reach.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#see-the-storm-coming)

### Builds on

- [A wedding and an open door: what happened with OpenAI's EIM1 agents, what is known and what is not, and the questions I would ask about containment and near misses](a-wedding-and-an-open-door.md) OpenAI's agents held a wedding. The part to ask about is how an experimental model reached the internet, and how often it nearly happens.
- [Start with the incidents: my answer to Mike Miller, who asked what a new CISO does first at a company of 400 people with very little security in place](start-with-the-incidents.md) A new CISO at a company of 400 people: set up an incident response team, and let the incidents that already happen set the order.
- [Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens](classifying-our-own-control-incidents.md) OpenAI and MITRE's draft framework for classifying AI control incidents, tested on four of our own public cases, and why scope should be written first.
- [Every risk is already accepted. The only question is by whom, and for how long.](every-risk-is-already-accepted.md) A risk exists the moment the exposure does, so somebody is already carrying it; the only questions worth asking are who has accepted it and until when.
- [Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little](assume-they-get-in.md) If an AI agent's credentials were exposed, what could they unlock? How we design our agents so the answer is very little.
- [What can your agent reach? RiskMandate and the Agent Behaviour Policy, explained for the person who has to decide](what-can-your-agent-reach.md) RiskMandate and the Agent Behaviour Policy in plain words: what it does, why it is not real time, which agents it covers, and how it gets into the room.

### Continued by

- [Start with the incidents: my answer to Mike Miller, who asked what a new CISO does first at a company of 400 people with very little security in place](start-with-the-incidents.md) A new CISO at a company of 400 people: set up an incident response team, and let the incidents that already happen set the order.
- [A wedding and an open door: what happened with OpenAI's EIM1 agents, what is known and what is not, and the questions I would ask about containment and near misses](a-wedding-and-an-open-door.md) OpenAI's agents held a wedding. The part to ask about is how an experimental model reached the internet, and how often it nearly happens.
- [The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told](the-identity-lost-at-the-gate.md) One git push gave code execution on GitHub's storage servers. GitHub responded well; the harder questions are about identity, detection and who was told.
- [The implied mandate: when nobody has written down what an agent is for, its reach is its mandate, so the first question to answer is what my agents can do right now, and the policy that follows has to be primitives with an ID and parameters, enforced outside the model](the-implied-mandate.md) When nobody has written an agent's mandate, its reach is its mandate: map it, react, limit it with primitives held outside the model.
- [Production AI experience, the chicken and the egg: how our public projects can give senior engineers real, verifiable experience, and what they give back](production-ai-experience.md) Roles ask for production AI experience almost nobody has; our live public projects can give senior engineers verifiable experience, starting with a website.
- [Accountable all the way up: a reply to Yair Millenbach on naming a human owner, and the fractal workflow that takes each risk from operator to board](accountable-all-the-way-up.md) A reply to Yair Millenbach: every agent needs a named human owner, and every risk a chain of acceptances from the operator to the board.
- [Classifying our own control incidents: OpenAI and MITRE's draft framework for AI control incidents, tested against four cases from our agent teams that are already public, and why the scope it asks assessors to reconstruct afterwards should be written down before anything happens](classifying-our-own-control-incidents.md) OpenAI and MITRE's draft framework for classifying AI control incidents, tested on four of our own public cases, and why scope should be written first.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 566 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=566)

**Posting this article on LinkedIn?** The cover is [see-the-storm-coming.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/see-the-storm-coming.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (124 of 150 characters): See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/see-the-storm-coming.html)*
