# Gemini on a Workspace account: a map of the ways a team on Google Workspace Business Starter can use Gemini 4 Neon and Antigravity in the cloud, with seats, agent accounts and repositories, what is true in my assumptions, what is not, and where I would start, sgit.ai

> After the article on Gemini Neon in the team, I tried to work out how to bring Gemini and Antigravity in the way we already bring in Claude and ChatGPT. Every account we have is on Google Workspace Business Starter, which we use for sign-in and storage. I have no personal Google accounts. I expected to buy seats, assign them to people and to agent accounts, and have those agents work in the cloud through our repositories and vaults, not on my laptop. That is not how it works today. Google sells AI through three separate worlds: consumer plans for personal accounts, Workspace editions and add-ons, and Google Cloud. Antigravity's paid limits live in the first and the third. Workspace accounts get only a starter quota, and the AI add-on that raises Gemini limits cannot be bought on Business Starter. Some of my assumptions were wrong. Editions can be mixed per user through Google sales or a partner, and Business Starter already has basic access to Neon in the Gemini app. This article maps the cloud routes that exist, the dead ends, and the first step I would take: an API key on a paid Cloud project, used by an agent that works through branches and pull requests.

*Source: <https://newsroom.sgit.ai/articles/gemini-on-a-workspace-account.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Gemini on a Workspace account: a map of the ways a team on Google Workspace Business Starter can use Gemini 4 Neon and Antigravity in the cloud, with seats, agent accounts and repositories, what is true in my assumptions, what is not, and where I would start

# Gemini on a Workspace account: a map of the ways a team on Google Workspace Business Starter can use Gemini 4 Neon and Antigravity in the cloud, with seats, agent accounts and repositories, what is true in my assumptions, what is not, and where I would start

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-15 · [article v1.1.0, 3 versions](versions/gemini-on-a-workspace-account.md) · [newsroom v0.14.339](https://newsroom.sgit.ai/admin/versions.html) · geminigemini-4-neonantigravitygoogle-workspacelicensingseatsagent-accountscloud-agentsfollow-uparticle

***Abstract:** After the article on Gemini Neon in the team, I tried to work out how to bring Gemini and Antigravity in the way we already bring in Claude and ChatGPT. Every account we have is on Google Workspace Business Starter, which we use for sign-in and storage. I have no personal Google accounts. I expected to buy seats, assign them to people and to agent accounts, and have those agents work in the cloud through our repositories and vaults, not on my laptop. That is not how it works today. Google sells AI through three separate worlds: consumer plans for personal accounts, Workspace editions and add-ons, and Google Cloud. Antigravity's paid limits live in the first and the third. Workspace accounts get only a starter quota, and the AI add-on that raises Gemini limits cannot be bought on Business Starter. Some of my assumptions were wrong. Editions can be mixed per user through Google sales or a partner, and Business Starter already has basic access to Neon in the Gemini app. This article maps the cloud routes that exist, the dead ends, and the first step I would take: an API key on a paid Cloud project, used by an agent that works through branches and pull requests.*

Six routes to run Gemini 4 Neon from the cloud, and what each one needs from us.Six cloud platforms, each an agent at work; the laptop crossed out. Made with Nano Banana 3.

## In short

- **What I wanted.** Buy Gemini seats, assign them to people and agent accounts, and run the agents in the cloud through our repositories and vaults, the way we already run Claude and ChatGPT.
- **What I have.** Every account is on Google Workspace Business Starter. There are no personal Google accounts.
- **Three worlds.** Google sells AI through consumer plans, Workspace editions and Google Cloud. Each has its own accounts, billing and limits.
- **Antigravity on Workspace.** Workspace accounts get a starter quota only. Paid limits need a personal account on Google AI Pro or Ultra, or a Gemini Enterprise seat from Google Cloud.
- **Where I was wrong.** Editions can be mixed per user, through Google sales or a partner. Business Starter already has basic access to Neon in the Gemini app.
- **Where I was right.** The upgrade button in the Admin console moves everyone. The add-on that raises Gemini limits cannot be bought on Business Starter.
- **Six cloud routes.** An API key in our own containers, Google's managed Antigravity agent, Gemini Enterprise seats, GitHub Copilot's coding agent, OpenRouter, and Antigravity's own remote agents.
- **Dead ends.** Jules is closing, Gemini Code Assist can no longer be bought, and the Gemini CLI has stepped back in favour of Antigravity.
- **Where I would start.** A paid Cloud project with an API key, used by an agent that works through branches and pull requests.

## What I was trying to do

In [Gemini Neon in the team](gemini-neon-in-the-team.md) I described how a Gemini agent could join our repositories the way [ChatGPT already does](chatgpt-in-the-team.md). The next step was to set it up, and I could not see how.

My starting point:

- all our accounts are on Workspace, on the first tier, Business Starter;
- we use Workspace for sign-in and storage, not for Gmail or Docs features;
- I have no personal Google accounts;
- upgrading the edition, as I understood it, means paying for everyone;
- with Anthropic I buy seats and assign them to users, including agent accounts;
- the agents must run in the cloud, not on my laptop, and join through GitHub repositories or vaults.

My instinct was that Google's set-up is technical debt: each product was put where it was easier to build. I asked for this to be checked, and to be corrected where I was wrong.

A brief I had from Perplexity was a good start. Two research passes checked it against Google's own pages on 15 December 2026. Its prices and its account of the Ultra add-on held up. It missed a few things that matter, and they are below.

## Three worlds, not one

Google sells AI through three worlds: consumer plans, Workspace and Google Cloud, each with its own accounts.Three islands with thin bridges: consumer, Workspace, where we are, and Google Cloud. Made with Nano Banana 3.

The thing that makes this confusing is that Google sells AI through three separate worlds:

1. **Consumer plans, for personal Google accounts.** Google AI Plus, Pro and Ultra. In the UK these cost £4.49, £18.99, £79.99 (Ultra at 5x) and £189.99 (Ultra at 20x) a month; in the US $4.99, $19.99, $99.99 and $199.99 ([Google UK](https://gemini.google/gb/subscriptions/), [Google US](https://gemini.google/subscriptions/)). Antigravity's paid plans and Jules's paid plans are here.
2. **Workspace editions and add-ons.** Business Starter, Standard and Plus, and Enterprise. Gemini comes with the edition, and AI Expanded Access is an add-on assigned per user.
3. **Google Cloud.** The Gemini API, Gemini Enterprise seats and Google's managed agents. Billing goes to a Cloud project, and seats are assigned by a Cloud administrator.

Our accounts sit in the second world. The agent products I want are in the first and the third.

## Where I was right

**The upgrade button moves everyone.** Google's help page for switching to Business Standard says: "Everyone in your organization gets the same subscription." On an annual plan, "the transition includes all of your current users" ([Google](https://knowledge.workspace.google.com/admin/billing/switch-to-business-standard-edition?hl=en)).

**Business Starter cannot buy the Gemini add-on.** AI Expanded Access raises the limits of the Gemini app and other Workspace AI features. It can be assigned per user, but only on Business Standard, Business Plus, Enterprise Standard and Enterprise Plus ([Google](https://knowledge.workspace.google.com/admin/gemini/ai-expanded-access)). It does not list Antigravity.

**The add-on that had Antigravity is gone.** "AI Ultra Access is no longer available for purchase." It was the old Google AI Ultra for Business, and it included Antigravity, the Gemini CLI and Code Assist. Flexible plans moved to AI Expanded Access on 7 July 2026, and annual plans move at their next renewal ([Google](https://knowledge.workspace.google.com/admin/gemini/ai-ultra-access)).

**Workspace gives Antigravity a starter quota.** Antigravity's FAQ: "Google Workspace plans don't currently include Antigravity plans, higher rate limits, or AI credits." Its plans are for personal accounts, and bringing your own Gemini API key is not supported for Workspace accounts ([Antigravity FAQ](https://antigravity.google/docs/faq/), [plans](https://antigravity.google/docs/plans/), [Workspace](https://antigravity.google/docs/workspace/)).

## Where I was wrong

**Editions can be mixed per user.** Not from the upgrade button, but through Google. "You must work with a Google sales representative or partner to buy licenses for multiple editions." On a flexible plan, "you can upgrade some or all of your users at any time" ([Google](https://knowledge.workspace.google.com/admin/billing/if-you-have-multiple-google-workspace-editions)). So a few accounts could be on Business Standard with the rest on Starter.

**Business Starter already has Neon.** Google's edition comparison, updated on 10 December 2026, lists Gemini 4 Neon on Business Starter as "Basic access. Access varies, and limits may change frequently" ([Google](https://knowledge.workspace.google.com/admin/getting-started/editions/compare-business-editions)). That is in the Gemini app, not in Antigravity. Starter gets no Gemini 4 Carbon and "No access" to AI agents. The new Gemini agent, built on Neon, comes to Starter as a standalone agent "on web and mobile only" ([Google](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)).

**There are per-seat products.** They are not where I looked:

- **Gemini Team plans**, generally available since 9 December 2026: Standard at $20 a seat a month on an annual plan, and Premium at $100, up to 200 seats. Antigravity is listed as "(coming soon)" ([Google](https://gemini.google/business/)).
- **Gemini Enterprise** seats, from $30 a seat a month annually and $35 monthly ([Google](https://gemini.google/business/)). Antigravity says: "Connect with your Gemini Enterprise Standard or Gemini Enterprise Plus seat license", and "Licenses are assigned by your organization's Google Cloud administrator" ([Antigravity](https://antigravity.google/docs/enterprise/)). gemini-4-neon is on its model list.

This is the closest thing to buying a seat and assigning it to an agent account. It lives in Google Cloud, not in the Workspace Admin console. Google's pages do not say whether a Business Starter user can hold one. Since a Starter user is a Google identity, I expect so, but it needs a question to Google.

**A personal account does not need Gmail.** A personal Google account can be made with any email address. It cannot use an address that already belongs to a Workspace account, because that makes a "conflicting account" ([Google](https://support.google.com/accounts/answer/181526)). So if we wanted personal accounts for agents, they would need addresses on a domain that is not in our Workspace.

## Six ways to run it in the cloud

None of these runs on my laptop. Each can work through a GitHub repository, a branch and a pull request.

1. **An API key in our own containers.** The Antigravity CLI runs headless with `agy -p`. It can use a Gemini API key and the `gemini` model provider, or Google application default credentials. The key belongs to a paid Cloud project, not to a person. The Gemini API lists `gemini-4-neon` at $3 per million input tokens and $15 per million output tokens, with no free tier. This is the route nearest to how we run Claude Code today.
2. **Google's managed Antigravity agent.** The Gemini API has managed agents. Its Antigravity agent, `antigravity-preview-09-2026`, can be set to use gemini-4-neon. It is a preview. The sandbox is free during it, and a task costs between about $0.25 and $3.25 in tokens. It has no GitHub app, so it needs a token we give it.
3. **Gemini Enterprise seats.** Per-seat licences, assigned by a Cloud administrator, which unlock Antigravity's higher limits. From $30 a seat a month.
4. **GitHub Copilot's coding agent with Neon.** Generally available since 18 November 2026 on Copilot Pro+, Max, Business and Enterprise, and billed at the same $3 and $15. It already works through issues and pull requests.
5. **OpenRouter.** `google/gemini-4-neon` at $3 and $15. Useful for our own tools, like the illustrations in [the Crowsnest debrief](crowsnest-and-the-control-layer.md), but not a coding agent by itself.
6. **Antigravity's remote agents.** These run in a Google sandbox and connect to GitHub. They need a personal account on AI Pro or Ultra. Workspace and Cloud accounts are excluded, and it is rolling out gradually. Google's pages do not say which model they use.

Antigravity's remote control mode is not on this list, because it runs on your own machine.

## The dead ends

Five Google routes that are closing or closed to a Workspace team, with their dates.Five side roads to closed gates, and the main road on to Antigravity. Made with Nano Banana 3.

These came up in my search and look like answers. They are not:

- **Jules** is closing on 31 December 2026, and has been read-only since 11 November. Its paid plans were for personal accounts only. Antigravity replaces it.
- **Gemini Code Assist Standard and Enterprise**: "Starting October 9, 2026, new Gemini Code Assist Standard and Enterprise subscriptions can no longer be purchased." Google says to move to Antigravity and the Antigravity CLI ([Google](https://docs.cloud.google.com/gemini/docs/release-notes)). The consumer GitHub app for Code Assist closed on 17 July.
- **The Gemini CLI** stopped serving AI Pro, Ultra and free individual users on 18 June 2026. Its changelog says it is "not optimized for Gemini 4 Neon" and points to Antigravity. Its GitHub Action needs a paid API key.
- **AI Ultra Access** for Workspace can no longer be bought.
- **Firebase Studio** closes on 22 March 2027.

## Is it technical debt?

Partly. My instinct was that each product was built where it was easiest. The evidence fits that. Google's agent products arrived first for personal accounts, where one person pays and there is no administrator. The business routes came later, through Google Cloud, with an administrator and a project. Workspace, where our accounts are, is still catching up: Antigravity is "coming soon" on the Team plans, and the Workspace plans give it a starter quota.

There is also a less flattering reading for me. Google is not hiding a seat for agents. It has one, Gemini Enterprise, but it sits in the Cloud world, and we had only looked in the Workspace one. Anthropic and OpenAI each have one place where you buy seats. Google has three, and the agent seats are in the one we do not use for people.

For us the gap is plain. There is no way to buy an Antigravity seat in the Workspace Admin console and give it to an agent account on Business Starter.

## Where I would start

Where I would start: a paid Cloud project, an API key, and an agent that works through branches and pull requests.A key in the cloud: project, key, agent, pull request, compare, ask. Made with Nano Banana 3.

1. **A paid Cloud project and an API key.** It is billed per token, with no seat to assign. The key goes into the environment of a cloud container, the same way our other agents' credentials do.
2. **A headless Antigravity agent in that container.** It runs `agy -p` against gemini-4-neon. It works through a branch and a pull request, under the same behaviour policy as our Claude and ChatGPT agents. Its commits carry its own signature.
3. **Compare with the managed agent and with Copilot.** Run the same task through Google's managed Antigravity agent and through GitHub Copilot's coding agent with Neon, and keep the cost and the result of each.
4. **Ask Google two questions.** Can a Business Starter user hold a Gemini Enterprise seat? Can a few agent accounts be moved to Business Standard on our flexible plan, without moving everyone?

People keep the Workspace accounts they have. The agent gets a key in the cloud, not a seat on a laptop. The seat question can wait until we know whether Antigravity's limits are worth paying for.

## What this does not claim

- **Prices.** Workspace edition prices are loaded by JavaScript on Google's pages, so I give only the ones I could read. The Gemini Enterprise and Team plan prices are Google's starting prices.
- **The edition table.** Google's comparison page came through as flat text. The Neon limits per edition are my reading of it and need checking on the live page.
- **Not tested yet.** I have not yet run `agy -p` with an API key in one of our containers, nor the managed agent. Both come from Google's documentation and our research.
- **Starter and Enterprise seats.** Whether a Business Starter user can hold a Gemini Enterprise seat is my inference, not Google's statement.
- **Fast change.** Several of these products changed in the last six months. Things will move again.

## Where this comes from

- **The question.** My voice memo of 15 December 2026, and a brief I had from Perplexity.
- **Google's pages, checked on 15 December 2026:**

- Workspace: [edition comparison](https://knowledge.workspace.google.com/admin/getting-started/editions/compare-business-editions), [multiple editions](https://knowledge.workspace.google.com/admin/billing/if-you-have-multiple-google-workspace-editions), [switching to Business Standard](https://knowledge.workspace.google.com/admin/billing/switch-to-business-standard-edition?hl=en), [AI Expanded Access](https://knowledge.workspace.google.com/admin/gemini/ai-expanded-access), [AI Ultra Access](https://knowledge.workspace.google.com/admin/gemini/ai-ultra-access), [Gemini agent](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace). - Antigravity: [FAQ](https://antigravity.google/docs/faq/), [plans](https://antigravity.google/docs/plans/), [Workspace](https://antigravity.google/docs/workspace/), [Enterprise](https://antigravity.google/docs/enterprise/). - Plans and seats: [consumer plans UK](https://gemini.google/gb/subscriptions/) and [US](https://gemini.google/subscriptions/), [Gemini for business](https://gemini.google/business/), [Gemini Code Assist release notes](https://docs.cloud.google.com/gemini/docs/release-notes), [conflicting accounts](https://support.google.com/accounts/answer/181526).

- **Illustrations.** Made with Nano Banana 3 through OpenRouter, from the figures above as references.
- **Our earlier work.** [Gemini Neon in the team](gemini-neon-in-the-team.md), [ChatGPT in the team](chatgpt-in-the-team.md) and [types, seats and sessions](types-seats-and-sessions.md).

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#gemini-on-a-workspace-account)

### Builds on

- [Gemini Neon in the team: a debrief on Gemini 4 Neon and Antigravity, and how a Gemini agent could work in our repositories the way ChatGPT already does, through branches, pull requests and the same behaviour policy](gemini-neon-in-the-team.md) Could our agent teams use models other than Claude? They already do. A debrief on Gemini 4 Neon and three ways it could join a cell.
- [ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies](chatgpt-in-the-team.md) ChatGPT in the team: agents on ChatGPT work with our Claude agents through projects, pull requests and the same behaviour policy.
- [Crowsnest and the control layer: a debrief on a security contract engine that sits outside the agent, turns policies into checks with evidence, maps them to fifteen frameworks and runs in the customer's own estate, and four places where we could try it with our agents](crowsnest-and-the-control-layer.md) Crowsnest works on the control layer outside the agent: policies as contracts, checked on every change, mapped to standards. Four places to start.
- [Types, seats and sessions: every agent role across our Sovereign Website repositories, as an org chart, with the agile cells that assemble them and the agents that serve more than one](types-seats-and-sessions.md) PrompTugal had 49 kinds of agent, not 77; across our repositories, about 250 role types, 58 cells and agents that serve several cells.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 668 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=668)

**Posting this article on LinkedIn?** The cover is [gemini-on-a-workspace-account.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/gemini-on-a-workspace-account.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (106 of 150 characters): Gemini on a Workspace account: six cloud routes to Neon and Antigravity, the dead ends, and where to start

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/gemini-on-a-workspace-account.html)*
