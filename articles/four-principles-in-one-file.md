# Four principles in one file: a debrief of the Karpathy-inspired CLAUDE.md with about 239,000 stars, and what it adds to our behaviour policies, sgit.ai

> A 65-line CLAUDE.md on GitHub has about 239,000 stars. It is andrej-karpathy-skills, written by Jiayuan Zhang, who also leads Multica, and derived from a post in which Andrej Karpathy listed what goes wrong when language models write code: wrong assumptions they never check, bloated abstractions, and edits to code they were not asked to touch. The file answers with four principles: think before coding, simplicity first, surgical changes, and goal-driven execution. I read the repository and compared it with how we steer our own agents. The four principles are about how to work; our behaviour policies are mostly about what an agent may do, and half of their core rules are held by hooks, not by the model's goodwill. The two are layers, not rivals. What I take from it: we have no equally short statement of how our agents should work, our policy file is 119,000 characters where theirs is 65 lines, and "these guidelines are working if" is a test we should write for our own rules. What we can add: two of the four principles can be checked by machines, and we already do that kind of checking.

*Source: <https://newsroom.sgit.ai/articles/four-principles-in-one-file.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Four principles in one file: a debrief of the Karpathy-inspired CLAUDE.md with about 239,000 stars, and what it adds to our behaviour policies

# Four principles in one file: a debrief of the Karpathy-inspired CLAUDE.md with about 239,000 stars, and what it adds to our behaviour policies

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-06 · [article v1.1.0, 2 versions](versions/four-principles-in-one-file.md) · [newsroom v0.14.258](https://newsroom.sgit.ai/admin/versions.html) · claude-mdkarpathyskillscoding-agentsbehaviour-policieshooksmulticadebriefarticle

***Abstract:** A 65-line CLAUDE.md on GitHub has about 239,000 stars. It is andrej-karpathy-skills, written by Jiayuan Zhang, who also leads Multica, and derived from a post in which Andrej Karpathy listed what goes wrong when language models write code: wrong assumptions they never check, bloated abstractions, and edits to code they were not asked to touch. The file answers with four principles: think before coding, simplicity first, surgical changes, and goal-driven execution. I read the repository and compared it with how we steer our own agents. The four principles are about how to work; our behaviour policies are mostly about what an agent may do, and half of their core rules are held by hooks, not by the model's goodwill. The two are layers, not rivals. What I take from it: we have no equally short statement of how our agents should work, our policy file is 119,000 characters where theirs is 65 lines, and "these guidelines are working if" is a test we should write for our own rules. What we can add: two of the four principles can be checked by machines, and we already do that kind of checking.*

## In short

- **What it is.** One `CLAUDE.md`, 65 lines, with four principles for coding agents: think before coding, simplicity first, surgical changes, goal-driven execution. It is also packaged as a Claude Code plugin, a skill and a Cursor rule.
- **Who wrote it.** Jiayuan Zhang, who also leads [Multica](multica-debriefed.md). It is "derived from Andrej Karpathy's observations on LLM coding pitfalls", not written by Karpathy.
- **The numbers.** About 239,000 stars and 23,700 forks on 6 December 2026, from 28 commits between 27 January and 20 April 2026.
- **How it compares.** Its four principles are asked of the model. Our behaviour policies are mostly about authority, what an agent may touch, and 8 of PrompTugal's 17 core rules are blocked by a hook before the tool runs.
- **What we learn.** A short, human statement of how to work spreads; we do not have one. Its success test, "these guidelines are working if", is one we should write for our own rules.
- **How we use it.** Adopt the four as the "how to work" layer of our role files, with credit, and move the two principles a machine can check into hooks and CI.
One file, four principles: 65 lines, 28 commits, about 239,000 stars and 23,700 forks on 6 December 2026.

## What it is

The repository is [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills), under multica-ai on GitHub. Its README calls it "A single `CLAUDE.md` file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM coding pitfalls." The install commands still use the older `forrestchang/andrej-karpathy-skills` path, and the plugin's author field says `forrestchang`.

It starts from a post by Andrej Karpathy on X. I could not open the post itself (X refused the request), so these lines are as the README quotes them:

"The models make wrong assumptions on your behalf and just run along with them without checking. They don't manage their confusion, don't seek clarifications, don't surface inconsistencies, don't present tradeoffs, don't push back when they should."

"They really like to overcomplicate code and APIs, bloat abstractions, don't clean up dead code... implement a bloated construction over 1000 lines when 100 would do."

"LLMs are exceptionally good at looping until they meet specific goals... Don't tell it what to do, give it success criteria and watch it go."

The repository holds:

- the `CLAUDE.md`, 65 lines;
- the same text as a skill, `skills/karpathy-guidelines/SKILL.md`, 67 lines;
- a plugin and marketplace file for Claude Code;
- a Cursor rule;
- 522 lines of examples, and a Chinese README.

## The four principles

In the file's own words:

1. **Think before coding.** "Don't assume. Don't hide confusion. Surface tradeoffs." Before implementing: "State your assumptions explicitly. If uncertain, ask." and "If something is unclear, stop. Name what's confusing. Ask."
2. **Simplicity first.** "Minimum code that solves the problem. Nothing speculative." No features beyond the ask, no abstractions for single-use code, and "If you write 200 lines and it could be 50, rewrite it."
3. **Surgical changes.** "Touch only what you must. Clean up only your own mess." Its test: "Every changed line should trace directly to the user's request."
4. **Goal-driven execution.** "Define success criteria. Loop until verified." "Fix the bug" becomes "Write a test that reproduces it, then make it pass", and a plan reads as steps, each with its check.

It also states its own trade-off: "These guidelines bias toward caution over speed. For trivial tasks, use judgment." And it says how to tell it works: "fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes."

## The numbers

On 6 December 2026 its GitHub page showed about 239,000 stars and 23,700 forks. The repository has 28 commits from eight names, 17 of them by Jiayuan Zhang. Its first commit, "Add Karpathy-inspired Claude Code guidelines", is dated 27 January 2026, one day before the first commit in Multica. Its last is 20 April 2026, so the file has been stable for more than seven months while the stars kept coming.

That ratio is the lesson. A short file of plain instructions, with credit to a respected source, packaged for the tools people use, reached far more people than our 119,000 characters of policy have.

## How we steer our agents

We have the same problem and answer it differently. Most of our `CLAUDE.md` files are short pointers: across 130 of them in our public SovereignWebsite and PrompTugal repositories, the median is 9 lines. They name the agent, point to shared rules, and point to a behaviour policy.

Our 130 CLAUDE.md files, median 9 lines: they point to shared rules and a policy file.

The policy is where our rules live. PrompTugal's `board/abp/policies.json` is a data file of about 119,000 characters, one grant per agent for 77 roles, with 17 core rules for everyone. Each rule says what holds it, and the file's own description says the hooks "print an agent's ABP back into context at every start, resume and compaction and block what the policy denies".

The four principles are asked; of PrompTugal's 17 core rules, 8 are blocked by a hook and 1 checked by a report.

So the two files are about different things:

|  | The Karpathy-inspired file | Our behaviour policies |
|---|---|---|
| Question it answers | How should you work? | What may you do? |
| Example | "Touch only what you must." | "Write only the paths in your grant." |
| Who keeps it | The model, if it follows the file | A hook for 8 of 17 core rules; the model for the rest |
| Length | 65 lines | about 119,000 characters, generated into one page per role |
| Reach | about 239,000 stars | our own agents |

## Where they meet

Principle by principle:

- **Think before coding** meets our rule R2: "where unsure, ask Dinis in status.json's asks." Both are asked, not enforced. Ours gives the agent a place to put the question.
- **Simplicity first** has no rule in our core policy. We keep coding standards (I wrote that [coding standards are behaviour policies](coding-standards-are-behaviour-policies.md)), but nothing says it in eight words.
- **Surgical changes** is the closest match. Our R6, "Write only the paths in your grant", is held by a hook, so an agent cannot write outside its area. But it is coarse: inside its own paths an agent can still rewrite more than it was asked.
- **Goal-driven execution** is what our CI does. Before a release here, the gate checks that "the article numbers hold, captions short", that links resolve and that no key-shaped strings went in, and R10 makes every run end with its report. The difference: theirs asks the model to define success; ours defines it in a check the model cannot skip.
Three layers: how to work (asked), what an agent may do (enforced), what it did (evidenced).

The two are layers, not rivals. The principles say how to work, the policy says what an agent may do, and the checks and signed reports show what it did.

## What we learn

- **Short wins.** Our rules are better enforced, but no one outside our team could read 119,000 characters of policy and say what our agents are like. The four principles fit on a card. We should write the same card for our agents, on top of the policy, not instead of it.
- **Name the trade-off.** "Bias toward caution over speed" is a choice, and saying it out loud tells the agent how to break a tie. Our policies decide many such ties without saying which way they lean.
- **Write the success test.** "These guidelines are working if" gives three signs you can see in a diff. We count actions outside a grant; we do not count rewrites, or questions asked before the work instead of after.
- **Package for every tool.** The same text ships as a `CLAUDE.md`, a skill, a plugin and a Cursor rule. Our policies are tied to Claude Code hooks. A policy written once and exported to each tool's format would travel further. What else these repositories do that ours do not is in [repositories built to be used](repos-built-to-be-used.md).
- **Asked is not held.** A file the model reads is what I called [hope-based security](are-hooks-the-sweet-spot.md): kept only if the model keeps it. The file is honest about that. It offers signs to watch, not a check.

## How we can use it

1. **Adopt the four as our "how to work" layer.** The licence is MIT. Our role files can import the principles, with credit to the repository and to Karpathy's post, as the guidance layer above our behaviour policy.
2. **Turn two principles into checks.** Surgical changes can become a hook that flags a diff touching files the task did not name, a finer cut than our path grants. Goal-driven execution can become a stop hook that asks which check ran before a push.
3. **Measure their success test.** Our run reports already record every action. Adding diff size per task and questions asked before the first edit would tell us whether the principles change anything for our agents.
4. **Offer the other two layers back.** The file covers how to work. A short, readable policy file, the hooks that enforce it, and signed run reports cover what an agent may do and what it did. That is the part we could publish in the same compact form. It is an idea, not a conversation we have had.

## What this does not claim

- I read the repository on 6 December 2026. The star and fork counts are what its GitHub page showed that day.
- I could not open Karpathy's post; its words here are as the repository quotes them.
- Andrej Karpathy did not write the file, and I make no claim about his view of it.
- I have not measured whether the principles change our agents' work; that is the third step above.
- The policy figures are PrompTugal's `board/abp/policies.json` at version 1.20.1; other estates of ours keep their rules in other files.

## Where this comes from

- [andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills): `README.md`, `CLAUDE.md`, `skills/karpathy-guidelines/SKILL.md`, `.claude-plugin/plugin.json` and the git history, read 6 December 2026
- [Andrej Karpathy's post on X](https://x.com/karpathy/status/2015883857489522876), linked from the README
- [Multica](https://github.com/multica-ai/multica), for Jiayuan Zhang's role and the 164-line `AGENTS.md`
- PrompTugal's behaviour policy, `board/abp/policies.json`, in [PrompTugal__News__Website](https://github.com/PrompTugal/PrompTugal__News__Website)
- the `CLAUDE.md` files of our public SovereignWebsite and PrompTugal repositories

Ours:

- [repositories built to be used](repos-built-to-be-used.md)
- [Multica debriefed](multica-debriefed.md)
- [are hooks the sweet spot?](are-hooks-the-sweet-spot.md)
- [coding standards are behaviour policies](coding-standards-are-behaviour-policies.md)
- [documented or working](documented-or-working.md)
- [a policy for every skill](a-policy-for-every-skill.md)
- [types, seats and sessions](types-seats-and-sessions.md)

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#four-principles-in-one-file)

### Builds on

- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.
- [Coding standards are behaviour policies: describe how your agents should write code as intent, map it across every language and team with a fractal graph, and see which rules are kept by a barrier and which only by habit](coding-standards-are-behaviour-policies.md) A coding standard is a behaviour policy: write it as intent, see what holds each rule, and map it across teams with a graph.
- [Repositories built to be used: what the repositories with many stars show a visitor that ours do not, and ten rules for our agents so that people try our work and tell us what broke](repos-built-to-be-used.md) The starred repositories show a visitor the problem, a picture and one step to try; 109 of our 131 READMEs are two lines.
- [Are hooks the sweet spot? Moving an agent's rules from hope into hooks, rule by rule, until enforcement moves off the machine](are-hooks-the-sweet-spot.md) One agent's eleven rules, moved from the prompt into hooks and tested: four fully, two mostly, three partly, two not at all, and a gap in the leak scan.
- [Documented or working? A reply to Aoon Syed on how our agents tell a control on paper from one that holds, with evidence made as the work happens](documented-or-working.md) A reply to Aoon Syed: a control is working only when something outside the agent's reach keeps it, and the evidence should come from the work itself.
- [A policy for every skill: Sean Turner's natural-language control for agent skills, the behaviour policy behind it, and using models to need them less](a-policy-for-every-skill.md) Sean Turner's natural-language control for agent skills, read as a behaviour policy, and why the description, not the code, stays canonical.
- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.

### Continued by

- [The Claude Skills Pyramid, mapped to how we work: Charlie Hills' 40 skills from GitHub, our own skills and the check we owe, seven we should use, twenty to learn from, twelve not for us, three read in depth, and what a skill needs before our agents may load it](claude-skills-pyramid-mapped.md) Charlie Hills' Claude Skills Pyramid, 40 skills with 3.8M+ stars, mapped to how we work: 1 to check, 7 to use, 20 to learn from, 12 not for us.
- [Repositories built to be used: what the repositories with many stars show a visitor that ours do not, and ten rules for our agents so that people try our work and tell us what broke](repos-built-to-be-used.md) The starred repositories show a visitor the problem, a picture and one step to try; 109 of our 131 READMEs are two lines.
- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 583 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=583)

**Posting this article on LinkedIn?** The cover is [four-principles-in-one-file.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/four-principles-in-one-file.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (142 of 150 characters): Four principles in one file: a debrief of the Karpathy-inspired CLAUDE.md with about 239,000 stars, and what it adds to our behaviour policies

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/four-principles-in-one-file.html)*
