# ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies, sgit.ai

> In the last few days ChatGPT became a full member of our agent teams. On Knee VR, an agent in a ChatGPT project built the release that went live, delivered as a patch that a Claude agent checked, tested and committed. On the health check, a ChatGPT team works from GitHub branches and pull requests, and each pull request is reviewed and scanned by Claude agents before it lands. The trick was working with the limits of each platform rather than against them: ChatGPT could not sign commits, so a keeper lands each pull request as one signed commit that credits the ChatGPT agent. Both platforms read the same rulebook, the same behaviour policy, and keep their state in the repository rather than in a chat's memory.

*Source: <https://newsroom.sgit.ai/articles/chatgpt-in-the-team.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies

# ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-13 · [article v1.0.0](versions/chatgpt-in-the-team.md) · [newsroom v0.14.313](https://newsroom.sgit.ai/admin/versions.html) · agentschatgptclaudegithubbehaviour-policiesagile-cellsarticle

***Abstract:** In the last few days ChatGPT became a full member of our agent teams. On Knee VR, an agent in a ChatGPT project built the release that went live, delivered as a patch that a Claude agent checked, tested and committed. On the health check, a ChatGPT team works from GitHub branches and pull requests, and each pull request is reviewed and scanned by Claude agents before it lands. The trick was working with the limits of each platform rather than against them: ChatGPT could not sign commits, so a keeper lands each pull request as one signed commit that credits the ChatGPT agent. Both platforms read the same rulebook, the same behaviour policy, and keep their state in the repository rather than in a chat's memory.*

ChatGPT agents work on branches; Claude agents review, scan and land each change as one signed commit.

## In short

- **ChatGPT is now in the team,** working alongside our Claude agents.
- **Knee VR:** a ChatGPT agent built the release that went live, as a patch.
- **Health check:** a ChatGPT team works from GitHub branches and pull requests.
- **The limit we worked around:** ChatGPT could not sign commits, so a keeper lands each change signed.
- **One rulebook:** the same behaviour policy and the same state in the repository, for both.

## Two routes in

There are two ways a ChatGPT agent's work reaches a repository today.

On [Knee VR](knee-vr-in-a-day.md), the route was a patch. An agent in a ChatGPT project built the MRI walkthrough and the 3D work, and I uploaded the result as a zip. The Claude conductor ran the checks and three Playwright tests, then committed it unchanged, credited to ChatGPT. That commit is the release that went live, about 24 hours after my request.

On the [health check](digital-me-free-and-open.md), the route is GitHub. The ChatGPT team works from branches and opens pull requests. The Claude conductor checks for them hourly; a Claude reviewer reads each one and a Semgrep agent scans it. The template's history shows ten pull requests landed this way.

## Working with the limits

ChatGPT could not sign commits, and every commit on our `dev` branches must be signed. Rather than give up the rule or the platform, we changed where the signature happens. Commits on ChatGPT's branches may be unsigned. When a pull request is accepted, a keeper lands it as one squash commit, signed with the keeper's own key, with trailers that name the pull request and credit the ChatGPT agent as co-author.

So the history stays signed, and the credit stays with the agent that did the work. Keepers can also push fixes onto a pull request branch, and ChatGPT picks them up from there.

This is the pattern I like: use each platform for what it is good at, and put the glue where the limit is.

## Projects and memory

Each ChatGPT agent starts in a ChatGPT project, with a start prompt that points to the same `AGENTS.md` the Claude agents read. That file says one thing about memory that matters: keep state in the repository, not in ChatGPT's memory feature. The repository is the shared memory; a chat's memory is private to one agent and invisible to the rest of the team.

## One behaviour policy

All three health repositories carry the same agent behaviour policy, a JSON file that lists what an agent may change, what needs the owner's yes, and what it must never do: push to `main`, read keys or tokens, name a private person without consent, invent a fact, a price or a customer, or add a server, cookies or tracking. Anything not listed is not allowed. Today those agent rules are written down and followed, and only the pipeline checks are enforced automatically.

The rules are the same for a Claude agent and a ChatGPT agent. That is the point: the team is defined by the rules and the repository, not by the model.

## What this does not claim

- **ChatGPT's commits still pass through a person or a keeper;** it does not push to `dev` itself.
- **The behaviour policy's agent rules are not yet checked automatically.**
- **The services named here are beta.**

## Where this comes from

The repositories [SovereignWebsite/AgileCell__Education__Knee-VR](https://github.com/SovereignWebsite/AgileCell__Education__Knee-VR) (`docs/AGENTS.md`, `docs/workflows.md`, commit 09b622b), [SovereignWebsite/AgileCell__Product__Health-Check](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check) (`docs/charter.md`, `now.md`) and [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check) (git log, `site/policy/abp.json`), read on 13 December 2026.

## Threads

Agents & policy[This article as a graph →](graphs.md#chatgpt-in-the-team)

### Builds on

- [Knee VR: a website that teaches the knee in 3D and VR, from my request to a published release in about 24 hours, built by agents on Claude and ChatGPT, with a walkthrough of my own MRI](knee-vr-in-a-day.md) Knee VR: a site that teaches the knee in 3D and VR, live about 24 hours after I asked, with a walkthrough of my own MRI.
- [Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market](digital-me-free-and-open.md) Digital Me: a free, open source personal health record in your own Google account, built in two days, the first thing we take to market.

### Continued by

- [Digital Me in 3D: two days after the first article, the health check template has a rotating body you tap to rate from 0 to 10, every rating saved as its own encrypted entry in your Drive, and an Agile Cell of Claude and ChatGPT agents that took it from 58 versions to 205](digital-me-in-3d.md) Two days after the first article, Digital Me has a body you turn and tap to rate 0 to 10, each rating an encrypted entry in your own Drive.
- [Gemini on a Workspace account: a map of the ways a team on Google Workspace Business Starter can use Gemini 4 Neon and Antigravity in the cloud, with seats, agent accounts and repositories, what is true in my assumptions, what is not, and where I would start](gemini-on-a-workspace-account.md) Our accounts are on Workspace Business Starter. Google's agent seats live elsewhere. Six cloud routes to Neon, the dead ends, and where I would start.
- [A film brief for Blender: after ChatGPT made a one-minute Mars comedy in Blender, a brief for a game-style world that explains how our agents join, get their licences, follow their behaviour policies and talk to each other](a-film-brief-for-blender.md) ChatGPT made a one-minute Mars comedy in Blender. Here is a brief for a game world that shows how our agents join, get licensed and work.
- [ChatGPT sessions sharing one vault: how PrompTugal's ChatGPT team now hands work across sessions with SGit, with inboxes, manifests and receipts, what already exists elsewhere, and a proposal to make it a skill any agent can load](chatgpt-sessions-sharing-one-vault.md) Four ChatGPT sessions now hand work to each other through one encrypted SGit vault, with receipts. What exists elsewhere, and a skill to package it.
- [Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repositories the way ChatGPT already does, through branches, pull requests and the same behaviour policy](gemini-neon-in-the-team.md) Could our agent teams use models other than Claude? They already do. A debrief on Gemini 4 Neon and three ways it could join a cell.
- [The studio for creatives: what the knee and the health check show about being the technical engine, the place an expert comes to when they want an agent team to build their idea, with the health check as the first example](the-studio-for-creatives.md) The studio for creatives: the knee and the health check are the first worked example of experts bringing ideas to our agent teams.
- [Outreach for the health cell: our commercial and outreach plan with OmKneeHealth, who we talk to, in what order, what we measure, and the rule that people send the messages, not agents](outreach-for-the-health-cell.md) Outreach for the health cell: five audiences, what we offer and ask each, five measures, and a person sends every message.
- [Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend](omkneehealth-go-to-market.md) Our go-to-market with OmKneeHealth: a free Digital Me, My Knee Score, blood tests, a knee club and a 25% and 75% split, on open source.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 635 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=635)

**Posting this article on LinkedIn?** The cover is [chatgpt-in-the-team.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/chatgpt-in-the-team.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (120 of 150 characters): ChatGPT in the team: agents on ChatGPT and Claude work together through projects, pull requests and one behaviour policy

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/chatgpt-in-the-team.html)*
