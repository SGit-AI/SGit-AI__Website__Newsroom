# Sixteen policies, sixteen pictures: the RiskMandate templates, each one in a signed picture that you can open and correct, sgit.ai

> We put the sixteen Agent Behaviour Policy templates of RiskMandate in sixteen pictures. The front says what the agent can do, what it was asked to do, and what is in the way. Inside there is the policy, a licence to fill in, the instructions for the agent, and a page where you correct the mandate and see the counts change.

*Source: <https://newsroom.sgit.ai/articles/sixteen-policies-sixteen-pictures.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Sixteen policies, sixteen pictures: the RiskMandate templates, each one in a signed picture that you can open and correct

# Sixteen policies, sixteen pictures: the RiskMandate templates, each one in a signed picture that you can open and correct

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-29 · [article v1.2.0, 3 versions](versions/sixteen-policies-sixteen-pictures.md) · [newsroom v0.15.12](https://newsroom.sgit.ai/admin/versions.html) · riskmandateagent-behaviour-policymandatelicence-to-operatesignaturesclaude-codeconnectorssgit-sendvaultstoolsarticle

***Abstract:** We put the sixteen Agent Behaviour Policy templates of RiskMandate in sixteen pictures. The front says what the agent can do, what it was asked to do, and what is in the way. Inside there is the policy, a licence to fill in, the instructions for the agent, and a page where you correct the mandate and see the counts change.*

The sixteen pictures, on the page where you open them.

## In short

- **[The sixteen are here](https://newsroom.sgit.ai/demos/policies-in-pictures/index.html).** Coding agents, assistants with connectors, and automations.
- **The front is the policy in numbers.** What it can do, what was asked for, and what was not.
- **You can correct it.** Say what you asked your agent to do, and the counts change. Then you copy your mandate, and send it back.
- **The vault is still the source.** Each picture says where it comes from, and a button asks riskmandate.ai if it is still the same.
- **They are templates.** Nobody issued a licence, and they are signed with a key of this newsroom, not yet with one of RiskMandate.

## Why pictures?

This was number one on a list. In [Each one builds the other](each-one-builds-the-other.md) I said that RiskMandate made [SGit Send](https://send.sgit.ai/) possible, and that the pictures now help RiskMandate. We had one policy in a picture. The next step was the [sixteen templates](https://riskmandate.ai/agent-behaviour-policy.html), and here they are.

A template lives in a vault, with its files and its history. That is right for the work. But if I want to ask somebody "do you know what your Gmail connector can do?", I want to send one thing in a chat, that they understand before they open it.

## What is on the front?

One of the sixteen: Claude Code on the web. This is a copy, and the one with the files is on the page.

- **Three numbers.** It can do 15 things. 6 were asked for, and 9 were not.
- **What is in the way.** Nothing, a rule in words, a setting, or a boundary. Only the last one is a control, and a permission is not one: it is what lets the agent do the thing.
- **What was not asked for,** in words that anybody can read.
- **How we know.** For this one, 13 of the 15 were seen on the thing itself. For others it comes from documents, and the front says that too.

There is no score, because a policy describes and doesn't judge.

Put the sixteen together, and there are 118 things that these agents can do. The draft mandates ask for 40 of them. **Of the 78 that nobody asked for, there are 76 where the policy names nothing that stops the agent.** The same thing can be in more than one policy, so this is a count of rows, and not of different risks. It is also a count of what the policies say. We didn't test the products, so one of them can have a boundary that its policy doesn't name.

The pictures still add up to 61, and that is what this article said first. The difference is 15 rows where the policy calls a permission a boundary. At Dropbox, what is named for "delete files" is the permission to write files, and that is the key that lets the agent delete them. The guide that is inside every policy says it well: "a key that permits a thing is not what stops it".

By that rule, there are two of the 78 where the policy names a boundary:

- **Claude Code on the web** can leave a job that starts by itself, and the container ends and takes the job with it.
- **GitHub Actions** can change the files that it works on, and its token can only read, so the changes don't leave.

So the fronts of eight pictures count too many boundaries. For Dropbox the front says that nothing is without a boundary, and by the rule it is four things. The team of RiskMandate found this, and the pictures change when they have finished with the sixteen.

## Correct it

The mandate is what you asked your agent to do, and only you know that. So the template is a draft, and it is there to be corrected.

The same agent, asked only to review a pull request. The grant is the same, and the counts are not.

You choose one of the examples, or you go line by line: I asked for it, I don't want it, I never said. The counts change while you do it. In the end there is a small text with your mandate, and you copy it to whoever sent you the picture, or to your agent.

Try it with Claude Code on the web. As in the draft, 9 things were not asked for. If you only want it to review a pull request, 12 were not. The agent is the same. What changed is what you want from it.

## How we made them

- **1. We read the sixteen vaults,** with the public read keys that are on the site of RiskMandate.
- **2. We took the policy out of each one:** the mandate, the grant, the delta, the licence, the vocabulary, the instructions and the prompt to measure a grant. We left out the evidence, the PDFs and the app of the vault, and the picture has a list of what was left out.
- **3. The front is drawn from the same data** that is inside, by a program. Nobody typed a number.
- **4. We signed the sixteen with one key,** and then we threw the private part away.

Then we tested them. The page calculates the delta again from the mandate and the grant, and it gives the same answer as the vault for the sixteen. All of them open with Python too, for an agent. And when we changed one bit in one of them, the page didn't open it.

One thing that we found: the copies on riskmandate.ai also say who holds each block, for example the network of the container. The vaults don't have that yet, so the pictures don't have it either. The mandates and the counts are the same in the two places.

## Where it doesn't fit

- **A policy in a picture doesn't stop anything.** It says what is in the way. If the answer is "nothing", you need a setting or a boundary, outside the picture.
- **The fronts count a permission as a boundary.** By the rule of the guide that is not one, and the number is higher. The count above is the one to use.
- **These are from September.** Products change, and the numbers can be old. The button compares the picture with riskmandate.ai, and not with the product.
- **They are not a review of a product.** They describe one way to use it, on one date.
- **The key is ours, and not of RiskMandate.** A signature says that nothing changed since we packed it. The next version should have a key of RiskMandate.
- **Your correction goes by hand.** You copy it and send it.
- **Send it as a file.** A chat that makes the picture smaller takes the inside away.
- **The page had no security review,** and all of this is in beta.

## What we connect next

- **1. A key of RiskMandate,** and the sixteen signed again with it.
- **2. The hooks inside.** The [policy with a hook](https://newsroom.sgit.ai/demos/a-policy-in-a-picture/index.html) and these templates should be one thing: this is what it can do, and this is what stops it.
- **3. The answer in a picture too.** Your correction comes back signed by you, and the licence is made from it.

Which one do you use? Open it, correct it, and tell me what we got wrong.

## Sources

- My message of 29 December 2026.
- [The sixteen templates](https://riskmandate.ai/agent-behaviour-policy.html), by RiskMandate, under CC BY 4.0, read from their public vaults on 29 December 2026. They are dated 15 and 16 September 2026.
- [What an Agent Behaviour Policy is](https://riskmandate.ai/abp.html), and [the licence to operate](https://riskmandate.ai/licence-to-operate.html).
- The team of RiskMandate, a reading of the 28 rows that name a boundary, by two agents that worked apart, 30 December 2026. We compared the count with the data in the vaults.
- [The page with the sixteen pictures](https://newsroom.sgit.ai/demos/policies-in-pictures/index.html), with the program that made them.
- [Each one builds the other](each-one-builds-the-other.md) and [a ZIP with a viewer](a-zip-with-a-viewer.md).

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#sixteen-policies-sixteen-pictures)

### Builds on

- [Each one builds the other: RiskMandate made SGit Send possible, and now a policy can be a picture that you send](each-one-builds-the-other.md) RiskMandate is how we built SGit Send with agents, and now a policy can be a signed picture, with its hook and its licence inside. There is one to try.
- [A ZIP with a viewer: one picture that opens as a small site, with parts that open only for the right person](a-zip-with-a-viewer.md) Files, a small app that shows them, and a lock for each kind of reader, all in one picture. With a page to try it, and a test with a hostile app.

### Continued by

- [What a default session can do, and what surprises people: a threat model for ChatGPT and Claude](what-a-default-session-can-do.md) Would a person expect it, and does it reach outside the chat? A first threat model of the default session, and a log of how it changes.
- [RiskMandate in one picture: the brief for the next version](riskmandate-in-one-picture.md) One picture that you drop into Claude or ChatGPT. It interviews you about what your agent can do, and you leave with its licence to operate.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 777 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=777)

**Posting this article on LinkedIn?** The cover is [sixteen-policies-sixteen-pictures.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/sixteen-policies-sixteen-pictures.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (121 of 150 characters): Sixteen policies, sixteen pictures: the RiskMandate templates, each one in a signed picture that you can open and correct

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/sixteen-policies-sixteen-pictures.html)*
