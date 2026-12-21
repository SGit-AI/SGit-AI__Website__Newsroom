---
title: Give Claude its own account: why I tell people who are not technical to use Claude on the web, with a separate Google account made for it, a few connectors and only the folders they choose to share, so the damage it could do is bounded before anything goes wrong
date: 2026-12-20
author: Dinis Cruz
author_url: /about/index.html
summary: My recommendation to anyone starting with Claude, and above all to people who are not technical, is the same. Use Claude on the web, not with access to the computer that holds your life. Create a separate Google account just for the work you do with Claude, a complete separate persona with its own Drive and calendar. Connect only that account, and only the connectors the job needs. Then share into it, from your real account, the folders the job needs, and nothing else. Whatever damage you think a mistake or an injected instruction could do in your real accounts, assume it is ten times worse. In a separate account, the damage is bounded by what you chose to share. I use the same idea for my own agents, and it is what I would apply to a friend planning six months of music releases. It has a cost: a little friction, two accounts to manage, and a separate account is only safe while what is in it is not important. That is the trade, and for the work people start with, it is a good one.
version: v0.14.382
license: https://creativecommons.org/licenses/by/4.0/
tags: claude, separate-account, google-account, connectors, agent-reach, non-technical-users, security, privacy, guide, article
status: published
---

> **Step 10 of 10.** This article is part of [a guided tour of the olive oil idea](/articles/the-olive-oil-tour.html). This is the last one.

## In short {#in-short}

- **Use Claude on the web.** Not with access to the computer that holds your life.
- **Give it its own Google account.** A separate persona, with its own Drive and calendar.
- **Connect little.** Only that account, and only the connectors the job needs.
- **Share in what the job needs.** From your real account, folder by folder, and take it back when done.
- **Assume ten times worse.** Whatever damage you imagine in your real accounts, the real figure is bigger.
- **The damage is bounded by what you shared.** That is a limit you can see.
- **Write it down as a policy and a licence.** An ABP and an LtO for the account, each condition next to what enforces it.

!shot ga-two.webp | images/ | Two accounts: your life stays in yours; Claude works in its own, and sees only the folders you share. | 1600 | figure

## Start on the web {#web}

My recommendation to anyone starting with Claude is always the same: use it on the web, at claude.ai, in a browser. A friend of mine who is not technical asked me whether Claude could find his passwords, because it runs on his only Mac with access to his files. In [how far can your Claude reach?](/articles/how-far-can-your-claude-reach.html) I gave him a way to see the reach. This is the other half: a setup where the reach is small to begin with.

On the web, Claude works with what you put in the conversation and what you connect. It does not have your folders, your apps or the browser where you are logged in to your bank. One catch matters: if the Claude desktop app is installed and open, a task started on the web or on a phone can [reach a computer linked to your account](https://claude.com/docs/cowork/safety), and on the web that computer can be selected for you. So either quit the desktop app when you do not need it, or deselect the computer in each task. If you never needed the desktop app, remove it.

## A separate account, a separate persona {#persona}

Then create a separate Google account for the work you do with Claude. A [new Google account](https://support.google.com/accounts/answer/27441?hl=en-GB) takes a few minutes, and it can have its own Gmail address. Think of it as a complete separate persona: its own Drive, its own calendar, its own contacts, its own Chrome profile, and nothing of your life in it.

A [Chrome profile](https://support.google.com/chrome/answer/2364824?hl=en-GB) keeps bookmarks, history and passwords apart, so the browser you use with Claude is signed in to that account only. Anthropic gives the same advice for Claude in Chrome: [use a separate browser profile](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely) without banking, healthcare or government accounts.

I could not find an Anthropic page that tells individuals to create a separate Google account. What comes near it is its guidance for teams connecting Claude in Slack, which says to [share only the relevant folders with the dedicated Google account](https://claude.com/docs/claude-tag/admins/add-connections). The logic is the same for one person.

## Connect little {#connectors}

In the separate account, connect only what the job needs, from [Customize, Connectors](https://claude.com/docs/connectors/getting-started):

- **1. One connector at a time.** Drive and Calendar for a planning job; no email unless the job is email.
- **2. Block what you do not need.** Each connector lets you set every tool to Always allow, Needs approval or Blocked. Block sending and deleting.
- **3. Turn connectors off per conversation.** They stay signed in, but a conversation that does not need them does not get them.
- **4. Decide about memory.** In Settings, Your Claude, you can pause memory or use an incognito chat.

The reason is in [the grant, not the prompt](/articles/the-grant-not-the-prompt.html): a connector, once connected, is available across your conversations, and the authority was given when you clicked connect, not when you typed the question.

## Share in only what the job needs {#share}

Now the useful part. From your real account, [share a Drive folder](https://support.google.com/drive/answer/2494822?hl=en-GB) with the Claude account:

- **Viewer** when Claude only needs to read: the photos, the old release notes, the lyrics.
- **Editor** when it needs to write: the plan, the calendar draft, the website copy. Editors can also delete and move files, so keep that folder for the job.
- **Remove access** when the job is done.

The direction is the point. Claude's account never holds your life; your account lends it a folder. Reviewing what has access is one page, Google's [linked apps](https://support.google.com/accounts/answer/13533235?hl=en-GB) in your account settings, and removing an app there stops it, though it does not delete what was already copied.

!shot ga-share.webp | images/ | Share in, folder by folder: Viewer to read, Editor to write, and remove access when the job is done. | 1600 | figure

## Assume ten times worse {#worse}

Here is the rule I give friends. Whatever damage you think a mistake could do in your real accounts, assume it is ten times worse. Not because Claude is careless, but because an agent that reads email, the web or a shared document can be given instructions by whoever wrote them; Anthropic itself calls the remaining risk ["non-zero"](https://claude.com/docs/cowork/safety). And because you will not remember everything that is in your real Drive, your inbox and your logged-in browser.

In a separate account, the damage is bounded by what you chose to share. You can list it. That is a limit you can see, instead of a limit you hope for.

This is the same thinking as [why my agents do not run on my laptop](/articles/why-my-agents-do-not-run-on-my-laptop.html), and it applies just as much to self-hosted personal agents such as OpenClaw, which I looked at in [a personal agent that keeps your secrets](/articles/a-personal-agent-that-keeps-your-secrets.html): give the agent its own identity, its own machine or account, and its own keys.

## A plan for six months of releases {#plan}

For my friend, the job is to organise the next six months: a run of releases, the website, the photos, the content plan and the dates, so he can follow it without thinking about it. In this setup:

- **1. A Claude project** for the releases, on the web, signed in with the Claude account.
- **2. One shared folder** from his real Drive, with the photos as Viewer and a plan folder as Editor.
- **3. A calendar** in the Claude account, which he can subscribe to from his own.
- **4. No email.** Claude drafts the messages; he sends them, from his own account.
- **5. Logic stays on the Mac.** The mixes stay where they are, and he brings Claude the exports he chooses.

He loses a little: Claude cannot rummage through his computer to find a file. He gains a setup where the question "could it find my passwords?" has a plain answer: no, because they are not there.

## A behaviour policy and a licence for the account {#abp}

In [how far can your Claude reach?](/articles/how-far-can-your-claude-reach.html) the reach audit ends with a light Licence to Operate. A separate account makes that licence much easier to keep, because now it describes a place, not a promise. In RiskMandate's words, from [a RiskMandate demo](/articles/a-riskmandate-demo.html), it is an Agent Behaviour Policy, the ABP, and a Licence to Operate, the LtO.

The ABP has four words. For my friend's Claude account:

- **The grant.** What the account can reach: the shared photos folder to read, the plan folder to write, its own Drive and calendar. No email, no Mac, no bank, no logged-in browser.
- **The mandate.** What he asked for: plan and track six months of releases. Refused: sending anything, buying anything, touching his real accounts.
- **The delta.** What it can do that nobody asked for. Small, but not zero: as Editor of the plan folder it can delete files there, and it can read everything in its own Drive.
- **The barrier.** What stands in the way of each row, in rising strength: an expectation (a line in the licence), a setting (a connector tool set to Blocked), or a boundary (the account simply has no access). The separate account turns the big rows, his email, his passwords, his bank, into boundaries.

The LtO is the short record on top: he, by name, authorises that policy, for six months, with each condition next to what enforces it:

- **No email.** Enforced by a boundary: no Gmail connected in the Claude account.
- **No passwords or banking.** Boundary: none of it is in the account.
- **No deleting in the plan folder.** Expectation only: a line in the licence, plus a backup of the folder.
- **No sending or posting.** Setting: send tools Blocked; he sends from his own account.
- **Review in six months.** The licence expires with the plan, and he runs the reach audit again.

Written down like this, the gap shows itself: every condition that rests only on an expectation is a candidate for a setting or a boundary. That is the whole method of [give your agents a licence](/articles/give-your-agents-a-licence.html), at the size of one person and one account.

!shot ga-abp.webp | images/ | The Claude account's behaviour policy and licence: its reach, the ask, the gap, and what enforces each. | 1600 | figure

## The cost of the trade {#cost}

- **Friction.** Two accounts, sharing folders, signing in to the right profile.
- **Safety by distance only lasts while the account holds nothing important.** The day the Claude account does something useful with real email or real money, it needs the same care as the real one.
- **It does not stop everything.** A shared Editor folder can still be emptied; keep backups.

For the work people start with, planning, writing, organising, the trade is a good one.

## What this does not claim {#limits}

- **1. Anthropic does not tell individuals to do this.** It is my recommendation, built on Anthropic's own advice for browser profiles and dedicated folders.
- **2. Menus move.** Settings names are as documented on 20 December 2026.
- **3. Not a guarantee.** It limits the damage; it does not remove prompt injection.
- **4. Other agents differ.** The idea applies to any agent; the steps here are for Claude and Google.

## Sources {#sources}

- My voice memo of 20 December 2026, and a friend's voice message, summarised without his name
- Anthropic: [Cowork safety](https://claude.com/docs/cowork/safety), [get started with connectors](https://claude.com/docs/connectors/getting-started), [use Claude in Chrome safely](https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely), [Claude in Slack, adding connections](https://claude.com/docs/claude-tag/admins/add-connections), [chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- Google: [create a Google account](https://support.google.com/accounts/answer/27441?hl=en-GB), [share folders in Drive](https://support.google.com/drive/answer/2494822?hl=en-GB), [Chrome profiles](https://support.google.com/chrome/answer/2364824?hl=en-GB), [linked apps](https://support.google.com/accounts/answer/13533235?hl=en-GB), [sharing access with apps](https://support.google.com/accounts/answer/3466521?hl=en-GB)

Ours:

- [how far can your Claude reach?](/articles/how-far-can-your-claude-reach.html)
- [the grant, not the prompt](/articles/the-grant-not-the-prompt.html)
- [a RiskMandate demo](/articles/a-riskmandate-demo.html)
- [give your agents a licence](/articles/give-your-agents-a-licence.html)
- [why my agents do not run on my laptop](/articles/why-my-agents-do-not-run-on-my-laptop.html)
- [a personal agent that keeps your secrets](/articles/a-personal-agent-that-keeps-your-secrets.html)
