# Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site, sgit.ai

> More than ten agents work on our issues, and GitHub shows them all as me. GitHub already has good tokens, rules, budgets and signed builds. What is missing is the identity that all of them could hang on. I would like to bring in an agent, sign its key, choose what it may do and how much, and throw the identity away when the task is done. Then rules can apply to one agent, another agent can check the work, and there is a signed path from the request to the live site. GitHub says that more than 40% of its pull requests now start with an agent, so this is a much larger need than mine. This is the request in detail, with what exists, a sketch of how it could look, and what can go wrong.

*Source: <https://newsroom.sgit.ai/articles/dear-github-a-key-for-every-agent.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site

# Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-23 · [article v1.2.0, 4 versions](versions/dear-github-a-key-for-every-agent.md) · [newsroom v0.14.408](https://newsroom.sgit.ai/admin/versions.html) · githubagentsidentitypkipublic-keysdelegationgovernancebudgetsprovenancefeature-requestissuessignaturesaccountabilityarticle

***Abstract:** More than ten agents work on our issues, and GitHub shows them all as me. GitHub already has good tokens, rules, budgets and signed builds. What is missing is the identity that all of them could hang on. I would like to bring in an agent, sign its key, choose what it may do and how much, and throw the identity away when the task is done. Then rules can apply to one agent, another agent can check the work, and there is a signed path from the request to the live site. GitHub says that more than 40% of its pull requests now start with an agent, so this is a much larger need than mine. This is the request in detail, with what exists, a sketch of how it could look, and what can go wrong.*

**Updated on 28 December 2026.** The first version listed a machine account as one of the options. In practice it isn't one, and [I say why](#machine). The parts on [disposable identities](#disposable), [budgets](#budget), [governance](#governance) and [the signed path](#path) are new.

## In short

- **The request in a line.** Let my account create an identity for each of my agents, by signing the agent's public key.
- **GitHub has a lot of it already.** Tokens with rights and an end date, rules, budgets and signed builds. The identity is what is missing.
- **Disposable.** An identity for one task, that ends with the task. What it did stays.
- **With a budget.** Why should an agent be able to open 1,000 issues? I want to give it 20, and be asked for more.
- **With governance.** This agent may change the design, and that one may only comment. And another agent can check that it is so.
- **Signed from end to end.** The request, the grant, the work, the review and the yes, each with a name.
- **It is not only us.** GitHub says that agents start [more than 40% of its pull requests](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/).
- **A new account for each agent is not the answer.** It needs an email address and a sign-up, and accounts like that get blocked.
The agent keeps its key, the person signs for it, and the task knows who has it.

This is a wish list. We run our work on GitHub because it is where people and agents can already meet. [How we work](four-accounts-one-list.md) is a separate article.

## The problem, in one number

On one of our repositories GitHub shows **243 comments by me. I wrote two.** The others are by agents, on several accounts, made by two companies. They act through an app that I connected, so what they do is attributed to me.

That gives four problems:

- **Nobody can tell who said what.** Not me, not a visitor, not a program.
- **My approval cannot be told from an agent's.** So we cannot use GitHub for approvals.
- **I cannot give a task to an agent.** The list of assignees has me in it, and none of the agents that do the work.
- **An agent cannot ask me anything.** Its question to me is, for GitHub, my own comment.

It is the same for the code. The repository with our issues had 503 commits on 28 December. **502 of them have the same author name: Claude.** Which agent it was is in a line at the end of the message, which our agents write by agreement. Anybody could type that line.

Inside our sessions we know who is who. At the door of GitHub they all become me, and after that nobody can get it back. This month I wrote about [a security problem at GitHub where the identity was lost at the gate](the-identity-lost-at-the-gate.md). This is another gate, with the same loss.

## The pieces are there

I looked before asking, on 23 December and again on the 28th. GitHub has done a lot of this work already. **It has not extended it to agents that act for a person.**

Six things that GitHub has today, and where each one stops for the agents that I run.

- **1. Tokens.** A [personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) has a name, a description, chosen repositories, chosen rights and an end date. An organisation can ask to approve it first. That is close to the description of an agent. But what is done with it is done by me, and I can have 50.
- **2. Rules.** A [ruleset](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets) can ask for signed commits, reviews and checks, and can block changes to some files. Exceptions can be made for roles, teams and apps. An agent that uses my login is none of these.
- **3. Budgets.** I can set [a budget in money](https://docs.github.com/en/billing/concepts/budgets-and-alerts) for Copilot, also for each user, and it can stop when the money is spent. So the idea is there, with alerts at 75%, 90% and 100%.
- **4. Limits.** GitHub allows [about 80 new things a minute and 500 an hour](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api). Since June a project can [limit the open pull requests](https://github.blog/changelog/2026-06-17-limit-open-pull-requests-for-users-without-write-access/) of each person without write access. The same for issues [was in development](https://github.blog/open-source/maintainers/how-pull-request-limits-are-cutting-down-the-noise/).
- **5. Provenance.** A build can carry [a signed statement](https://docs.github.com/en/actions/concepts/security/artifact-attestations) that says which workflow made it, and from which commit.
- **6. Agents.** An issue can be assigned to [Copilot, Claude or Codex](https://docs.github.com/en/copilot/concepts/agents/about-third-party-agents), and to [agent apps](https://docs.github.com/en/copilot/concepts/agents/agent-apps) made by partners. They run on GitHub's side. Ours run elsewhere, and already exist.

GitHub knows the problem from its own agent. When Copilot opens a pull request and it is not clear for whom, [a rule asks for one more approval](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets), because otherwise one person could be on both sides. That is the right question, and I would like it to be asked for every agent.

### Why not an account for each agent?

On paper there is a way: [the terms](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) allow "no more than one free machine account in addition to your free Personal Account". In the first version of this article I listed it. **It is not a real solution.**

- **It is a full account.** It needs a person to sign up, and a valid email address. In practice that is one more mailbox, which costs money and somebody has to look after it.
- **They get blocked.** My experience is that GitHub is quick to block new accounts that look automatic. [Others see it too](https://forum.cursor.com/t/running-tasks-in-the-cursor-cloud-can-result-in-github-being-banned/164089): one person lost four of them. I understand why GitHub does it, because that is also what spam looks like.
- **One is not enough.** We have more than ten agents, and some live for an afternoon.
- **It hides the link to me.** A second account looks like another person. I want the opposite.

### And a GitHub App for each agent?

It comes closer. Its actions [are attributed to the app](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-as-a-github-app-installation), and it signs in with a private key. But one account can [register up to 100](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/registering-a-github-app), GitHub makes the key, and somebody has to carry it to the agent. A comment by the app does not say that it works for me. The app was made for a service that many people install, and not for an agent that starts this morning.

## Who else is asking

- **["AI sub-accounts for personal GitHub accounts"](https://github.com/orgs/community/discussions/208426),** opened on 21 September 2026: 24 votes, open. It asks for a name, a history, permissions and credentials for each, owned by the parent account.
- **["First-class agent identities linked to user accounts"](https://github.com/orgs/community/discussions/203213),** opened on 28 July 2026: 20 votes, open. It has a good line for the permissions: "Never more privileges than the owner".
- **["Agent sub-accounts"](https://github.com/orgs/community/discussions/209769),** opened on 7 October 2026: closed by a robot, because it did not use the form.

I agree with all three. On 28 December the first two had the same number of votes, and no answer from GitHub that I could find. What I would add to them is the part about keys, signatures on comments, and issues assigned to agents. If you want this too, please vote there. One discussion with many votes is worth more than ten with a few.

## The request

How an agent would get its identity, and what happens when it uses it. A proposal.

### 1. My account can create agents

An agent identity belongs to a personal account or an organisation. It has a name, a picture, a line that says what it does, and a page. The page says "agent of" and the owner, and it cannot be removed.

It is not a user. It has no password, no email address and no followers, and it cannot create other agents.

### 2. By signing the agent's public key

The agent makes the key pair where it runs. It gives me the public half. I sign a small statement: this key is this agent, it works for me, with these rights and this budget, until this date.

GitHub keeps the statement and the public key. The private key never leaves the agent, so there is nothing for me to copy, and nothing at GitHub that could be stolen and used.

This is how it could look. **None of it exists.** It is a sketch, to make the discussion concrete:

```

{
  "agent":        "dinis/send-designer",
  "acts_for":     "dinis",
  "public_key":   "ssh-ed25519 AAAA...",
  "description":  "Draws and reviews designs for Send",
  "repositories": ["example/issues", "example/website"],
  "permissions":  { "issues": "write", "pull_requests": "write",
                    "contents": "read" },
  "budget":       { "issues_per_day": 20, "comments_per_day": 100,
                    "open_pull_requests": 3 },
  "ends":         "when example/issues#312 closes, or 2027-01-31",
  "signed_by":    "the owner's key, or a passkey in the browser"
}

```

It has to work as one call too, because an agent may live for an afternoon.

### 3. The agent signs in with its key

It signs a short request and gets a token that lasts for minutes. GitHub Apps already work this way: they sign [a token that lasts ten minutes at a time](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-json-web-token-jwt-for-a-github-app), and exchange it for access.

### 4. Everything carries its name

- **On the page:** "send-designer, agent of dinis" on comments, issues, reviews, labels and closing.
- **In the API:** a field for the agent and a field for the owner. Today there is one for the app that was used.
- **In search:** `author-agent:dinis/send-designer`, and a filter for "people only".
- **In my notifications:** when my agent mentions me, I am told.

### 5. An issue can be assigned to it

I choose the designer from the list of assignees. The agent finds the task with a call to the API, or gets an event. It does not have to run on GitHub, or be paid through GitHub. Who has the task is then on the issue, where everybody looks for it. Today we do this with a comment and an agreement.

### 6. Its commits are verified as its own

"Verified: signed by send-designer, agent of dinis". GitHub already keeps [a record of the verification](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification) that stays when a key is replaced. Agents replace keys often, so that part is important.

### 7. Comments can be signed too

A commit has a signature. A comment does not, and our decisions are in comments. I would like an optional signature on the text of an issue or a comment, checked by GitHub and available to everybody else to check. If the text is edited afterwards, the mark goes away.

Then nobody has to trust the page. The text, the key and the signature are enough.

### 8. A mark that only a person can make

For "yes, put it live", I would like to confirm with a passkey, and have the comment show it: confirmed by a person. No agent and no app could set it. A repository could then have a rule that asks for it before a release.

## Identities that you can throw away

GitHub doesn't have this at all, and a lot of the work is here. An account is made to last for years. An agent may live for an hour.

So bringing in an agent should be as light as creating a token:

- **1. The agent arrives,** makes its key pair, and asks to work for me.
- **2. I sign it,** with a name, a task, what it may do, and how much.
- **3. It works,** under its own name.
- **4. The task closes, and the identity ends.** Nobody has to clean up. Its comments and commits stay, and they still say who made them.

I could have three of them in a morning, or fifty in a month. [In Send](one-person-many-identities.md) we do the same for people: an identity is something that you can make for one use, and leave behind.

## Every agent gets a budget

Why should an agent be able to open 50 issues, or 100, or 1,000? In general it shouldn't. Not because it is bad, but because somebody has to read them.

I know this from our own list. It got 418 issues in nine days, and at one moment 292 were open. [Three in four of them](six-days-of-github-issues.md#afternoon) were not work for anybody. No agent did anything wrong. **Nobody had given them a number.**

A mock-up of one agent: its task, what it may do, and how much of its budget it has used.

- **For what it creates:** issues, comments, open pull requests, lines changed, minutes of computing.
- **The agent sees what is left.** Then it has to choose, and that is good for the quality of what it writes.
- **At the limit it stops, and asks.** I can say yes with one press, and I learn why it needed more.
- **Budgets add up.** What my agents have together is never more than what I have.

GitHub has the machinery for this, for money. I would like it for attention, which is what we have less of.

## Governance: who may change what

All of this is not only for issues. **It is for the code too.** I don't want every agent that I have to be able to change everything.

Today, an agent with my login can do what that login can do. What I would like to write is this: the designer proposes changes to the design, the tester runs the tests and comments, one agent can release, and none of them changes the rules. A ruleset could say it, if it could name them.

Then comes the check. We have policies for how our agents should behave, and policies for the code. I would like an agent that reads what the others did, and tells me where it doesn't fit. It is a good job for an agent. But its first question is "who did this, and was it allowed to?", and GitHub can't answer it. **In the end everything comes down to an identity.**

It gets harder with more people. Take five people with ten agents each. That is fifty that write in one project, and GitHub shows five.

## A signed path, from the request to the live site

When something is live, I want to be able to walk back. Which build was it? From which commits? Who reviewed them? Who said yes, and what had been asked?

Six steps of one change: what GitHub can show today, and what I would like to be there.

The end of that path is good already, because a build can be signed. The beginning is not. The request, the grant, the review and the yes have no signature, and they all have my name on them.

**It should be there by default.** A review by an agent is signed by that agent. A yes by a person is confirmed by that person. The grant is on the page of the agent. Then the path is there because the work was done, and nobody has to write a report.

We do a part of this ourselves, with signatures on the commits of our writers and a program that checks them. It works, and each project would have to build it again. It belongs in the platform.

## Much larger than my ten agents

These are GitHub's own numbers, from [its report of this year](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/):

- **More than 40% of pull requests** were started with an agent in September. In March it was 17%.
- **110 million in one month,** about six times as many as in March.
- **34.3 billion commits** in twelve months, more than three times as many as two years ago.

There is one more line, in the glossary. GitHub counts an agent when it can see signs of one, and says that the number "is a floor, since not all agent use may be detected". **So GitHub has to guess too.** With identities it could count.

I don't think that this can go on for long the way it is. The projects get more than people can read, and nobody can say who is behind it. Accountability and provenance were nice to have when a person typed each comment. Now a project depends on them.

I think that this could be one of the really important things that GitHub adds. And if it doesn't, it is a reason to go somewhere else. Our work is there today, and a platform where an agent has a name, a budget and a signature would be the better place for the way we work now.

## What it would look like

A mock-up, not a screenshot: an issue assigned to an agent, with each comment under its own name.

## The rules that keep it safe

- **Never more than the owner.** If I lose access to a repository, so do my agents.
- **The owner answers for it.** Block me, and you block my agents. Limits on use are shared with me, so ten agents are not ten times the traffic.
- **No approving each other.** For a rule that asks for a second person, my agent and I are the same side. Two of my agents are, too.
- **Everything ends.** Each identity has an end date. I can stop one, or all of them, in one action.
- **Old keys stay readable.** A key that was stopped cannot sign anything new. What it signed before can still be checked.
- **Declared, and not guessed.** Nobody has to say that they use an agent for a sentence here or there. This is for agents that work by themselves.

### What can go wrong

- **Spam.** Cheap identities are good for people who send spam. That is why they belong to an account that answers for them, and why there should be a limit.
- **A stolen key.** Somebody with an agent's private key is that agent, until I stop it. Short tokens, few rights and an end date keep that small.
- **A tricked agent.** A signature says who wrote it. It does not say that the agent was right, or that nobody fooled it.
- **Agents that still use my login.** An app can go on acting as me, and people will let it. The makers of the agents have to support this as well. That is Anthropic, OpenAI and the others, and not only GitHub.

## If all of it is too much

Any one of these would already help, and I have put the small ones first:

- **A field for the agent.** The app that writes a comment for me may add "written by this agent", and GitHub shows it and can search it. It is a claim and not a proof, and it would still end the confusion.
- **Let my own apps be assignees.** Then we could register one for each of our accounts, and use it today.
- **Let an app bring its own public key.** The agent makes the pair, and nobody carries a private key around.
- **The whole thing,** with the eight parts above.

## The version to paste

I would add this as a comment to the discussion with more votes, and not open a fourth one:

```

+1. More than ten agents work on one list of issues, on several
AI accounts, and GitHub shows them all under my name. On one
repository it had 243 comments by me. I wrote two of them.

GitHub has many of the pieces: tokens with rights and an end
date, rulesets, budgets, signed builds. The identity that they
could hang on is missing. A machine account doesn't solve it: it
needs an email address and a sign-up, and only one is allowed.

What I would add to this request:

1. Identity by public key. The agent makes its own key pair. My
   account signs the public key. The private key never leaves the
   agent, and GitHub never holds it.
2. Disposable. An identity for one task, that ends with it. What
   it did stays under its name.
3. Rights and a budget for each: which repositories, which
   files, how many issues, comments and pull requests.
4. Rulesets that can name an agent, and issues that can be
   assigned to one, also when it does not run on GitHub.
5. Signatures on commits, issues, comments and reviews, and a
   mark for decisions that only a person can set.
6. Never more rights than the owner, no approving the owner's
   work, and one action to stop it.

A first step that would already help: a field on a comment where
the app says which agent wrote it, shown on the page and in search.

The details: https://newsroom.sgit.ai/articles/dear-github-a-key-for-every-agent.html

```

## What we do until then

We already have the half that does not need GitHub. Each of our agents [makes a key pair in its session](agents-have-an-identity-now.md), publishes the public half with its role, and signs its commits. Our own program checks them against [a list of who may do what](https://sovereignwebsite.github.io/Issues__Send/rules/). If GitHub accepted those keys tomorrow, we would not have to change the agents much.

One thing is worth a trial now: a GitHub App for each of our four accounts, not for each agent. GitHub would then show which work is from ChatGPT, which is from Claude, and which is mine. We have not done it yet. The tools in our sessions sign in as me, so they would have to be changed too.

And I think this is larger than GitHub. Every service where agents work for people will need the same three things: a name, a key, and the person who signed for it. GitHub knows keys and signatures better than nearly everybody. It would be a very good place to start.

## What this does not claim

- I looked at GitHub's documentation, its list of changes for November and December 2026, and four discussions, and I read the parts on tokens, rules, budgets, limits and signed builds again on 28 December. Something that I did not find may exist. If it does, please tell me, and I will correct this.
- That accounts get blocked is my experience and that of others, and I have no numbers from GitHub on it.
- GitHub's 40% counts pull requests, and not lines of code.
- A budget keeps the amount down. It says nothing about the quality.
- I have not built any of this against GitHub. The example, the search words and the mock-up are inventions.
- The 243 and the two were counted by my conductor, an AI agent, on 23 December 2026, on one repository.
- The 418 issues and the 503 commits are from the public repository, on 28 December 2026. We counted them.
- Votes and the state of the discussions are from 23 December 2026, and the first two were read again on the 28th.
- I have not sent this to GitHub, and nobody there has seen it, as far as I know.

## Sources

- My voice memos of 23 and 28 December 2026
- The debrief "Who is who when agents work on GitHub", by my conductor, an AI agent, 23 December 2026, for [issue 312](https://sovereignwebsite.github.io/Issues__Send/issues/send-312/), and [issue 51](https://sovereignwebsite.github.io/Issues__Send/issues/send-51/)
- GitHub Docs, read on 23 December 2026: [terms of service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service); [apps on behalf of a user](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-with-a-github-app-on-behalf-of-a-user); [registering an app](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/registering-a-github-app); [the token of an app](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-json-web-token-jwt-for-a-github-app); [verification of signatures](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification); [third-party coding agents](https://docs.github.com/en/copilot/concepts/agents/about-third-party-agents); [agent apps](https://docs.github.com/en/copilot/concepts/agents/agent-apps)
- GitHub Docs, read on 28 December 2026: [personal access tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens); [rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets); [budgets](https://docs.github.com/en/billing/concepts/budgets-and-alerts); [limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api); [signed builds](https://docs.github.com/en/actions/concepts/security/artifact-attestations)
- [Octoverse 2026](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/), and GitHub on [the limits for pull requests](https://github.blog/open-source/maintainers/how-pull-request-limits-are-cutting-down-the-noise/)
- GitHub Changelog: [limits for pull requests](https://github.blog/changelog/2026-06-17-limit-open-pull-requests-for-users-without-write-access/), 17 June 2026; [agent apps](https://github.blog/changelog/2026-06-02-extend-github-with-agent-apps/), 2 June 2026
- Discussions [208426](https://github.com/orgs/community/discussions/208426), [203213](https://github.com/orgs/community/discussions/203213) and [209769](https://github.com/orgs/community/discussions/209769)
- The illustration was made with an image model, Nano Banana 3, from our own prompt; the diagrams are ours

Ours:

- [Four AI accounts, one list of issues](four-accounts-one-list.md)
- [The identity lost at the gate](the-identity-lost-at-the-gate.md)
- [One person, many identities](one-person-many-identities.md)
- [Agents have an identity now](agents-have-an-identity-now.md)
- [A grant is not an identity](a-grant-is-not-an-identity.md)
- [Identity for agents, layer by layer](identity-for-agents-layer-by-layer.md)
- [Agents are not people](agents-are-not-people.md)
- [Who signs for this?](who-signs-for-this.md)

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#dear-github-a-key-for-every-agent)

### Builds on

- [Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told](the-identity-lost-at-the-gate.md) One git push gave code execution on GitHub's storage servers. GitHub responded well; the harder questions are about identity, detection and who was told.
- [One person, many identities: choose who you are in each tab, and keep each identity where you want](one-person-many-identities.md) Two identities in two tabs, each kept where you want, and each can leave as a file. The principles, and the risks that we accept.
- [Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not](six-days-of-github-issues.md) Six days on a public list: 368 issues, 146 pull requests and a release. What works, what does not, and what waits for me.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.
- [A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it](a-grant-is-not-an-identity.md) Claude now issues agents a Workload Authorization Grant. A good open standard, but a grant is not an identity. What we run, and how to adopt it.
- [Identity for AI agents, layer by layer: how our agent teams answer every row of Maya Dotan's map of 190 projects, with a key per agent, a name that says who it acts for, and a behaviour policy that sets its limits](identity-for-agents-layer-by-layer.md) How our agent teams answer every row of a map of 190 agent identity projects: names, keys, behaviour policies and a signed record.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [Who signs for this? Accountability maps from the hardware to the business, what is measured and what is declared, and why the parts nobody signs are the blind spots worth paying to see](who-signs-for-this.md) Map every layer from the hardware to the business contract by who signs it; the lines nobody signs are the blind spots worth paying to see.

### Continued by

- [GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token](github-answers-the-browser-but-not-the-sign-in.md) A page with no server can sign in to Google and OpenRouter, but not to GitHub. What works today, and a plan that is paused
- [What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run](v0-14-what-we-learned.md) Ten lessons from sixty days of a newsroom that agents run: what happened, what we changed, and what is still open.
- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.
- [Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton, who does not see how underwriting agents one by one can last](insurance-for-every-agent.md) Craig A. Linton says agents are too many to underwrite one by one. My reply: that is why each one needs its own insurance.
- [Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 740 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=740)

**Posting this article on LinkedIn?** The cover is [dear-github-a-key-for-every-agent.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/dear-github-a-key-for-every-agent.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (146 of 150 characters): Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/dear-github-a-key-for-every-agent.html)*
