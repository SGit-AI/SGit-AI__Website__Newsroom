# Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repositories the way ChatGPT already does, through branches, pull requests and the same behaviour policy, sgit.ai

> After I shared the article on homes, cells and workplaces, someone in a group chat asked whether I had used Gemini Neon, which they said gave them very good results, and whether our platform could work with models other than Claude; another member said Neon is essential right now. The short answer is yes: our agent teams are defined by the rules and the repository, not the model, and ChatGPT agents already work in them through branches and pull requests. Gemini 4 Neon is Google's new mid-tier frontier model, released on 18 November 2026, with a 1M-token context, built for long, tool-heavy agent work, at US$3 and US$15 per million input and output tokens and with no free API tier. Its main coding home is Antigravity, Google's agent app and CLI, which reads the same AGENTS.md file our agents read. There are three ways a Neon agent could join a cell: an Antigravity session that works on a branch and opens pull requests, reviewed by our Claude agents and landed as one signed commit; Neon as a reviewer in a GitHub Action, with care, because the headless CLI wants to skip its own permission checks; and Neon as a second model behind the API, for checking facts and reviews. The benchmarks are Google's and depend heavily on the harness. This is a debrief and a proposal: we have not run Neon yet.

*Source: <https://newsroom.sgit.ai/articles/gemini-neon-in-the-team.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repositories the way ChatGPT already does, through branches, pull requests and the same behaviour policy

# Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repositories the way ChatGPT already does, through branches, pull requests and the same behaviour policy

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-14 · [article v1.0.0](versions/gemini-neon-in-the-team.md) · [newsroom v0.14.331](https://newsroom.sgit.ai/admin/versions.html) · geminiantigravitymodelsagentsgithubmulti-modelagile-cellsdebriefproposalarticle

***Abstract:** After I shared the article on homes, cells and workplaces, someone in a group chat asked whether I had used Gemini Neon, which they said gave them very good results, and whether our platform could work with models other than Claude; another member said Neon is essential right now. The short answer is yes: our agent teams are defined by the rules and the repository, not the model, and ChatGPT agents already work in them through branches and pull requests. Gemini 4 Neon is Google's new mid-tier frontier model, released on 18 November 2026, with a 1M-token context, built for long, tool-heavy agent work, at US$3 and US$15 per million input and output tokens and with no free API tier. Its main coding home is Antigravity, Google's agent app and CLI, which reads the same AGENTS.md file our agents read. There are three ways a Neon agent could join a cell: an Antigravity session that works on a branch and opens pull requests, reviewed by our Claude agents and landed as one signed commit; Neon as a reviewer in a GitHub Action, with care, because the headless CLI wants to skip its own permission checks; and Neon as a second model behind the API, for checking facts and reviews. The benchmarks are Google's and depend heavily on the harness. This is a debrief and a proposal: we have not run Neon yet.*

Three ways a Gemini Neon agent could join a cell, and the same checks every route passes through.

## In short

- **The question.** Could our platform work with models other than Claude? Yes, it already does.
- **The team is the rules and the repository.** ChatGPT agents already work through branches and pull requests.
- **Gemini 4 Neon is Google's new mid-tier model.** Released 18 November 2026, 1M tokens of context, built for agent work.
- **Its coding home is Antigravity.** An agent app and CLI that reads the same AGENTS.md our agents read.
- **Three routes in.** A branch and pull request, a reviewer in a GitHub Action, or a second model behind the API.
- **Same checks on every route.** Claude review, a security scan, the leak scan and one signed commit.
- **Paid only, for now.** US$3 and US$15 per million tokens; no free API tier.
- **A debrief and a proposal.** We have not run Neon; the benchmarks are Google's.

## The question

When I shared [A home, a cell and a workplace](a-home-a-cell-and-a-workplace.md), the article on how our maestros, conductors and cells are organised, someone in a group chat replied with a good question: had I used Gemini Neon, which had given them very good results, and could the platform work with models other than Claude? Later another member added that Neon is essential right now.

The short answer is yes, and it already does. In [ChatGPT in the team](chatgpt-in-the-team.md) I described how agents on ChatGPT now work alongside our Claude agents, in the same repositories, under the same behaviour policy. The line from that article that matters here: "the team is defined by the rules and the repository, not by the model." So the real question is not whether Gemini can join, but how, and what we would want to check first.

## What Gemini 4 Neon is

Google [introduced Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) on 18 November 2026, describing it as "frontier-level intelligence with fast end-to-end task completion." It sits between Gemini 4 Carbon, for the hardest long-horizon work, and Gemini 4 Hydrogen, for fast everyday work. In the Gemini app it appears as "Deeper analysis", [9to5Google reported](https://9to5google.com/2026/11/18/gemini-4-neon-announcement/), with a 1M-token context window and four thinking levels.

Google says it is built for "long-running, tool-heavy agent workflows": fewer redundant file reads, compaction of its own context, debugging and refactoring across many files. That is the kind of work our conductors do all day.

It is on the Gemini API as `gemini-4-neon`, in Google AI Studio, and generally available on Google Cloud's agent platform. The [price](https://aistudio.google.com/docs/pricing) is US$3 per million input tokens and US$15 per million output tokens, half that in batch, and "Gemini 4 Neon is not available on the Free tier." On the paid tier, the same page says data is not used to improve Google's products.

The benchmarks are Google's own, and one of them shows why to read them with care. On one software-engineering test, Neon scored 12.8% with a minimal harness and 39.0% inside Antigravity, Google's own agent app. The model is half of the result; the harness around it is the other half.

## Antigravity, its coding home

The people in that chat are probably using Neon through [Antigravity](https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/), which launched its Neon support the same day: an app, a CLI called `agy`, and editor extensions. It has an orchestrator mode, where Neon plans and the faster Hydrogen carries out edits and tests, and a way to run agents in parallel. Google's older Gemini CLI now says "Gemini CLI has not been optimized for Gemini 4 Neon. To use Gemini 4 Neon, please use Antigravity."

Two details make it fit our way of working. The Antigravity CLI reads `AGENTS.md` and skills from `.agents/skills/`, and treats `GEMINI.md` as the legacy name, according to the [Flutter documentation](https://docs.flutter.dev/ai/antigravity-cli). Our ChatGPT agents already start from the same `AGENTS.md` as our Claude agents, so one file could brief all three. And it speaks MCP: the Neon launch post demonstrates it driving Blender through an MCP server, which the next article looks at.

## Three routes into a cell

**A branch and a pull request.** The route our ChatGPT team uses on the health check. A Neon agent in Antigravity works on its own branch, keeps its state in the repository rather than in a chat, and opens pull requests. A Claude reviewer reads each one, a Semgrep agent scans it, and a keeper lands it as one squash commit signed with the keeper's own key, crediting the Gemini agent as co-author. This is the route I would start with: it needs nothing new from us.

**A reviewer in a GitHub Action.** Google's [run-gemini-cli](https://github.com/google-github-actions/run-gemini-cli) action reviews pull requests and triages issues, authenticating with an API key, Vertex AI or Workload Identity Federation; its page does not yet mention Neon. Running Antigravity's `agy` headless in a workflow is the other option, but its [headless mode](https://antigravity.google/docs/cli/headless) relies on cached credentials rather than an API key, and community workflows have needed a flag that skips its permission checks. A review job that reads untrusted pull requests with its permission checks off is exactly what our policies exist to prevent, so if we try this, it runs read-only, with no secrets, and comments rather than pushes.

**A second model behind the API.** The [Learning from Wikipedia](learning-from-wikipedia.md) plan leans on a second model to check the first. Neon could be that second model: a fact check, a review of a brief, a second opinion on a pull request, called through the Gemini API, or through its OpenAI-compatible endpoint, which Google still calls beta.

## The same policy, enforced where it can be

On Claude Code, our [Agent Behaviour Policies](route-the-reads.md) are kept by hooks that check every tool call. A ChatGPT agent does not run our hooks, and a Neon agent in Antigravity would not either. So, as with ChatGPT, the enforcement moves to where we control it: the pull request, the review, the security scan, the leak scan, and the signed commit. The agent reads the same rules; the pipeline checks that the result followed them.

One warning from the community is worth taking seriously: in a review job, rule files and hook files that arrive inside a pull request can carry instructions or scripts. A Gemini reviewer should read the diff, not obey it.

## What I would try first

A small experiment, in one cell, with my yes at each step:

1. One Neon agent in Antigravity on the branch-and-pull-request route, on a repository where a ChatGPT agent already works, so we can compare the two on the same kind of task.
2. Neon as a second reviewer on pull requests, read-only, beside the Claude reviewer, to see what each one catches.
3. A cost log from day one, because early users report Antigravity quotas running down fast at the higher thinking levels.

If it works, the brief for our conductors is short: a cell can have Claude, ChatGPT and Gemini agents, as long as they all read `AGENTS.md`, keep state in Git, and land through review and a signed commit.

## What this does not claim

- **We have not run Neon.** This is a debrief from public sources and a proposal.
- **The benchmarks are Google's.** And they move a lot with the harness.
- **The reviews are early.** Blogs and forums for now; no full review from a major outlet was found.
- **The headless CI route is not settled.** No official Antigravity GitHub Action was found.
- **No accounts or spending yet.** Nothing starts without my yes.

## Where this comes from

A voice memo of mine and a screenshot of a group chat on 14 December 2026; the people in it are not named. Written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. A research agent read Google's announcement, the Antigravity blog and docs, the AI Studio pricing and models pages, the Gemini CLI changelog, the run-gemini-cli action, and press and developer reviews the same day. Earlier on this site: [ChatGPT in the team](chatgpt-in-the-team.md), [A home, a cell and a workplace](a-home-a-cell-and-a-workplace.md) and [Free models, your own key](free-models-your-own-key.md).

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#gemini-neon-in-the-team)

### Builds on

- [A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent](a-home-a-cell-and-a-workplace.md) A brief for our maestros and conductors: they now compact instead of recycling, every agent has a home, a cell and a workplace, and three ways to use a role.
- [ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies](chatgpt-in-the-team.md) ChatGPT in the team: agents on ChatGPT work with our Claude agents through projects, pull requests and the same behaviour policy.
- [Learning from Wikipedia, with DeepSeek, a plan: a sovereign website built around a tool made of many small tools, a site for each topic from atoms to dinosaurs to maths, every one its own repository, made from Wikipedia with DeepSeek doing the reading, an agent team that verifies, checks quality and reviews for the right age under behaviour policies, a person approving every publish, and the natural next step for sovereign websites, into education](learning-from-wikipedia.md) A plan for learning sites made from Wikipedia with DeepSeek: many small tools, a site per topic, reviewed by an agent team.
- [Route the reads, keep the reasoning: a reply to Khadija Akhtar on Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh to keep agents in policy and their bills down](route-the-reads.md) A reply on Spotify's shunt plugin: hooks made its routing stick, ours enforce behaviour policies, CI gates check after, and refreshing sessions cuts re-reads.
- [Free models, your own key: what a reader can use from the browser in October 2026, and what they cannot](free-models-your-own-key.md) Which free model APIs a reader can call from a web page with their own key, October 2026: four pass both tests, NVIDIA fails both, and 2026 took a lot away.

### Continued by

- [Gemini on a Workspace account: a map of the ways a team on Google Workspace Business Starter can use Gemini 4 Neon and Antigravity in the cloud, with seats, agent accounts and repositories, what is true in my assumptions, what is not, and where I would start](gemini-on-a-workspace-account.md) Our accounts are on Workspace Business Starter. Google's agent seats live elsewhere. Six cloud routes to Neon, the dead ends, and where I would start.
- [Blender without a GPU: a debrief on what Blender is, how it works inside, what it can do that WebGL cannot, why it is not Unreal, and a test render in our own cloud container, with no GPU, in 45 seconds](blender-without-a-gpu.md) ChatGPT proposed Blender. What it is, how it works, why it is not Unreal, and a path-traced frame in our container in 45 seconds, no GPU.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 663 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=663)

**Posting this article on LinkedIn?** The cover is [gemini-neon-in-the-team.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/gemini-neon-in-the-team.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (136 of 150 characters): Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repos the way ChatGPT does

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/gemini-neon-in-the-team.html)*
