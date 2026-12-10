---
title: Black Hat week: who may run an agent, what stops it, and why so few bugs are worth exploiting
date: 2026-12-11
role: newsletter
slug: black-hat-week
summary: EXAMPLE, not published. Eight articles from 7 to 10 December, written around Black Hat Europe in London. Three questions run through them. Who decides that an agent may work at all, and how do you show it? What actually stops an agent when its rule says no? And, from the talks themselves, why do we see so few zero-days, and what happens when a vendor is simply lucky?
dek: A licence says who may run, a control makes the rule real, and economics explains which bugs ever get used.
ideas: A licence before an agent works | Every rule needs a control | A zero-day only pays if it passes six tests
cites: the-first-licences-to-operate, give-your-agents-a-licence, every-rule-needs-a-control, the-implied-mandate, the-identity-lost-at-the-gate, the-economics-of-a-zero-day, glucose-in-the-air, markdown-is-compression-you-control
---
How do you know an agent should be running at all, and what stops it when it should not? That was the question of our week at Black Hat Europe, on stage and in the code. Eight articles from 7 to 10 December: three on licences and controls for agents, three from the talks, and one on how agents should read.

!collage black-hat-week | articles/images/lq-hero.webp :: The first Licences to Operate, articles/images/ab-controls.webp :: Every rule needs a control, articles/images/gh-gate.webp :: The identity lost at the gate, articles/images/zd-tests.webp :: The economics of a zero-day, articles/images/ga-access.webp :: Glucose in the air | Black Hat week, in five images

## Who may run an agent

[The first Licences to Operate](https://newsroom.sgit.ai/articles/the-first-licences-to-operate.html) records the day our agents issued their first licences: before a new agent session may work, other agents review it, and only when all have signed does the maestro sign. [Give your agents a licence](https://newsroom.sgit.ai/articles/give-your-agents-a-licence.html) makes it the starting point for governing agents: one artefact that answers whether an agent may run, who said so, and what it may not do, in four phases of who issues it.

## What stops it

[Every rule needs a control](https://newsroom.sgit.ai/articles/every-rule-needs-a-control.html) came out of a session on sandboxes and hooks for coding agents: a behaviour policy is a list of rules, and each rule needs something outside the model that enforces it. [The implied mandate](https://newsroom.sgit.ai/articles/the-implied-mandate.html) names the failure we see most: an agent doing something sensible that it should not be doing, because nobody wrote down what it is for, so its reach became its mandate.

## From the talks

[The identity lost at the gate](https://newsroom.sgit.ai/articles/the-identity-lost-at-the-gate.html) retells how one git push gave code execution on GitHub's storage servers, and what it says about identity crossing internal boundaries. [The economics of a zero-day](https://newsroom.sgit.ai/articles/the-economics-of-a-zero-day.html) asks why we see so few: a vulnerability only pays if it passes six tests. [Glucose in the air](https://newsroom.sgit.ai/articles/glucose-in-the-air.html) covers four glucose monitors tested by researchers: two could be read from nearby, and the question is whether the other two were secure or lucky.

## How agents read

[Markdown is compression you control](https://newsroom.sgit.ai/articles/markdown-is-compression-you-control.html) answers a friend's question with measurements on this newsroom: the format moves the token count a little; what you choose to keep moves it about twenty times.

---

*You are getting this because you said yes to the newsroom newsletter. [Do not send me these](https://newsroom.sgit.ai/subscribe/index.html) · [All issues](https://newsroom.sgit.ai/articles/newsletter/index.html)*
