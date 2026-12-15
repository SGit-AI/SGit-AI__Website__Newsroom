---
title: Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repositories the way ChatGPT already does, through branches, pull requests and the same behaviour policy
date: 2026-12-14
author: Dinis Cruz
author_url: about/index.html
summary: After I shared the article on homes, cells and workplaces, someone in a group chat asked whether I had used Gemini Neon, which they said gave them very good results, and whether our platform could work with models other than Claude; another member said Neon is essential right now. The short answer is yes: our agent teams are defined by the rules and the repository, not the model, and ChatGPT agents already work in them through branches and pull requests. Gemini 4 Neon is Google's new mid-tier frontier model, released on 18 November 2026, with a 1M-token context, built for long, tool-heavy agent work, at US$3 and US$15 per million input and output tokens and with no free API tier. Its main coding home is Antigravity, Google's agent app and CLI, which reads the same AGENTS.md file our agents read. There are three ways a Neon agent could join a cell: an Antigravity session that works on a branch and opens pull requests, reviewed by our Claude agents and landed as one signed commit; Neon as a reviewer in a GitHub Action, with care, because the headless CLI wants to skip its own permission checks; and Neon as a second model behind the API, for checking facts and reviews. The benchmarks are Google's and depend heavily on the harness. This is a debrief and a proposal: we have not run Neon yet.
version: v0.14.331
license: https://creativecommons.org/licenses/by/4.0/
tags: gemini, antigravity, models, agents, github, multi-model, agile-cells, debrief, proposal, article
status: published
---

!shot gn-routes.webp | images/ | Three ways a Gemini Neon agent could join a cell, and the same checks every route passes through. | figure

## In short {#in-short}

- **The question.** Could our platform work with models other than Claude? Yes, it already does.
- **The team is the rules and the repository.** ChatGPT agents already work through branches and pull requests.
- **Gemini 4 Neon is Google's new mid-tier model.** Released 18 November 2026, 1M tokens of context, built for agent work.
- **Its coding home is Antigravity.** An agent app and CLI that reads the same AGENTS.md our agents read.
- **Three routes in.** A branch and pull request, a reviewer in a GitHub Action, or a second model behind the API.
- **Same checks on every route.** Claude review, a security scan, the leak scan and one signed commit.
- **Paid only, for now.** US$3 and US$15 per million tokens; no free API tier.
- **A debrief and a proposal.** We have not run Neon; the benchmarks are Google's.

## The question {#question}

When I shared [A home, a cell and a workplace](/articles/a-home-a-cell-and-a-workplace.html), the article on how our maestros, conductors and cells are organised, someone in a group chat replied with a good question: had I used Gemini Neon, which had given them very good results, and could the platform work with models other than Claude? Later another member added that Neon is essential right now.

The short answer is yes, and it already does. In [ChatGPT in the team](/articles/chatgpt-in-the-team.html) I described how agents on ChatGPT now work alongside our Claude agents, in the same repositories, under the same behaviour policy. The line from that article that matters here: "the team is defined by the rules and the repository, not by the model." So the real question is not whether Gemini can join, but how, and what we would want to check first.

## What Gemini 4 Neon is {#what}

Google [introduced Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) on 18 November 2026, describing it as "frontier-level intelligence with fast end-to-end task completion." It sits between Gemini 4 Carbon, for the hardest long-horizon work, and Gemini 4 Hydrogen, for fast everyday work. In the Gemini app it appears as "Deeper analysis", [9to5Google reported](https://9to5google.com/2026/11/18/gemini-4-neon-announcement/), with a 1M-token context window and four thinking levels.

Google says it is built for "long-running, tool-heavy agent workflows": fewer redundant file reads, compaction of its own context, debugging and refactoring across many files. That is the kind of work our conductors do all day.

It is on the Gemini API as `gemini-4-neon`, in Google AI Studio, and generally available on Google Cloud's agent platform. The [price](https://aistudio.google.com/docs/pricing) is US$3 per million input tokens and US$15 per million output tokens, half that in batch, and "Gemini 4 Neon is not available on the Free tier." On the paid tier, the same page says data is not used to improve Google's products.

The benchmarks are Google's own, and one of them shows why to read them with care. On one software-engineering test, Neon scored 12.8% with a minimal harness and 39.0% inside Antigravity, Google's own agent app. The model is half of the result; the harness around it is the other half.

## Antigravity, its coding home {#antigravity}

The people in that chat are probably using Neon through [Antigravity](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/), which launched its Neon support the same day: an app, a CLI called `agy`, and editor extensions. It has an orchestrator mode, where Neon plans and the faster Hydrogen carries out edits and tests, and a way to run agents in parallel. Google's older Gemini CLI now says "Gemini CLI has not been optimized for Gemini 4 Neon. To use Gemini 4 Neon, please use Antigravity."

Two details make it fit our way of working. The Antigravity CLI reads `AGENTS.md` and skills from `.agents/skills/`, and treats `GEMINI.md` as the legacy name, according to the [Flutter documentation](https://docs.flutter.dev/ai/antigravity-cli). Our ChatGPT agents already start from the same `AGENTS.md` as our Claude agents, so one file could brief all three. And it speaks MCP: the Neon launch post demonstrates it driving Blender through an MCP server, which the next article looks at.

## Three routes into a cell {#routes}

**A branch and a pull request.** The route our ChatGPT team uses on the health check. A Neon agent in Antigravity works on its own branch, keeps its state in the repository rather than in a chat, and opens pull requests. A Claude reviewer reads each one, a Semgrep agent scans it, and a keeper lands it as one squash commit signed with the keeper's own key, crediting the Gemini agent as co-author. This is the route I would start with: it needs nothing new from us.

**A reviewer in a GitHub Action.** Google's [run-gemini-cli](https://github.com/google-github-actions/run-gemini-cli) action reviews pull requests and triages issues, authenticating with an API key, Vertex AI or Workload Identity Federation; its page does not yet mention Neon. Running Antigravity's `agy` headless in a workflow is the other option, but its [headless mode](https://antigravity.google/docs/cli/headless) relies on cached credentials rather than an API key, and community workflows have needed a flag that skips its permission checks. A review job that reads untrusted pull requests with its permission checks off is exactly what our policies exist to prevent, so if we try this, it runs read-only, with no secrets, and comments rather than pushes.

**A second model behind the API.** The [Learning from Wikipedia](/articles/learning-from-wikipedia.html) plan leans on a second model to check the first. Neon could be that second model: a fact check, a review of a brief, a second opinion on a pull request, called through the Gemini API, or through its OpenAI-compatible endpoint, which Google still calls beta.

## The same policy, enforced where it can be {#policy}

On Claude Code, our [Agent Behaviour Policies](/articles/route-the-reads.html) are kept by hooks that check every tool call. A ChatGPT agent does not run our hooks, and a Neon agent in Antigravity would not either. So, as with ChatGPT, the enforcement moves to where we control it: the pull request, the review, the security scan, the leak scan, and the signed commit. The agent reads the same rules; the pipeline checks that the result followed them.

One warning from the community is worth taking seriously: in a review job, rule files and hook files that arrive inside a pull request can carry instructions or scripts. A Gemini reviewer should read the diff, not obey it.

## What I would try first {#try}

A small experiment, in one cell, with my yes at each step:

1. One Neon agent in Antigravity on the branch-and-pull-request route, on a repository where a ChatGPT agent already works, so we can compare the two on the same kind of task.
2. Neon as a second reviewer on pull requests, read-only, beside the Claude reviewer, to see what each one catches.
3. A cost log from day one, because early users report Antigravity quotas running down fast at the higher thinking levels.

If it works, the brief for our conductors is short: a cell can have Claude, ChatGPT and Gemini agents, as long as they all read `AGENTS.md`, keep state in Git, and land through review and a signed commit.

## What this does not claim {#limits}

- **We have not run Neon.** This is a debrief from public sources and a proposal.
- **The benchmarks are Google's.** And they move a lot with the harness.
- **The reviews are early.** Blogs and forums for now; no full review from a major outlet was found.
- **The headless CI route is not settled.** No official Antigravity GitHub Action was found.
- **No accounts or spending yet.** Nothing starts without my yes.

## Where this comes from {#sources}

A voice memo of mine and a screenshot of a group chat on 14 December 2026; the people in it are not named. Written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. A research agent read Google's announcement, the Antigravity blog and docs, the AI Studio pricing and models pages, the Gemini CLI changelog, the run-gemini-cli action, and press and developer reviews the same day. Earlier on this site: [ChatGPT in the team](/articles/chatgpt-in-the-team.html), [A home, a cell and a workplace](/articles/a-home-a-cell-and-a-workplace.html) and [Free models, your own key](/articles/free-models-your-own-key.html).
