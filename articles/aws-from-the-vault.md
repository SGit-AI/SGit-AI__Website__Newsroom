# AWS from the vault: a proposed aws.twin.sgit.ai, where a temporary AWS session lives in the user's vault, the browser does the work, and AWS data finally has a place to go, sgit.ai

> I have wanted to build this for a long time: a website for managing AWS and working with its data, all on the client. It will be aws.twin.sgit.ai, because it is a twin first: an AWS-shaped interface whose backend is a vault, with the live account put in front of it later as a second backend. Two pieces were always missing. The first was a safe place in the browser for the AWS credentials. The second was somewhere to put the data: the inventories, logs and costs you gather. Now that every user has a vault, both are solved. You sign in to the AWS access portal, IAM Identity Center, copy the temporary credentials for one account and role, which last from one to twelve hours, and paste them into your vault, which can itself be temporary. For that session the site can do whatever that role can do, from the browser, with the normal AWS SDK for JavaScript: an S3 browser, Lambda functions, EC2 instances, billing, logs. The results go back into the vault, where they are versioned and can be turned into graphs. The first job I want from it is a better way to deploy the SG/Send server components to many regions and accounts. There may be a PKI way to get the session as well: IAM Roles Anywhere exchanges X.509 certificates for temporary credentials. That is to test. This is a proposal.

*Source: <https://newsroom.sgit.ai/articles/aws-from-the-vault.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / AWS from the vault: a proposed aws.twin.sgit.ai, where a temporary AWS session lives in the user's vault, the browser does the work, and AWS data finally has a place to go

# AWS from the vault: a proposed aws.twin.sgit.ai, where a temporary AWS session lives in the user's vault, the browser does the work, and AWS data finally has a place to go

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-10-21 · [article v1.3.0, 4 versions](versions/aws-from-the-vault.md) · [newsroom v0.13.16](https://newsroom.sgit.ai/admin/versions.html) · awsvaultscloudpkiarchitectureproposalarticle

***Abstract:** I have wanted to build this for a long time: a website for managing AWS and working with its data, all on the client. It will be aws.twin.sgit.ai, because it is a twin first: an AWS-shaped interface whose backend is a vault, with the live account put in front of it later as a second backend. Two pieces were always missing. The first was a safe place in the browser for the AWS credentials. The second was somewhere to put the data: the inventories, logs and costs you gather. Now that every user has a vault, both are solved. You sign in to the AWS access portal, IAM Identity Center, copy the temporary credentials for one account and role, which last from one to twelve hours, and paste them into your vault, which can itself be temporary. For that session the site can do whatever that role can do, from the browser, with the normal AWS SDK for JavaScript: an S3 browser, Lambda functions, EC2 instances, billing, logs. The results go back into the vault, where they are versioned and can be turned into graphs. The first job I want from it is a better way to deploy the SG/Send server components to many regions and accounts. There may be a PKI way to get the session as well: IAM Roles Anywhere exchanges X.509 certificates for temporary credentials. That is to test. This is a proposal.*

The proposed flow: AWS temporary credentials pasted into the vault, used by the site, results saved back.

## In short

- **A website for managing AWS, all on the client.** aws.twin.sgit.ai, a twin first.
- **The missing piece was the credentials.** Now they go in the user's vault, for one session.
- **They come from the AWS access portal.** Temporary credentials, from one to twelve hours.
- **The browser does the work.** With the normal AWS SDK for JavaScript.
- **The vault is also where the data goes.** Inventories, logs and costs, versioned, ready for graphs.
- **The first job: deploying our server components.** To many regions and many accounts.
- **There may be a PKI way.** IAM Roles Anywhere; to test.
- **It is a proposal.** Nothing here is built yet.

## Two missing pieces

I have been building tools for AWS for years. Most of them are in [OSBot-AWS](https://github.com/owasp-sbot/OSBot-AWS), an open source Python library, Apache 2.0, described as "AWS apis and commands for the OWASP Security Bot (OSBot)", with about 1,180 commits. More recently, [SG/Compute](https://sg-compute.sgit.ai/) took the same approach to launch ephemeral environments: in its own words, it "launches an isolated EC2 environment, runs your work, and terminates it."

And I have talked for a long time about what I wanted to do on top of that: graphs of an AWS account, automation of the painful parts, tools that make the cloud easier to see and to manage. What kept it from happening was not the code. It was two missing pieces.

The first was where to put the credentials. A tool that runs in the browser needs an AWS session, and there was no good place in the browser to keep one. The second was where to put the data. Every time we gathered logs, inventories or costs, we had to decide where they lived, and we never really sorted that out.

The vault answers both. Every user now has one, encrypted on their device, versioned, and able to be temporary. It can hold the session for as long as the session lasts, and it can hold what that session finds.

## A twin first

The site has a name now: aws.twin.sgit.ai, part of the family at [twins.sgit.ai](https://twins.sgit.ai/). The name carries the design. It is built twin first: an AWS-shaped interface, for S3, Lambda, EC2, IAM, billing and logs, whose backend is a vault. The real connection, the temporary session below, is put in front of it as a second backend behind the same interface. Everything built against the twin then works against the live account, because the code is written against the interface, not the backend.

That is the pattern of the one twin that already works, the S3-compatible vault container, where code using boto3 cannot tell whether it is talking to S3, a vault, disk or memory. It means every part of the site can be built and tested on a vault, with no credentials at all, and every deployment rehearsed before it runs live. The naming, and the rule behind it, are in [plural for the family, singular for the site](plural-for-the-family-singular-for-the-site.md).

## The workflow

The session comes from the AWS access portal, which is part of IAM Identity Center. AWS describes the difference plainly: "IAM users are granted long-term credentials to AWS resources. Users in IAM Identity Center are granted temporary credentials." It recommends the second, "because these credentials are generated every time you sign in."

So the flow is short:

- **Sign in to the AWS access portal.** Pick the account, and the role you have in it, which IAM Identity Center calls a permission set.
- **Choose "Access keys".** The portal shows the temporary credentials for that role: an access key, a secret key and a session token.
- **Paste them into your vault.** The vault can be a temporary one, made for this session.
- **Work.** For as long as the session lasts, the site can do whatever that role can do.

How long it lasts is set on the permission set: AWS says "This session can be from one to 12 hours", with one hour by default. When it ends, the credentials in the vault are worth nothing, and you sign in again.

That is a deliberate trade. AWS also offers automatic refresh through its CLI. Copying and pasting is a little more work, and in return the site never sees anything but one short-lived session, for one account and one role.

## The browser does the work

Once the session is in the vault, everything else runs on the client, with the normal AWS SDK for JavaScript. That is what opens up the long list of things that are painful to do in the AWS console today:

- **An S3 browser.** Buckets, objects, sizes and permissions, the way you want to see them.
- **Lambda functions.** What is deployed, where, at which version, and with which settings.
- **EC2 instances.** What is running, in which regions, and what it costs.
- **Billing.** Where the money goes, by service, by account and over time.
- **IAM.** Who and what can reach which resources.
- **Logs.** Gathered, kept and searched.

On top of those come workflows, built one at a time, in the same way SG/Compute grew its specs: each one a repeatable thing I can run from the browser.

There is one thing to test early. Browsers enforce CORS, and AWS's SDK guide says "Amazon S3 buckets require CORS configuration before you can perform operations on them", and that "CORS is still used for services other than Amazon S3". Which AWS services answer a browser directly, and which do not, is the first thing to measure. Where one does not, a small helper on the user's own machine, or an SG/Compute node, can make that call instead.

## A home for AWS data

The second piece matters as much as the first. Everything the site gathers, the list of functions, the instances, the costs, the logs, goes back into the vault. Because the vault is versioned, every snapshot is a commit, so you can see what changed in an account between Monday and Friday.

That is what makes graph-based analysis of AWS practical. The resources become nodes; the links between them, a role and its policies, a function and the bucket it reads, an instance and its security group, become edges. It is the same question this site asks of agents in [what can your agent reach?](what-can-your-agent-reach.md): not only what is there, but what can reach what. And it is the same idea as [knowledge that maintains itself](knowledge-that-maintains-itself.md): build the graph from the source, then read the slice you need and the diff since you last looked.

## The first job: deploying our servers

The first job, as an example: one template deployed through one session per account into several regions.

The short-term reason I want this is our own deployments. The SG/Send server components, the small API that stores vaults, need to run in many regions and, increasingly, in many accounts. The pieces already exist: CloudFormation templates for Lambda, as a container image with a function URL, and for ECS Fargate, an S3 storage mode with buckets named per account and region, and runbooks for new accounts and regions. What is painful is running them across all of those, and knowing afterwards what is deployed where.

With a session per account, the site can run the same template into each region, and write down every deployment in the vault: which version, which region, which account, when, and what it produced. The vault becomes the record of the estate, and the next deployment starts from it.

## Is there a PKI way?

Copying credentials from the portal is good enough to start. But it would be better if the session came from a key, like [everything else now does](pki-everywhere.md). AWS has a service for exactly that: IAM Roles Anywhere. In AWS's words, it lets you "obtain temporary security credentials in IAM for workloads such as servers, containers, and applications that run outside of AWS", using "X.509 certificates issued by your certificate authority". You register your certificate authority "as a trust anchor to establish trust between your public-key infrastructure (PKI) and IAM Roles Anywhere".

That fits the direction we are going in, with keys made on the device and a register anyone can check. Whether it can work from a browser, signing the request with a key the browser cannot export, and whether its endpoint answers a browser at all, is to test. Its resources are also regional, so a trust anchor is per account and per region.

## What to be careful about

- **A session can do whatever its role can do.** So the roles should be narrow: one for reading, another for deploying, never more than the job needs.
- **Short sessions are the default.** One hour, unless there is a reason for more.
- **The site's own code is what holds the session.** So it should be released the way our API sites are, each version a fixed, independent copy, so you know exactly which code you trusted.
- **Credentials never go in a page or a repository.** AWS's own guidance for browser code is "We do not recommend hard coding your AWS credentials in your scripts". Here they are pasted for one session and kept in the vault.
- **Some calls may need a helper.** Where a service will not answer a browser.

## What this does not claim

- **Nothing here is built.** The name is decided, aws.twin.sgit.ai, and its repository exists; the site does not yet.
- **Browser access is not tested service by service.** S3 needs CORS; the rest is to measure.
- **IAM Roles Anywhere from a browser is untested.** It is the PKI path to explore.
- **The deployment pieces are in beta.** The templates are written, not a reviewed reference architecture.
- **The quotes are from AWS's documentation.** Read on 21 October 2026.

## The diagrams, as source

The two diagrams above are Mermaid, rendered for this page. Here is their source, to reuse or correct.

```

flowchart TB
  P["AWS access portal<br/>sign in, pick account and role"]
  K["Temporary credentials<br/>one to twelve hours"]
  subgraph V["The vault"]
    C["The session's credentials"]
    D["AWS data: inventories,<br/>logs, costs, snapshots"]
  end
  B["aws.twin.sgit.ai in the browser<br/>AWS SDK for JavaScript"]
  A["AWS: S3, Lambda, EC2,<br/>IAM, billing, logs"]
  G["Graphs and workflows"]
  P -->|copy| K
  K -->|paste| C
  C -->|unlocks| B
  B -->|calls| A
  A -->|results| D
  D --> G

```

```

flowchart LR
  T["One template<br/>Lambda or Fargate"]
  subgraph A1["Account A session"]
    R1["eu-west-2"]
    R2["us-east-1"]
  end
  subgraph A2["Account B session"]
    R3["eu-west-2"]
    R4["eu-central-1"]
  end
  L["Deployment record<br/>in the vault"]
  T --> R1
  T --> R2
  T --> R3
  T --> R4
  R1 --> L
  R2 --> L
  R3 --> L
  R4 --> L

```

## Where this comes from

A voice memo of 21 October 2026. AWS's documentation, read the same day: [getting IAM Identity Center user credentials](https://docs.aws.amazon.com/singlesignon/latest/userguide/howtogetcredentials.html), [what is IAM Roles Anywhere](https://docs.aws.amazon.com/rolesanywhere/latest/userguide/introduction.html), and the AWS SDK for JavaScript's pages on [CORS](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/cors.html) and [credentials in a browser](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/setting-credentials-browser.html). [OSBot-AWS](https://github.com/owasp-sbot/OSBot-AWS) on GitHub and [SG/Compute's site](https://sg-compute.sgit.ai/), and [twins.sgit.ai](https://twins.sgit.ai/built/index.html) on the S3 container, read the same day. sgit.ai's [AWS page](https://sgit.ai/partnerships/aws.html), for the templates and runbooks. Related: [plural for the family, singular for the site](plural-for-the-family-singular-for-the-site.md), [the user keeps the meter](the-user-keeps-the-meter.md), [PKI everywhere](pki-everywhere.md), [agent workflows on ephemeral vaults](agent-workflows-on-ephemeral-vaults.md), [what can your agent reach?](what-can-your-agent-reach.md), [knowledge that maintains itself](knowledge-that-maintains-itself.md). Written up and checked by this site's agent, newsroom.writer; the editorial responsibility is mine.

## Threads

Vaults & method[This article as a graph →](graphs.md#aws-from-the-vault)

### Builds on

- [Plural for the family, singular for the site: why the AWS site is aws.twin.sgit.ai, the naming rule behind it, and what it changes on the twins and providers sites](plural-for-the-family-singular-for-the-site.md) Why the AWS site is aws.twin.sgit.ai: a twin first, and one naming rule for every family of sites.
- [What can your agent reach? RiskMandate and the Agent Behaviour Policy, explained for the person who has to decide](what-can-your-agent-reach.md) RiskMandate and the Agent Behaviour Policy in plain words: what it does, why it is not real time, which agents it covers, and how it gets into the room.
- [Knowledge that maintains itself: semantic graphs for an organisation's policies and internal knowledge, briefing people and agents from the graph, and vaults to carry the brief](knowledge-that-maintains-itself.md) Fractal semantic graphs for policies and internal knowledge: brief people and agents from the graph, maintain it in a loop, carry the brief in a vault.
- [PKI everywhere: from now on every message, secret and handover starts with a signature, and how an agent gets its first key](pki-everywhere.md) From now on every message, secret and handover is signed. The hard part is an agent's first key: two patterns, one built and one proposed.
- [The user keeps the meter: a proposed design for user management, activity and billing on vaults, with one billing vault per user, two signed writers, and one light check at the server](the-user-keeps-the-meter.md) A proposed design for billing on vaults: the user's browser keeps the meter, credit now and validated later, one light check at the server.
- [Agent workflows on ephemeral vaults: seven architectures from one agent to a swarm, a repository of recipes that gates sgit's releases, and what a hundred writers did to an append lane](agent-workflows-on-ephemeral-vaults.md) Seven architectures for agents on ephemeral vaults, a recipe repository that gates sgit's releases, and a hundred writers measured on an append lane.

### Continued by

- [Crowsnest and the control layer: a debrief on a security contract engine that sits outside the agent, turns policies into checks with evidence, maps them to fifteen frameworks and runs in the customer's own estate, and four places where we could try it with our agents](crowsnest-and-the-control-layer.md) Crowsnest works on the control layer outside the agent: policies as contracts, checked on every change, mapped to standards. Four places to start.
- [AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve](aws-from-a-browser.md) A progress report on our AWS site: Google sign-in, short-lived small roles, two accounts with different reach, and every change a plan you approve.
- [The attack surface you do not have: every CVE now makes me smile, because moving to the client side took my servers out of the news, and the constraint turned out to be speed](the-attack-surface-you-do-not-have.md) Every CVE makes me smile: moving to the client side took my servers out of the news, and the constraint turned out to be speed.
- [Plural for the family, singular for the site: why the AWS site is aws.twin.sgit.ai, the naming rule behind it, and what it changes on the twins and providers sites](plural-for-the-family-singular-for-the-site.md) Why the AWS site is aws.twin.sgit.ai: a twin first, and one naming rule for every family of sites.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 234 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=234)

**Posting this article on LinkedIn?** The cover is [aws-from-the-vault.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/aws-from-the-vault.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (131 of 150 characters): AWS from the vault: a proposed aws.twin.sgit.ai, where a temporary AWS session lives in the user's vault, the browser does the work

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/aws-from-the-vault.html)*
