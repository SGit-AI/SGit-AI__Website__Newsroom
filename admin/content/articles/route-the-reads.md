---
title: Route the reads, keep the reasoning: a reply to Khadija Akhtar on Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh to keep agents in policy and their bills down
date: 2026-12-05
author: Dinis Cruz
author_url: about/index.html
summary: Khadija Akhtar shared Spotify's open-source shunt plugin for Claude Code: two hooks that stop Claude reading large files and send the read to a cheaper model instead, with scripts and skills behind them. I read the code and the engineering post behind it. It is good work, and the lesson that matters is in one line of the post: the routing rules in CLAUDE.md "were advisory, not enforced". That is what we found too, and why our Agent Behaviour Policies are kept by hooks: on PrompTugal.news one 457-line hook checks every tool call against 77 roles' policies, denies writes outside an agent's grant, refuses pushes to main and protects the hooks themselves. The 90% is real, but it is the mean saving in Claude's tokens on large file reads across Spotify's tests, not a bill. Hooks are one layer of several: after the action, a leak scan and a gate at every commit, the same checks again in CI before anything deploys, and a kernel-level harness below the agent. And on cost, the lever we measured is refreshing sessions: one hand-over cut the context re-read on every turn by 86%. Routing reads and refreshing sessions stack. Here is what shunt does, what we do, and what we will take from it.
version: v0.14.255
license: https://creativecommons.org/licenses/by/4.0/
tags: hooks, claude-code, tokens, cost, behaviour-policies, ci, reply, article
status: published
---

!shot sp-layers.webp | images/ | Where the rules are kept: from the prompt, a hope, to hooks, the commit, CI and the kernel. | figure

## In short {#in-short}

- **Shunt is two hooks, two scripts and two skills:** large reads go to a cheaper model; Claude gets the answer.
- **The lesson:** rules in CLAUDE.md "were advisory, not enforced". A hook is what made the routing stick.
- **The 90%** is the mean saving on large file reads in Spotify's tests, not the whole bill.
- **We use hooks to enforce behaviour policies:** one hook, every tool call, 77 roles.
- **Hooks are one layer:** a leak scan and a gate at the commit, the same checks in CI, a harness below the agent.
- **On cost, refresh sessions:** one hand-over cut the context re-read on every turn by 86%.
- **What we will take:** evals for every hook, scripts with named arguments, and a size gate on reads.

## What she shared {#post}

!shot sp-post.webp | images/ | Khadija Akhtar's post on Spotify's plugin: route repetitive work to a cheaper model, keep Claude for the hard parts. | medium | screenshot

Khadija Akhtar, who helps founders adopt AI tools, wrote on LinkedIn: "Spotify cut its Claude Code token bill by 90%. And just open-sourced how they did it." Her breakdown: delegate the repetitive work, reading files, writing boilerplate and tests, updating docs, to Gemini 2.5 Flash; keep Claude for debugging, architecture, complex edits and deeper reasoning, because "their cheaper model actually missed a thread-safety bug that Claude caught"; and enforce the routing with a plugin, because "simply telling Claude to delegate tasks didn't work."

!shot sp-comments.webp | images/ | My comment on hooks enforcing behaviour policies, and her reply. | medium | screenshot

I replied that hooks are what I use to enforce my Agent Behaviour Policies, and she answered: "That's a great use of hooks. Enforcing consistent agent behaviour makes these workflows even more useful." Her views are her own. This is the longer answer.

## What shunt does {#shunt}

!shot sp-repo.webp | images/ | spotify/portal-ai-plugins: the shunt plugin's hooks, scripts, skills and evals, Apache 2.0. | medium | screenshot

The plugin is [shunt](https://github.com/spotify/portal-ai-plugins/tree/main/plugins/shunt), in Spotify's portal-ai-plugins repository, under Apache 2.0. Its README describes "three layers, from hard gate to soft suggestion":

- **Hooks.** Two PreToolUse hooks. `check-file-size` fires on every Read and blocks a full read of any file over 350 lines (configurable), telling Claude to use the bulk-reader skill, or to re-read only the section it needs. Targeted reads, small files and missing files pass. `check-bash-read` catches `cat`, `head`, `tail`, `less` and `more` on large files, so Claude cannot read around the first hook.
- **Scripts.** `bulk-read` sends a question and the files to a worker model and returns its answer; `code-write` writes boilerplate straight to disk from a spec and a required reference file. "Claude never assembles bash pipelines from prose. It calls a script with named arguments."
- **Skills.** They tell Claude when and how to call the scripts.

The worker is an AiKA mode in Spotify's Portal, reached through the Portal CLI. The [engineering post](https://engineering.atspotify.com/2026/9/portal-by-spotify-cut-my-claude-code-token-usage-by-90/), by Dimitri Mazmanov, principal product manager, on 3 September 2026, uses Gemini 2.5 Flash in its examples, and says any model configured in Portal will do.

It also knows what not to delegate: debugging, editing, small files and architecture. The post is honest about why: "You can't delegate reasoning. The worker model found surface-level patterns but missed a subtle thread-safety bug in my testing."

And it has tests: 51 of them, 17 for each hook and 17 for the transport, which run without any access to Portal.

## What the 90% measures {#numbers}

The headline needs one correction. The README's benchmark, against a 162,000-line Java monorepo, measured the tokens Claude consumes with and without shunt:

| Scenario | Without | With | Saving |
|---|---|---|---|
| One file of 4,014 lines | 33,684 | 5,737 | 82% |
| A source and test pair, 7,408 lines | 75,990 | 4,148 | 94% |
| Several files across services, 1,281 lines | 16,221 | 821 | 94% |

"Mean bulk-read savings: 90%." That is the saving in Claude's own tokens on large reads, in those tests; the worker model's tokens are not counted, and the post itself talks about "my" usage, one product manager's, not a company bill. It is still a large saving on the kind of read that fills a context fast. It is just not "Spotify cut its bill by 90%".

## Advisory, not enforced {#advisory}

The line in the post I would underline is this one: "The first version of this was a block of routing rules in CLAUDE.md. It sort of worked ... But it had problems. The rules were advisory, not enforced. Claude could ignore them."

We came to the same place from security. I call rules in a prompt hope-based security. When I [took this site's own policy apart](/articles/are-hooks-the-sweet-spot.html), only one of its eleven rules was kept by something other than the agent. Trying them one by one as hooks, four moved fully, two mostly, three partly and two not at all. Hooks are the first layer that does not depend on the model, and the last that still sees the action in the agent's own terms. In October [every major coding agent had one](/articles/agent-hooks-october-2026.html): a hook before a tool call that can block it.

## How we use hooks {#ours}

On PrompTugal.news, every agent role has an Agent Behaviour Policy in one file, `board/abp/policies.json`, which held 77 roles by 23 November. One hook, `abp.mjs`, 457 lines, keeps it. It runs when a session starts, on every prompt, before every tool call, and before a compaction. Before a tool call it checks the action against the agent's grant and denies, with the rule and a reason:

- a write outside the agent's grant, or to a file another role owns;
- a new CI workflow, which only I add, in my own session;
- a push to main, a force-push, a branch deletion or a push to any other repository;
- an empty commit, a commit under another agent's name, or anything that rewrites history;
- any write to the hooks or settings, "which switch the policy off".

Every decision is logged, and when a session starts or compacts, the hook prints the agent's policy back into its context, so the rules survive the summary.

Shunt's hooks steer: they send a read somewhere cheaper. Ours guard: they stop an action that is outside the mandate. The mechanism is the same, a few lines that run before the tool and answer allow or deny, which is why I think [hooks should be treated like kernel code](/articles/hooks-are-kernel-code.html): small, reviewed and tested, because they run on every action with the agent's permissions.

One honest gap: our hooks are registered with a timeout and `|| true`, so if the script itself crashes, the action goes through. That fails open. Our own advice is to install hooks where the agent cannot edit them and set them to fail closed; that is the next change.

## After the action {#after}

A hook sits on the agent's own machine. So the checks we rely on run after it as well, somewhere the agent cannot skip:

- **At the commit.** On this newsroom, a leak scan runs before every commit, and a gate commits only after the full build and tests pass. We took [57 checks apart](/articles/behaviour-policies-from-the-checks.html) into the eight behaviours they protect, from never publishing a secret to every claim being traceable.
- **In CI.** The deploy runs the checks again, out of the agent's session. [Where a check runs is part of the policy](/articles/where-a-check-runs.html): 19 of our 57 stop a deploy in CI today, and moving everything that can run on the repository into CI would make it 49.
- **In the estate.** Every Sovereign Website repository, seeded by our infrastructure-as-code, ships `tools/check.sh`: "Run every check the deploy runs ... here, before you push", build, link previews, quality, HTML validity and accessibility, the same checks the deploy then enforces. And a signers workflow checks who signed each new commit, a published agent key or a person's verified commit; where the deploy runs the same check first, a refused commit is not deployed.
- **In the pipeline itself.** We wrote [behaviour policies for CI](/articles/ci-behaviour-policies.html) when we found our site factory's token could do far more than make one site.
- **Below the agent.** [SHarness](/articles/introducing-sharness.html) enforces a policy for every process an agent starts in the Linux kernel, which a tricked agent cannot widen.

## On cost {#cost}

!shot sp-tokens.webp | images/ | Route the reads: 90% on large reads in Spotify's tests. Refresh the session: 86% less to re-read. | figure

Shunt attacks one cost: what a session reads. The bigger cost we measured is what a session re-reads. A long session re-reads its whole context on every turn: one of our agents wrote about three quarters of a million tokens in a seven-hour session and re-read ninety-five million to do it. Our accountant measured another long session spending [99.4% of its tokens re-reading itself](/articles/compaction-we-control.html).

So our sessions [refresh](/articles/a-film-about-refreshing-a-session.html). Before a session gets long, it writes three short files into its repository, a role, a now and a restart, and a fresh session starts from them with a new key. In one measured hand-over the context fell from 859,600 tokens to 118,600, 86% less to re-read on every later turn. Our rule since 11 November is to hand over at about 300,000 tokens; Claude Code moved its own auto-compact default to about 400,000 on 1 December.

The other levers are in [spend fewer tokens](/articles/spend-fewer-tokens.html): files as memory, caching what repeats (98.7% of the Storm Charles site's 3.84 billion tokens were cache reads), code instead of a model where you can, the right model for each step, which is shunt's idea, and counting it all: [a 132-line hook](/articles/the-tokens-hook.html) shows the session its own usage under every answer, because asked in a prompt, the model said, correctly, that it could not see the numbers. Routing the reads and refreshing the session stack: read less, and re-read less.

## Side by side {#compare}

| | Spotify's shunt | Ours |
|---|---|---|
| What the hooks do | Steer large reads to a cheaper model | Guard every tool call against the agent's policy |
| Hooks | Two, on Read and Bash | One, on start, prompt, every tool and compaction |
| Rules written in | Skills and the hook scripts | `policies.json`, 77 roles, one per agent |
| Tests | 51, runnable without the service | The release's checks, but not tests for the hook itself |
| After the action | Not in scope | Leak scan, commit gate, CI, the estate's check script |
| Cost lever | Route reads: a mean of 90% on large reads | Refresh sessions: 86% less to re-read, in one hand-over |
| Known gap | Code-writer is not enforced by a hook | Our hooks fail open if the script crashes |

## What we will take from it {#learn}

- **Evals for every hook.** Shunt ships 51 tests that run with nothing but the repository. Our policy hook has none of its own; it should.
- **Scripts with named arguments.** "Claude never assembles bash pipelines from prose." Fewer chances to get a command wrong, and a smaller surface for a policy to check.
- **A size gate on reads.** A read over a threshold is either a targeted read or a delegated one. Paired with refresh, it keeps sessions small for longer.
- **Say what is not delegated.** Shunt's list of what stays with Claude is a behaviour policy in all but name.

## What I would ask {#asks}

- **Khadija,** thank you for sharing it, and for the reply.
- **Spotify's team:** have you measured the worker's tokens next to Claude's, so the saving is a bill?
- **Anyone running hooks:** do yours fail open or closed? Check, and test them like code.

## What is not claimed {#limits}

- Spotify's figures are theirs, from their README and post; we have not run shunt.
- Our 86% is one measured hand-over, and the 99.4% one long session; other sessions differ.
- Our policy hook fails open today, and has no tests of its own.

## Where this comes from {#sources}

Khadija Akhtar's LinkedIn post and our exchange in its comments (screenshots from Dinis Cruz, 5 December 2026). Spotify's [portal-ai-plugins](https://github.com/spotify/portal-ai-plugins) repository, `plugins/shunt` (README, hooks, scripts, evals), at commit aa252eb, Apache 2.0, read 5 December 2026; Dimitri Mazmanov, [Portal by Spotify cut my Claude Code token usage by 90%](https://engineering.atspotify.com/2026/9/portal-by-spotify-cut-my-claude-code-token-usage-by-90/), Spotify Engineering, 3 September 2026. The PrompTugal.news repository [`PrompTugal/PrompTugal__News__Website__WebSumit-Edition`](https://github.com/PrompTugal/PrompTugal__News__Website__WebSumit-Edition): `.claude/settings.json`, `.claude/hooks/abp.mjs` and `board/abp/policies.json`; the Sovereign Website Maestro repository's `tools/check.sh` and workflows; all read 5 December 2026. [abp.sgit.ai](https://abp.sgit.ai/). Earlier on this site: [are hooks the sweet spot?](/articles/are-hooks-the-sweet-spot.html), [agent hooks, October 2026](/articles/agent-hooks-october-2026.html), [hooks are kernel code](/articles/hooks-are-kernel-code.html), [the tokens hook](/articles/the-tokens-hook.html), [behaviour policies from the checks](/articles/behaviour-policies-from-the-checks.html), [where a check runs](/articles/where-a-check-runs.html), [CI behaviour policies](/articles/ci-behaviour-policies.html), [introducing SHarness](/articles/introducing-sharness.html), [a film about refreshing a session](/articles/a-film-about-refreshing-a-session.html), [compaction we control](/articles/compaction-we-control.html), [spend fewer tokens](/articles/spend-fewer-tokens.html).
