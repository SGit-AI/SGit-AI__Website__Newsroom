# One chat is one desk: explaining sessions, roles and agents to someone who has just started with ChatGPT or Claude, why a fresh conversation gives better answers, and how a team of agents for selling olive oil is just a map of the work, with code taking over as the process matures, sgit.ai

> A friend who has just started with ChatGPT and Claude still thinks of it as one big conversation that keeps going. Then he lost a conversation, started again, and got a more focused answer. That was not luck. Every conversation is a desk of fixed size: everything said in it stays on the desk, the model reads all of it before each reply, and when it fills up the app summarises the start of it or asks you to begin again. Long before that, topics pile on top of each other and the answers drift. So the first habit is one chat, one job, and a short brief when you start again. The second idea follows from it. An agent is not a different kind of AI: it is the same model with a role, a clean desk and a few tools. To sell a farmer's olive oil direct, I would not use one long chat but four agents, for the shop, the orders, the compliance and the customers, each with only what its job needs, passing work through files the farmer can read. None of that is magic. It starts with a map of the work, as if you were hiring. And the more mature the process, the less of it needs a language model: routine steps become code and small apps, and the model stays where judgement is needed.

*Source: <https://newsroom.sgit.ai/articles/one-chat-is-one-desk.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / One chat is one desk: explaining sessions, roles and agents to someone who has just started with ChatGPT or Claude, why a fresh conversation gives better answers, and how a team of agents for selling olive oil is just a map of the work, with code taking over as the process matures

# One chat is one desk: explaining sessions, roles and agents to someone who has just started with ChatGPT or Claude, why a fresh conversation gives better answers, and how a team of agents for selling olive oil is just a map of the work, with code taking over as the process matures

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-21 · [article v1.1.0, 2 versions](versions/one-chat-is-one-desk.md) · [newsroom v0.14.385](https://newsroom.sgit.ai/admin/versions.html) · agentssessionsrolescontext-windowchatgptclaudebeginnersexplainerolive-oilworkflowsinfographicsarticle

***Abstract:** A friend who has just started with ChatGPT and Claude still thinks of it as one big conversation that keeps going. Then he lost a conversation, started again, and got a more focused answer. That was not luck. Every conversation is a desk of fixed size: everything said in it stays on the desk, the model reads all of it before each reply, and when it fills up the app summarises the start of it or asks you to begin again. Long before that, topics pile on top of each other and the answers drift. So the first habit is one chat, one job, and a short brief when you start again. The second idea follows from it. An agent is not a different kind of AI: it is the same model with a role, a clean desk and a few tools. To sell a farmer's olive oil direct, I would not use one long chat but four agents, for the shop, the orders, the compliance and the customers, each with only what its job needs, passing work through files the farmer can read. None of that is magic. It starts with a map of the work, as if you were hiring. And the more mature the process, the less of it needs a language model: routine steps become code and small apps, and the model stays where judgement is needed.*

**Step 7 of 10.** This article is part of [a guided tour of the olive oil idea](the-olive-oil-tour.md). Next: [Markdown is compression you control](markdown-is-compression-you-control.md).

## In short

- **A conversation is a desk of fixed size.** Everything said stays on it, and the model reads all of it before every reply.
- **A full desk gets squashed.** The app summarises the start or asks you to begin again, and topics mix long before that.
- **One chat, one job.** When the job changes, start again with a short brief. That is why a lost chat can give a better answer.
- **An agent is not magic.** It is the same model with a role, a clean desk and a few tools.
- **A team is a map of the work.** For the olive oil: a shop agent, an orders agent, a compliance agent and a customer agent, with the farmer approving.
- **Mature work needs less AI.** Routine steps become code and small apps; the model stays where judgement is needed.
A new chat has room; two hours later topics pile up; when the desk is full, the start is squashed into a summary.

## The lost conversation

A friend of mine has just started using ChatGPT and Claude. He thinks clearly and asks good questions, and he was in the mode I think many of us start in: there is one big conversation, you talk to it, and it keeps going.

Then something happened that he told me about as bad luck. He had set up an account, lost the conversation, and had to start again. And the new conversation went better. It was more focused, and the answers were more useful.

That was not luck, and it is a good way into the ideas that come next. I tried to explain multiple agents to him, and I could see it was not clicking. So this is the explanation I should have given, with pictures.

## A desk of fixed size

Think of each conversation as a desk. Everything you type goes on the desk. Everything it answers goes on the desk too, and so does every file you paste or upload. Before each reply, the model reads the whole desk, from the first page to the last. It does not remember the conversation the way you do. It rereads it.

The desk has a fixed size, which the vendors call the context window. It is measured in tokens, pieces of words: OpenAI's rule of thumb is that [100 tokens are about 75 words](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them). On ChatGPT the size depends on the plan and the model, from 27,000 tokens on the free plan's quick model to 400,000 on Pro's reasoning model, according to [its pricing page](https://chatgpt.com/pricing). Claude's current models have [a million tokens](https://platform.claude.com/docs/en/about-claude/models/overview), which Anthropic puts at about 555,000 words, and older ones 200,000, which its help centre calls [about 500 pages of text or more](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans).

That sounds like a lot, and for one question it is. But a working session fills it with drafts, retries, corrections, tangents and pasted documents, and all of them stay on the desk, the wrong answers included.

## What happens when it fills

Two things go wrong, one slowly and one suddenly.

The slow one comes first. Researchers have a name for it, context rot. Chroma tested 18 models and found that [performance degrades as the input grows longer](https://www.trychroma.com/research/context-rot), even on easy tasks. An earlier study, [Lost in the Middle](https://arxiv.org/abs/2307.03172), found models use information at the start and the end of a long text better than what sits in the middle. Anthropic's own engineers write that context [must be treated as a finite resource with diminishing returns](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). The desk is not full yet, but the model's attention is spread over everything on it, and your early instructions compete with two hours of other material. The label rules from the morning start to leak into an email to a customer. That is what I mean by mixing concepts.

The sudden one comes when the desk is full. What happens then depends on the app. On paid Claude plans with code execution, Claude [summarises earlier messages](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) to keep going. ChatGPT can tell you the chat has [no room for more messages](https://help.openai.com/en/articles/20001639-why-does-chatgpt-say-context-window-full-or-chat-memory-full) and suggest starting a new one. Either way, the start of the conversation no longer reaches the model as you wrote it. A summary is a photocopy of a photocopy: the decisions survive, the detail and the reasons often do not.

## Start again, with a brief

So the first habit is the one my friend found by accident: one chat, one job. When the job changes, start a new conversation, and bring only what it needs.

Keep going and the desk fills with every topic; start again with a brief and the desk holds only this job.

The way to do it without losing work:

- **1. Ask for a summary.** At the end of a job, ask the old chat to write down what was decided, what is still open, and what to avoid.
- **2. Open a new chat.** Paste the summary as the first message, with the one thing you want now.
- **3. Keep the brief.** Save it in a document, and it becomes the start of every chat on that subject.

What you carry forward is then a choice you made, not whatever happened to stay on the desk. On this newsroom, the agents do exactly this: a long session writes a hand-over into files and a fresh one picks it up, which I described in [compaction we control](compaction-we-control.md).

## Session, role, agent

Once the desk makes sense, agents stop being magic. Four words are enough.

The model, a role, a session and tools add up to an agent: the same model, given a job, a clean desk and a few tools.

- **1. The model.** The engine, the same for every agent. It knows a lot, and it starts each conversation fresh, apart from any memory notes the app adds.
- **2. A role.** The job description you give it at the start: what to do, what to read, what it must never do.
- **3. A session.** One conversation, one desk. It starts empty and ends when the job ends.
- **4. Tools.** What it can touch: a search, a folder, a spreadsheet, a shop, a printer.

An agent is those four together. So ten agents can be ten conversations with one model, each with its own role, its own desk and its own tools. Claude Code, the version for software work, describes its subagents in exactly these terms: each one [runs in its own context window](https://code.claude.com/docs/en/sub-agents) with its own instructions and its own tools.

The analogy I use is a small business that hires through an agency. The agency sends the same kind of capable person every time. What makes one of them the bookkeeper and another the shop assistant is the job description, the desk they sit at, and what they are allowed to touch.

## The olive oil team

Here is a real case. A farmer in Portugal has 400 litres of olive oil and wants to sell it direct, which I mapped in [from the can to the table](from-the-can-to-the-table.md). The work includes a website, orders, labels and couriers, food law and VAT, and customers in three languages.

In one long chat, all of that ends up on one desk. The VAT thresholds sit next to a complaint about a broken bottle, which sits next to the copy for the shop. So I would split it into four jobs, each with its own desk.

Four agents with their own desks pass work through shared files; the farmer reads them and approves.

- **1. The shop agent.** Its desk holds the story, the photos, the stock and the website.
- **2. The orders agent.** Today's orders, the labels and the carrier.
- **3. The compliance agent.** Lot numbers, test results, the label rules and the VAT thresholds.
- **4. The customer agent.** Questions, complaints, returns, and when next year's harvest is ready.
- **5. The farmer.** Approves prices, signs off each batch, and decides what is sent.

They do not share a desk. They share files: the order, the lot number, the price list. The compliance agent never sees the complaints, and the customer agent never edits the label rules. Each one is good at a narrow job because that is all it has in front of it, and the farmer can read every file they pass to each other.

There is a cost. Anthropic measured its own research system, where a lead agent hands parts of a question to other agents: it [scored 90.2% better](https://www.anthropic.com/engineering/multi-agent-research-system) than one agent working alone on their internal test, and used about 15 times the tokens of a chat. For a small business, that is a reason to use agents where the split helps, not everywhere.

## It is a map, not magic

How did I know which four agents to make? Not from anything clever about AI. From a map of the work, the same one you would draw before hiring.

Write down the steps, what goes in and out, who owns each one, a brief for each agent, then watch and fix the brief.

- **1. The steps.** List, sell, pack, ship, label, answer, file.
- **2. In and out.** For each step, what comes in, what goes out, and where it is kept.
- **3. The owner.** A person, an agent, or a piece of code, and who approves it.
- **4. The brief.** A role for each agent: its job, its files, and what it must never do.
- **5. Watch it.** Read what it did, and when it goes wrong, fix the brief, not just the answer.

A step you cannot describe is a step no agent can do well. A good part of the value is in the map, and the map is useful even if no agent ever runs it.

## The more mature, the less AI

The last idea surprises people who are new to this. The better we understand a process, the less of it needs a language model.

Explore in a chat, split into roles, turn steps into workflows, end with small apps and the model at the edges.

- **1. Explore.** At the start, a chat does it all. You are learning what the work is.
- **2. Roles.** Once the jobs are clear, an agent per job, with briefs and files, and a person approving.
- **3. Workflows.** Steps that are the same every time become code: the shipping cost by country, the label with the lot number.
- **4. Small apps.** The routine is software, and the model works at the edges: writing a reply, handling the odd question.

Anthropic's guide to [building effective agents](https://www.anthropic.com/engineering/building-effective-agents) makes a related distinction: workflows are predefined code paths, and they offer predictability and consistency for well-defined tasks. My conclusion goes one step further: once a step is well defined, it often does not need a model at all. Code is cheaper, faster and gives the same answer every time. The olive oil shop already shows the path: the shipping calculator in [the prototype](https://newsroom.sgit.ai/demos/olive-oil-shop/index.html) is plain code, and no agent needs to think about the price of a 2 kg parcel to Spain twice.

So when people tell me agents feel like black magic, my answer is that they are the opposite. They are a way to make the work explicit, one job and one desk at a time, until much of it can be written down as a workflow.

## Try it

For anyone in the place my friend was, three habits:

- **1. One chat per job.** When the subject changes, open a new one.
- **2. A brief at the top.** A few lines: who it is for, what you want, what to avoid. Keep it in a document and reuse it.
- **3. Notice the drift.** When answers start repeating old mistakes or mixing topics, ask for a summary and start fresh.

Both apps now help with the third habit. [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) and [Claude Projects](https://support.claude.com/en/articles/9517075-what-are-projects) keep related chats, files and instructions together, which is a brief that every new chat starts with. Memory features in [ChatGPT](https://help.openai.com/en/articles/8590148-memory-faq) and [Claude](https://support.claude.com/en/articles/11817273-use-claudes-chat-search-and-memory-to-build-on-previous-context) carry some details between chats, but they choose what to keep, and a brief you wrote is a choice you made.

## Limits

- **A model of the idea, not of the machine.** The desk is an analogy. The real mechanism is tokens and attention, and it differs between products.
- **Sizes change.** The context sizes and app behaviour here were read on 21 December 2026 and change often.
- **The figures are illustrations.** The desks and the bars for model and code show the idea, not measurements.
- **The olive oil team is a design.** It is the plan from the earlier article, not a running business.

## Sources

- My message of 21 December 2026, about a friend who is new to ChatGPT and Claude, summarised here without his name
- Context: [OpenAI on tokens](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), [ChatGPT pricing and limits](https://chatgpt.com/pricing), [Claude models](https://platform.claude.com/docs/en/about-claude/models/overview), [Claude context window by plan](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans)
- Long chats: [Chroma, context rot](https://www.trychroma.com/research/context-rot), [Lost in the Middle](https://arxiv.org/abs/2307.03172), [Anthropic, effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), [Claude usage and length limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), [ChatGPT context window full](https://help.openai.com/en/articles/20001639-why-does-chatgpt-say-context-window-full-or-chat-memory-full)
- Agents: [Claude Code subagents](https://code.claude.com/docs/en/sub-agents), [Anthropic's multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), [building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- Projects and memory: [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt), [ChatGPT memory](https://help.openai.com/en/articles/8590148-memory-faq), [Claude Projects](https://support.claude.com/en/articles/9517075-what-are-projects), [Claude memory](https://support.claude.com/en/articles/11817273-use-claudes-chat-search-and-memory-to-build-on-previous-context)
- All read on 21 December 2026

Ours:

- [from the can to the table](from-the-can-to-the-table.md)
- [compaction we control](compaction-we-control.md)
- [Markdown is compression you control](markdown-is-compression-you-control.md)
- [lock the workflow in code](workflows-locked-in-code.md)
- [a factory for makers](a-factory-for-makers.md)

## Threads

Agents & policy[This article as a graph →](graphs.md#one-chat-is-one-desk)

### Builds on

- [The olive oil tour: ten articles in reading order, how they connect, where they pull against each other, and a prompt to paste into ChatGPT or Claude so your conversation starts from where we are](the-olive-oil-tour.md) Ten articles in reading order, from one can of olive oil to a factory for makers, and a prompt to debate it with ChatGPT or Claude.
- [Markdown or raw text to save tokens? A friend's question, and my answer that the format matters far less than what you choose to keep, because Markdown, JSON and graphs are compression you control, measured on this newsroom's own files](markdown-is-compression-you-control.md) Markdown or raw text to save tokens? On our files the format moves the count by about 15%; what you choose to keep moves it 20 times.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [From the can to the table: mapping how a farmer in Portugal could sell 400 litres of olive oil straight to the people who want it, with the law, the costs, a prototype shop and an agent team](from-the-can-to-the-table.md) 400 litres of olive oil: bulk pays €1,200 to €1,540; bottles sold direct could leave up to €7,550. The law, the costs, four routes and a prototype shop.
- [Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow](workflows-locked-in-code.md) A CRM for every cell on the file system, CRMs of CRMs, and workflows locked in code, so an agent finds no path to send an email outside the flow.
- [A factory for makers: selling the workflows we build for one farmer to the many farmers and craftsmen who already have products and customers, open source and Creative Commons, with sovereignty and no lock-in, so we never become the next middleman](a-factory-for-makers.md) The workflows we build for one olive oil farmer can serve many farmers and craftsmen: open source, sovereign, copy it, we run it or we build it, no lock-in.

### Continued by

- [The olive oil tour: ten articles in reading order, how they connect, where they pull against each other, and a prompt to paste into ChatGPT or Claude so your conversation starts from where we are](the-olive-oil-tour.md) Ten articles in reading order, from one can of olive oil to a factory for makers, and a prompt to debate it with ChatGPT or Claude.
- [From the can to the table: mapping how a farmer in Portugal could sell 400 litres of olive oil straight to the people who want it, with the law, the costs, a prototype shop and an agent team](from-the-can-to-the-table.md) 400 litres of olive oil: bulk pays €1,200 to €1,540; bottles sold direct could leave up to €7,550. The law, the costs, four routes and a prototype shop.
- [A factory for makers: selling the workflows we build for one farmer to the many farmers and craftsmen who already have products and customers, open source and Creative Commons, with sovereignty and no lock-in, so we never become the next middleman](a-factory-for-makers.md) The workflows we build for one olive oil farmer can serve many farmers and craftsmen: open source, sovereign, copy it, we run it or we build it, no lock-in.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 728 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=728)

**Posting this article on LinkedIn?** The cover is [one-chat-is-one-desk.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/one-chat-is-one-desk.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (119 of 150 characters): One chat is one desk: sessions, roles and agents explained for people new to ChatGPT and Claude, with an olive oil team

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/one-chat-is-one-desk.html)*
