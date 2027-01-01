# Software needs identities and grants too: reach and grant, applied to every program, from the server to the desktop, sgit.ai

> Everything we now say about agents (an identity of their own, a licence to operate, a grant for the task in hand rather than the sum of everything they could reach) applies one-to-one to ordinary software. A web application should not run my request with the rights of an administrator, and the server should know both who asked and which software is acting. My laptop should not let every program read my email and use all my memory. None of this is new. Saltzer and Schroeder wrote down the principle of minimum privilege in 1975 and Norm Hardy described the confused deputy in 1988. When Docker appeared in 2013 I thought we would finally get operating systems under control. That did not happen. What changes now is that agents run on our machines, and they force the question.

*Source: <https://newsroom.sgit.ai/articles/software-needs-a-grant-too.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Software needs identities and grants too: reach and grant, applied to every program, from the server to the desktop

# Software needs identities and grants too: reach and grant, applied to every program, from the server to the desktop

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-18 · [article v1.0.0](versions/software-needs-a-grant-too.md) · [newsroom v0.14.363](https://newsroom.sgit.ai/admin/versions.html) · identityminimum-privilegereach-and-grantlicence-to-operatebehaviour-policiescontainersdockerdesktop-securitydelegationoauthspiffeagentsarticle

***Abstract:** Everything we now say about agents (an identity of their own, a licence to operate, a grant for the task in hand rather than the sum of everything they could reach) applies one-to-one to ordinary software. A web application should not run my request with the rights of an administrator, and the server should know both who asked and which software is acting. My laptop should not let every program read my email and use all my memory. None of this is new. Saltzer and Schroeder wrote down the principle of minimum privilege in 1975 and Norm Hardy described the confused deputy in 1988. When Docker appeared in 2013 I thought we would finally get operating systems under control. That did not happen. What changes now is that agents run on our machines, and they force the question.*

## In short

- **The same model, one-to-one.** For agents we separate **reach** (everything it could touch) from the **grant** (what it may do now, here, for this person). Software works the same way, and has always needed the same split.
- **Software should have its own identities,** more than one, by role, so that it never runs with the sum of its privileges.
- **Identity should travel.** When an app calls a server on my behalf, the server should know both who I am and which software is acting. Today my identity is often dropped at the first hop, or the app becomes me.
- **The desktop shows the gap plainly:** every program I run can read what I can read and use what the machine has.
- **The ideas are old:** minimum privilege (1975), the confused deputy (1988). We got away with ignoring them because the damage was diffuse and nobody looked closely.
- **Agents change the stakes.** If an agent runs in your environment, you want it contained, and the same tools contain every other program.
Every program in its own room, with its own badge, and only one door open at a time. Made with Nano Banana 3.

## Reach and grant, for software

The same command run two ways: with everything the account can touch, or with the grant for the job.

In [what can your agent reach](what-can-your-agent-reach.md) and [a grant is not an identity](a-grant-is-not-an-identity.md) we argued that an agent should not act with every permission its identity has accumulated. It should act with a grant: scoped to the task, the context and the moment, and recorded. Its [licence to operate](give-your-agents-a-licence.md) says who allowed what.

Take "agent" out of those sentences and put "software" in. Nothing breaks. A command issued by a program should run inside the behaviour that is accepted and wanted at that moment, not inside everything the program could do. That is what [behaviour policies for applications](application-behaviour-policies.md) describe.

This is not a new principle. In 1975 Jerome Saltzer and Michael Schroeder listed it among the design principles for protection: every program and every user should run with only the privileges needed to complete the job. They gave the reason in the next sentence: "Primarily, this principle limits the damage that can result from an accident or error." Another of their principles is the check that grants depend on: "Every access to every object must be checked for authority."

## Several identities, not one

A great deal of software today has one identity, or none of its own. A service account holds every permission any feature has ever needed. A desktop app is the user. A web app's database connection is an administrator.

The better model gives software several identities, by role: the part that reads, the part that writes, the part that talks to billing. Each is narrow, and each command picks up only the one it needs. OWASP now lists the result of not doing this as a risk in its own right: "Overprivileged NHI" is number five in the [Non-Human Identities Top 10](https://owasp.org/www-project-non-human-identities-top-10/2025/) for 2025, next to "Long-Lived Secrets", "Environment Isolation" and "NHI Reuse".

The classic account of what goes wrong is Norm Hardy's "The Confused Deputy (or why capabilities might have been invented)", published in ACM SIGOPS Operating Systems Review in 1988. A compiler at Tymshare had permission to write its own statistics file. A user asked it to write debug output to a file name that happened to be the billing file, and the compiler, holding both kinds of authority, did. "The billing information was lost." Hardy's diagnosis: "The compiler serves two masters and carries some authority from each to perform its respective duties. It has no way to keep them apart." And: "The compiler had no way of expressing these intents!" His conclusion was that "capabilities must be the foundation of the system."

That is the problem of running with the sum of your privileges, described thirty-eight years ago.

## Carry the identity all the way down

Impersonation hides the software; delegation keeps both identities on every hop.

The second half is propagation. When I send a command to a server, two identities matter: mine, and the software acting for me. Too often one of them disappears:

- **The app becomes me.** The server sees my identity and nothing else, so every call carries all my rights and the logs cannot say which program did what.
- **I disappear.** The app calls the backend with its own powerful service account, and the backend no longer knows which person asked.

The standards to fix this exist. OAuth 2.0 Token Exchange, [RFC 8693](https://www.rfc-editor.org/rfc/rfc8693) (January 2020), names both cases. Impersonation: "When principal A impersonates principal B, A is given all the rights that B has within some defined rights context and is indistinguishable from B in that context." Delegation: "principal A still has its own identity separate from B, and it is explicitly understood that while B may have delegated some of its rights to A, any actions taken are being taken by A representing B." Its "act" claim records the acting party in the token itself.

For the software's own identity, [SPIFFE](https://spiffe.io/docs/latest/spiffe-about/spiffe-concepts/) defines a workload as "a single piece of software, deployed with a particular configuration for a single purpose", and an SVID as "the document with which a workload proves its identity to a resource or caller."

Put together: the token that reaches the storage says "this app, acting for this person, for this task", and each hop can narrow the grant but never widen it.

The courier carries the person's badge sealed; the gate lets it into one room only. Made with Nano Banana 3.

## The GitHub example

At Black Hat Europe this month, a talk showed how one git push gave remote code execution on GitHub.com, on storage nodes that each held repositories from many other users and organisations. We covered it in [the identity lost at the gate](the-identity-lost-at-the-gate.md). GitHub fixed it quickly.

My question is the one in this article: why did the process handling my push have access to anyone else's repositories at all? The person's identity was dropped at the gate, and the code behind it ran with the reach of the whole node. In [a container per user](a-container-per-user.md) I described the alternative I want for a server-side sgit: a container per signed-in user, holding only the keys that user needs at that moment. A bug in that container can only reach what the grant allowed.

## And on the desktop

On my laptop, everything I run is me. A note-taking app can read my SSH keys. A browser extension can read every page. Any program can use as much memory and CPU as it likes.

Randall Munroe drew it in xkcd 1200, "Authorization" (2013): someone who steals a laptop while its owner is logged in can read their email, take their money and impersonate them to their friends, but cannot install drivers without permission. The admin account is locked; everything that matters is in the user account.

The pieces to contain programs exist, but they arrived late and unevenly:

- **Phones** went first. Android 6.0 introduced a model where "users can now directly manage app permissions at runtime."
- **macOS** has the App Sandbox, which limits "your app's access to resources requested through entitlements". It is required for the Mac App Store, not for everything else.
- **Linux** has Flatpak, whose stated aim is "to increase the security of desktop systems by isolating applications from one another", with portals that ask the user before granting access.
- **Qubes OS** builds the whole desktop from "isolated compartments called qubes". Its documentation says many of us are "initially surprised to learn that our devices do not support the kind of secure compartmentalization that our lives demand".
- **FreeBSD's Capsicum** has a capability mode where "only explicitly delegated rights" may be used.
- **WebAssembly** runtimes follow "a capability-based security model", so that "applications can only access files and directories they've been given access to."

Each of these is a grant model. None is the default for the programs a typical person runs on a laptop.

## Why I thought Docker would fix it

Minimum privilege in 1975, the confused deputy in 1988, Docker in 2013: the ideas are old, the pressure is new.

When I first saw Docker, I thought: finally, we can get operating systems under control. Solomon Hykes showed it in a lightning talk, "The future of Linux Containers", at PyCon US on 15 March 2013. I imagined an operating system built entirely from containers, where every program had its own box and its own grant.

Parts of that were built. Docker open-sourced LinuxKit in April 2017, saying "we built it from containers, for containers." CoreOS Container Linux took the idea to servers, and reached end of life on 26 May 2020; Fedora CoreOS continues as "the container optimized OS". RancherOS ran its system services as containers; its repository was archived in October 2023 and says "RancherOS 1.x is no longer being actively maintained."

Containers won on servers, as a way to ship and run software. The desktop built from containers did not arrive. My reading, which is opinion and not a finding: visions, execution and interests drifted apart, and other innovators did not pick the idea up. One reason is money. It is hard to build a sustainable business on open source infrastructure, and a secure desktop is something people expect to be free. Innovation that has no business model tends to stall, however good the idea.

The operating system in a container: built in parts, never the default on the desktop. Made with Nano Banana 3.

## Why now

For decades it always caused problems, but the problems were spread out and the focus was never high. Overprivileged software was everyone's background risk and nobody's incident.

Agents change that. When you let an agent run in your environment, you want to contain it severely: what it can read, what it can run, what it can spend, and for how long. We wrote about this in [to focus an agent, contain it](to-focus-an-agent-contain-it.md). The containment we build for agents (identities, grants, licences to operate, behaviour policies, logs that name both the person and the software) is the containment software always needed. Once it exists for agents, there is no reason to leave ordinary programs outside it.

The future I would like: on the server, each command runs under a delegated token that names the person and the software, scoped to the task. On the desktop, no program can reach my email, my keys or all my memory unless a grant says so, for this task, now.

## What to do now

- **For each service account, ask what it can reach and what it needs.** The gap is the risk.
- **Split identities by role** inside your own software: read, write, billing, admin.
- **Use delegation, not impersonation,** when one service calls another for a user (RFC 8693's "act" claim), and give workloads their own identities (SPIFFE or similar).
- **Log both identities** on every action: who asked, and what ran it.
- **On desktops, prefer sandboxed packages** and say no to broad permissions.
- **Write the behaviour policy first,** for software as for agents: what this program is for, and what it should never do.

## Sources

- J. H. Saltzer and M. D. Schroeder, "The Protection of Information in Computer Systems" (1975): [web.mit.edu](https://web.mit.edu/Saltzer/www/publications/protection/)
- N. Hardy, "The Confused Deputy (or why capabilities might have been invented)", ACM SIGOPS Operating Systems Review 22(4), October 1988; text: [css.csail.mit.edu](https://css.csail.mit.edu/6.566/2011/readings/confused-deputy.html)
- RFC 8693, OAuth 2.0 Token Exchange: [rfc-editor.org](https://www.rfc-editor.org/rfc/rfc8693)
- SPIFFE concepts: [spiffe.io](https://spiffe.io/docs/latest/spiffe-about/spiffe-concepts/)
- OWASP Non-Human Identities Top 10, 2025: [owasp.org](https://owasp.org/www-project-non-human-identities-top-10/2025/)
- xkcd 1200, "Authorization": [xkcd.com](https://xkcd.com/1200/)
- Android 6.0 changes: [developer.android.com](https://developer.android.com/about/versions/marshmallow/android-6.0-changes)
- Apple App Sandbox: [developer.apple.com](https://developer.apple.com/documentation/security/app-sandbox)
- Flatpak sandbox permissions: [docs.flatpak.org](https://docs.flatpak.org/en/latest/sandbox-permissions.html)
- Qubes OS introduction: [doc.qubes-os.org](https://doc.qubes-os.org/en/latest/introduction/intro.html)
- FreeBSD capsicum(4): [man.freebsd.org](https://man.freebsd.org/cgi/man.cgi?query=capsicum&amp;sektion=4)
- Wasmtime security: [docs.wasmtime.dev](https://docs.wasmtime.dev/security.html)
- PyCon US 2013 lightning talk: [pyvideo.org](https://pyvideo.org/pycon-us-2013/the-future-of-linux-containers.html)
- LinuxKit announcement: [docker.com](https://www.docker.com/blog/introducing-linuxkit-container-os-toolkit/)
- CoreOS Container Linux end of life: [coreos.com](https://coreos.com/os/eol/)
- Fedora CoreOS: [fedoraproject.org](https://fedoraproject.org/coreos/)
- RancherOS repository: [github.com](https://github.com/rancher/os)

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#software-needs-a-grant-too)

### Builds on

- [What can your agent reach? RiskMandate and the Agent Behaviour Policy, explained for the person who has to decide](what-can-your-agent-reach.md) RiskMandate and the Agent Behaviour Policy in plain words: what it does, why it is not real time, which agents it covers, and how it gets into the room.
- [A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it](a-grant-is-not-an-identity.md) Claude now issues agents a Workload Authorization Grant. A good open standard, but a grant is not an identity. What we run, and how to adopt it.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [Application behaviour policies: what a website can reach, what it is for, and what it would cost if it were fully taken over, so the sites switched off for php2shell can come back with a known blast radius](application-behaviour-policies.md) Map an application the way we map an agent, so a site switched off for php2shell can come back with a known blast radius.
- [The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told](the-identity-lost-at-the-gate.md) One git push gave code execution on GitHub's storage servers. GitHub responded well; the harder questions are about identity, detection and who was told.
- [A container per user, keys per user: the architecture I would use for a server-side sgit, where authorisation is done by encryption instead of code, so a tricked process still cannot read anyone else's data](a-container-per-user.md) A container per user, holding only that user's keys: shared storage, but nothing a tricked process can decrypt. The design I would use for a server-side sgit.
- [To focus an agent, contain it: why the market for RiskMandate is agents that are productive in a safe place, where many "mistakes" are valid actions at the wrong moment, and how behaviour policies and Licences to Operate draw the paths](to-focus-an-agent-contain-it.md) To focus an agent, contain it. Many of an agent's mistakes are valid actions at the wrong moment; behaviour policies and licences draw the paths.

### Continued by

- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [If I were a CISO today: security is the function at the intersection, the first responder with access to everyone, and now it has the energy and the budget to remap how the business works](if-i-were-a-ciso-today.md) First responder, access to everyone, aligned with the business, and the weather has changed: why a CISO should lead the remapping of how a business works.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 697 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=697)

**Posting this article on LinkedIn?** The cover is [software-needs-a-grant-too.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/software-needs-a-grant-too.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (115 of 150 characters): Software needs identities and grants too: reach and grant, applied to every program, from the server to the desktop

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/software-needs-a-grant-too.html)*
