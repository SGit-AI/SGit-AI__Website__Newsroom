# The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told, sgit.ai

> Yesterday at Black Hat Europe, Sagi Tzadik of Wiz presented how one git push gave remote code execution on GitHub.com. Push option values were copied into an internal header without stripping the semicolon that separates its fields, so an attacker could add fields of their own, switch the environment the push was processed in, and run a program of their choice on shared storage nodes, where each node held millions of repositories from other users and organisations. GitHub responded well: a fix on GitHub.com in under two hours, a forensic investigation that found no other exploitation, a public post, a CVE, patched GitHub Enterprise Server releases, and a $100,000 bounty, more than it had ever paid before. My interest is in what came before and after. The process serving a user's push could reach every repository on the node: the user's identity was lost at the gate, and only business logic stood in the way. A code path never used in normal operation ran, and the exploit stopped after the report, not before it. The researchers had to reverse engineer closed binaries, which Claude now makes a matter of days. And the post answers what happened, not what could have happened. GitHub is critical infrastructure for the world's software; the questions should match.

*Source: <https://newsroom.sgit.ai/articles/the-identity-lost-at-the-gate.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told

# The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.0.0](versions/the-identity-lost-at-the-gate.md) · [newsroom v0.14.276](https://newsroom.sgit.ai/admin/versions.html) · githubsecurityblack-hat-europecve-2026-3854remote-code-executionmulti-tenancydetectionincident-responsenon-functional-requirementsarticle

***Abstract:** Yesterday at Black Hat Europe, Sagi Tzadik of Wiz presented how one git push gave remote code execution on GitHub.com. Push option values were copied into an internal header without stripping the semicolon that separates its fields, so an attacker could add fields of their own, switch the environment the push was processed in, and run a program of their choice on shared storage nodes, where each node held millions of repositories from other users and organisations. GitHub responded well: a fix on GitHub.com in under two hours, a forensic investigation that found no other exploitation, a public post, a CVE, patched GitHub Enterprise Server releases, and a $100,000 bounty, more than it had ever paid before. My interest is in what came before and after. The process serving a user's push could reach every repository on the node: the user's identity was lost at the gate, and only business logic stood in the way. A code path never used in normal operation ran, and the exploit stopped after the report, not before it. The researchers had to reverse engineer closed binaries, which Claude now makes a matter of days. And the post answers what happened, not what could have happened. GitHub is critical infrastructure for the world's software; the questions should match.*

One git push, from push options to code on a shared storage node, and four places it could have been stopped.

## In short

- **One git push.** Push options reached an internal header unsanitised; injected fields led to code running on GitHub's storage nodes.
- **GitHub responded well.** A fix in under two hours, a forensic investigation, a public post, a CVE, patches and a $100,000 bounty.
- **The identity was lost at the gate.** The process serving one user's push could read every repository on the node.
- **It was not caught in the act.** A code path never used in normal operation ran; it stopped after the report.
- **Obscurity no longer buys time.** Closed binaries were reverse engineered with Claude in about 48 hours.
- **Ask what could have happened.** Not only what did, and tell the customers whose data was reachable.
- **The systemic story.** Customers who are not told cannot ask, so the investment does not happen.

## The talk

"Taking Over GitHub.com: RCE on GitHub With a Single Git Push" was a Wiz talk by Sagi Tzadik at Black Hat Europe in London on 9 December 2026. I did not see all of it, though I asked a question at the end, so for this article I checked what I remembered against the public record: [Wiz's write-up](https://www.wiz.io/blog/github-rce-vulnerability-cve-2026-3854) of 28 April 2026, [GitHub's post](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/) by its CISO, Alexis Wales, the same day, and the [CVE record](https://www.cve.org/CVERecord?id=CVE-2026-3854) for CVE-2026-3854.

The chain, as Wiz describes it:

- **Push options.** Wiz: "Git push options are arbitrary strings that users can pass with `git push -o`."
- **An internal header.** GitHub's git proxy copied those values into an internal header whose fields are separated by semicolons, without removing the semicolons. The CVE puts it this way: "user-supplied push option values were not properly sanitized before being included in internal service headers".
- **Injected fields.** So a push could add fields that the services behind the proxy trusted, including the environment name. Wiz: "The pre-receive hook assumed an environment variable could only be `production` in production." A different value sent the hook down a path without its sandbox, and another injected field pointed it at a program of the attacker's choice.
- **GitHub Enterprise Server first.** Wiz confirmed code execution on GitHub Enterprise Server 3.19.1, which uses the same pipeline.
- **Then GitHub.com.** There, Wiz writes, "The push completed successfully, but the custom hooks never executed": an enterprise-mode setting defaults to off on GitHub.com. Injecting that setting as well made it work.
- **A shared storage node.** The code ran as the `git` user on shared storage nodes. Wiz: "we could read any repository on the node, regardless of which organization or user owned it". It found millions of repository entries on each of two nodes, and says "we did not access the contents of other tenants' repositories".

The attacker needs push access to one repository, which on GitHub.com means any signed-in user with a repository of their own. GitHub rated it 8.7, high, and NIST 8.8, high; GitHub, Wiz and the press all called it critical.

Two corrections to what I took away from the room. The input was git push options, not SSH connection options; SSH was only the transport. And GitHub did publish a full post, in April. I had not seen it, which is part of the point I make below about who gets told.

## What GitHub did well

Credit first, because the response was good:

- **Fast.** Wiz reported on 4 March. GitHub found the root cause at 17:45 UTC and had a fix live on GitHub.com at 19:00 UTC: "In less than two hours we had validated the finding, deployed a fix to github.com, and begun a forensic investigation that concluded there was no exploitation." (Wiz counts "within 6 hours" of its report.)
- **Logs that answered the question.** "Every occurrence mapped to the Wiz researchers' own testing activity. No other users or accounts triggered this code path." The logs existed and could answer it, which is not a given.
- **Public and specific.** A CVE on 10 March, patched releases for every supported Enterprise Server line (3.14.25, 3.15.20, 3.16.16, 3.17.13, 3.18.7, 3.19.4, and 3.20.0 or later), and advice to administrators to "review /var/log/github-audit.log for push operations containing ; in push options."
- **Defence in depth.** GitHub also removed a code path the container image did not need.
- **Paid well.** GitHub's [bug bounty review](https://blog.github.com/security/2026-12-10-12-years-of-the-github-security-bug-bounty-program/) of 9 December: "We awarded the Wiz team $100,000". Its previous top reward was $75,000, in 2023.

So my argument is not that GitHub handled the report badly. It is about what made the bug possible, and about the questions the response leaves open.

## GitHub is critical infrastructure

Start with scale. If GitHub stops, a large part of the world's software work stops with it. Every country and every company should treat it as critical infrastructure, and mostly we do not, because it rarely goes down. When it does, it can be global: on 17 August 2026 an outage lasted 7 hours and 47 minutes, and GitHub's CTO [wrote](https://github.blog/news-insights/company-news/the-august-17-outage-and-the-work-ahead/): "We failed to scale critical components before demand exceeded their capacity."

And going down is not the worst case. The worst case is integrity. Many repositories do not require signed commits, so code execution on the storage layer is, in principle, a way to change code without anyone noticing, and every change made there travels downstream into builds, releases and other people's systems: the second and third compromises. I think integrity is more dangerous than confidentiality here, and confidentiality is bad enough: source code, configuration and secrets that should never have been committed but were.

## The identity lost at the gate

The design problem I see in many applications is that the user's identity is lost at the gate. The user is authenticated, and from then on the process that serves their request runs with access to everything, and business logic is what keeps them inside their own data.

The evidence points that way here. A process serving one user's push was tricked by injection into running a program, and that program, running as the `git` user, could read every repository on the node. Had the process been acting as that user, with only that user's reach, the same bug would have given the attacker their own repositories.

For a system this critical, I would argue every request should run as an identity that only exists for that user. Better still, a design where each request runs in an isolated container that is given keys that can only decrypt that user's repositories. Then reading another tenant's data is not forbidden by code that has to be correct; it is impossible, because the keys are not there. And any attempt stands out.

I know this is hard. Git servers are built around a process that writes to folders on a disk; legacy code that works tends to stay; and GitHub has grown fast. But the people who run the world's code are exactly the ones who should make this investment.

## Not caught in the act

GitHub's own post says: "The exploit forces the server to take a code path that is never used during normal operations on github.com." That is the definition of something detection should catch. A push that normally writes objects to a repository suddenly ran a program that is not a hook, from a path no customer uses, and read data outside the pushing user's repositories.

The investigation afterwards found it in the logs. But the exploit stopped working after the report, not before. I would have been more impressed if it had stopped before anyone told them, because that would have meant someone was watching in real time.

This is why I keep arguing for structured analysis of what systems actually do: extract, transform and load the events into graphs, so that an execution path that only ever reads and writes, and suddenly executes, stands out instead of drowning in a security system's noise ([documented or working](documented-or-working.md)).

And a related question: why did that server have what the attacker needed at all? Arriving somewhere that already has the tools and privileges you need is called living off the land. GitHub removing an unneeded code path from the image is the right move; the principle is to leave nothing on a storage node that a storage node does not need.

## Obscurity no longer buys time

Wiz did not have the server code. It reverse engineered closed binaries, and the reason it worked now is AI: Tzadik had the lead for about two years, then, as the [Wiz podcast](https://www.wiz.io/crying-out-cloud/hacking-github-with-a-semicolon-and-claude-with-sagi-tzadik) puts it, compressed the work to about 48 hours by connecting Claude to his reverse engineering tools. The enterprise-mode setting that stopped the first attempt on GitHub.com is the kind of thing you only find this way.

If a researcher with Claude can get through the binaries in days, so can an attacker. Closed code no longer buys time; it only slows down the people trying to help. For software this critical I would go further: GitHub and GitHub Enterprise Server should be open to read, independently reviewed, verified and certified, as I argued for [mission-critical code](town-planners-for-mission-critical-code.md).

## Enterprise Server may be worse

On Enterprise Server the same bug meant that a user with push access to one repository on an instance could get, in Wiz's words, "access to all hosted repositories and internal secrets". Any developer at a company could become the administrator of all of its code. Wiz reported that 88% of the instances it could see were still unpatched when it disclosed in April. GitHub's cloud products were fixed on 4 March with nothing for customers to do; on Enterprise Server, the risk sat with every customer until they upgraded.

## What could have happened

After a fix, the first question is: has this been used before? GitHub answered it, from its logs, and I take that answer at face value. But think about who would use a bug like this. Advanced attackers do not announce what they have; they keep it and use it strategically, like the codebreakers in the Enigma story, who sometimes did not act on what they knew so the other side would not learn their code was broken. For them, staying unseen is worth more than any one use.

That is why our industry's usual pattern worries me. Either there is evidence that nothing was compromised, or there is no secondary evidence that anything was, and the conclusion is the same: nothing to see here. Sometimes the secondary evidence is what finally shows it, as when other companies' breaches showed that something shared had gone wrong. There is always a side effect somewhere. But when we cannot see one, we stop.

The better lens is not only what happened but what could have happened ([see the storm coming](see-the-storm-coming.md)):

- **How far could it go?** Read, yes. Could it change code, delete it, or move from a storage node towards administrative control of GitHub?
- **How much of GitHub?** Two nodes held millions of repositories each. Was it one node, 0.1% of storage, or all of it?
- **Whose data was reachable?** Which organisations had repositories on nodes the bug could reach?
- **Were they told?** GitHub's post says "No customer data was accessed, modified, or exfiltrated as a result of this vulnerability." I found no sign that customers whose data was reachable were told so directly. As a GitHub user, I did not hear about it until now.

And the $100,000. It is a good reward and Wiz earned it. It also tells you how serious GitHub thought this was.

## The systemic story

Then the questions every executive asks after an incident: how was it possible, and how do you stop it happening again? If the answer is a process with access to everything, relying on its code being correct, and detection that did not catch it, then the honest answer to the second question is that you cannot be sure. And how do you know there are no more bugs like it? You do not, especially if the code is closed and nobody independent has reviewed it.

So the story behind the story, the way Three Mile Island is studied for why it was possible rather than for the valve that stuck, is about investment. Isolating every request by identity, real-time detection, open code: these are non-functional requirements, and they do not get funded ([the debt has come due](the-debt-has-come-due.md)). The people inside GitHub who want to drive those changes, and I am sure there are many, do not have enough power, because the pressure that would give it to them comes from customers, and customers do not ask for what they do not know about.

That is not malice. It is a broken loop. If customers are not asking because they are never told, and are not given the tools to understand, then "customers are not asking for it" is not a reason not to do it.

I would like to follow this with articles on the architecture: identity carried all the way to the data, keys per tenant, and detection built on graphs. And separately, on the economics of a vulnerability like this one, whose value falls to zero the moment it is known.

## What this does not claim

- **Not that GitHub was breached by anyone else.** GitHub's logs show only Wiz's testing; I have no evidence otherwise.
- **Not that Wiz read other customers' code.** Wiz says it did not; it found entries, not contents.
- **The Black Hat page was not readable here.** Title, time and speaker come from the schedule and Wiz's event page.
- **What was said only in the room is not checked.** I rely on the written record for every technical detail.
- **The per-user design is a proposal.** I know it has engineering costs, and I have not seen GitHub's internals.
- **Not that customers were never told.** Only that I found no direct notification, and did not receive one.

## Where this comes from

- Sagi Tzadik, "Taking Over GitHub.com: RCE on GitHub With a Single Git Push", Black Hat Europe 2026, 9 December 2026, as listed on [Wiz's event page](https://www.wiz.io/events/blackhat-emea-2026).
- Wiz Research, [Securing GitHub: Remote Code Execution in GitHub.com and GitHub Enterprise Server (CVE-2026-3854)](https://www.wiz.io/blog/github-rce-vulnerability-cve-2026-3854), 28 April 2026, and the [Crying Out Cloud episode](https://www.wiz.io/crying-out-cloud/hacking-github-with-a-semicolon-and-claude-with-sagi-tzadik), 30 April 2026.
- Alexis Wales, GitHub, [Securing the git push pipeline](https://github.blog/security/securing-the-git-push-pipeline-responding-to-a-critical-remote-code-execution-vulnerability/), 28 April 2026, updated 29 April.
- GitHub, [12 years of the GitHub Security Bug Bounty program](https://blog.github.com/security/2026-12-10-12-years-of-the-github-security-bug-bounty-program/), 9 December 2026.
- [CVE-2026-3854](https://www.cve.org/CVERecord?id=CVE-2026-3854) and [NVD](https://nvd.nist.gov/vuln/detail/CVE-2026-3854); GitHub Enterprise Server [release notes](https://docs.github.com/en/enterprise-server@3.19/admin/release-notes).
- Vlad Fedorov, GitHub, [The August 17 outage, and the work ahead](https://github.blog/news-insights/company-news/the-august-17-outage-and-the-work-ahead/), 20 August 2026.
- All read on 10 December 2026. My notes on the talk are a memo of the same day (`admin/notes/2026-12-08__licences-v2/memo-11.md`). The diagram is mine.

## Threads

News & evidenceSite & engineering[This article as a graph →](graphs.md#the-identity-lost-at-the-gate)

### Builds on

- [Documented or working? A reply to Aoon Syed on how our agents tell a control on paper from one that holds, with evidence made as the work happens](documented-or-working.md) A reply to Aoon Syed: a control is working only when something outside the agent's reach keeps it, and the evidence should come from the work itself.
- [Town planners for mission-critical code: the US ground stop of 13 November is a case for teams that read, certify and test every line, and for using AI to make that work scale, not to skip it](town-planners-for-mission-critical-code.md) The US ground stop is a case for town planner teams that certify every line, and for AI that makes that work scale.
- [See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning](see-the-storm-coming.md) Potential impact should be a forecast, like a weather warning, and the real major incident is the one that hits you without warning.
- [The debt has come due: we rewarded features and lock-in over non-functional requirements for decades, AI is now finding what nobody paid to fix, and big-bang rewrites will not save us](the-debt-has-come-due.md) We rewarded features and lock-in over non-functional requirements for decades; AI is now finding what nobody paid to fix. Big-bang rewrites will not save us.

### Continued by

- [Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site](dear-github-a-key-for-every-agent.md) GitHub has tokens, rules, budgets and signed builds. The identity of an agent, signed by its owner, is what is missing.
- [Software needs identities and grants too: reach and grant, applied to every program, from the server to the desktop](software-needs-a-grant-too.md) Reach and grant apply one-to-one to software: its own identities, a grant per command, the caller's identity carried to the server, and a contained desktop.
- [Markdown or raw text to save tokens? A friend's question, and my answer that the format matters far less than what you choose to keep, because Markdown, JSON and graphs are compression you control, measured on this newsroom's own files](markdown-is-compression-you-control.md) Markdown or raw text to save tokens? On our files the format moves the count by about 15%; what you choose to keep moves it 20 times.
- [The economics of a zero-day: why we see so few, the six tests a vulnerability must pass before it pays an attacker, why every exploit you send is a blueprint, and why researchers are the ones for whom the maths works](the-economics-of-a-zero-day.md) Why we see so few zero-days: six tests before one pays an attacker, every exploit sent is a blueprint, and researchers are paid for just two.
- [A container per user, keys per user: the architecture I would use for a server-side sgit, where authorisation is done by encryption instead of code, so a tricked process still cannot read anyone else's data](a-container-per-user.md) A container per user, holding only that user's keys: shared storage, but nothing a tricked process can decrypt. The design I would use for a server-side sgit.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 604 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=604)

**Posting this article on LinkedIn?** The cover is [the-identity-lost-at-the-gate.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-identity-lost-at-the-gate.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (127 of 150 characters): The identity lost at the gate: one git push gave code execution on GitHub's storage servers, and the questions it should answer

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-identity-lost-at-the-gate.html)*
