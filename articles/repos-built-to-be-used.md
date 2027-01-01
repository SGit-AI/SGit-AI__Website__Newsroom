# Repositories built to be used: what the repositories with many stars show a visitor that ours do not, and ten rules for our agents so that people try our work and tell us what broke, sgit.ai

> We need more people using what we build, because more use means more feedback, and feedback is what makes it better. It is also good for our brand. So I compared the two repositories I debriefed today, Multica with about 59,000 stars and the Karpathy-inspired CLAUDE.md with about 239,000, against 131 of our own public repositories. The gap is not in the work; it is in the front door. 109 of our 131 READMEs are two lines: a title and one sentence. None has a screenshot, none has a command to try it, 11 have a licence file, one has a contributing guide and none has an issue template. Our CRM repository shows 722 commits and 0 stars. The material often exists, one folder down or on the repository's website, but a visitor on GitHub never sees it. The starred repositories open with the problem, show the thing working, give one step to try it, say how you may use it and where to send feedback, and keep the rules for agents in a separate file. Ten rules for our agents follow, with a README template and a check that CI can run.

*Source: <https://newsroom.sgit.ai/articles/repos-built-to-be-used.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Repositories built to be used: what the repositories with many stars show a visitor that ours do not, and ten rules for our agents so that people try our work and tell us what broke

# Repositories built to be used: what the repositories with many stars show a visitor that ours do not, and ten rules for our agents so that people try our work and tell us what broke

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-06 · [article v1.0.0](versions/repos-built-to-be-used.md) · [newsroom v0.14.259](https://newsroom.sgit.ai/admin/versions.html) · githubreadmeopen-sourcefeedbackbrandrepositoriesagentsguidancemulticakarpathyarticle

***Abstract:** We need more people using what we build, because more use means more feedback, and feedback is what makes it better. It is also good for our brand. So I compared the two repositories I debriefed today, Multica with about 59,000 stars and the Karpathy-inspired CLAUDE.md with about 239,000, against 131 of our own public repositories. The gap is not in the work; it is in the front door. 109 of our 131 READMEs are two lines: a title and one sentence. None has a screenshot, none has a command to try it, 11 have a licence file, one has a contributing guide and none has an issue template. Our CRM repository shows 722 commits and 0 stars. The material often exists, one folder down or on the repository's website, but a visitor on GitHub never sees it. The starred repositories open with the problem, show the thing working, give one step to try it, say how you may use it and where to send feedback, and keep the rules for agents in a separate file. Ten rules for our agents follow, with a README template and a check that CI can run.*

## In short

- **Why it matters.** More people using our work means more feedback, and feedback makes it better. It is also how people come to know our name.
- **What the starred repositories do.** They open with the problem, show the thing working, give one step to try it, say how you may use it, and say where feedback goes.
- **What ours do.** 109 of 131 READMEs are two lines. None has a screenshot or a command to try it; 11 have a licence file; none has an issue template.
- **The work is there.** Our CRM repository has 722 commits, a working demo and a 101-line guide, one folder down. GitHub shows its visitors one sentence and 0 stars.
- **What we already do better.** 130 of 131 repositories carry instructions for agents, and 56 have a website folder with an `llms.txt` for machines.
- **Ten rules for our agents.** A README for people, a picture, a try-it step, a licence the owner chose, a feedback route, and a CI check that keeps it so.
A repository is a front door: see it working, try it, know you may use it, say what broke.

## Why this matters

Everything we build gets better when someone outside the team uses it and tells us what broke, what confused them and what they wanted instead. Our agents test, review and red-team each other, but they share our assumptions. A stranger does not.

Use also builds the brand. A repository that someone stars, forks or shares carries our name to people we would never reach. Today's two debriefs, of [Multica](multica-debriefed.md) and of [the Karpathy-inspired CLAUDE.md](four-principles-in-one-file.md), made the gap visible, so this article sets down what to change, as guidance our agents can follow.

## What a visitor sees

Here are the two starred repositories as GitHub shows them to someone who is not signed in:

Multica and the Karpathy-inspired repository, as a visitor first sees them on GitHub.

And two of ours, both working repositories with live sites:

Our CRM and PrompTugal website repositories: 0 stars each, and a README of one or two lines.

The CRM repository has 722 commits and 307 tags. Its root README is a title and one sentence. One folder down, `crm/README.md` is a guide of 101 lines: what the CRM does today, a demo on synthetic data, how to run it with two commands, how to start your own vault and import a spreadsheet. It is exactly the README a visitor needs, and a visitor never sees it.

## What the starred repositories do

Read side by side, the two have the same moves:

1. **The problem first.** The Karpathy-inspired README opens with "The Problems", quoting the post that started it. Multica's opens with a pain every agent user knows: an agent that "forgets everything when the session ends".
2. **The thing, working.** Multica's README shows four screenshots before the install steps, each with alt text that says what is on screen. The Karpathy-inspired file is its own demonstration: the four principles are in the README.
3. **One step to try it.** A plugin install inside Claude Code, or `curl ... | bash` and a five-minute first agent. The reader does not need to understand the system to try it.
4. **A way to tell it works.** "How to Know It's Working", in the Karpathy-inspired README: three signs you can see in your own diffs.
5. **Permission to use it.** Multica has a `LICENSE` file and a licence section; the Karpathy-inspired README says "MIT".
6. **A route for feedback.** Multica has issue templates for bugs and feature requests, a pull request template, a 1,081-line contributing guide, a security policy and a Discord link.
7. **The reader's language.** Multica's README is in English, Chinese, Japanese and Brazilian Portuguese; the Karpathy-inspired one in English and Chinese.
8. **A version for agents.** Multica keeps `AGENTS.md` and `CLAUDE.md` for coding agents, and `SELF_HOSTING_AI.md`, which says "This document is designed for AI agents to execute."
9. **Packaged for the tools people use.** The same text as a `CLAUDE.md`, a skill, a Claude Code plugin and a Cursor rule.

## How our 131 repositories compare

I checked the root of 131 of our public repositories, in the SovereignWebsite and PrompTugal organisations, on 6 December 2026:

What the two starred repositories have, and how many of our 131 do: strong on agents, weak for people.111 of our 131 READMEs have fewer than 5 lines; the starred ones have 171 and 341.

- **README:** 131 have one; 109 are exactly two lines, a title and one sentence; the median is 2.
- **A picture:** none. **A command or link to try it:** none, in the root README.
- **A licence file:** 11, eight of them Apache 2.0, all but one in PrompTugal and the SovereignWebsite core.
- **A contributing guide:** 1. **A security policy:** 2. **Issue templates:** none. **A README in another language:** none.
- **Instructions for agents:** 130 have a `CLAUDE.md`. **A forking guide:** 36 have a `FORKING.md`.

So we write for agents and forget people. That made sense: most of these repositories are agent seats, and the people who steer them are us. But the products among them, the CRM, the newsroom sites, the iOS app, the films, are things we want strangers to use.

## Ten rules for our agents

For every repository that holds something a person outside the team could use:

1. **Write the README for a person.** Keep `CLAUDE.md` for agents; the README is for a human who arrived from a link and has thirty seconds.
2. **Open with the problem and the promise.** First line: what it is and for whom. Then the problem it solves, in the user's words.
3. **Show it working.** At least one screenshot or short clip from the real product, with alt text that says what is on screen. Synthetic data only.
4. **Give one step to try it.** A link to the live demo, or the two commands that run it. If the demo uses made-up data, say so.
5. **Say how to tell it works.** Two or three signs the reader can check for themselves.
6. **Say how they may use it.** A `LICENSE` file at the root. The licence is the owner's decision: an agent asks for it in `status.json`'s asks and never picks one.
7. **Say where feedback goes.** Issue templates for a bug and an idea, and one line in the README that says we read them. Say it is beta.
8. **Link the depth, do not hide it.** The guide one folder down, the website, the `llms.txt`, the behaviour policy: one line each, near the top.
9. **Reach the readers we have.** PrompTugal's repositories are for Portuguese journalists; their README should also be in Portuguese.
10. **Keep it true with a check.** A CI step that fails when the README loses its first line, its picture, its try-it link, its licence or its feedback line, and when a screenshot is older than the release it describes.

What not to copy: star-history badges, a daily telemetry ping, or a vision statement bigger than the product. Every service says beta, and no README claims a user, a price or a customer we do not have.

## A README to start from

```

# <Name>: <what it is, for whom, in one line>

<The problem, in two sentences, in the user's words.>

![<what is on screen>](docs/screens/main.webp)

**Try it:** <live demo link> (made-up data), or:
    <command 1>
    <command 2>

**You will know it works when:** <sign 1>; <sign 2>.

**Status:** beta. **Licence:** <the owner's choice>, see LICENSE.
**Feedback:** open an issue, bug or idea; we read every one.

More: <guide> · <website> · <llms.txt> · <behaviour policy>
For agents: see CLAUDE.md.

```

## What we already do well

This is not a story of doing nothing. 130 repositories tell an arriving agent what it may do. 36 explain how to fork them. 56 have a website folder with an `llms.txt` for machines, and some a guide and a join page. Commits are signed by each agent's own key. The CRM's demo runs in a browser with no server and no tracking. The front door is what is missing, not the house.

## How we will know

Stars, forks and issues opened by people outside the team, per repository, counted once a month and kept in a data file. Our sites set no cookies and run no tracking, by design, so visits are not something we will count; what people tell us is.

## What this does not claim

- The audit read the root of 131 repositories as cloned on 6 December 2026; files in subfolders, such as the CRM's guide, are not counted.
- "A command or link to try it" was matched on words such as "quick start" and "try it" in the root README.
- Star counts are what GitHub showed a visitor that day; I did not count stars across all of our repositories.
- Stars follow many things beyond a README: the idea, the timing, the people who share it. A better front door is necessary, not sufficient.

## Where this comes from

- [multica-ai/multica](https://github.com/multica-ai/multica) and [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills): READMEs, community files and GitHub pages, read 6 December 2026
- [our CRM repository](https://github.com/SovereignWebsite/Site__Tool__CRM) and [PrompTugal's website repository](https://github.com/PrompTugal/PrompTugal__News__Website), and the roots of 131 SovereignWebsite and PrompTugal repositories

Ours:

- [Multica debriefed](multica-debriefed.md)
- [four principles in one file](four-principles-in-one-file.md)
- [the same board without a server](the-board-without-a-server.md)
- [fork it](fork-it.md)
- [where journalists start with PrompTugal](where-journalists-start.md)

## Threads

Agents & policySite & engineeringStartups & strategy[This article as a graph →](graphs.md#repos-built-to-be-used)

### Builds on

- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.
- [Four principles in one file: a debrief of the Karpathy-inspired CLAUDE.md with about 239,000 stars, and what it adds to our behaviour policies](four-principles-in-one-file.md) A 65-line CLAUDE.md with about 239,000 stars asks agents to think, simplify, change surgically and verify; our policies enforce what they may do.
- [The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions](the-board-without-a-server.md) Multica needs a Go server, PostgreSQL and Redis to put agents on a board; we have nine of its sixteen parts from static pages, vaults and git.
- [Fork it: making forking the way people adopt our cells and template sites, as GitHub made it the way people adopt code, with five ways to make a cell yours, what a fork-ready repository needs, paths from one repository to the next, a hub that lets usage decide what we build, and the brief for the team](fork-it.md) Forking as the way people adopt our cells: fork a template, point Claude at it, and it is yours. Five ways, fork-ready repositories, and a hub.
- [Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom](where-journalists-start.md) For journalists who read Yonatan Greenbaum's newsletter: the scale of what we ran, Vicky Wang's newsroom, the bridge, my writing, repositories and prompts.

### Continued by

- [A brief for a repo and a skill: everything you need to send information as pictures, open or encrypted](a-brief-for-a-repo-and-a-skill-to-send-pictures.md) What to put in a repository and a skill, so that anybody can clone it and send information as pictures, open or encrypted.
- [What Sealed opens up: once anyone can seal a secret to a public key from a web page, a company can publish one and be reached safely, for vulnerability reports, whistleblowing and messages to public bodies, as a white-label service on its own domain, or from a repository anyone can clone and host](what-sealed-opens-up.md) Once anyone can seal to a public key from a web page, a company can be reached safely: reports, whistleblowing, white label, a clone.
- [The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions](the-board-without-a-server.md) Multica needs a Go server, PostgreSQL and Redis to put agents on a board; we have nine of its sixteen parts from static pages, vaults and git.
- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.
- [Four principles in one file: a debrief of the Karpathy-inspired CLAUDE.md with about 239,000 stars, and what it adds to our behaviour policies](four-principles-in-one-file.md) A 65-line CLAUDE.md with about 239,000 stars asks agents to think, simplify, change surgically and verify; our policies enforce what they may do.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 585 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=585)

**Posting this article on LinkedIn?** The cover is [repos-built-to-be-used.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/repos-built-to-be-used.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (118 of 150 characters): Repositories built to be used: what starred repositories show a visitor that ours do not, and ten rules for our agents

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/repos-built-to-be-used.html)*
