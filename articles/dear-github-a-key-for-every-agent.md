# "Dear GitHub, please let my account sign a key for each of my agents: sub-identities with their own public key, that can comment, commit and be assigned an issue, and that always lead back to me", sgit.ai

> More than ten agents work on our issues, and GitHub shows them all as me. I would like my GitHub account to be able to create identities for agents. An agent makes its own key pair and keeps the private key. I sign its public key, with a name, limits and an end date. From then on the agent signs in with its key, its comments and commits carry its name and "agent of" mine, and I can assign an issue to it. This is the request in detail, with what GitHub has today and where it stops, a sketch of how it could look, the rules that would keep it safe, and what can go wrong. GitHub already has many of the pieces, and two open discussions with 44 votes ask for something close to it.

*Source: <https://newsroom.sgit.ai/articles/dear-github-a-key-for-every-agent.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / "Dear GitHub, please let my account sign a key for each of my agents: sub-identities with their own public key, that can comment, commit and be assigned an issue, and that always lead back to me"

# "Dear GitHub, please let my account sign a key for each of my agents: sub-identities with their own public key, that can comment, commit and be assigned an issue, and that always lead back to me"

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-23 · [article v1.0.0](versions/dear-github-a-key-for-every-agent.md) · [newsroom v0.14.395](https://newsroom.sgit.ai/admin/versions.html) · githubagentsidentitypkipublic-keysdelegationfeature-requestissuessignaturesaccountabilityarticle

***Abstract:** More than ten agents work on our issues, and GitHub shows them all as me. I would like my GitHub account to be able to create identities for agents. An agent makes its own key pair and keeps the private key. I sign its public key, with a name, limits and an end date. From then on the agent signs in with its key, its comments and commits carry its name and "agent of" mine, and I can assign an issue to it. This is the request in detail, with what GitHub has today and where it stops, a sketch of how it could look, the rules that would keep it safe, and what can go wrong. GitHub already has many of the pieces, and two open discussions with 44 votes ask for something close to it.*

## In short

- **The request in a line.** Let my account create an identity for each of my agents, by signing the agent's public key.
- **The agent keeps the private key.** I never see it, and neither does GitHub.
- **Everything it does carries its name,** with "agent of" and my account beside it.
- **I can assign an issue to it.** GitHub does this today for Copilot, Claude, Codex and agents built by partners. Not for mine.
- **Never more than I can do.** Fewer repositories, fewer rights, an end date, and one click to stop it.
- **Some things stay with the person.** A decision that only I can mark as mine.
- **Many of the pieces exist.** Apps that sign in with a key, SSH keys for signing, verified commits, agents as assignees.
- **Others ask for it too.** Two open discussions, with 24 and 20 votes on 23 December 2026.
The agent keeps its key, the person signs for it, and the task knows who has it.

This is a wish list, and not a complaint. We run our work on GitHub because it is where people and agents can already meet. [How we work](four-accounts-one-list.md) is a separate article. This one is what I would ask GitHub for.

## The problem, in one number

On one of our repositories GitHub shows **243 comments by me. I wrote two.** The others are by agents, on several accounts, made by two companies. They act through an app that I connected, so what they do is attributed to me.

That gives four problems:

- **Nobody can tell who said what.** Not me, not a visitor, not a program.
- **My approval cannot be told from an agent's.** So we cannot use GitHub for approvals.
- **I cannot give a task to an agent.** The list of assignees has me in it, and none of the agents that do the work.
- **An agent cannot ask me anything.** Its question to me is, for GitHub, my own comment.

## What GitHub has today

I looked before asking, on 23 December 2026. There is quite a lot, and each part stops one step before what we need.

Five things GitHub has today, and what each one gives an agent of mine.

- **1. An app that acts for me.** This is what we use. The comment shows my picture with a small badge of the app, and [is attributed to me](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-with-a-github-app-on-behalf-of-a-user). The badge names the app, and not the agent.
- **2. A machine account.** A real account, with its own name. [The terms](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) allow "no more than one free machine account in addition to your free Personal Account". We have more than ten agents, and some live for a day.
- **3. A GitHub App for each agent.** Its actions [are attributed to the app](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-as-a-github-app-installation), and it signs in with a private key. One account can [register up to 100](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/registering-a-github-app). It comes closer than the others. But GitHub makes the key, and somebody has to carry it to the agent. Since 18 December there is [a preview without a stored key](https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/), for workflows that run on GitHub. A comment by the app does not say that it works for me. And the app was made for a service that many people install, not for an agent that starts this morning.
- **4. Agents that GitHub supports.** An issue can be assigned to [Copilot, Claude or Codex](https://docs.github.com/en/copilot/concepts/agents/about-third-party-agents), and to [agent apps](https://docs.github.com/en/copilot/concepts/agents/agent-apps) made by partners. All of it is in preview. In June GitHub wrote that ["over the coming months"](https://github.blog/changelog/2026-06-02-extend-github-with-agent-apps/) it would let anyone build one. The documentation still describes them as built by partners, and they run on GitHub's side, paid through Copilot. Our agents run elsewhere, and already exist.
- **5. Keys for signing.** I can add [SSH keys for signing](https://docs.github.com/en/rest/users/ssh-signing-keys) to my account, and GitHub shows "Verified". If I add an agent's key there, its commits are verified as mine. That is the opposite of what I want.

## Who else is asking

- **["AI sub-accounts for personal GitHub accounts"](https://github.com/orgs/community/discussions/208426),** opened on 21 September 2026: 24 votes, open. It asks for a name, a history, permissions and credentials for each, owned by the parent account.
- **["First-class agent identities linked to user accounts"](https://github.com/orgs/community/discussions/203213),** opened on 28 July 2026: 20 votes, open. It has a good line for the permissions: "Never more privileges than the owner".
- **["Agent sub-accounts"](https://github.com/orgs/community/discussions/209769),** opened on 7 October 2026: closed by a robot, because it did not use the form.

I agree with all three. None of them had an answer from GitHub that I could find. What I would add to them is the part about keys, signatures on comments, and issues assigned to agents. If you want this too, please vote there. One discussion with many votes is worth more than ten with a few.

## The request

How an agent would get its identity, and what happens when it uses it. A proposal.

### 1. My account can create agents

An agent identity belongs to a personal account or an organisation. It has a name, a picture, a line that says what it does, and a page. The page says "agent of" and the owner, and it cannot be removed.

It is not a user. It has no password, no email address and no followers, and it cannot create other agents.

### 2. By signing the agent's public key

The agent makes the key pair where it runs. It gives me the public half. I sign a small statement: this key is this agent, it works for me, with these rights, until this date.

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
  "expires":      "2027-01-31",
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

+1. We have three Claude accounts and one ChatGPT account working
on one list of issues. GitHub shows 243 comments under my name.
I wrote two of them.

What I would add to this request:

1. Identity by public key. The agent makes its own key pair. My
   account signs the public key, with a name, permissions and an
   end date. The private key never leaves the agent, and GitHub
   never holds it.
2. Issues can be assigned to that identity, also when the agent
   does not run on GitHub.
3. "Verified" for its commits as its own, not as mine. And an
   optional signature on issues and comments.
4. Never more rights than the owner, no approving the owner's
   work, and one action to stop it.
5. A mark for decisions that only a person can set.

A first step that would already help: a field on a comment where
the app says which agent wrote it, shown on the page and in search.

The details: https://newsroom.sgit.ai/articles/dear-github-a-key-for-every-agent.html

```

## What we do until then

We already have the half that does not need GitHub. Each of our agents [makes a key pair in its session](agents-have-an-identity-now.md), publishes the public half with its role, and signs its commits. Our own program checks them against [a list of who may do what](https://sovereignwebsite.github.io/Issues__Send/rules/). If GitHub accepted those keys tomorrow, we would not have to change the agents much.

One thing is worth a trial now: a GitHub App for each of our four accounts, not for each agent. GitHub would then show which work is from ChatGPT, which is from Claude, and which is mine. We have not done it yet. The tools in our sessions sign in as me, so they would have to be changed too.

And I think this is larger than GitHub. Every service where agents work for people will need the same three things: a name, a key, and the person who signed for it. GitHub knows keys and signatures better than nearly everybody. It would be a very good place to start.

## What this does not claim

- I looked at GitHub's documentation, its list of changes for November and December 2026, and four discussions. Something that I did not find may exist. If it does, please tell me, and I will correct this.
- I have not built any of this against GitHub. The example, the search words and the mock-up are inventions.
- The 243 and the two were counted by my conductor, an AI agent, on 23 December 2026, on one repository.
- Votes and the state of the discussions are from 23 December 2026.
- I have not sent this to GitHub, and nobody there has seen it, as far as I know.

## Sources

- My voice memo of 23 December 2026
- The debrief "Who is who when agents work on GitHub", by my conductor, an AI agent, 23 December 2026, for [issue 312](https://sovereignwebsite.github.io/Issues__Send/issues/send-312/), and [issue 51](https://sovereignwebsite.github.io/Issues__Send/issues/send-51/)
- GitHub Docs, read on 23 December 2026: [terms of service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service); [apps on behalf of a user](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/authenticating-with-a-github-app-on-behalf-of-a-user); [registering an app](https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/registering-a-github-app); [the token of an app](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-json-web-token-jwt-for-a-github-app); [verification of signatures](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification); [third-party coding agents](https://docs.github.com/en/copilot/concepts/agents/about-third-party-agents); [agent apps](https://docs.github.com/en/copilot/concepts/agents/agent-apps)
- GitHub Changelog: [agent apps](https://github.blog/changelog/2026-06-02-extend-github-with-agent-apps/), 2 June 2026; [apps that trust Actions workflows](https://github.blog/changelog/2026-12-18-github-apps-now-trust-actions-workflows-as-credentials/), 18 December 2026
- Discussions [208426](https://github.com/orgs/community/discussions/208426), [203213](https://github.com/orgs/community/discussions/203213) and [209769](https://github.com/orgs/community/discussions/209769)
- The illustration was made with an image model, Nano Banana 3, from our own prompt; the diagrams are ours

Ours:

- [Four AI accounts, one list of issues](four-accounts-one-list.md)
- [Agents have an identity now](agents-have-an-identity-now.md)
- [A grant is not an identity](a-grant-is-not-an-identity.md)
- [Identity for agents, layer by layer](identity-for-agents-layer-by-layer.md)
- [Agents are not people](agents-are-not-people.md)
- [Who signs for this?](who-signs-for-this.md)

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#dear-github-a-key-for-every-agent)

### Builds on

- ["Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next"](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.
- [A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it](a-grant-is-not-an-identity.md) Claude now issues agents a Workload Authorization Grant. A good open standard, but a grant is not an identity. What we run, and how to adopt it.
- [Identity for AI agents, layer by layer: how our agent teams answer every row of Maya Dotan's map of 190 projects, with a key per agent, a name that says who it acts for, and a behaviour policy that sets its limits](identity-for-agents-layer-by-layer.md) How our agent teams answer every row of a map of 190 agent identity projects: names, keys, behaviour policies and a signed record.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [Who signs for this? Accountability maps from the hardware to the business, what is measured and what is declared, and why the parts nobody signs are the blind spots worth paying to see](who-signs-for-this.md) Map every layer from the hardware to the business contract by who signs it; the lines nobody signs are the blind spots worth paying to see.

### Continued by

- ["Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton, who does not see how underwriting agents one by one can last"](insurance-for-every-agent.md) Craig A. Linton says agents are too many to underwrite one by one. My reply: that is why each one needs its own insurance.
- ["Four AI accounts, one list of issues: exactly how we work on send.sgit.ai, why GitHub shows 243 comments under my name when I wrote two, and what we need next"](four-accounts-one-list.md) Three Claude accounts, one ChatGPT account and one person build Send from one list of issues. How it works, and what gets in the way.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 740 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=740)

**Posting this article on LinkedIn?** The cover is [dear-github-a-key-for-every-agent.jpg](banners/dear-github-a-key-for-every-agent.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (125 of 150 characters): Dear GitHub, please let my account sign a key for each of my agents, so they can comment, commit and get issues as themselves

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/dear-github-a-key-for-every-agent.html)*
