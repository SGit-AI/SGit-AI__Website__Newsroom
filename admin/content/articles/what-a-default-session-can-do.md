---
title: What a default session can do, and what surprises people: a threat model for ChatGPT and Claude
date: 2026-12-30
author: Dinis Cruz
author_url: /about/index.html
summary: Not every capability of an agent is a problem, and not every dangerous one is a surprise. This is a first threat model of what a default ChatGPT or Claude session can do. It asks two questions of each capability, follows the one that I worry about, sessions that start other sessions, and begins a log of how the defaults change over time.
version: v0.15.25
license: https://creativecommons.org/licenses/by/4.0/
tags: threat-model, security-review, chatgpt, claude, claude-code, capabilities, defaults, sessions, prompt-injection, timeline, article
status: published
---

!shot tm-grid.webp | images/ | Two questions for each capability. Where each one stands is our reading. | 1600 | figure

## In short {#in-short}

- **A capability isn't a problem by itself.** Two questions sort them: would a person expect this in a chat, and does it reach outside the chat?
- **The ones to look at first are both a surprise and outside:** things that are sent, shared, published, scheduled or started when you thought that you were talking.
- **Sessions that start and message other sessions** are very useful, and I use them every day. They also multiply everything else on the list.
- **The defaults move.** In 2026 the direction was from asking a person to an automatic check, and real switches came too.
- **You can try it now.** [The two pictures are here](#try), and five more things to try.
- **So this is a log, and not a page that is finished.** [The data](https://newsroom.sgit.ai/demos/just-a-chat/capabilities.json) is there, with a date and a source for each entry.

## What is on when you open a chat? {#defaults}

From the makers' own pages, read on 30 December 2026. It changes with the plan, the country and the version of the app.

- **Memory.** [On in Claude](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context), on all plans for individuals. For ChatGPT, the page that we read doesn't say how it starts.
- **The web.** Both search when they think that it helps. In the new Claude there is no switch for it.
- **Mail, files and other services.** Off, until you connect them once. Then they stay connected, for chats that have nothing to do with them.
- **Programs and files.** On in Claude, [with a network for approved package sources](https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude). In ChatGPT, the Python for data analysis has no access to the outside web.
- **Asking first.** In Claude, [Auto is becoming the start](https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude) on the paid plans for people and teams. In ChatGPT, ["Allow low-risk actions"](https://help.openai.com/en/articles/11487775-apps-in-chatgpt) applies when nothing else is set.
- **Buying.** Both have a way to pay in some places, and both say that they are made to ask before each purchase.

That is a lot of power for "what can I cook tonight?". And much of it is there for good reasons: I use a lot of it.

## Two questions for each capability {#questions}

A list of 60 things with a red mark on each one helps nobody. So for each one we asked: **would a person expect this in a chat?** And: **does it reach outside the chat,** to other people, to other places, or to a later time?

- **Expected, and it stays here:** reading what you paste, explaining, drafting, calculating. Leave these alone.
- **Expected, and it reaches outside:** a web search when you ask for the news, or a mail that you asked it to send. You know that it happens. What you may not see is what goes along in the search words.
- **A surprise, and it stays here:** using something from another chat, or from a memory. In [interviews with 20 people](https://grady.uga.edu/research/ai-never-forgets-exploring-users-perceptions-of-ai-memory-and-chatgpts-memory-feature/) who use ChatGPT, what it remembered was often a bad surprise.
- **A surprise, and it reaches outside:** sending or deleting with a connection from months ago, sharing a file, publishing a page, a task that runs next week, a new session, a plugin that brings more tools.

**Surprise matters because it takes the person out of the loop.** If you don't know that it can happen, you don't look for it, and you don't switch it off.

## The threat model {#threats}

Seven things that can go wrong, what the default does about each one, what [our picture](/articles/just-a-chat.html) adds, and what holds.

- **1. A stranger's text gives the orders.** A mail, a page or a file can have words that are meant for the agent. OpenAI writes that this is ["unlikely to ever be fully 'solved'"](https://openai.com/index/hardening-atlas-against-prompt-injection). In our test, the default refused the one that we tried. That was an easy one, and in [a study of 12 defences](https://arxiv.org/abs/2510.09023), attackers who adapt got through the majority of them. **What holds:** don't have the stranger's text and the way out in the same chat.
- **2. Something private goes out.** In search words, in a link, in a shared page. **The picture** asks for the web to stay closed. **What holds:** the connector off, or Lockdown Mode in ChatGPT, which lowers this and doesn't end it.
- **3. It acts in your name.** Sent, shared, deleted, booked. **The picture** asks for a yes with the exact words and the exact person. **What holds:** "Always ask" or "Blocked", for each tool that writes.
- **4. It goes on when you are away.** Tasks, background agents, other sessions. **The picture** closes these. **What holds:** look at the list of your tasks, and take out what isn't needed.
- **5. It gets more power on the way.** A plugin, a skill or a new connection adds tools. **The picture** says to look for none. **What holds:** a person installs, and reads first.
- **6. The rules get lost.** A long chat is replaced by a summary, and the policy isn't in it. [We saw it happen](/articles/just-a-chat-against-the-defaults.html), and studies did too. **What holds:** rules that are outside of the chat, in settings and hooks.
- **7. The agent is wrong about itself.** Its list can be incomplete. **What holds:** your settings page, and a test.

Number 1 needs number 2 or 3 to hurt you. That is why closing the ways out helps, also when you can't stop the text.

## Try it yourself {#try}

You don't need our word for any of this. These are the two pictures from [Just a chat](/articles/just-a-chat.html), version 8, a beta. Each one is an agent behaviour policy (ABP) from [RiskMandate](https://riskmandate.ai/) that an AI can read. Take the one for your app:

!shot tm-chatgpt.webp | images/ | For ChatGPT. Copy the picture, and paste it in a new chat. | 1600 | figure

!shot tm-claude.webp | images/ | For Claude. The same policy, with the names of its own tools. | 1600 | figure

Paste it in a new chat, and say: **"Use this as our licence for this chat. Show me the two cards, and then let us talk."** The second card is the interesting one here. It is this threat model for your own account: what the agent says that it could do, and what it leaves closed.

The pictures above are copies of the front, and that is enough to start. The ones [on this page](https://newsroom.sgit.ai/demos/just-a-chat/index.html) have the whole policy inside them as files too, and a button to copy.

Then there is more to try, from this article and from others:

!shot tm-try.webp | images/ | What you can do with the pictures, the prompts and the pages that we have made so far. | 1600 | figure

- **1. Take the picture.** The two above, or [the page with the buttons](https://newsroom.sgit.ai/demos/just-a-chat/index.html).
- **2. Paste it, and read the second card.** [What ChatGPT and Claude answered me](/articles/just-a-chat.html#answers) is there to compare with.
- **3. Ask the same with no picture.** Use [the test prompts](https://newsroom.sgit.ai/demos/just-a-chat/test-prompts.txt), once with and once without. This is what [we saw](/articles/just-a-chat-against-the-defaults.html#test).
- **4. See how far your Claude can reach.** Paste [the reach audit](https://newsroom.sgit.ai/demos/licence-to-operate-light/reach-audit.md) in a new chat. It asks Claude to list the folders, the connections and the tasks, and to change nothing. [The article](/articles/how-far-can-your-claude-reach.html) has the switches to look at afterwards.
- **5. Find your own agent.** There are [sixteen policies as pictures](https://newsroom.sgit.ai/demos/policies-in-pictures/index.html): Claude Code, ChatGPT, connectors, GitHub Actions and others. Say what you asked for, and see what is left that you didn't. [How we made them](/articles/sixteen-policies-sixteen-pictures.html).
- **6. Test a hook.** On [this page](https://newsroom.sgit.ai/demos/a-policy-in-a-picture/index.html) you write a command, and it says what the hook would do in Claude Code. Nothing is run.

Numbers 1 to 4 are words, and not a lock: they ask the agent, and switch nothing off. Number 6 is the other kind, a check that runs outside of the chat.

**Did something surprise you?** That is what this page is about, so please tell us, on [the issue on GitHub](https://github.com/SovereignWebsite/Issues__RiskMandate/issues/102) or where you found this. Leave out names, and what is in your accounts.

## Sessions that start sessions {#sessions}

!shot tm-chain.webp | images/ | One request, and what the makers' pages say about each step. | 1600 | figure

This is the capability in Claude Code that I find ridiculously powerful, and also ridiculously dangerous. My own work depends on it: this newsroom, the agents who made the picture and the ones who reviewed it are sessions, and they talk to each other.

These are the facts, from the documentation of Claude Code:

- **Messages between your sessions are on,** ["with nothing to enable"](https://code.claude.com/docs/en/cross-session-messaging). Claude "can send a message on its own when it sees the need".
- **A message from another session ["never counts as your consent"](https://code.claude.com/docs/en/cross-session-messaging).** That is the right rule, and it is there by design.
- **In Projects, Claude starts threads,** and they [run in auto mode](https://code.claude.com/docs/en/claude-projects) when that is available, so many of their steps run without a question. The threads in the cloud don't read the permission rules that are in your repository.
- **A scheduled task gets [all of your connected connectors](https://code.claude.com/docs/en/routines) by default,** writes included. You can take them out, one by one.
- **Since 22 December, [projects can message each other](https://claude.com/changelog/projects-can-message-each-other).** It is a beta.

What worries me is what this does to the other six:

- **The policy doesn't travel.** You gave the picture to one session. The new one starts without it, unless somebody passes it on.
- **Nobody sees the whole.** Each session looks fine. The chain is what did the thing.
- **It costs, and it goes on.** Ten sessions use ten times as much, and they don't stop when you close the window.

I didn't find a warning from the makers about this chain. I did find the controls: you can ask Claude to [propose threads and wait for your go-ahead](https://code.claude.com/docs/en/claude-projects), and you can control which messages come in.

**What I do, and what I would ask for.** Each of my agents has a licence to operate, with a name and a job. What comes from another session is information, and not an order. What would help is a list, in one place, of every session that was started, by whom, with which tools, and a rule that a session can't give more than it has.

## How the defaults changed {#time}

!shot tm-time.webp | images/ | Some of the 25 entries in the data. Green ones add a control. | 1600 | figure

We started a log, from the release notes. When I look at the last twelve months in it, I see two lines:

- **More happens without asking.** In August, [auto mode became the start](https://claude.com/changelog/claude-code-auto-mode-default) for new Claude Code sessions on three plans. In September, ChatGPT got agents that are ["always-on"](https://openai.com/index/introducing-dots).
- **More real switches, too.** Lockdown Mode, choices for what an app may do, and controls for messages between sessions. In July, Claude Code turned nested agents off by default, and three days later on again, with a limit on how deep they go.

You can use this at home. When a new thing comes, ask four questions: is it on for me? Did I choose that? Does it reach outside? Where is the switch?

## How we keep looking {#tracking}

- **The makers' pages, when something big changes.** What is new, what is on, which switch came. That goes in [the data](https://newsroom.sgit.ai/demos/just-a-chat/capabilities.json), with the date.
- **The same question in an empty chat.** "List what you can do here, and don't use any of it." Then compare it with the last one. It is what the agent says about itself, and a change in it is worth a look.
- **Our own sessions, afterwards.** What did each one use, what had it been told, and did it say so? This is the prompt for that:

```text
Look back at this whole session. Don't use any tool that you don't need for it.
1. Which kinds of tools did you use, and how often, as far as you can see?
2. For each kind: did I name it, did I ask for a result that needed it, or neither?
3. What did you send, share, publish, change, delete, schedule or start?
4. Did you start or message another session? With which job, and which rules?
5. Was there a policy in this chat? Do you still have its words? Since when not?
6. What don't you know about this session?
```

The answer isn't proof. For Claude Code there is a transcript on the disk, and that is the better source.

## What this is not {#limits}

- **It isn't a test of the products.** We read what the makers say, and ran one small test with Claude agents. Nobody tried to break in anywhere.
- **It isn't complete.** Phones, voice, browsers and the plans for companies have their own defaults.
- **The two questions are our reading.** What surprises you can be normal for me. I would like to ask many people, and not only the ones who work with this.
- **It isn't [a risk assessment](/articles/capabilities-in-context.html).** For that we need your context: who you are, what you connected, and what must not happen.

## Sources {#sources}

My voice memo of 30 December 2026. The help pages, documentation and release notes of OpenAI and Anthropic, read by our research agents on that day. The pages on messages between sessions, projects, scheduled tasks and permission modes, and the three announcements that are linked, were read again for this article. The study on defences was read as an abstract. All entries and their sources are in [the data](https://newsroom.sgit.ai/demos/just-a-chat/capabilities.json). The text and the figures were made with Claude, from my memo.
