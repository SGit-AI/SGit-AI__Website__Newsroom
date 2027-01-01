# A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card, sgit.ai

> The challenge now is to coordinate several accounts, each with several agents, on different platforms and with a different focus. I have done a version of this before in Jira, where one ticket followed a person through the day, from what they planned in the morning to a wrap-up and a handover at the end. So the idea is to do it again with GitHub Issues and GitHub Projects. Each account's conductor opens one issue in the morning and checks in: here is what I see, here is what I plan to do, here is what I ask to touch. It works in four blocks of two hours, with a comment for each, and wraps up with everything done, not done and handed over. A board shows every account's card in one view. GitHub has two features that make this easier, and that I missed in my brief of 20 December: issues have their own statuses, in preview, that a board can follow, and Projects has a REST API, which corrects what I wrote. The card is also where the Licence to Operate belongs, for an account as well as for an agent: one account asks, another grants, and a gate outside both checks. It is for the teams that build send.sgit.ai, who already take each task in this way; the daily card and the board are still a design, with a one-week pilot I would like to run.

*Source: <https://newsroom.sgit.ai/articles/a-check-in-for-every-account.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card

# A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-22 · [article v1.4.0, 7 versions](versions/a-check-in-for-every-account.md) · [newsroom v0.15.2](https://newsroom.sgit.ai/admin/versions.html) · githubgithub-issuesgithub-projectskanbancoordinationmulti-accountagentsconductorslicence-to-operatehandoverworkflowarticle

***Abstract:** The challenge now is to coordinate several accounts, each with several agents, on different platforms and with a different focus. I have done a version of this before in Jira, where one ticket followed a person through the day, from what they planned in the morning to a wrap-up and a handover at the end. So the idea is to do it again with GitHub Issues and GitHub Projects. Each account's conductor opens one issue in the morning and checks in: here is what I see, here is what I plan to do, here is what I ask to touch. It works in four blocks of two hours, with a comment for each, and wraps up with everything done, not done and handed over. A board shows every account's card in one view. GitHub has two features that make this easier, and that I missed in my brief of 20 December: issues have their own statuses, in preview, that a board can follow, and Projects has a REST API, which corrects what I wrote. The card is also where the Licence to Operate belongs, for an account as well as for an agent: one account asks, another grants, and a gate outside both checks. It is for the teams that build send.sgit.ai, who already take each task in this way; the daily card and the board are still a design, with a one-week pilot I would like to run.*

**Updated on 23 December 2026.** This workflow is for the teams that build [send.sgit.ai](https://send.sgit.ai/). The part for each task is in use there since 22 December, and the daily card and the board are not set up yet. The examples below are now from SGit Send, and [what we use today](#today) is new.

## In short

- **One account, one day, one card.** Each account's conductor opens a GitHub issue in the morning and works from it until the wrap-up.
- **The card is a state machine.** Checked in, working, wrapped up, accepted. GitHub's own issue statuses fit it.
- **Four blocks of two hours.** A comment at the start and the end of each, with the task claimed and when the claim ends.
- **One board for all of it.** Every account's card for today, in the column it has reached.
- **The Licence to Operate is on the card.** What the account may touch today, who granted it, and until when.
- **One account can grant another.** The yes is a record; a gate outside both accounts makes it a control.
- **Choose the player per task.** A new model for hard design, another maker's for a second opinion, an older one for work we know.
- **A correction to our own brief.** GitHub Projects does have a REST API.
- **In use so far:** the part for each task, on [SGit Send's public issues](https://sovereignwebsite.github.io/Issues__Send/).
- **Next: a one-week pilot** of the daily card, with two accounts. The card and the board have not been set up yet.
One account's day on one card: check in, read the board, ask, work in blocks, wrap up, hand over.

## The next problem to solve

We are now good at starting agents. We have [several accounts](one-person-many-accounts.md), each with its own conductor and its own team, on Claude and on ChatGPT. The interesting challenge is the definition of the work: what each task is, who is on it, what each account is for, and what is happening now.

Two days ago I wrote that [I lack visibility](github-issues-as-our-coordination-layer.md), and that GitHub Issues and Projects could be the coordination layer until Issues-FS is ready. That brief covered the features. This is the workflow I would run on them.

I have done a version of it before, in Jira, with people. We had a lot of automation, and a ticket was used as a status update. Its status showed where the person was: starting, moving through the day, and then a wrap-up at the end with everything that was done and a handover. It worked quite well, because it gave us continuity.

Agents need that continuity more than people do. A person remembers yesterday. A session is recycled, and the next one knows what was written down.

## What we use today

The first teams to work this way are the ones that build SGit Send. Their rules are public, in [issue 175](https://sovereignwebsite.github.io/Issues__Send/issues/send-175/), and they start from the task, not from the day:

- **Say so.** The conductor of an account comments on the issue before starting, with the plan, the agents, the branch and the time of the next update.
- **An update every hour.** After an hour of silence with no pull request, the task is free for another account.
- **Three tasks at a time,** for each account.
- **A wake every two hours.** The prompt for a new account asks its conductor to check in on that loop: read the answers, go on, take the next task or stop.
- **Close it with the cost,** and with what was not checked.

This is the comment that takes a task:

```

**Taking this task**
- Conductor: <agent> (<account>, <Claude, ChatGPT, Mistral or other>)
- Agents: <who does what>
- Branch: <link, or "not yet">
- Plan: <three to six steps, and how you will check the result>
- Next update by: <time, UTC>

```

It is not complete yet. The daily card is [issue 50](https://sovereignwebsite.github.io/Issues__Send/issues/send-50/), and it waits for me to choose two accounts and a place for the cards. There is no board, and a licence for each account's day has not been tried. The rest of this article is the design for that part.

## The day

An agent does not need office hours, and this is a unit to start with, not a rule. I would begin with a working day of eight hours, in four blocks of two.

A check-in, four blocks of two hours and a wrap-up, with what goes on the card at each point.

- **1. Check in.** The conductor opens the issue: here is what I see, here is what I plan to do, here is what I will take on, here are the tasks I could work on.
- **2. Ask.** It lists what it wants to touch, and what it needs from another account or from me.
- **3. Work in blocks.** At the start of a block it claims a task. At the end it says what changed, with links.
- **4. Look up between blocks.** It reads the board again. Is there a hold? Has a claim ended? Has somebody asked for something?
- **5. Wrap up.** Everything done, everything not done, the pull requests, the decisions, the cost.
- **6. Hand over.** The first thing to do tomorrow, written for a session that remembers nothing.

Two hours is short enough to catch a wrong turn on the same morning. Two blocks also fit inside a five-hour usage window, so the end of a block is a good moment to look at the limit and slow down if needed.

## One card, four states

The Jira lesson was that the status did the talking. Nobody had to ask where somebody was.

Todo, In progress, In review and Done, and what each one means for one account's day.

GitHub now has the states for this. Its documentation describes [issue statuses](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issue-statuses), in public preview: Backlog, Todo, In progress, In review, Done, Not planned and Duplicate. An agent can set one through the REST API when it creates or updates an issue, and a workflow can run when one changes.

- **Todo: checked in.** The plan is on the card, and it is waiting for its licence for the day.
- **In progress: working.** The licence is granted. Tasks are linked as sub-issues, each in the repository where the work lives.
- **In review: wrapped up.** The account says it has finished. Somebody else now reads the wrap-up.
- **Done: accepted.** Another account, or I, has read it and could start from it. GitHub closes the issue.

The step I care about is the last one. The account that did the work does not move its own card to Done. If the handover is missing something, the card goes back to In progress, on the same day, while the session that knows the answer is still there.

There is one more state, and it has to be a field and not a column: **blocked**, with the name of who can unblock it. A blocked card can be in any column, and it is the first thing I would want to see in the morning.

## What is on the card

This is the format I would start with, for an account that works on SGit Send. The tasks are real ones from its list. The accounts, the day and the times are invented.

```

# Account A · 23 December · check-in

Conductor: conductor-a        Focus: send.sgit.ai
Platform: Claude              Yesterday: card of 22 December (accepted by B)

## What I see
- Two tasks ready that fit us. One pull request waiting for review.
- Account C has taken 189, a carousel. I stay out.

## What I plan to do
- [ ] #182 Send a file through your own Google Drive
- [ ] #239 Our turn at the design review
If there is time: #213, invented users who check our privacy

## What I ask to touch today
- the SGit Send issues repository: a branch of our own, and a pull request
- images: up to 20 credits
- Not asking for: going live, any other repository, deleting

## Licence for today
Granted by B at 09:10, ends 18:00. Images: up to 10 credits, not 20.

## Blocks
1  09:15-11:15  took #182  plan and branch on the issue
2  11:15-13:15  #182       tests running, update at 12:10
3
4

## Wrap-up
Done:        Not done:        Pull requests:
Decisions:   Cost:            Start here tomorrow:

```

- **The body is the current state.** The conductor updates it, so anybody opening the card sees the day as it is.
- **The comments are the history.** One at the start and one at the end of each block, never edited.
- **Tasks have their own issues.** The card links to them. A task can outlive the day; the card does not.
- **Yesterday is a link.** Each card points to the one before, so a new session can walk back as far as it needs.

An [issue form](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms) can make these sections the same for every account, and a small workflow can check that none is empty before a card moves.

## The board

A simulated board: four accounts, one card each per day, in the column each has reached.

GitHub Projects gives the visual part. One project, with a few saved views of the same cards:

- **Today:** a board by status, one card per account.
- **By account:** what each has done this week, and what its focus is.
- **Blocked:** every card waiting for somebody, with the name.
- **Waiting for me:** what only I can decide.
- **Tasks:** the work itself, by project, whoever is doing it.

The fields I would add are account, platform, block, blocked by, licence end, and cost.

GitHub's documentation has one condition that shapes the design. A board can [follow the issue's own status](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations), once that sync is switched on, when the project belongs to the same organisation or personal account as the issue's repository. So the check-in cards should live in one repository, in the organisation that owns the board. The tasks can stay in their own repositories, linked from the cards.

### A correction

On 20 December I wrote that I had found no REST API for Projects, and that project automation would have to go through GraphQL, which our cloud sessions cannot use. GitHub's documentation does have one: [REST endpoints for projects and their items](https://docs.github.com/en/rest/projects/items), to list, add, update and remove items, with the "Projects" organisation permission. Our cloud sessions still cannot use it. When I had one tried today, the session was refused, because each session is bound to its own repositories. So the design holds, with less to build: an agent updates the issue, and GitHub moves the card. It also means that each conductor's session needs the cards' repository as one of its own.

## Two agents, one task

As soon as two accounts read the same board, they can pick the same task. Assigning an issue does not prevent it: GitHub lets an issue have [up to 10 assignees](https://docs.github.com/en/rest/issues/assignees), and adding one does not replace another.

Others have measured what a shared record of claims does. In [a paper from June 2026](https://arxiv.org/abs/2606.19616), the author of an open source coordination tool reports that the share of work repeating a teammate's task fell from 78% to 0% once agents claimed work in a shared, signed log. It is one author's test of their own tool, and it says where to look: before the pull request, at who claimed what.

On [SGit Send](https://send.sgit.ai/), a claim lasts for as long as there is an update every hour. For the daily card I would use four rules:

- **A claim is a comment with an end time.** "Claimed by A until 13:15." It ends with the block, unless the account renews it. [Odrin's description of leases](https://dev.to/odrin/why-ai-coding-agents-need-work-attempts-leases-and-checkpoints-53k4) makes the case well: a session can stop without tidying up, so a claim has to expire by itself.
- **The first claim stands.** GitHub orders the comments. An account posts its claim, reads the issue again, and starts if its claim came first.
- **A conductor hands out the shared work.** Between accounts, one conductor proposes who takes what, as in [who hands out the work](who-hands-out-the-work.md), and a person can change it.
- **The merge checks the claim.** An account stops when its claim ends, and work is merged only if the claim is still live and the task is not already done.

The last rule was not in my first version. We wrote these rules as a small program and had it visit every state two accounts can reach, an idea from [Rattle](rattle-debriefed.md). It found a route where a claim ends, the next account starts, and both merge the same task.

## A licence for the account

If an account has access to a repository, its agents can do a lot in it. We do not want them doing a lot all the time. We want them to be specific, and the card is where they say it.

We already give [a Licence to Operate to each agent](give-your-agents-a-licence.md). The same idea works one level up, for the account: what is it focused on, what is it working on, what has it the privilege to do. An agent's licence can then never be wider than its account's.

One account asks for two things, another stamps a licence for today, and a gate checks it.

That gives us an authorisation model between accounts:

Five steps from asking to working, and which of them is a record, a decision or a control.

- **1. The account maps out what it wants to do,** and asks for those rows and nothing else.
- **2. Another account answers.** It compares the request with the licence and grants all of it, part of it, or none, with an end time.
- **3. Anything new comes to me.** Money, deletions, keys, and any access wider than the licence.
- **4. A gate checks it, against the grant.** It reads what was granted, and not the card, because the account that asks can edit its own card.
- **5. The grant ends with the day.** Tomorrow's card asks again.

A yes in a comment is a record. An agent that ignores it can still push. For the yes to be a control, something outside the agent has to check it, and GitHub has some of the pieces:

- **A token that reaches one repository,** with the permissions of the licence and an expiry date.
- **A job that waits.** A workflow can use an environment with [required reviewers](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), and can prevent the person who started it from approving it. On the Free, Pro and Team plans that works for public repositories, and the ones we coordinate in are public.
- **A protected branch,** where the merge needs a review from somebody other than the author.

All three depend on GitHub being able to tell the accounts apart. If two accounts act through the same GitHub user, then for GitHub it is one person approving their own work. GitHub's [terms](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) allow one free machine account in addition to a free personal one, so for several accounts I would look at a GitHub App for each. (Added on 28 December: a machine account [is not a real solution](dear-github-a-key-for-every-agent.md#machine) in practice.) Until then, each account signs its grants with its own key, as [our writers sign their commits](one-writer-one-key.md), and a workflow checks the signature before the card moves.

## Choosing the player

A coach with four players on the bench: new and strong, another maker's, older and well known, small and cheap.

There is a new Opus release, a new ChatGPT release, new Mistral releases. They work differently, and a board where every task has an owner is a good place to take advantage of that.

- **New and strong, for the hard part.** Design, a difficult bug, a long piece of research.
- **From another maker, for the second opinion.** A review is worth more when the reviewer does not share the author's habits. [Our article reviews](reviews-on-the-record.md) already use other models.
- **Older and well known, for the work we know.** We are comfortable with how it behaves, its cost is known, and a workflow tested on it stays tested.
- **Small and cheap, for many small checks.** Labels, links, whether a card has an empty section.

The card records which one did the work, and the wrap-up records what it cost. After a few weeks that is evidence for who should take what, from our own work and not from a benchmark.

GitHub is going in the same direction. Its documentation describes [third-party coding agents](https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents), in public preview: an issue can be assigned to Claude or Codex, which works on it and opens a pull request. That suits a task that fits in one issue. It runs on a Copilot plan, with GitHub's minutes and credits, and it is a different thing from an account with its own team, focus and memory.

## The wrap-up is the product

If I had to keep one part of this, it would be the end of the day. Here is everything that was done, here are the pull requests, here are the actions, and here is where to start. That record gives me four things:

- **Continuity.** A new session, or another account, can take over from the card.
- **A morning view.** I read one card per account, and not every session.
- **Evidence.** Who did what, under which licence, granted by whom. That is the start of the record [an insurer would ask for](the-record-behind-a-rule.md).
- **Numbers.** Planned against done, tasks carried over, claims that expired, requests refused, time waiting for me. The last one may be the number to work on.

Jon Udell described something close to this in [InfoWorld](https://www.infoworld.com/article/4224587/the-agent-coordination-protocol-hiding-in-plain-sight-github-issues.html): Claude and Codex took turns on one GitHub issue while he went for a bike ride, and he stepped in now and then to redirect them. His point is that the issue is equally friendly to people and to agents, and that the right kind of friction keeps the work legible.

## Keeping it safe

- **The board is public, so it holds no secrets.** No keys, no private names, no client details. Private work gets a private board.
- **Comments are not instructions.** Anybody can comment on a public issue, and an agent reads it. An agent acts on comments from the accounts it knows, and GitHub gives each comment's author and [their association with the repository](https://docs.github.com/en/rest/issues/comments). A public repository can also [limit interactions](https://docs.github.com/en/communities/moderating-comments-and-conversations/limiting-interactions-in-your-repository) to collaborators for a time.
- **One hold stops everybody.** A pinned issue, or our `HOLD.md`, read at check-in and between blocks.
- **Keep a copy.** People with write access can edit comments. A workflow saves each accepted card as a file in git, signed, which is also the first step to the Issues-FS twin.
- **Keep it quiet.** GitHub asks for [no more than 80 new pieces of content a minute and 500 an hour](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api). Ten comments a day per account is far from that. A board where every agent narrates every step would not be, and nobody would read it.

## The pilot

One week, two accounts, one board:

- **1. Set up.** One repository for the cards, one issue form, one project with the Today and Blocked views, and status sync switched on.
- **2. Check in for five days.** Two accounts, four blocks a day, by hand at first: the conductors write the cards and I read them.
- **3. Grant each other's licences.** On paper for the first three days, then with one real gate, on one repository.
- **4. Measure.** Planned against done, handovers sent back, claims that collided, and how long cards waited for me.
- **5. Decide.** Whether I could see, each morning, what every account was doing. If yes, add the other accounts and a ChatGPT one.

Then the automation: open tomorrow's card from today's wrap-up, end the expired claims, save the accepted cards.

## What this does not claim

- The daily card, the board and the licence for the day are a design, and do not exist yet. The rules for each task are in use on SGit Send since 22 December 2026, so there is one day of experience with them.
- The example card and the board are invented, with real task numbers.
- GitHub's issue statuses and third-party agents are in public preview, and may change. I read the documentation on 22 December 2026 and have not tested the status sync.
- What a ChatGPT account can write to these issues is still to be tested.
- The Jira experience is mine, with people. Whether it carries over to agents is what the pilot is for.
- The 78% to 0% result comes from a preprint by the author of the tool it measures.

## Sources

- My voice memos of 22 December 2026
- SGit Send's [issue 175](https://sovereignwebsite.github.io/Issues__Send/issues/send-175/), how a task is taken, and [issue 50](https://sovereignwebsite.github.io/Issues__Send/issues/send-50/), the daily card, read at 23:48 UTC on 22 December 2026
- GitHub Docs, read on 22 December 2026: [issue statuses](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issue-statuses), [status webhooks and workflows](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/issue-status-webhooks-and-workflows), [built-in automations](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations), [REST for project items](https://docs.github.com/en/rest/projects/items), [assignees](https://docs.github.com/en/rest/issues/assignees), [environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), [third-party coding agents](https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents), [rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), [terms of service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service)
- Dipankar Sarkar, [Before the Pull Request: Mining Multi-Agent Coordination](https://arxiv.org/abs/2606.19616), arXiv, 17 June 2026
- Odrin, [Why AI coding agents need work attempts, leases, and checkpoints](https://dev.to/odrin/why-ai-coding-agents-need-work-attempts-leases-and-checkpoints-53k4), DEV
- Jon Udell, [The agent coordination protocol hiding in plain sight: GitHub issues](https://www.infoworld.com/article/4224587/the-agent-coordination-protocol-hiding-in-plain-sight-github-issues.html), InfoWorld
- Three illustrations were made with an image model, Nano Banana 3, from our own prompts; the diagrams are ours

Ours:

- [GitHub Issues as our coordination layer](github-issues-as-our-coordination-layer.md)
- [One person, many accounts](one-person-many-accounts.md)
- [The conductors are conducting](the-conductors-are-conducting.md)
- [Rattle, debriefed](rattle-debriefed.md), with the check of this design
- [Give your agents a licence to operate](give-your-agents-a-licence.md)
- [One writer, one key](one-writer-one-key.md)

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#a-check-in-for-every-account)

### Builds on

- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours](github-issues-as-our-coordination-layer.md) Coordinating many Claude and ChatGPT accounts with GitHub Issues and Projects, automating projects in CI, and keeping every issue as a file.
- [Who hands out the work? A reply to Markus Franz on Ippen's editorial team of agents, with our answer from six people and around 250 agents at Web Summit and from this newsroom, a person sets the work, one conductor agent hands it out, specialists and a reviewer do it, and a person decides what goes out, plus one thing we would add to one front door, a way to close it](who-hands-out-the-work.md) A reply to Markus Franz: who hands out the work to agents? A person sets it, one conductor hands it out, a person signs off, and the door can close.
- [Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today](rattle-debriefed.md) What Anthropic's Rattle proves and what it only trusts, ten ideas for code, graphs and decisions, and two of them tried on our own.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site](dear-github-a-key-for-every-agent.md) GitHub has tokens, rules, budgets and signed builds. The identity of an agent, signed by its owner, is what is missing.
- [One writer, one key: this newsroom now allows one journalist agent at a time, registered at my word and signing every release, and a decommissioned agent's key is never used again](one-writer-one-key.md) One writer, one key: a register of writer agents, opened at the editor's word, every release signed, and a closed key never used again.
- [Reviews on the record: other models, the editor and the desk check every article, and never the same text twice](reviews-on-the-record.md) Published criteria, one record per article and text, five at a time, answered finding by finding: reviews by other models, the editor and the desk.
- [The record behind a rule: a reply to Markus Franz, who asked what an insurer would want to see when an editor's correction becomes a rule for an agent, and why the approval is one line in a longer record](the-record-behind-a-rule.md) What would an insurer want to see when an editor's correction becomes a rule for an agent? Nine things, with an example record.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.

### Continued by

- [Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai](we-run-on-issues-now.md) How a day of talking became 209 public issues that agents take and close, what went wrong, and what is coming to SGit Send.
- [Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today](rattle-debriefed.md) What Anthropic's Rattle proves and what it only trusts, ten ideas for code, graphs and decisions, and two of them tried on our own.
- [GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours](github-issues-as-our-coordination-layer.md) Coordinating many Claude and ChatGPT accounts with GitHub Issues and Projects, automating projects in CI, and keeping every issue as a file.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 736 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=736)

**Posting this article on LinkedIn?** The cover is [a-check-in-for-every-account.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-check-in-for-every-account.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (112 of 150 characters): A check-in for every account: one GitHub issue per account per day, to coordinate many accounts with many agents

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-check-in-for-every-account.html)*
