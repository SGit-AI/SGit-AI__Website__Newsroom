# GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours, sgit.ai

> I still do not have the workflow I need. I do not have the visibility, and part of it is that I am not doing enough issue management: across several Claude accounts, ChatGPT accounts and activities, the coordination and the synchronisation are not happening as well as they could. I think the long-term answer is Issues-FS, issues as files in our vaults, but it is not mature enough. So my hypothesis now is to use GitHub Issues and GitHub Projects, which we already use, which our agents and CI pipelines can already reach, and which have grown into a capable system: sub-issues up to eight levels deep, up to 25 issue types and 25 issue fields per organisation, dependencies, search with AND and OR, and projects of up to 50,000 items drawn from any organisation, with boards, roadmaps and charts. This brief is not an implementation. It sets out what the latest features are, how we could use them across many projects and accounts, where the access stops, and how to keep it secure. Two findings shape the design. Issues have a REST API that our agents reach today, but Projects are managed through GraphQL, which our cloud sessions cannot use, so project automation belongs in CI. And GitHub is a lock-in, with no export feature I could find, so I would keep an Issues-FS twin: every issue copied as a file into a vault or repository, so GitHub is the view and the files are the record.

*Source: <https://newsroom.sgit.ai/articles/github-issues-as-our-coordination-layer.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours

# GitHub Issues as our coordination layer: a brief on what the latest Issues and Projects can do, how far agents can reach them, the lock-in, and an Issues-FS twin to keep the record ours

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-20 · [article v1.3.0, 4 versions](versions/github-issues-as-our-coordination-layer.md) · [newsroom v0.14.378](https://newsroom.sgit.ai/admin/versions.html) · githubgithub-issuesgithub-projectsissues-fscoordinationagentsmulti-accountlock-insecuritybriefarticle

***Abstract:** I still do not have the workflow I need. I do not have the visibility, and part of it is that I am not doing enough issue management: across several Claude accounts, ChatGPT accounts and activities, the coordination and the synchronisation are not happening as well as they could. I think the long-term answer is Issues-FS, issues as files in our vaults, but it is not mature enough. So my hypothesis now is to use GitHub Issues and GitHub Projects, which we already use, which our agents and CI pipelines can already reach, and which have grown into a capable system: sub-issues up to eight levels deep, up to 25 issue types and 25 issue fields per organisation, dependencies, search with AND and OR, and projects of up to 50,000 items drawn from any organisation, with boards, roadmaps and charts. This brief is not an implementation. It sets out what the latest features are, how we could use them across many projects and accounts, where the access stops, and how to keep it secure. Two findings shape the design. Issues have a REST API that our agents reach today, but Projects are managed through GraphQL, which our cloud sessions cannot use, so project automation belongs in CI. And GitHub is a lock-in, with no export feature I could find, so I would keep an Issues-FS twin: every issue copied as a file into a vault or repository, so GitHub is the view and the files are the record.*

**What came next, and a correction.** [A check-in for every account](a-check-in-for-every-account.md), of 22 December, turns this into a daily workflow. It also corrects this page: GitHub Projects does have a REST API, to list, add, update and remove items. Our cloud sessions still cannot use it.

## In short

- **I lack visibility.** Across many Claude and ChatGPT accounts, the coordination is not happening as it could.
- **Issues-FS is the long-term answer.** It is not mature enough yet.
- **So, GitHub Issues and Projects.** We already use them, our agents and CI already reach them, and they have grown.
- **The features are there.** Sub-issues, issue types, issue fields, dependencies, advanced search, projects of 50,000 items with charts.
- **Issues by REST, Projects by GraphQL.** Our cloud sessions can use the first, not the second, so project automation goes in CI.
- **Keep the record ours.** An Issues-FS twin: every issue as a file in a vault or repository.
- **This is a brief.** A plan to try, not a build.

## The problem

At the moment I still do not feel I have the workflow I need. I do not have the visibility I need, and I think part of it is that I am not doing enough issue management. I now coordinate several Claude accounts, several ChatGPT accounts and many activities, and across them the coordination, the maximisation and the synchronisation are not happening as well as they could.

The answer I want, eventually, is Issues-FS: issues as files, one per issue, in an encrypted vault, which is how our CRM and [the board without a server](the-board-without-a-server.md) already work. But Issues-FS is not mature enough to carry all of this yet, and I do not want to build large infrastructure to get there.

So my hypothesis is to use GitHub Issues. We should use what already exists and works, and we are already on GitHub: our agents already open and read issues, and so can our CI pipelines.

## What GitHub Issues and Projects can do now

GitHub Issues has changed a lot. From GitHub's own documentation, read on 20 December 2026:

- **Sub-issues.** "You can add up to 100 sub-issues per parent issue and create up to eight levels of nested sub-issues." Enough for a programme, its projects, their cells and their tasks.
- **Issue types.** An organisation can define "up to 25 issue types", beyond the default task, bug and feature.
- **Issue fields.** Custom fields on issues themselves: "Fields are defined at the organization or user level and apply across all repositories", up to 25, as single select, text, number or date.
- **Dependencies.** "Issue dependencies let you define issues that are blocked by, or blocking, other work", also from the `gh` command line.
- **Advanced search.** "You can use `AND` and `OR` operators to refine your filters", with parentheses up to five levels deep.
- **Projects.** "A project is an adaptable table, board, and roadmap", with up to 50 fields and "a maximum of 50,000 items", and you "can include issues and pull requests from any organization".
- **Insights.** Charts built from a project's items, current and historical, such as a burn-up.
- **Agents.** Copilot can be assigned issues, and searched for as an assignee.
Sub-issues, types, fields, dependencies, search and projects of 50,000 items: what a coordination layer would use.

That is a capable system for capturing the data, the players and the state of the work, with visualisations we would otherwise have to build.

## How I would use it

What would good look like? This is how I would lay it out:

- **Issues live where the work lives.** One public repository per project or cell, holding its issues, next to its code or vault.
- **Issue types for kinds of work.** Task, bug and feature, plus ours: a brief, a decision, a release, a debrief, a request to me.
- **Issue fields for the coordination.** Which account, which agent or session, which cell, which lane, which effort level. These cross every repository, so one search answers "what is account 6 doing".
- **Sub-issues for the tree.** A programme, its projects, their cells, their tasks, eight levels being more than we need.
- **Dependencies for the order.** What is blocked by what, across repositories.
- **One hub project.** An organisation-level project that pulls issues from every organisation we use, with a board per account, a roadmap, and charts. That is the visibility I am missing.
- **Agents as players.** Each agent opens, updates and closes its own issues, and comments with what it did, so the issue is the log.
Agents work in issues in public repositories; one hub project gives the view; an Issues-FS twin keeps the record.

## How far agents can reach it

This is the part to test, and two things are already clear.

**Issues are open to agents.** The REST API lists, creates and updates issues, a page at a time ("max 100"), and our cloud sessions use it today. In GitHub Actions, a workflow can be given `issues: write` and nothing else, and GitHub's own guidance is to give that token only the access it needs.

**Projects are not, from our sessions.** GitHub's page on automating projects says: "You can use the GraphQL API to automate your projects." I found no REST API for Projects in the documentation, and our Claude cloud sessions cannot use GitHub's GraphQL API. So an agent in a session can file and update the issue, and a CI workflow, with its own token, adds it to the hub project and sets its project fields. That keeps project write access in one place, which is a security gain as well.

## Keeping it secure

- **Public by default.** Everything we publish here is public, and every issue is public. We already coordinate our work in public GitHub repositories. Some private work will happen organically, but the coordination layer is public, because it is also an example of what we sell: when we deliver a sovereign cell, we can deliver this setup with GitHub Issues in it, and explain where the lock-in is, so the customer keeps control of it. Public also means we can build tools on it, and consume and cross-reference the issues, as we do with our other sites.
- **One token per agent, scoped down.** A fine-grained token "is limited to access resources owned by a single user or organization", and can be limited to selected repositories, with only the Issues permission. An agent working across organisations needs one token per organisation, and a user can hold up to 50 such tokens.
- **Projects owned by an organisation.** Fine-grained tokens cannot reach projects owned by a user account, so the hub project belongs to an organisation.
- **No secrets in issues.** A key or token never goes in an issue or a comment; it goes sealed to a public key, as in [Sealed, on send.sgit.ai](sealed-on-send.md), and the issue links to it.
- **Signed where it matters.** GitHub records who wrote each comment, but an agent's identity is its token. Decisions and releases are signed in the twin, with the agent's own key.

## The lock-in, and an Issues-FS twin

I know there is a lock-in. Issues, fields, sub-issues and projects live in GitHub's database, and I found no export feature in the documentation I read; the API lists issues a hundred at a time, and only open ones unless you ask for all.

So I would keep a digital twin in Issues-FS. A scheduled workflow copies every issue, with its fields, sub-issues, dependencies and comments, into a file per issue in a vault or a repository. GitHub is then the interface, with its boards and charts, and the files are the record: versioned, encrypted where needed, readable by our own tools and by agents without GitHub, and the starting point for Issues-FS when it is ready. If we ever leave GitHub, the history leaves with us.

I did something like this before with Jira. In [Project JSync](https://diniscruz.ai/2025/02/09/project-jsync__jira-exporter-and-synchronization-system.html) the idea was to capture every change to a Jira issue and store it as JSON in S3 and as version-controlled records in GitHub, and in [Jira as a graph database](https://diniscruz.ai/2025/06/03/jira-as-a-graph-database%E2%80%93proposal-for-atlassian-executives.html) I proposed the same for Atlassian: synchronise the graph into something accessible, and query from there. Here, the twin can be a second, published repository with the issues as files, in Issues-FS format. Then there are two ways to read the data: from GitHub Issues itself, with its API limits, and from the published files, which anything can read.

The sync is a LETS workflow: load, extract, transform and save. It could run in a CI pipeline on every new issue, on groups of issues, or on a schedule, cleaning up and processing the issues before saving them. It could also run as a Lambda or a Cloudflare function. Or the twin could be a vault that mirrors GitHub Issues: every time an issue changes, the vault is updated. Where to trigger that from, and how, are nice problems to solve, and part of the design.

## What I would test first

- **1. One hub project.** Issues from three organisations, with a board per account and one historical chart.
- **2. Fields across repositories.** Account, agent and cell as issue fields, and one search across all of them.
- **3. Agents filing issues.** A Claude session and a CI workflow each opening, updating and closing issues with a scoped token.
- **4. Project automation in CI.** A workflow that adds new issues to the hub project and sets its fields.
- **5. ChatGPT sessions.** How far a ChatGPT account can read and write the same issues, and with what access.
- **6. The twin.** A LETS sync to Issues-FS files in a published repository or a mirror vault, triggered per issue or on a schedule, and a check that the files hold everything the board shows.
- **7. A week of use.** Whether I can see, each morning, what every account and cell is doing.

## What this does not claim

- This is a brief, not an implementation; nothing here has been set up yet.
- The features and limits are from GitHub's documentation as read on 20 December 2026; some, such as issue fields, may be in preview or vary by plan.
- I could not confirm a REST API for Projects; the documentation I read describes GraphQL only.
- What ChatGPT accounts can reach is to be tested, not assumed.

## Sources

- My voice memo of 20 December 2026
- My earlier writing: [Project JSync](https://diniscruz.ai/2025/02/09/project-jsync__jira-exporter-and-synchronization-system.html) (February 2025) and [Jira as a graph database](https://diniscruz.ai/2025/06/03/jira-as-a-graph-database%E2%80%93proposal-for-atlassian-executives.html) (June 2025), on diniscruz.ai
- GitHub Docs: [sub-issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues), [issue types](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-types-in-an-organization), [issue fields](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/managing-issue-fields), [dependencies](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-issue-dependencies), [search](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests)
- GitHub Docs on Projects: [about projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects), [adding items](https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-items-in-your-project/adding-items-to-your-project), [insights](https://docs.github.com/en/issues/planning-and-tracking-with-projects/viewing-insights-from-your-project/about-insights-for-projects), [the API](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-api-to-manage-projects)
- GitHub Docs on access: [GITHUB_TOKEN](https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication), [personal access tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens), [REST API for issues](https://docs.github.com/en/rest/issues/issues)

Ours:

- [the board without a server](the-board-without-a-server.md)
- [a CRM in nine views](a-crm-in-nine-views.md)
- [workflows locked in code](workflows-locked-in-code.md)
- [Sealed, on send.sgit.ai](sealed-on-send.md)

## Threads

Agents & policySite & engineeringVaults & method[This article as a graph →](graphs.md#github-issues-as-our-coordination-layer)

### Builds on

- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [The same board without a server: Multica runs a Go server, PostgreSQL, Redis and a collaboration server to put agents on a board; we already have most of that from static pages, encrypted vaults, git and cloud sessions](the-board-without-a-server.md) Multica needs a Go server, PostgreSQL and Redis to put agents on a board; we have nine of its sixteen parts from static pages, vaults and git.
- [Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value](sealed-on-send.md) Secrets sealed to a public key in the browser, from static files and no server, priced by what people choose to pay after using it.
- [A CRM in nine views: mockups of what our CRM could look like when the data is a vault of files and every way of seeing it, a list of issues, a ticket, a board, a record of everything we know about a person, a canvas, a graph and an inbox, is a view over the same files](a-crm-in-nine-views.md) Mockups of our CRM: one vault of files, nine views inspired by GitHub, Jira, Trello, Miro and Salesforce, and a send step that waits for a yes.
- [Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow](workflows-locked-in-code.md) A CRM for every cell on the file system, CRMs of CRMs, and workflows locked in code, so an agent finds no path to send an email outside the flow.

### Continued by

- [We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai](we-run-on-issues-now.md) How a day of talking became 209 public issues that agents take and close, what went wrong, and what is coming to SGit Send.
- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 718 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=718)

**Posting this article on LinkedIn?** The cover is [github-issues-as-our-coordination-layer.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/github-issues-as-our-coordination-layer.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (127 of 150 characters): GitHub Issues as our coordination layer: the latest features, how far agents can reach them, the lock-in, and an Issues-FS twin

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/github-issues-as-our-coordination-layer.html)*
