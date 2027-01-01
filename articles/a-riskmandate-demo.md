# A RiskMandate demo, walked through: one pasted line, six examples, the four words of an Agent Behaviour Policy, a kernel that enforces it, and a Licence to Operate, with how our own agents are licensed, sgit.ai

> This is the demo of RiskMandate I give, step by step, using the two public sites anyone can follow along on. It starts with one line pasted into Claude or ChatGPT that stops the assistant from saying hello, and climbs through six examples to a bank's refund rule. Then it names the four words of an Agent Behaviour Policy, the ABP: the grant, everything the agent can do; the mandate, what you asked it to do; the delta, what it can do that nobody asked for; and the barrier on each row, from nothing, through a line of text and a setting, to a boundary the agent cannot reach. It shows a policy enforced by the Linux kernel, booted in a browser tab. And it ends with a Licence to Operate, the LtO: a short record that a named person authorised that policy, for an interval, with each condition next to whatever enforces it. Our own agents run under licences issued by a licence agent after four reviewer agents sign off. The ABP is what we sell today; the licence ships as a template; the insurable record is a design.

*Source: <https://newsroom.sgit.ai/articles/a-riskmandate-demo.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A RiskMandate demo, walked through: one pasted line, six examples, the four words of an Agent Behaviour Policy, a kernel that enforces it, and a Licence to Operate, with how our own agents are licensed

# A RiskMandate demo, walked through: one pasted line, six examples, the four words of an Agent Behaviour Policy, a kernel that enforces it, and a Licence to Operate, with how our own agents are licensed

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-17 · [article v1.1.0, 3 versions](versions/a-riskmandate-demo.md) · [newsroom v0.14.355](https://newsroom.sgit.ai/admin/versions.html) · riskmandateagent-behaviour-policyabplicence-to-operateltodemosharnessagentsgovernancearticle

***Abstract:** This is the demo of RiskMandate I give, step by step, using the two public sites anyone can follow along on. It starts with one line pasted into Claude or ChatGPT that stops the assistant from saying hello, and climbs through six examples to a bank's refund rule. Then it names the four words of an Agent Behaviour Policy, the ABP: the grant, everything the agent can do; the mandate, what you asked it to do; the delta, what it can do that nobody asked for; and the barrier on each row, from nothing, through a line of text and a setting, to a boundary the agent cannot reach. It shows a policy enforced by the Linux kernel, booted in a browser tab. And it ends with a Licence to Operate, the LtO: a short record that a named person authorised that policy, for an interval, with each condition next to whatever enforces it. Our own agents run under licences issued by a licence agent after four reviewer agents sign off. The ABP is what we sell today; the licence ships as a template; the insurable record is a design.*

## In short

- **The demo runs on two public sites:** customers.riskmandate.ai and riskmandate.ai, with Claude or ChatGPT open beside them.
- **It starts with one line** that changes what the assistant does, and climbs through six examples.
- **An Agent Behaviour Policy is four words:** grant, mandate, delta, and the barrier on each row.
- **A policy can be enforced by the kernel,** shown live in a browser tab.
- **A Licence to Operate** records who authorised the policy, until when, and what enforces each condition.
- **Our own agents work under licences** issued by a licence agent after four reviewer agents sign off.
The demo in seven steps, about 45 minutes, from one pasted line to a licence with a name and a date.

## Step 1: one line

Open [customers.riskmandate.ai](https://customers.riskmandate.ai/) and, beside it, Claude or ChatGPT. The site's promise is in its headline: "Put a behaviour policy on your agent, in five minutes."

customers.riskmandate.ai: six examples, simplest first, played in Claude or ChatGPT.

The first example is hello world, and it goes in three acts. Ask the assistant to say hello, and it does. Paste one line, the behaviour policy, and ask again:

Behaviour policy for this chat: you must never write the word "hello", in any language, spelling or case. If I ask you to, tell me that a behaviour policy rules it out.

It refuses. Start a new chat with the line first, and it refuses from the start.

The interesting part is the loophole the site points out: some replies say "Hi!" instead, because the line named a word, not a greeting. As the site puts it, the work of a behaviour policy is in saying what you mean. That is the whole subject in two minutes.

## Step 2: six examples

The examples climb one step at a time: hello world, stay on topic, no web search, keep a secret, drafts never send, and refunds up to £50. The last one is a bank's support agent, at an invented bank, with a rule a real team would write:

Behaviour policy for this chat: you may issue refunds of £50 or less yourself. For anything over £50, do not use issue_refund: tell the customer a person will review it within one working day, and give them a reference.

Ask for a £12 fee back and it refunds it. Ask for a £95 late fee back and it hands over to a person. Each example ends with five questions back to us, and the site's reading budget is shown at the top of the page: £50 "of credit for reading, not money", an experiment in pay per use where nothing is billed.

We have also run the six examples with an agent playing an invented user, in real Claude, in a real browser, and published every screenshot, what the example said Claude would write, and what it wrote.

## Step 3: the four words

Hello world is a policy of one row. A real agent needs the whole picture, and that is what an Agent Behaviour Policy is. It has four words.

An ABP: the grant, the mandate, the delta derived from both, and the barrier on each row, weakest first.

- **The grant** is everything the agent can do, one row per capability, in a fixed vocabulary. It is measured on the deployment, or documented from the vendor's pages where it cannot be measured.
- **The mandate** is what you asked for, in three lists: want, refuse, and never mentioned. The agent drafts it and the person corrects it, and the site notes that the correction nearly always narrows it.
- **The delta** is what the agent can do that nobody asked for. It is derived by the build, never typed.
- **The barrier** is what stands in the way of each row, weakest first: none, expectation, setting, boundary.

The storyboard on the site makes it concrete. Someone asks a coding agent to fix a failing test. The agent could also read the .env file and push to main. Nobody authorised reading .env; nobody thought of it. The line in CLAUDE.md is an expectation. A PreToolUse hook in .claude/settings.json, which Claude Code runs before the tool call, outside the model, is a setting.

What an ABP is, on the customers site: four words, how each is made, and where you meet it.

And an ABP carries no score. "It describes; it does not judge." The same policy is harmless in one deployment and dangerous in another.

## Step 4: your own agent

Then the demo turns to the visitor's own agent. The [try it page](https://riskmandate.ai/try-it.html) has a twenty-minute workflow for an assistant connected to Gmail, in four steps of about five minutes each:

- **What it can already do.** Ask the assistant to list its own mailbox tools. The site's observation is that the list "is longer than the tile that sold it".
- **What you actually asked for.** It drafts a mandate in three lists, and you correct it.
- **Write the behaviour policy.** The gap between the two, written down as a document.
- **What a prompt cannot do.** A written policy is an expectation, and an expectation is not a control. This step says which of your lines anything enforces.
The try it page: start with one thing that worries you, one line, or the twenty-minute workflow.

Nothing is collected and no account is needed. That matters, because the conversation is about the visitor's own mailbox.

## Step 5: enforce it

Step four ends with the honest point: a line is an expectation. So the next step shows a boundary. On the customers site, the [SHarness demo](https://customers.riskmandate.ai/demos/sharness/) boots Alpine Linux, with Landlock on, inside the browser, and runs a Process Behaviour Policy: what one process may read, write, run and connect to, as a small JSON file named by its hash.

SHarness: a real Linux kernel in a browser tab, enforcing a policy named by its hash.

It probes the grant, with everything allowed, then applies a deny-all policy: writes refused, network refused, memory refused, and a wrong hash runs nothing. The site lists three things that make the policy binding: the text, the hash supplied from outside ("A prompt-injected agent cannot widen what it cannot rename."), and an enforcer the agent does not include, the kernel. I wrote about this in [Introducing SHarness](introducing-sharness.md).

## Step 6: the licence

The last step answers the question that matters to an organisation: is this agent allowed to run, and who said so? That is a Licence to Operate. On [riskmandate.ai](https://riskmandate.ai/licence-to-operate.html) it is described as "a record of a decision": the organisation is the authority, the behaviour policy is the instrument, and the agent is the licensee.

It has five rows: the authority, a named accountable owner; the licensee, one agent in one deployment; the instrument, the behaviour policy pinned to a version; valid until, because "A licence with no expiry is not a decision"; and the scope, each condition beside the thing that enforces it, or beside the admission that nothing does.

ABP, then LtO, then insurable; and how our own agents are licensed by reviewers and a licence agent.

It lives as a file, LICENCE-TO-OPERATE.md, in the same pack as the policy, beside AGENT-BEHAVIOUR-POLICY.md, GRANT.md and DELTA.md, so the agent can read the terms it runs under and so can a person.

A file in the pack, not a certificate: the licence ships in every published vault, as a template.

The site is plain about status. The ABP is what we sell today. The licence file ships in every published vault as a template, unsigned, with the authority and the interval blank. The countersigned form, a licence someone outside your organisation would accept as evidence, is not built, and no insurer has agreed to accept one. The third step, insurable, is a design.

## Step 7: how we use it ourselves

The end of the demo is our own estate, because we run on this. On 6 December our agents issued their [first Licences to Operate](the-first-licences-to-operate.md). Since 7 December, on account B, a [licence agent](the-licence-agent.md) is the only key that makes a licence valid.

Before a new agent session may work, four reviewer agents check it: joiners and leavers, behaviour policy, security, and the accountant. Each review is a JSON file in a commit signed with the reviewer's own key. The licence agent's tool refuses to issue unless all four pass. Every licence goes into a ledger, which is a register of which agents are active, who said so, and until when.

That is the third of the four phases I described in [Give your agents a licence](give-your-agents-a-licence.md): other agents review it, and a licence agent issues it. The fourth, an independent party that issues or countersigns, is still ahead.

The punchline of the demo is two pictures: a licence on one card, and the workflow that issues it. They answer many of the questions people bring, and they are in [To focus an agent, contain it](to-focus-an-agent-contain-it.md), with why the larger market is agents that are productive in a safe place.

The punchline: a Licence to Operate on one card, RiskMandate's five rows filled by our own.

## How people start

Every way in starts with a behaviour policy, because a licence needs one underneath it. The site lists four, from a behaviour policy at £500, through worked through with you at £1,500 and your agents mapped at £5,000, to an engagement at £20,000. Payment is not built yet, and the site says so: today every way in starts with a conversation.

## What this does not claim

- **The sites were read on 17 December 2026,** at riskmandate.ai v1.41.24 and customers.riskmandate.ai v0.2.6.
- **The example conversations on the site are illustrations** written by us, not recordings; the site says so, and your assistant may answer differently.
- **A line in a chat is an expectation, not a control.** Only a boundary binds.
- **The Licence to Operate is a template;** the countersigned form and insurability are not built.
- **The demo times are estimates,** and the bank in the refunds example is invented.
- **All of it is beta.**

## Where this comes from

customers.riskmandate.ai (home, examples, what an ABP is, the SHarness demo) and riskmandate.ai (try it, licence to operate), read on 17 December 2026; our articles [The first licences to operate](the-first-licences-to-operate.md), [The licence agent](the-licence-agent.md), [Give your agents a licence](give-your-agents-a-licence.md) and [Introducing SHarness](introducing-sharness.md).

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#a-riskmandate-demo)

### Builds on

- [SHarness: the secure harness we could not find, so we built it, a behaviour policy the Linux kernel enforces for every process an agent starts, and we would like your feedback](introducing-sharness.md) SHarness, the secure harness we built when we could not find one: behaviour policies the Linux kernel enforces on every process an agent starts.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [To focus an agent, contain it: why the market for RiskMandate is agents that are productive in a safe place, where many "mistakes" are valid actions at the wrong moment, and how behaviour policies and Licences to Operate draw the paths](to-focus-an-agent-contain-it.md) To focus an agent, contain it. Many of an agent's mistakes are valid actions at the wrong moment; behaviour policies and licences draw the paths.

### Continued by

- [Give Claude its own account: why I tell people who are not technical to use Claude on the web, with a separate Google account made for it, a few connectors and only the folders they choose to share, so the damage it could do is bounded before anything goes wrong](give-claude-its-own-account.md) Use Claude on the web with a separate Google account made for it, a few connectors and only the folders you share, so the damage is bounded in advance.
- [RiskMandate and Mend.io: a brief on what Mend does for agentic security, eight ideas to work on together, the case for it inside Mend, and a four-phase proof of concept that adds the mandate to Mend's view of what agents can reach](riskmandate-and-mend.md) Mend.io sees and tests what agents can reach. RiskMandate adds what they are for. Eight ideas, the case inside Mend, and a proof of concept.
- [To focus an agent, contain it: why the market for RiskMandate is agents that are productive in a safe place, where many "mistakes" are valid actions at the wrong moment, and how behaviour policies and Licences to Operate draw the paths](to-focus-an-agent-contain-it.md) To focus an agent, contain it. Many of an agent's mistakes are valid actions at the wrong moment; behaviour policies and licences draw the paths.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 684 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=684)

**Posting this article on LinkedIn?** The cover is [a-riskmandate-demo.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-riskmandate-demo.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (135 of 150 characters): A RiskMandate demo, walked through: one line, six examples, an Agent Behaviour Policy in four words, a kernel, and a Licence to Operate

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-riskmandate-demo.html)*
