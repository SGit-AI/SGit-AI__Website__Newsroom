# Route the reads, keep the reasoning: a reply to Khadija Akhtar on Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh to keep agents in policy and their bills down, sgit.ai

> Khadija Akhtar shared Spotify's open-source shunt plugin for Claude Code: two hooks that stop Claude reading large files and send the read to a cheaper model instead, with scripts and skills behind them. I read the code and the engineering post behind it. It is good work, and the lesson that matters is in one line of the post: the routing rules in CLAUDE.md "were advisory, not enforced". That is what we found too, and why our Agent Behaviour Policies are kept by hooks: on PrompTugal.news one 457-line hook checks every tool call against 77 roles' policies, denies writes outside an agent's grant, refuses pushes to main and protects the hooks themselves. The 90% is real, but it is the mean saving in Claude's tokens on large file reads across Spotify's tests, not a bill. Hooks are one layer of several: after the action, a leak scan and a gate at every commit, the same checks again in CI before anything deploys, and a kernel-level harness below the agent. And on cost, the lever we measured is refreshing sessions: one hand-over cut the context re-read on every turn by 86%. Routing reads and refreshing sessions stack. Here is what shunt does, what we do, and what we will take from it.

*Source: <https://newsroom.sgit.ai/articles/route-the-reads.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Route the reads, keep the reasoning: a reply to Khadija Akhtar on Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh to keep agents in policy and their bills down

# Route the reads, keep the reasoning: a reply to Khadija Akhtar on Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh to keep agents in policy and their bills down

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-05 · [article v1.1.0, 2 versions](versions/route-the-reads.md) · [newsroom v0.14.255](https://newsroom.sgit.ai/admin/versions.html) · hooksclaude-codetokenscostbehaviour-policiescireplyarticle

***Abstract:** Khadija Akhtar shared Spotify's open-source shunt plugin for Claude Code: two hooks that stop Claude reading large files and send the read to a cheaper model instead, with scripts and skills behind them. I read the code and the engineering post behind it. It is good work, and the lesson that matters is in one line of the post: the routing rules in CLAUDE.md "were advisory, not enforced". That is what we found too, and why our Agent Behaviour Policies are kept by hooks: on PrompTugal.news one 457-line hook checks every tool call against 77 roles' policies, denies writes outside an agent's grant, refuses pushes to main and protects the hooks themselves. The 90% is real, but it is the mean saving in Claude's tokens on large file reads across Spotify's tests, not a bill. Hooks are one layer of several: after the action, a leak scan and a gate at every commit, the same checks again in CI before anything deploys, and a kernel-level harness below the agent. And on cost, the lever we measured is refreshing sessions: one hand-over cut the context re-read on every turn by 86%. Routing reads and refreshing sessions stack. Here is what shunt does, what we do, and what we will take from it.*

Where the rules are kept: from the prompt, a hope, to hooks, the commit, CI and the kernel.

## In short

- **Shunt is two hooks, two scripts and two skills:** large reads go to a cheaper model; Claude gets the answer.
- **The lesson:** rules in CLAUDE.md "were advisory, not enforced". A hook is what made the routing stick.
- **The 90%** is the mean saving on large file reads in Spotify's tests, not the whole bill.
- **We use hooks to enforce behaviour policies:** one hook, every tool call, 77 roles.
- **Hooks are one layer:** a leak scan and a gate at the commit, the same checks in CI, a harness below the agent.
- **On cost, refresh sessions:** one hand-over cut the context re-read on every turn by 86%.
- **What we will take:** evals for every hook, scripts with named arguments, and a size gate on reads.

## What she shared

Khadija Akhtar's post on Spotify's plugin: route repetitive work to a cheaper model, keep Claude for the hard parts.

Khadija Akhtar, who helps founders adopt AI tools, wrote on LinkedIn: "Spotify cut its Claude Code token bill by 90%. And just open-sourced how they did it." Her breakdown: delegate the repetitive work, reading files, writing boilerplate and tests, updating docs, to Gemini 2.5 Flash; keep Claude for debugging, architecture, complex edits and deeper reasoning, because "their cheaper model actually missed a thread-safety bug that Claude caught"; and enforce the routing with a plugin, because "simply telling Claude to delegate tasks didn't work."

My comment on hooks enforcing behaviour policies, and her reply.

I replied that hooks are what I use to enforce my Agent Behaviour Policies, and she answered: "That's a great use of hooks. Enforcing consistent agent behaviour makes these workflows even more useful." Her views are her own. This is the longer answer.

## What shunt does

spotify/portal-ai-plugins: the shunt plugin's hooks, scripts, skills and evals, Apache 2.0.

The plugin is [shunt](https://github.com/spotify/portal-ai-plugins/tree/main/plugins/shunt), in Spotify's portal-ai-plugins repository, under Apache 2.0. Its README describes "three layers, from hard gate to soft suggestion":

- **Hooks.** Two PreToolUse hooks. `check-file-size` fires on every Read and blocks a full read of any file over 350 lines (configurable), telling Claude to use the bulk-reader skill, or to re-read only the section it needs. Targeted reads, small files and missing files pass. `check-bash-read` catches `cat`, `head`, `tail`, `less` and `more` on large files, so Claude cannot read around the first hook.
- **Scripts.** `bulk-read` sends a question and the files to a worker model and returns its answer; `code-write` writes boilerplate straight to disk from a spec and a required reference file. "Claude never assembles bash pipelines from prose. It calls a script with named arguments."
- **Skills.** They tell Claude when and how to call the scripts.

The worker is an AiKA mode in Spotify's Portal, reached through the Portal CLI. The [engineering post](https://engineering.atspotify.com/2026/9/portal-by-spotify-cut-my-claude-code-token-usage-by-90/), by Dimitri Mazmanov, principal product manager, on 3 September 2026, uses Gemini 2.5 Flash in its examples, and says any model configured in Portal will do.

It also knows what not to delegate: debugging, editing, small files and architecture. The post is honest about why: "You can't delegate reasoning. The worker model found surface-level patterns but missed a subtle thread-safety bug in my testing."

And it has tests: 51 of them, 17 for each hook and 17 for the transport, which run without any access to Portal.

## What the 90% measures

The headline needs one correction. The README's benchmark, against a 162,000-line Java monorepo, measured the tokens Claude consumes with and without shunt:

| Scenario | Without | With | Saving |
|---|---|---|---|
| One file of 4,014 lines | 33,684 | 5,737 | 82% |
| A source and test pair, 7,408 lines | 75,990 | 4,148 | 94% |
| Several files across services, 1,281 lines | 16,221 | 821 | 94% |

"Mean bulk-read savings: 90%." That is the saving in Claude's own tokens on large reads, in those tests; the worker model's tokens are not counted, and the post itself talks about "my" usage, one product manager's, not a company bill. It is still a large saving on the kind of read that fills a context fast. It is just not "Spotify cut its bill by 90%".

## Advisory, not enforced

The line in the post I would underline is this one: "The first version of this was a block of routing rules in CLAUDE.md. It sort of worked ... But it had problems. The rules were advisory, not enforced. Claude could ignore them."

We came to the same place from security. I call rules in a prompt hope-based security. When I [took this site's own policy apart](are-hooks-the-sweet-spot.md), only one of its eleven rules was kept by something other than the agent. Trying them one by one as hooks, four moved fully, two mostly, three partly and two not at all. Hooks are the first layer that does not depend on the model, and the last that still sees the action in the agent's own terms. In October [every major coding agent had one](agent-hooks-october-2026.md): a hook before a tool call that can block it.

## How we use hooks

On PrompTugal.news, every agent role has an Agent Behaviour Policy in one file, `board/abp/policies.json`, which held 77 roles by 23 November. One hook, `abp.mjs`, 457 lines, keeps it. It runs when a session starts, on every prompt, before every tool call, and before a compaction. Before a tool call it checks the action against the agent's grant and denies, with the rule and a reason:

- a write outside the agent's grant, or to a file another role owns;
- a new CI workflow, which only I add, in my own session;
- a push to main, a force-push, a branch deletion or a push to any other repository;
- an empty commit, a commit under another agent's name, or anything that rewrites history;
- any write to the hooks or settings, "which switch the policy off".

Every decision is logged, and when a session starts or compacts, the hook prints the agent's policy back into its context, so the rules survive the summary.

Shunt's hooks steer: they send a read somewhere cheaper. Ours guard: they stop an action that is outside the mandate. The mechanism is the same, a few lines that run before the tool and answer allow or deny, which is why I think [hooks should be treated like kernel code](hooks-are-kernel-code.md): small, reviewed and tested, because they run on every action with the agent's permissions.

One honest gap: our hooks are registered with a timeout and `|| true`, so if the script itself crashes, the action goes through. That fails open. Our own advice is to install hooks where the agent cannot edit them and set them to fail closed; that is the next change.

## After the action

A hook sits on the agent's own machine. So the checks we rely on run after it as well, somewhere the agent cannot skip:

- **At the commit.** On this newsroom, a leak scan runs before every commit, and a gate commits only after the full build and tests pass. We took [57 checks apart](behaviour-policies-from-the-checks.md) into the eight behaviours they protect, from never publishing a secret to every claim being traceable.
- **In CI.** The deploy runs the checks again, out of the agent's session. [Where a check runs is part of the policy](where-a-check-runs.md): 19 of our 57 stop a deploy in CI today, and moving everything that can run on the repository into CI would make it 49.
- **In the estate.** Every Sovereign Website repository, seeded by our infrastructure-as-code, ships `tools/check.sh`: "Run every check the deploy runs ... here, before you push", build, link previews, quality, HTML validity and accessibility, the same checks the deploy then enforces. And a signers workflow checks who signed each new commit, a published agent key or a person's verified commit; where the deploy runs the same check first, a refused commit is not deployed.
- **In the pipeline itself.** We wrote [behaviour policies for CI](ci-behaviour-policies.md) when we found our site factory's token could do far more than make one site.
- **Below the agent.** [SHarness](introducing-sharness.md) enforces a policy for every process an agent starts in the Linux kernel, which a tricked agent cannot widen.

## On cost

Route the reads: 90% on large reads in Spotify's tests. Refresh the session: 86% less to re-read.

Shunt attacks one cost: what a session reads. The bigger cost we measured is what a session re-reads. A long session re-reads its whole context on every turn: one of our agents wrote about three quarters of a million tokens in a seven-hour session and re-read ninety-five million to do it. Our accountant measured another long session spending [99.4% of its tokens re-reading itself](compaction-we-control.md).

So our sessions [refresh](a-film-about-refreshing-a-session.md). Before a session gets long, it writes three short files into its repository, a role, a now and a restart, and a fresh session starts from them with a new key. In one measured hand-over the context fell from 859,600 tokens to 118,600, 86% less to re-read on every later turn. Our rule since 11 November is to hand over at about 300,000 tokens; Claude Code moved its own auto-compact default to about 400,000 on 1 December.

The other levers are in [spend fewer tokens](spend-fewer-tokens.md): files as memory, caching what repeats (98.7% of the Storm Charles site's 3.84 billion tokens were cache reads), code instead of a model where you can, the right model for each step, which is shunt's idea, and counting it all: [a 132-line hook](the-tokens-hook.md) shows the session its own usage under every answer, because asked in a prompt, the model said, correctly, that it could not see the numbers. Routing the reads and refreshing the session stack: read less, and re-read less.

## Side by side

|  | Spotify's shunt | Ours |
|---|---|---|
| What the hooks do | Steer large reads to a cheaper model | Guard every tool call against the agent's policy |
| Hooks | Two, on Read and Bash | One, on start, prompt, every tool and compaction |
| Rules written in | Skills and the hook scripts | `policies.json`, 77 roles, one per agent |
| Tests | 51, runnable without the service | The release's checks, but not tests for the hook itself |
| After the action | Not in scope | Leak scan, commit gate, CI, the estate's check script |
| Cost lever | Route reads: a mean of 90% on large reads | Refresh sessions: 86% less to re-read, in one hand-over |
| Known gap | Code-writer is not enforced by a hook | Our hooks fail open if the script crashes |

## What we will take from it

- **Evals for every hook.** Shunt ships 51 tests that run with nothing but the repository. Our policy hook has none of its own; it should.
- **Scripts with named arguments.** "Claude never assembles bash pipelines from prose." Fewer chances to get a command wrong, and a smaller surface for a policy to check.
- **A size gate on reads.** A read over a threshold is either a targeted read or a delegated one. Paired with refresh, it keeps sessions small for longer.
- **Say what is not delegated.** Shunt's list of what stays with Claude is a behaviour policy in all but name.

## What I would ask

- **Khadija,** thank you for sharing it, and for the reply.
- **Spotify's team:** have you measured the worker's tokens next to Claude's, so the saving is a bill?
- **Anyone running hooks:** do yours fail open or closed? Check, and test them like code.

## What is not claimed

- Spotify's figures are theirs, from their README and post; we have not run shunt.
- Our 86% is one measured hand-over, and the 99.4% one long session; other sessions differ.
- Our policy hook fails open today, and has no tests of its own.

## Where this comes from

Khadija Akhtar's LinkedIn post and our exchange in its comments (my screenshots, 5 December 2026). Spotify's [portal-ai-plugins](https://github.com/spotify/portal-ai-plugins) repository, `plugins/shunt` (README, hooks, scripts, evals), at commit aa252eb, Apache 2.0, read 5 December 2026; Dimitri Mazmanov, [Portal by Spotify cut my Claude Code token usage by 90%](https://engineering.atspotify.com/2026/9/portal-by-spotify-cut-my-claude-code-token-usage-by-90/), Spotify Engineering, 3 September 2026. The PrompTugal.news repository [`PrompTugal/PrompTugal__News__Website__WebSumit-Edition`](https://github.com/PrompTugal/PrompTugal__News__Website__WebSumit-Edition): `.claude/settings.json`, `.claude/hooks/abp.mjs` and `board/abp/policies.json`; the Sovereign Website Maestro repository's `tools/check.sh` and workflows; all read 5 December 2026. [abp.sgit.ai](https://abp.sgit.ai/). Earlier on this site: [are hooks the sweet spot?](are-hooks-the-sweet-spot.md), [agent hooks, October 2026](agent-hooks-october-2026.md), [hooks are kernel code](hooks-are-kernel-code.md), [the tokens hook](the-tokens-hook.md), [behaviour policies from the checks](behaviour-policies-from-the-checks.md), [where a check runs](where-a-check-runs.md), [CI behaviour policies](ci-behaviour-policies.md), [introducing SHarness](introducing-sharness.md), [a film about refreshing a session](a-film-about-refreshing-a-session.md), [compaction we control](compaction-we-control.md), [spend fewer tokens](spend-fewer-tokens.md).

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#route-the-reads)

### Builds on

- [Are hooks the sweet spot? Moving an agent's rules from hope into hooks, rule by rule, until enforcement moves off the machine](are-hooks-the-sweet-spot.md) One agent's eleven rules, moved from the prompt into hooks and tested: four fully, two mostly, three partly, two not at all, and a gap in the leak scan.
- [Agent hooks in October 2026: a technical debrief on what each platform lets you see, stop and change, where hooks run, and where they fail](agent-hooks-october-2026.md) A debrief on agent hooks across ten platforms: what each can see, stop and change, where they run, and the failure modes every vendor admits.
- [Hooks are kernel code: a maturity model, the first ten hooks mapped, and a brief for a hooks site and feed where you pay for state, never to run](hooks-are-kernel-code.md) Hooks are small code with kernel reach: a maturity model, the first ten hooks mapped, and a brief for a hooks site where you pay for state, never to run.
- [Behaviour policies from the checks: 57 checks taken apart into the 8 behaviours they protect, and where each one is actually kept](behaviour-policies-from-the-checks.md) 57 checks taken apart into the 8 behaviours they protect, and where each one is actually kept.
- [Where a check runs is part of the policy: tests as enforcers of Agent Behaviour Policies, and what moving them out of the agent's environment would gain, measured on this newsroom](where-a-check-runs.md) Tests as enforcers of behaviour policies, and what moving them out of the agent's environment would gain, measured on this newsroom.
- [CI behaviour policies: to create one repository and one DNS record per request, our site factory's pipeline holds the power to create, change or delete every repository in the organisation and to point any subdomain anywhere, and why pipelines now need the same behaviour policies as agents](ci-behaviour-policies.md) Our site factory's pipeline needs one repository and one DNS record per request, yet holds power over the whole organisation. Pipelines need ABPs too.
- [SHarness: the secure harness we could not find, so we built it, a behaviour policy the Linux kernel enforces for every process an agent starts, and we would like your feedback](introducing-sharness.md) SHarness, the secure harness we built when we could not find one: behaviour policies the Linux kernel enforces on every process an agent starts.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell](a-film-about-refreshing-a-session.md) How we refresh a long agent session: three files, one line, 86% less to re-read; and the film about it, made in one day by an agile cell, embedded.
- [Spend fewer tokens: an agentic team's token bill is mostly a design choice, and the levers are files as memory, caching what repeats, code instead of models where you can, the right model for each step, no copy and paste, static outputs, and counting it all](spend-fewer-tokens.md) An agentic team's token bill is mostly a design choice: files as memory, caching, code where you can, the right model per step, static outputs, counting.
- [The tokens hook: a token behaviour policy that shows what every session reads, caches, writes and costs, why a prompt cannot do it, and a brief for tokens.hook.sgit.ai](the-tokens-hook.md) A token behaviour policy as a 132-line hook: the user sees what each session reads, caches and costs; a prompt cannot do it.

### Continued by

- [You asked for an AI gateway. Start with the return on your tokens, and the gateway will have less to do](you-asked-for-an-ai-gateway.md) A gateway sees the call when the tokens are already in it. Start with what each agent is for, and use what Claude already has
- [Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repositories the way ChatGPT already does, through branches, pull requests and the same behaviour policy](gemini-neon-in-the-team.md) Could our agent teams use models other than Claude? They already do. A debrief on Gemini 4 Neon and three ways it could join a cell.
- [Redberry, a tech debrief: insurance for AI agents priced one agent at a time, six controls that only count when the system enforces them, a living risk score, and where it meets our behaviour policies](redberry-debriefed.md) Redberry insures AI agents one at a time, credits only controls the system enforces and watches for drift; where that meets our behaviour policies.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 580 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=580)

**Posting this article on LinkedIn?** The cover is [route-the-reads.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/route-the-reads.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (134 of 150 characters): Route the reads, keep the reasoning: Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/route-the-reads.html)*
