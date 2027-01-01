# AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve, sgit.ai

> The list of DNS zones in the article next to this one was not read in the AWS console. I opened our AWS site in a browser, signed in with one of my Google accounts, and the page asked AWS for a short-lived role that can do one thing: see DNS zones and records. That account can see little else; my other Google account has wider roles. No AWS key exists anywhere in this. The site is aws.platform.sovereignweb.site, at version 0.1.153, and it now covers DNS, S3, CloudFormation stacks, Lambda, CloudFront, IAM, costs, CloudTrail activity and Bedrock models, with every change shown before and after as a plan I approve. Behind it is a catalogue of 29 small roles, each with a risk level and a boundary no platform role can change, designed with Claude, one permission at a time. This is a progress report: what it does, how the access works, what the roles look like, and what is still to do.

*Source: <https://newsroom.sgit.ai/articles/aws-from-a-browser.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve

# AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-05 · [article v1.0.0](versions/aws-from-a-browser.md) · [newsroom v0.14.252](https://newsroom.sgit.ai/admin/versions.html) · awsiamsecuritysovereign-websitegoogle-oauthagentsarticle

***Abstract:** The list of DNS zones in the article next to this one was not read in the AWS console. I opened our AWS site in a browser, signed in with one of my Google accounts, and the page asked AWS for a short-lived role that can do one thing: see DNS zones and records. That account can see little else; my other Google account has wider roles. No AWS key exists anywhere in this. The site is aws.platform.sovereignweb.site, at version 0.1.153, and it now covers DNS, S3, CloudFormation stacks, Lambda, CloudFront, IAM, costs, CloudTrail activity and Bedrock models, with every change shown before and after as a plan I approve. Behind it is a catalogue of 29 small roles, each with a risk level and a boundary no platform role can change, designed with Claude, one permission at a time. This is a progress report: what it does, how the access works, what the roles look like, and what is still to do.*

The AWS site's home in twin mode: every part of the site, one card each, on synthetic data.

## In short

- **AWS from a browser, signed in with Google:** short-lived credentials from AWS, no AWS key ever made.
- **Eleven areas:** DNS, S3, stacks, Lambda, CloudFront, access and IAM, plans, roles, costs, activity, models.
- **Every change is a plan,** shown before and after, and nothing changes until I press Approve.
- **29 small roles,** in five risk levels, each with a boundary no platform role can change.
- **Two Google accounts, two reaches:** my second account can only read a few things, such as DNS.
- **Built with Claude,** which made least privilege practical: one permission at a time, each one explained.

## How the DNS list was read

The DNS page: read zones with one look-only role; creating a zone is a plan you approve.

In the article on our domains, the list of zones came from this page ([twenty domains, one link](twenty-domains-one-link.md)). I signed in with my second Google account. The page asked AWS for the role "See DNS zones and records", which is a look-only role: it lists hosted zones and every record in them, and nothing else. It read 20 zones. Adding, changing or deleting a record, or creating a zone, would be a plan, and that account cannot approve one.

It sounds small. It replaced logging in to the AWS console with a powerful identity to read a list.

## What it does today

The site runs entirely in the browser; it is a static site, plain files in a GitHub repository, [SovereignWebsite/Site__Platform__AWS](https://github.com/SovereignWebsite/Site__Platform__AWS). As its home page says, "Run your AWS accounts from your own browser."

- **DNS:** Route 53 zones and records; changes as plans.
- **S3:** buckets, folders and files, with JSON shown formatted and `.gz` logs and zips opened in the browser.
- **Stacks:** CloudFormation stacks in a region, what each made, outputs and recent events.
- **Lambda:** functions with their recent runs from CloudWatch Logs, and the Firehose streams with where they write.
- **CloudFront:** distributions, their domains and aliases, and the origins behind them.
- **Access and IAM:** who can use the site on the account, and every IAM role with its trust and policies.
- **Plans:** changes waiting for approval, each shown before and after, and the ones already done.
- **Costs:** this month by service and region, the last 30 days, the forecast and budgets.
- **Activity:** what was done in the account, from CloudTrail: this site's sessions, changes only, or everything.
- **Models:** Amazon Bedrock models, and a chat with one of them once its roles are in the catalogue.

There is also a twin: a synthetic AWS that runs in the page, with the same calls and made-up data, so anyone can try it without an account. The screenshots here are from the twin. And a screenshot mode hides account IDs, email addresses, the Google account ID and costs.

## How the access works

Sign in with Google, get short-lived credentials, read with small roles, change by plan, approve.

1. **Sign in with Google.** The page shows your Google account ID. Your roles in AWS trust only that account, through only this site.
2. **AWS gives short-lived credentials.** The page asks AWS STS for one role at a time, for the job in hand. Look roles last an hour; sensitive and change roles last 15 minutes and are never stored. No long-lived key is ever made.
3. **Read with small roles.** Reading the bill is one role; reading DNS is another; opening the files of one bucket is another.
4. **A change becomes a plan.** The plan reads what AWS holds now, shows it beside what it will hold after, and changes nothing yet.
5. **You press Approve.** Only then does the page ask for the role that can make that one change.

Session details and account IDs are kept in the browser, sealed with a key the browser will not let any script read. Setting up an account takes one visit to the AWS console, to create a CloudFormation stack from a template the site fills in; after that, even new versions of the template arrive as plans.

## Two Google accounts, two reaches

I use two Google accounts, and AWS trusts them differently. My main account can assume the wider roles. My second account is mapped to a small subset of read roles, such as DNS, and nothing that changes anything. When I want a list of zones, I use the second. If that session were ever misused, the worst it could do is read a list of zones.

The site has an access map so that each account sees only the sections it can use. It is a menu, not access control: the map holds only a short hash of each Google account's ID, and AWS alone decides, every time, whether a role may be assumed.

## Many small roles

The role catalogue: every role, what it can do, its level, and the pages that use it.

The site's IAM page has one headline: "Many small roles, each one visible." The catalogue has 29 roles, 21 of them in the current template and 8 held back, each with a written reason; each has a name in plain words, what it can do, and its risk level:

- **Look (9):** reads only, such as "See costs", "See DNS zones and records", "See CloudFormation stacks".
- **Look, sensitive (9):** reads only, but what it reads may hold secrets or personal data, such as "Open the files of one bucket" or "Read the lines of one log group".
- **Change (3):** changes one kind of resource, such as "Create one public DNS zone" or "Clear a CloudFront cache".
- **Change, wide (4):** changes something whose effect reaches further, such as "Create, change or delete one DNS record", "Deploy a Lambda function" or "Publish files to a bucket".
- **Admin (4):** changes what the other roles can do, with a separate sign-in on a separate page.
A role can do only what its boundary, its role policy and the session policy all allow.

What a role can actually do is the overlap of three limits, and AWS allows an action only when all three allow it. The boundary is the most the role may ever do; it is made once in the console and no platform role can change it. The role policy is what it is given today, and only roles-admin can change it, never past the boundary. The session policy is what these credentials may touch: one bucket, one record, one plan. Every boundary denies creating any IAM thing, changing any role's trust, passing a role and assuming another role.

Changing what roles can do is the most guarded step. Only roles-admin can do it, from its own sign-in on its own subdomain, only through a CloudFormation service role, and every roles-admin sign-in sends me an email alarm.

The site's IAM page: many small roles, each one visible, and the five rules every role keeps.

## Built with Claude

Least privilege has always been the right answer and the hard one, because writing small IAM policies is slow, and a wide one is one line. Working with Claude changed the cost. We went through it role by role: what this page needs to call, which actions that is, what can go wrong, what the boundary must deny. The result is written down in plain words on the site, next to the policy itself, for anyone to review.

The agents that build the site work under an Agent Behaviour Policy, published on the site: the keeper and the AWS team may change their own folders, every change goes to `dev`, signed with the keeper's key, and "they never change AWS itself; only the owner does, by pressing Approve on the site."

## What is still to do

- **Bring the IAM page up to date:** it still describes design v3.1 as not yet in the account; it should say what is live.
- **Set the Google client ID for the public copy,** so that the home page stops saying the owner has not set it.
- **Open the beta:** the join page allows up to 100 invited Google accounts, with a sandbox account suggested.
- **More areas,** each with its roles in the catalogue first.

## What I would ask for

- **If you run AWS,** try the twin, and read the IAM page: tell me which role is wider than it needs to be.
- **If you want to run your own account from it,** ask to join the beta, with a sandbox account.
- **If you review IAM for a living,** the whole design is public; review it.

## What this does not claim

- **It is a beta, at version 0.1.153;** use a sandbox or non-production account.
- **The screenshots are of the twin, with synthetic data;** no real account is shown.
- **Session policies are written by the page,** so they are defence in depth, as the IAM page says; the boundary is the control.

## Where this comes from

The site, [aws.platform.sovereignweb.site](https://aws.platform.sovereignweb.site/), its [IAM page](https://aws.platform.sovereignweb.site/iam/), [join page](https://aws.platform.sovereignweb.site/join/), [policy page](https://aws.platform.sovereignweb.site/policy/) and role catalogue, read and captured in twin mode on 5 December 2026; my own use of it that day. Ours: [twenty domains, one link](twenty-domains-one-link.md), [AWS from the vault](aws-from-the-vault.md), [sane, small and controlled](sane-small-and-controlled.md), [feature behaviour policies](feature-behaviour-policies.md), [one person, many accounts](one-person-many-accounts.md).

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#aws-from-a-browser)

### Builds on

- [Twenty domains, one link: an audit of our sites, which ones carry the story, what each needs to be sharp, and the page to answer with](twenty-domains-one-link.md) An audit of our twenty domains: which carry the story and need to be sharp, which are working homes, which to park, and the one page to answer with.
- [AWS from the vault: a proposed aws.twin.sgit.ai, where a temporary AWS session lives in the user's vault, the browser does the work, and AWS data finally has a place to go](aws-from-the-vault.md) A proposed aws.twin.sgit.ai: an AWS twin on a vault first, then a temporary AWS session from the user's vault.
- [Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for](sane-small-and-controlled.md) A reply to Aditya K: his three rules for personal agents describe how our cells already work, and a written behaviour policy per agent makes them stick.
- [Feature behaviour policies: taking the idea of agent behaviour policies down to every feature, bug fix and resource, so that a feature's policy is also its description, what changed is the difference between two policies, the gap between what a resource can do and what a feature needs is where the vulnerabilities live, and signed policies travelling with each request make a bug or an attack a path that was never supposed to exist](feature-behaviour-policies.md) Write a behaviour policy per feature: it describes the feature, sets what to enforce, and makes a bug or attack a path outside it.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.

### Continued by

- [A container per user, keys per user: the architecture I would use for a server-side sgit, where authorisation is done by encryption instead of code, so a tricked process still cannot read anyone else's data](a-container-per-user.md) A container per user, holding only that user's keys: shared storage, but nothing a tricked process can decrypt. The design I would use for a server-side sgit.
- [Nano Banana 3 in the Factory: a debrief on Google's new image model, the routes we can use to reach it today, and a brief to our Factory cell to use it in deliveries and to build a page where anyone can try it with their own key](nano-banana-3-in-the-factory.md) Google's Nano Banana 3 cuts out objects, splits images into layers and writes editable SVG. How we can reach it today, and a brief to our Factory cell.
- [Twenty domains, one link: an audit of our sites, which ones carry the story, what each needs to be sharp, and the page to answer with](twenty-domains-one-link.md) An audit of our twenty domains: which carry the story and need to be sharp, which are working homes, which to park, and the one page to answer with.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 574 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=574)

**Posting this article on LinkedIn?** The cover is [aws-from-a-browser.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/aws-from-a-browser.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (145 of 150 characters): AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/aws-from-a-browser.html)*
