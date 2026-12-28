---
title: ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies
date: 2026-12-13
author: Dinis Cruz
author_url: about/index.html
summary: In the last few days ChatGPT became a full member of our agent teams. On Knee VR, an agent in a ChatGPT project built the release that went live, delivered as a patch that a Claude agent checked, tested and committed. On the health check, a ChatGPT team works from GitHub branches and pull requests, and each pull request is reviewed and scanned by Claude agents before it lands. The trick was working with the limits of each platform rather than against them: ChatGPT could not sign commits, so a keeper lands each pull request as one signed commit that credits the ChatGPT agent. Both platforms read the same rulebook, the same behaviour policy, and keep their state in the repository rather than in a chat's memory.
version: v0.14.313
license: https://creativecommons.org/licenses/by/4.0/
tags: agents, chatgpt, claude, github, behaviour-policies, agile-cells, article
status: published
---

!shot chatgpt-flow.webp | images/ | ChatGPT agents work on branches; Claude agents review, scan and land each change as one signed commit. | concept

## In short {#in-short}

- **ChatGPT is now in the team,** working alongside our Claude agents.
- **Knee VR:** a ChatGPT agent built the release that went live, as a patch.
- **Health check:** a ChatGPT team works from GitHub branches and pull requests.
- **The limit we worked around:** ChatGPT could not sign commits, so a keeper lands each change signed.
- **One rulebook:** the same behaviour policy and the same state in the repository, for both.

## Two routes in {#routes}

There are two ways a ChatGPT agent's work reaches a repository today.

On [Knee VR](/articles/knee-vr-in-a-day.html), the route was a patch. An agent in a ChatGPT project built the MRI walkthrough and the 3D work, and I uploaded the result as a zip. The Claude conductor ran the checks and three Playwright tests, then committed it unchanged, credited to ChatGPT. That commit is the release that went live, about 24 hours after my request.

On the [health check](/articles/digital-me-free-and-open.html), the route is GitHub. The ChatGPT team works from branches and opens pull requests. The Claude conductor checks for them hourly; a Claude reviewer reads each one and a Semgrep agent scans it. The template's history shows ten pull requests landed this way.

## Working with the limits {#limits-platform}

ChatGPT could not sign commits, and every commit on our `dev` branches must be signed. Rather than give up the rule or the platform, we changed where the signature happens. Commits on ChatGPT's branches may be unsigned. When a pull request is accepted, a keeper lands it as one squash commit, signed with the keeper's own key, with trailers that name the pull request and credit the ChatGPT agent as co-author.

So the history stays signed, and the credit stays with the agent that did the work. Keepers can also push fixes onto a pull request branch, and ChatGPT picks them up from there.

This is the pattern I like: use each platform for what it is good at, and put the glue where the limit is.

## Projects and memory {#projects}

Each ChatGPT agent starts in a ChatGPT project, with a start prompt that points to the same `AGENTS.md` the Claude agents read. That file says one thing about memory that matters: keep state in the repository, not in ChatGPT's memory feature. The repository is the shared memory; a chat's memory is private to one agent and invisible to the rest of the team.

## One behaviour policy {#policy}

All three health repositories carry the same agent behaviour policy, a JSON file that lists what an agent may change, what needs the owner's yes, and what it must never do: push to `main`, read keys or tokens, name a private person without consent, invent a fact, a price or a customer, or add a server, cookies or tracking. Anything not listed is not allowed. Today those agent rules are written down and followed, and only the pipeline checks are enforced automatically.

The rules are the same for a Claude agent and a ChatGPT agent. That is the point: the team is defined by the rules and the repository, not by the model.

## What this does not claim {#limits}

- **ChatGPT's commits still pass through a person or a keeper;** it does not push to `dev` itself.
- **The behaviour policy's agent rules are not yet checked automatically.**
- **The services named here are beta.**

## Where this comes from {#sources}

The repositories [SovereignWebsite/AgileCell__Education__Knee-VR](https://github.com/SovereignWebsite/AgileCell__Education__Knee-VR) (`docs/AGENTS.md`, `docs/workflows.md`, commit 09b622b), [SovereignWebsite/AgileCell__Product__Health-Check](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check) (`docs/charter.md`, `now.md`) and [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check) (git log, `site/policy/abp.json`), read on 13 December 2026.
