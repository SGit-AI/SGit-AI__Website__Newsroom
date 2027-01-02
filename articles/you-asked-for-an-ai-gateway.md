# You asked for an AI gateway. Start with the return on your tokens, and the gateway will have less to do, sgit.ai

> A founder asked on LinkedIn for an AI gateway: many agents, several providers, and tons of tokens. I understand the request, and I wouldn't start there. A gateway sees a call when the tokens are already in it, and it doesn't know what the agent is trying to do. Start with the behaviour: what is each agent for, what should it read, when does it start again, and what is the result worth? That is what we do at RiskMandate with the Agent Behaviour Policy and the Licence to Operate. It gives you a return with no gateway at all, and it makes a gateway much more effective if you add one. And if you use Claude, you already have a lot of it.

*Source: <https://newsroom.sgit.ai/articles/you-asked-for-an-ai-gateway.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / You asked for an AI gateway. Start with the return on your tokens, and the gateway will have less to do

# You asked for an AI gateway. Start with the return on your tokens, and the gateway will have less to do

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2027-01-01 · [article v1.1.1, 3 versions](versions/you-asked-for-an-ai-gateway.md) · [newsroom v0.15.39](https://newsroom.sgit.ai/admin/versions.html) · ai-gatewaytokensroicostfinopsagent-behaviour-policylicence-to-operateriskmandateclaudeclaude-codesessionsgovernancearticle

***Abstract:** A founder asked on LinkedIn for an AI gateway: many agents, several providers, and tons of tokens. I understand the request, and I wouldn't start there. A gateway sees a call when the tokens are already in it, and it doesn't know what the agent is trying to do. Start with the behaviour: what is each agent for, what should it read, when does it start again, and what is the result worth? That is what we do at RiskMandate with the Agent Behaviour Policy and the Licence to Operate. It gives you a return with no gateway at all, and it makes a gateway much more effective if you add one. And if you use Claude, you already have a lot of it.*

Small desks, clear jobs, and a gate that has little to do. Made with Nano Banana 3.

## In short

- **Somebody who asks for an AI gateway is asking for control:** of the cost, the data and the agents.
- **The question to start with is the return.** What did we get for these tokens?
- **The agent's own layer has the context.** It knows the task. The gateway sees a request.
- **Splitting the work into small sessions** is where we got our big improvement.
- **If you use Claude, you already have a lot of a gateway,** and there is a real one in the box.
- **Write the Agent Behaviour Policies first,** as a pilot with three agents.
- **Then add a gateway,** if you can name what is missing. It will work much better.

## The request

This week a founder asked on LinkedIn for help to find an AI gateway. They run different agents on several providers, and they burn tons of tokens. They want routing, budgets for each agent, and a set of judges that picks the right model before each call. It has to run on their own infrastructure, and add very little latency.

It got more than 170 comments. So this is a problem that a lot of people have.

A gateway is a proxy. All the calls to the models go through it. When somebody asks for a proxy, I hear something else: "I have agents running, and I don't feel in control of them". In general that is about three things: what they cost, what data leaves, and who is responsible for what they do.

These are the right worries. I just think that the gateway is the second step.

## Ask for the return, not for the price

"We burn tons of tokens" doesn't tell me if that's good or bad. What did you get for them?

An agent that reads a million tokens and finds the fraud is cheap. An agent that uses forty thousand to answer "where is my order?" has an engineering problem. On a token dashboard the first one looks like the bad one.

The FinOps Foundation says it in one line: "[Measure the use case, not the token.](https://www.finops.org/framework/technology-categories/ai/)" So the number to look at is the cost for each good result. To calculate it, somebody has to write down what the agent is for, and what a good result is.

**And that's the moment when you start to ask the right questions.** Does this agent need to read all of that? Does it need this model? Does it need a model at all? Is anybody using what it makes?

None of these is a question about a gateway.

## Where it usually goes wrong

- **1. The controls are in the wrong place.** When a call arrives at the gateway, the tokens are already in it. The agent already read the file, and the session is already too long. The gateway can block it, limit it, or send it to another model. The waste happened before.
- **2. The gateway doesn't have the context.** It sees a request with a lot of text. It doesn't know if this is a research that should be expensive, or a small question with a huge history behind it. That's why people want judges: something has to guess. The agent's own layer doesn't have to guess, because it knows the task.
- **3. The target is zero.** They want the gateway to stop every leak and every wasted token, so it becomes a big project. I'm pragmatic here. If you reduce the cost and the risk by a good part, in a couple of weeks, that's a win. Then you do the next part.

There is also a detail about judges that change the model on every call. With Claude, "[each model has its own cache](https://code.claude.com/docs/en/prompt-caching)". If you change the model in the middle of a long session, the whole conversation has to be processed again. So a cheaper model can cost more. Choose the model for each task, and not for each call.

## What we saw with our own agents

We run a lot of agents. When one of our agents counted the public repositories of [our estate](types-seats-and-sessions.md) in November, it found about 390 different seats. And we used to hit the limits of our accounts much faster than we do today, with fewer agents.

**What changed is that we stopped having massive long sessions.** Each agent has one job, its own session, and its memory in files in a Git repository. When a session gets long, it writes down what matters, and a fresh one continues.

Why does that make such a difference? Because a model doesn't remember. Every turn sends the whole conversation again. Anthropic's own page says it: "[a one-line question in a session that has been open all day still draws usage for the whole conversation](https://code.claude.com/docs/en/costs)".

I have to be honest here: we never measured the whole effect properly, before and after, over all our agents. These are the pieces that we did measure:

- **99.4% of the tokens of one long session** went into [reading itself again](compaction-we-control.md).
- **86% less to read on each turn,** [after one hand-over](route-the-reads.md) to a fresh session: from 859,600 tokens to 118,600.
- **106 times in one project** an agent handed its job to [a fresh session](agents-that-retire-themselves.md).

And you can calculate it. Take 300 turns of work, where each turn adds 2,000 tokens. Do it in one session, or in sessions of 50 turns that start with a good hand-over note:

The same 300 turns, in one session or in several. A calculation, not a measurement.

**With six sessions, the model reads 73% fewer tokens.** The bill doesn't fall by the same amount, since repeated text comes from a cache that is much cheaper. With the prices that Anthropic has for its current Opus and Sonnet models, the input costs 58% less.

Look at the last line too. With 60 very small sessions the input costs more again, because each one has to start and read its notes. So "more agents" is not the answer. Anthropic says that agent teams use "approximately 7x more tokens" than a normal session, when the teammates work in plan mode. Split where the work splits.

**No gateway can do this for you.** It's a decision about how the work is organised.

## Who decides what

So for me the separation is clear:

What belongs in the agent's own layer, and what belongs in a gateway.

**At the edge, where the agent runs,** you put what needs context: what it's for, what it can read, which model for which task, when it starts again, and when a small program is enough.

**In the gateway** you put what has to be central: the keys, a hard limit on the money, the rate limits that agents share, what happens when a provider is down, and one log. One agent can't see what the others are using, so that can't be done at the edge.

**Data leakage needs both.** The edge stops the agent from reading the file. The gateway looks at what goes out.

The edge has its weak side as well. If an agent can change its own rules, they are only advice. So the rules need an owner who is not the agent, and a hard limit in the gateway is a good safety net.

## What we do at RiskMandate

This is what we do at [RiskMandate](https://riskmandate.ai/), so you know where I'm coming from.

We write an **[Agent Behaviour Policy](https://riskmandate.ai/agent-behaviour-policy.html)** for each agent, the ABP. It says what the agent is for, what it can reach, what it's allowed to do, and which checks keep each rule. We also want to add [a row for the cost](the-cost-of-your-agents.md): what is one unit of work, how many tokens should it take, and with which models.

Then comes the **[Licence to Operate](every-agent-on-the-map-needs-a-licence.md)**, the LtO. A person with a name looks at the ABP and at the evidence, and says: yes, this agent can run, for this job.

For one agent it can look like this. The agent and its numbers are made up:

One agent, seven rows, and who keeps each one. A made-up example.

Look at the last column. **You write the ABP once, and each row goes to the place that can keep it.** It can be a hook on the machine, a setting from the provider, or a rule in the gateway. So when you change the gateway, or remove it, you still have the policy.

That's also why a gateway works better with an ABP. Now it has the context that was missing. It doesn't need to guess if 40,000 tokens are too many, because the policy says what is normal for this agent.

## If you use Claude, you already have a lot

This is the part that I see people miss. Before you buy or install a proxy, look at what your provider has. With Claude it's a lot.

**With no proxy at all:**

- **Spend limits and rate limits** for the organisation and, if you use the API, for [each workspace](https://platform.claude.com/docs/en/manage-claude/workspaces). Give a workspace to each team or group of agents, and you have a budget for each.
- **Cost and usage reports,** and [OpenTelemetry](https://code.claude.com/docs/en/monitoring-usage) from Claude Code into your own tools.
- **[Managed settings](https://code.claude.com/docs/en/admin-setup)** that win over the settings of the user: which models, how much effort, which tools, which MCP servers, and which hooks run.
- **Hooks.** They run before and after each action of the agent, and they are normal programs. Ours shows [the tokens under each answer](the-tokens-hook.md), and it took 132 lines.

**And there is a real gateway.** It's called [Claude apps gateway](https://code.claude.com/docs/en/claude-apps-gateway), you host it yourself, and it's included in the `claude` program. Your people sign in with the company account, and nobody has an API key on the laptop. It has models for each group, [a limit on the spend of each developer](https://code.claude.com/docs/en/claude-apps-gateway-spend-limits), and it changes to another upstream when one fails.

What I like is how it sees its own job. The page says: "[The gateway decides where requests go, not which model the developer selects](https://code.claude.com/docs/en/gateways)". And it also delivers the managed settings to each machine. So it's a gateway that brings the rules to the edge. That's the right design.

It has limits. It's for Claude models only. People sign in with a browser, so for CI pipelines Anthropic says to connect directly to the provider. And we haven't run it ourselves: what I say here is from the documentation.

**So use Claude better first.** This is what I'd do before anything else:

- **1. One job for each session.** Start a new one when the job changes.
- **2. Put the memory in files,** in Git, and keep the instructions short.
- **3. Hand over before the session gets long.** We do it at about 300,000 tokens.
- **4. Use a program where a program is enough.** A hook can cut a log of 10,000 lines down to the errors, before the model sees it.
- **5. Choose the model for the task,** and keep it for the whole session.
- **6. Look at your cache.** How many of your tokens are cache reads? If it's low, start there.
- **7. Give each group of agents its own workspace,** with its own limit.

## Three ways to run it

- **1. No gateway.** ABPs, hooks, and the limits of the provider. This is where I'd start, and a lot of teams can stay here.
- **2. The gateway of your provider.** When you use one provider in general, and you want one sign-in, one place for the keys, and limits for each person.
- **3. Your own gateway.** When you have several providers, a budget that they share, or a network where everything has to go through one door. [LiteLLM](https://docs.litellm.ai/docs/a2a_iteration_budgets) and [Bifrost](https://docs.getbifrost.ai/features/governance/virtual-keys) are two that you can host, and both document budgets. We haven't tested them.

The founder who asked has several providers, so they will probably end up with number 3. I'd still do number 1 first. Everything that you learn there goes into the gateway later, and nothing is lost.

## For the CISO

You probably care more about the data than about the tokens. The same order works for you.

A gateway tells you what was sent to the model. It doesn't tell you what the agent can reach, what it did with a tool on the laptop, or why it was doing it. The ABP has that, and the LtO tells you who said yes.

And there's a nice side effect. **An agent that reads less also leaks less.** When you take away the files that an agent doesn't need, you reduce the cost and the risk with the same change. That makes it a lot easier to get the budget for security.

## Start with a pilot

You don't need a big project to see if I'm right:

- **1. Count.** Cost for each agent, and how much of it is cache. If all your agents share one key, give each one its own first.
- **2. Take your top three agents by cost.**
- **3. Write an ABP for each one.** One page: what it's for, what it reads, which model, and what a result should cost.
- **4. Split the long sessions,** and put the memory in files.
- **5. Run it for two weeks,** and compare the cost for each good result, not only the total.
- **6. Now ask about the gateway.** You'll have a short list of what is missing, and that's what you need to choose one.

If the numbers don't move, you lost two weeks, and you have three good descriptions of what your agents do. That is worth having anyway.

## What we still have to do

We haven't pushed this as far as we can, because tokens weren't our big problem. Two things are next on my list:

- **Measure it properly.** A before and after, for each agent, with the cost for each result.
- **Distribute the work across our accounts.** Today [four accounts share one list of issues](four-accounts-one-list.md), and a person decides who does what. I'd like the work to go where there is room and the right context. That is a question of workflow, and the ABP of each agent already says where it can run.

If you have a lot of agents and you can tell me your cache rate, I'd love to compare.

## Sources

- My messages and voice memo of 1 January 2027, and a public question on LinkedIn from the same week. The person isn't named here.
- Anthropic's documentation, read on 1 January 2027: [costs](https://code.claude.com/docs/en/costs), [prompt caching](https://code.claude.com/docs/en/prompt-caching), [gateways](https://code.claude.com/docs/en/gateways), [Claude apps gateway](https://code.claude.com/docs/en/claude-apps-gateway), [administration](https://code.claude.com/docs/en/admin-setup), [workspaces](https://platform.claude.com/docs/en/manage-claude/workspaces) and [pricing](https://platform.claude.com/docs/en/about-claude/pricing).
- [FinOps for AI](https://www.finops.org/framework/technology-categories/ai/), by the FinOps Foundation.
- The calculation: 300 turns, and 2,000 new tokens in each. One session starts with 30,000 tokens. The split sessions start with 40,000, because of the hand-over note. A cache read costs 0.05 and a cache write 1.25 of the normal input price. Output isn't included, since it's the same in all of them. Breaks that empty the cache aren't included either.
- Our own measurements are in the articles that are linked above.

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#you-asked-for-an-ai-gateway)

### Builds on

- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [Route the reads, keep the reasoning: a reply to Khadija Akhtar on Spotify's shunt plugin, what its 90% measures, and how we use hooks, CI gates and session refresh to keep agents in policy and their bills down](route-the-reads.md) A reply on Spotify's shunt plugin: hooks made its routing stick, ours enforce behaviour policies, CI gates check after, and refreshing sessions cuts re-reads.
- [Agents that retire themselves: how the Storm Charles team's agents handed their roles to fresh sessions 106 times in 147 sessions, each one leaving a hand-over note and starting again from a short pack written by the librarian, why a fresh session read 53% to 84% less on every call, the one hand-over that broke something, and why starting again is cheaper than remembering](agents-that-retire-themselves.md) How the storm team's agents handed their roles to fresh sessions 106 times, starting again from a librarian's pack and a note.
- [The cost of your agents: a RiskMandate partner integration, where a company that reads agent logs and token spend meets the behaviour policy that says what each agent is for, and together they can say whether the spend is right](the-cost-of-your-agents.md) A cost tool sees what agents spent; a behaviour policy says what each is for. Together they say whether the spend is right.
- [Every agent on the map needs a licence: Alan Lin's count of insurance's AI agents, why every one of them makes decisions, and why behaviour policies and a licence to operate come before the insurance](every-agent-on-the-map-needs-a-licence.md) 31 of 133 insurance startups are agent-native, on the calls and claim files. Every one makes decisions, so each needs a licence and a behaviour policy first.
- [The tokens hook: a token behaviour policy that shows what every session reads, caches, writes and costs, why a prompt cannot do it, and a brief for tokens.hook.sgit.ai](the-tokens-hook.md) A token behaviour policy as a 132-line hook: the user sees what each session reads, caches and costs; a prompt cannot do it.
- [Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 805 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=805)

**Posting this article on LinkedIn?** The cover is [you-asked-for-an-ai-gateway.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/you-asked-for-an-ai-gateway.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (103 of 150 characters): You asked for an AI gateway. Start with the return on your tokens, and the gateway will have less to do

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/you-asked-for-an-ai-gateway.html)*
