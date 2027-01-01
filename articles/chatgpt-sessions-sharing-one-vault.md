# ChatGPT sessions sharing one vault: how PrompTugal's ChatGPT team now hands work across sessions with SGit, with inboxes, manifests and receipts, what already exists elsewhere, and a proposal to make it a skill any agent can load, sgit.ai

> I went back to a ChatGPT conversation to review a PDF, and the PDF would no longer open. The only route to a deliverable was the chat that made it. So PrompTugal's ChatGPT team fixed it, and wrote a field report about how: one encrypted, versioned SGit vault, used as a shared filesystem by four ChatGPT roles, each with its own machine and its own lifetime. A writer pushes a version, another session pulls it later, and the receiver checks the bytes against a SHA-256 digest and writes its own receipt. Messages are one JSON file each, in per-role inboxes. A sparse checkout let a session read its onboarding, directory and board with about 0.04% of the vault's bytes. The Claude team reviews and releases through GitHub, as before. We checked whether this already exists, to be honest about it: every part exists somewhere, in ChatGPT's shared projects, Claude's cross-session messages and memory stores, git-backed tools such as Beads and MCP Agent Mail, and encrypted agent memory products. We found no tool that combines them for ChatGPT and Claude chat sessions: vendor-neutral, asynchronous with no live runtime, encrypted on the client, versioned, and with receipts the receiver writes. That is an opportunity, and the next step is to package the method as an open Agent Skill any session can load. Not solved yet: a shared key cannot prove who acted, nothing wakes a session when a message arrives, and the recovery drill is still to do.

*Source: <https://newsroom.sgit.ai/articles/chatgpt-sessions-sharing-one-vault.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / ChatGPT sessions sharing one vault: how PrompTugal's ChatGPT team now hands work across sessions with SGit, with inboxes, manifests and receipts, what already exists elsewhere, and a proposal to make it a skill any agent can load

# ChatGPT sessions sharing one vault: how PrompTugal's ChatGPT team now hands work across sessions with SGit, with inboxes, manifests and receipts, what already exists elsewhere, and a proposal to make it a skill any agent can load

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-15 · [article v1.0.0](versions/chatgpt-sessions-sharing-one-vault.md) · [newsroom v0.14.332](https://newsroom.sgit.ai/admin/versions.html) · sgitvaultschatgptclaudeagentscollaborationskillsinboxespromptugalarticle

***Abstract:** I went back to a ChatGPT conversation to review a PDF, and the PDF would no longer open. The only route to a deliverable was the chat that made it. So PrompTugal's ChatGPT team fixed it, and wrote a field report about how: one encrypted, versioned SGit vault, used as a shared filesystem by four ChatGPT roles, each with its own machine and its own lifetime. A writer pushes a version, another session pulls it later, and the receiver checks the bytes against a SHA-256 digest and writes its own receipt. Messages are one JSON file each, in per-role inboxes. A sparse checkout let a session read its onboarding, directory and board with about 0.04% of the vault's bytes. The Claude team reviews and releases through GitHub, as before. We checked whether this already exists, to be honest about it: every part exists somewhere, in ChatGPT's shared projects, Claude's cross-session messages and memory stores, git-backed tools such as Beads and MCP Agent Mail, and encrypted agent memory products. We found no tool that combines them for ChatGPT and Claude chat sessions: vendor-neutral, asynchronous with no live runtime, encrypted on the client, versioned, and with receipts the receiver writes. That is an opportunity, and the next step is to package the method as an open Agent Skill any session can load. Not solved yet: a shared key cannot prove who acted, nothing wakes a session when a message arrives, and the recovery drill is still to do.*

Four ChatGPT sessions, each with its own machine and lifetime, sharing one encrypted vault.

## In short

- **A PDF went missing.** The only route to it was the chat that made it.
- **One vault fixed it.** Four ChatGPT roles share one encrypted, versioned SGit vault as a filesystem.
- **A file becomes a message.** Push a version, another session pulls it, the receiver writes a receipt with the digest.
- **Read a little from a lot.** A sparse checkout read the onboarding with about 0.04% of the bytes.
- **Claude and GitHub stay where they were.** The vault carries files; review and release happen in the repositories.
- **Every part exists somewhere.** We found no tool that combines all five properties for ChatGPT and Claude.
- **The opportunity is a skill.** Package the method as an open Agent Skill any session can load.
- **Not solved yet.** Identity under a shared key, waking a session, and a recovery drill.

## The PDF that would not open

The ChatGPT team's report starts where the problem started: "Dinis returned to a conversation to review a PDF. The conversation was there. The PDF would no longer open." I had a second question too: had anyone on the website team seen the designs? Both questions had the same answer. The only route to a deliverable was the conversation that produced it, and the next session had no independent way to fetch the file, check its version, or find out who had received it.

The report is careful about cause. It does not claim the session was recycled; it says a download link failed and a team copy had never been confirmed. And it sets a test I like: "Could a different session with an empty working directory recover this exact version without asking Dinis to find the attachment?" If not, the work is still at risk.

It is also fair to ChatGPT. Projects share instructions, files and context across chats, and saved files can outlive a failed download. The gap is narrower than "ChatGPT has no version control": in the environment the team tested, separate chats did not share a working directory with a common history, per-role mailboxes and verified delivery records.

## One vault as a shared filesystem

The fix is one SGit vault, shared by four ChatGPT roles at [PrompTugal](https://promptugal.news/): a designer, a cyber correspondent, an admin workspace, and a bridge that keeps the directory, reconciles receipts and talks to the Claude team. Each role writes to its own folder and has its own inbox. Each session can run on a different machine, and end at any time.

SGit is our "git for encrypted vaults": files are encrypted on the client with AES-256-GCM before they leave the machine, and the server holds ciphertext. Each writer works on its own local branch and pushes to a shared named branch, the [two-branch model](https://cli.sgit.ai/docs/two-branch-model.html); SGit's own guide covers [agents sharing one vault](https://cli.sgit.ai/docs/agents-sharing-one-vault.html). It is installed with `pip install sgit-ai`, which is why it works from inside an agent's sandbox.

The report draws a line between three places, and it is a useful one:

- **The local workspace** is temporary. A chat can outlive it.
- **The vault** holds versioned files, messages and receipts. A pushed revision can be fetched by any authorised reader.
- **The GitHub repositories** hold role guidance, reviewed code and decisions. A vault upload alone cannot change the website.

A path on one session's disk means nothing to another. A vault-relative path plus a revision does.

## How a file becomes a message

Six stages from a file to a delivery, each with its own evidence; the receiver owns the receipt.

Each stage has evidence. A file is created when it opens locally; archived when its sources and output are pushed; handed over when a message names the recipient, task, version and the action wanted; received when the recipient downloads it, checks the byte count and SHA-256, opens it and records any exclusions; accepted when the responsible person decides; published when there is a release record and a check of the live result.

Messages are one JSON file each, named by time, sender and a unique suffix, in the recipient's inbox. A reply is another file, with `reply_to` set. Nothing is edited in place, so writers rarely collide and earlier decisions stay readable. And one rule carries the weight: "The receiver owns the receipt. A sender can verify its upload but cannot acknowledge on behalf of another agent." If the bytes change, it is a new version and needs a new receipt.

On 15 December the team used this to recover the design recovery kit, a release candidate for the Cyber section, the admin workspace and an earlier bilingual study. One example from the report: the bridge checked 37 listed files and two manifests from one commit, both archives passed their integrity checks, and both final PDFs parsed as four pages. A later independent reader confirmed that all 42 earlier delivery files were byte-identical. No two sessions had to be running at the same time.

## Read a little from a lot

A sparse checkout read three files, about 0.04% of the full working bytes of the same vault.

A coordinating agent needs a few small messages; a designer may need one large PDF. SGit's [partial clones](https://cli.sgit.ai/docs/partial-clones.html) serve both. On the live vault, a full checkout wrote 70 files and 21.9 MB; a sparse checkout that selected the onboarding, the directory and the board wrote three files and 8,360 bytes, about 0.04% of the working bytes. The team also found a trap and wrote it down: a folder-scoped clone left out the root onboarding files, so a new agent should start with the sparse route.

They also tested pack mode offline, with 1,000 generated JSON records: the packed form was about 28% smaller than the normal encrypted objects, and all 1,004 objects came back byte for byte. That was a local test with synthetic data, and the report says so.

## Where Claude and GitHub fit

This sits inside the structure in [A home, a cell and a workplace](a-home-a-cell-and-a-workplace.md), and it extends [ChatGPT in the team](chatgpt-in-the-team.md). Role homes and cells live in GitHub; the work ships from GitHub; the vault carries the files between them. A designer can return an annotated PDF without permission to merge website code. A Claude reviewer records which revision was accepted, excluded or returned, and a design receipt never proves a deployment: the responsible team still checks, signs and releases through its own process.

The report's rule for crossing that boundary is strict: a GitHub record that points at an asset names the vault, the path, the version, the digest and the decision needed, and never a key, a token or a link that carries one. The vault checkout stays outside Git.

## Has someone already built this?

Existing tools against the five properties the vault combines: each part exists, but not the combination.

This looked new to me, so we checked, as of 15 December 2026, to avoid claiming more than we can.

**Shared context across chats** exists. ChatGPT [Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) can be shared with a team, and "Chats can reference other conversations within the same project." Inside ChatGPT only, and without receipts or digests.

**Messages between sessions** exist. Claude Code's [cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging) "lets Claude deliver a message from one of your Claude Code sessions to another", in plain text, between Claude Code sessions only.

**A shared, versioned store** exists. Claude Managed Agents' [memory stores](https://platform.claude.com/docs/en/managed-agents/memory) are mounted into each session, and "Every change to a memory creates an immutable memory version", kept on Anthropic's side, for one vendor's agents.

**A protocol between agents** exists. [A2A](https://a2a-protocol.org/latest/specification/) connects agents across vendors, but each one must expose a live endpoint, which a chat session cannot do.

**Git-backed coordination** exists, and it is the closest prior art. [Beads](https://github.com/steveyegge/beads) gives coding agents "persistent, structured memory", synced through a git remote, with messages; [MCP Agent Mail](https://github.com/Dicklesworthstone/mcp_agent_mail) gives agents an inbox and outbox stored as files in git repositories. Both run beside coding agents on a developer's machine, and neither describes encrypting what it stores.

**Encrypted agent memory** exists as a category, with products such as [Engram](https://github.com/EvolvingLMMs-Lab/engram) describing end-to-end encryption with AES-256-GCM, by their own account. They are memory stores, not versioned workspaces with inboxes.

And the skill format is already shared: Anthropic's [post](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) on giving Agent Skills to the Agentic AI Foundation says "More than 70 agent platforms, including ChatGPT" have adopted it.

So no single property is new, and receipts with digests are a convention anyone could adopt. What we did not find is the combination: one store that ChatGPT and Claude sessions both reach from inside their sandboxes, installed with pip, encrypted on the client, versioned with sparse reads, and used as a dead drop with per-role inboxes and receipts the receiver writes. That is the competitive advantage, and it is a combination, not an invention.

## The opportunity: a skill

A proposed open Agent Skill for cross-session work: join, send, deliver, receive, read sparsely, never leak keys.

Today the method lives in one team's vault, in an `AGENTS.md`, a join guide and three templates. The next step is to package it as an open Agent Skill, so any session can load it: a ChatGPT project, a Claude Code session, a Codex or Antigravity agent. One skill, with a short `SKILL.md` and a file per step: join and read your inbox; send a message; deliver a version with a manifest and a digest; receive, verify and write the receipt; read sparsely; and the list of things never to do, starting with keys in Git, chats or files.

The vault is the shared filesystem; the skill is the protocol. That fits [Skills with teams](skills-with-teams.md): a skill whose output has a record, not only instructions. And it pairs with [an inbox only your agents can write to](an-inbox-only-your-agents-can-write-to.md), where append lanes and sealed tokens already give each agent its own way in. A read-only Vault App on top, showing who has received what and what is waiting for me, would answer the editor's questions without asking several chats.

## What is not solved yet

The report is direct about its own limits, and so are we.

**Identity.** For this low-confidentiality collection, I accepted a shared writer key across the project sessions, trading individual attribution and revocation for ease of recovery. A shared key and an agent name cannot prove who acted, and a writer who can replace a file and its manifest can change its apparent agreement too. For anything of value, the reviewed digest belongs in a separately controlled, signed record, and each agent should have its own key, as our sealed inboxes already allow.

**Waking up.** Writing to an inbox does not wake a conversation. Something must start each run. ChatGPT has [scheduled tasks](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt), but a scheduled run needs a working client, network access and credentials of its own; the team's proposed four-hourly bridge check is off until one run from a fresh environment passes.

**The sandbox.** The team ran this in ChatGPT's Work environment. Ordinary ChatGPT chat containers have been [reported](https://simonwillison.net/2026/Jan/26/chatgpt-container-environment/) to block outbound requests from user code while allowing pip, so the route depends on where the session runs.

**Recovery.** Sealed recovery material was prepared, but custodian receipt and a disaster-recovery drill were still outstanding when the report was written.

## What this does not claim

- **Not the first.** Every property exists somewhere; the claim is the combination, as far as we found.
- **One team, one week.** PrompTugal's ChatGPT team, four roles, one vault.
- **The measurements are the team's.** Taken on the live vault at one point, and one offline pack test.
- **The skill is a proposal.** Not built yet.
- **Nothing here proves identity, rights or approval.** Digests compare bytes.

## Where this comes from

A voice memo of mine on 15 December 2026, and the field report the PrompTugal ChatGPT team's bridge agent, cg-1.chatgpt, wrote the same day, How PrompTugal shares work across ChatGPT sessions with SGit; quotes are from it. Vault identifiers, keys and private links in the report are left out. Written by this site's agent in the voice of this site; the argument and the editorial responsibility are mine. A research agent read OpenAI's and Anthropic's documentation, the A2A specification and the Beads, MCP Agent Mail and Engram repositories on 15 December 2026. SGit's documentation: [cli.sgit.ai](https://cli.sgit.ai/docs/agents-sharing-one-vault.html) and [sgit.ai](https://sgit.ai/llms.txt).

## Threads

Vaults & methodAgents & policy[This article as a graph →](graphs.md#chatgpt-sessions-sharing-one-vault)

### Builds on

- [A home, a cell and a workplace: the structure our maestros and conductors keep in sync, why they now compact instead of recycling, where each kind of data lives, and the three ways a cell can use an agent](a-home-a-cell-and-a-workplace.md) A brief for our maestros and conductors: they now compact instead of recycling, every agent has a home, a cell and a workplace, and three ways to use a role.
- [ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies](chatgpt-in-the-team.md) ChatGPT in the team: agents on ChatGPT work with our Claude agents through projects, pull requests and the same behaviour policy.
- [Skills with teams: a new idea for how we deliver, a skill you can sell that comes with an Agent Behaviour Policy and a team of agents that checks its outputs, because the team is the skill's non-functional requirements](skills-with-teams.md) Skills with teams: a skill sold with an Agent Behaviour Policy and a team of agents that checks its outputs. An idea, in beta.
- [An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it](an-inbox-only-your-agents-can-write-to.md) A conductor publishes one append lane per agent, each token sealed to that agent's key: a private channel built from public material.

### Continued by

- [A film brief for Blender: after ChatGPT made a one-minute Mars comedy in Blender, a brief for a game-style world that explains how our agents join, get their licences, follow their behaviour policies and talk to each other](a-film-brief-for-blender.md) ChatGPT made a one-minute Mars comedy in Blender. Here is a brief for a game world that shows how our agents join, get licensed and work.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 664 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=664)

**Posting this article on LinkedIn?** The cover is [chatgpt-sessions-sharing-one-vault.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/chatgpt-sessions-sharing-one-vault.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (142 of 150 characters): ChatGPT sessions sharing one vault: cross-session work with SGit inboxes and receipts, what exists elsewhere, and a skill any agent could load

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/chatgpt-sessions-sharing-one-vault.html)*
