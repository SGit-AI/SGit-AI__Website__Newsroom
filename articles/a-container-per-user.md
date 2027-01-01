# A container per user, keys per user: the architecture I would use for a server-side sgit, where authorisation is done by encryption instead of code, so a tricked process still cannot read anyone else's data, sgit.ai

> The GitHub bug presented at Black Hat yesterday worked because the process serving one user's push could read every repository on a shared storage node. This is the design I would use instead, and the one I plan to build for a server-side sgit. When a user signs in, they get a container of their own, and that container holds only the keys that user needs at that moment, derived from what they signed in with. The storage can stay shared, with the same storage problems GitHub has, but the security problem goes away: even if a process is tricked into reading files outside the user's account, it cannot decrypt them, because the keys are not there. Authorisation is done by encryption instead of by code. I remembered this as Google's reason for running billions of containers; it was not quite that, but the parts now exist: microVMs that boot in under 125 milliseconds, one object per user, encryption bound to context, and signed requests. I also think it scales better, because a central process is already distributed and keeps growing, while a container per user can run a smaller version of the code, and different versions at once. Before LLMs this was very hard to build. Now it is the next design pattern I will implement.

*Source: <https://newsroom.sgit.ai/articles/a-container-per-user.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A container per user, keys per user: the architecture I would use for a server-side sgit, where authorisation is done by encryption instead of code, so a tricked process still cannot read anyone else's data

# A container per user, keys per user: the architecture I would use for a server-side sgit, where authorisation is done by encryption instead of code, so a tricked process still cannot read anyone else's data

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.0.0](versions/a-container-per-user.md) · [newsroom v0.14.277](https://newsroom.sgit.ai/admin/versions.html) · architecturesgitvaultsmulti-tenancyencryptioncontainersfirecrackersecuritydetectionarticle

***Abstract:** The GitHub bug presented at Black Hat yesterday worked because the process serving one user's push could read every repository on a shared storage node. This is the design I would use instead, and the one I plan to build for a server-side sgit. When a user signs in, they get a container of their own, and that container holds only the keys that user needs at that moment, derived from what they signed in with. The storage can stay shared, with the same storage problems GitHub has, but the security problem goes away: even if a process is tricked into reading files outside the user's account, it cannot decrypt them, because the keys are not there. Authorisation is done by encryption instead of by code. I remembered this as Google's reason for running billions of containers; it was not quite that, but the parts now exist: microVMs that boot in under 125 milliseconds, one object per user, encryption bound to context, and signed requests. I also think it scales better, because a central process is already distributed and keeps growing, while a container per user can run a smaller version of the code, and different versions at once. Before LLMs this was very hard to build. Now it is the next design pattern I will implement.*

A container per user with only that user's keys: shared storage, but nothing another user's process can decrypt.

## In short

- **The GitHub bug, again.** One user's process could read every repository on a shared storage node.
- **A container per user.** Allocated at sign-in, holding only the keys that user needs at that moment.
- **Authorisation by encryption.** A tricked process still cannot read another user's data: it has no keys.
- **Google, remembered and checked.** Billions of containers a week, yes; one per user, no. The parts exist now.
- **It scales better.** Smaller code per user, different versions at once, no code a user does not need.
- **Detection gets easy.** Clear paths, one user per container, vault access in a graph.
- **Sign every request.** For mission-critical systems, every request carries a signature and a hash.

## What the GitHub bug showed

In [the identity lost at the gate](the-identity-lost-at-the-gate.md) I wrote about CVE-2026-3854: one git push led to code running on a GitHub storage node, and from there, in Wiz's words, "we could read any repository on the node, regardless of which organization or user owned it". The process serving one user had the reach of every user on the machine, and the only thing keeping each user inside their own data was code being correct.

So the question for the architecture is not how to write that code more carefully. It is how to design a system in which a tricked process cannot reach anything, because there is nothing it can read.

## The pattern

This is the design I would use, and the one I plan to build for a server-side [sgit](what-sgit-does-that-git-does-not.md):

1. **Sign in.** The user connects, over SSH or HTTPS, with their key.
2. **Allocate a container.** The user gets a container of their own, started for this session.
3. **Derive the keys.** From what the user signed in with, derive the keys this session needs, and hand only those to the container.
4. **Only what is needed, only for now.** If the user is pushing to one vault, the container gets the keys for that vault, not for every vault the user can reach, and they expire with the session. It is what we already do with [short-lived AWS roles](aws-from-a-browser.md) that can do one thing.
5. **Shared storage, encrypted.** The storage behind it can be the same kind of shared storage GitHub has, with the same scale problems. Every object in it is encrypted, as sgit already does on the client: AES-256-GCM, with the server never seeing plaintext.

The difference is what happens when something goes wrong. Suppose an attacker finds an injection like the one in the GitHub bug, and runs a program inside their own container. They can list the storage. They may even be able to read files that belong to other users. But those files are ciphertext, and the keys to open them are in other containers, which the attacker's container never had. Authentication and authorisation are done by encryption, not by code, and encryption does not have a business-logic bug to find.

It is also the next step of things we have built. [SHarness](introducing-sharness.md) enforces a behaviour policy in the kernel for every process an agent starts; [the sgit server factory](the-sgit-server-factory.md) deploys vault servers with no keys anywhere. A container per user is the same idea applied to every request a server handles.

## What Google actually said

I have carried a memory for years, from when Kubernetes came out of Google: that Google ran containers by the billions, and that the reason was a container per user. I remember thinking that was a great design. I checked it for this article, and it is half right.

The billions are real. In May 2014, Joe Beda's [Containers At Scale](https://speakerdeck.com/jbeda/containers-at-scale) slides said "Everything at Google runs in a container." and "We start over 2 billion containers per week." By January 2015 the [Google Cloud blog](https://cloudplatform.googleblog.com/2015/01/in-coming-weeks-we-will-be-publishing.html) said: "We now start around seven thousand new containers per second, or over two billion per week."

The reason was not one per user. The same slides list resource isolation, quality of service, overcommitment and resource accounting, for every workload Google ran. The [Borg paper](https://research.google.com/pubs/archive/43438.pdf) says "all Borg tasks run inside a Linux cgroup-based resource container", and when it says "user" it means the engineers who submit jobs, not the people using Gmail. So my memory merged two things: Google proved containers could be started at that rate, and I drew the per-user conclusion myself.

The conclusion still stands, and the parts to build it now exist:

- **MicroVMs per customer.** AWS's [Firecracker paper](https://www.usenix.org/system/files/nsdi20-paper-agache.pdf) (NSDI 2020) describes "a single sandbox for a single customer function", with "less than 5MB per container", boot in "less than 125ms", and "up to 150 MicroVMs per second per host".
- **An object per user.** Cloudflare's [Durable Objects](https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/) documentation recommends "one Durable Object per logical unit", such as "a user's data, or a tenant's workspace", and [its overview](https://developers.cloudflare.com/durable-objects/) says "You can have millions of them around the world."
- **Encryption bound to context.** In AWS KMS, with [encryption context](https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html), "the same encryption context is required to decrypt the data", which is a way to tie a key's use to a tenant or a vault.

## Why it scales better

The usual objection is efficiency: one central process serving everyone must be cheaper than a container per user. I do not think that holds any more. The central process is never one process. It runs across many servers, so it is already distributed, with all the complexity that brings, and its efficiencies are diluted by it. It is also one code base that every user runs, so it keeps growing, change is hard to manage, and a bug in any feature is a bug for everyone ([the code you do not ship](the-code-you-do-not-ship.md)).

A container per user turns that around:

- **Different versions at once.** One user can be on the new version while another stays on the old one.
- **Smaller code.** Each container carries what that kind of user needs, not the whole product.
- **No code a user does not need.** A user who never uses a feature never runs it, so its bugs cannot reach them.
- **Failures stay small.** A crash or a bad release hits one user, not a region.

Before LLMs, and before the way we now build with agents, this would have been very hard to develop and to operate. Now it is possible, and I think this is where engineering is going.

## Detection gets easy

There is a second benefit. In a central process, every request looks like every other request from the same process, and an attack hides in the noise. With a container per user, the paths are clear: this container belongs to this user, opened these vaults, with these keys, at these times. Put that in a graph and any access from outside stands out: a container touching a vault that is not its user's, a process that only ever reads and suddenly executes, a key used outside its session.

The GitHub exploit ran a code path never used in normal operation. In this design that would not be a needle in a haystack; it would be the only thing in the picture that does not fit.

## Sign every request

For mission-critical systems I would add one more layer: sign every request, and put a hash of its content in it, so each request carries proof of who sent it and that it was not changed. This is not exotic. AWS [Signature Version 4](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html) already says "a request must include a signature", and the request usually has to arrive within five minutes of its time stamp. HTTP Message Signatures are a standard, [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421), since February 2024. Inside a system like this, the container, the key service and the storage should all check them.

None of this is for every app. It is for the systems that, like GitHub, the world now depends on, which have to be designed to be very secure, not patched towards it.

## What this does not claim

- **Not built yet.** This is the design I plan to implement; there is no server-side sgit working this way today.
- **Not that Google did this.** Google started billions of containers a week for all workloads, not one per user.
- **Not free.** Key derivation, container start-up and shared storage all have costs I have not measured.
- **Not a fix for every bug.** A bug inside one user's container can still hurt that user.
- **Key derivation is a sketch.** How keys come from a sign-in, and are rotated, needs its own design.
- **GitHub's internals are not known to me.** The comparison is with what Wiz and GitHub published.

## Where this comes from

- My memo of 10 December 2026 (`admin/notes/2026-12-08__licences-v2/memo-12.md`), following [the identity lost at the gate](the-identity-lost-at-the-gate.md).
- Joe Beda, [Containers At Scale](https://speakerdeck.com/jbeda/containers-at-scale), GlueCon, 22 May 2014; Google Cloud Platform blog, 9 January 2015.
- Verma et al., [Large-scale cluster management at Google with Borg](https://research.google.com/pubs/archive/43438.pdf), EuroSys 2015.
- Agache et al., [Firecracker: Lightweight Virtualization for Serverless Applications](https://www.usenix.org/system/files/nsdi20-paper-agache.pdf), NSDI 2020.
- Cloudflare, [Durable Objects](https://developers.cloudflare.com/durable-objects/) documentation; AWS, [KMS encryption context](https://docs.aws.amazon.com/kms/latest/developerguide/encrypt_context.html) and [Signature Version 4](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html); [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421).
- All read on 10 December 2026 by a research sub-agent and the writer. The diagram is mine.

## Threads

Vaults & methodSite & engineering[This article as a graph →](graphs.md#a-container-per-user)

### Builds on

- [The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told](the-identity-lost-at-the-gate.md) One git push gave code execution on GitHub's storage servers. GitHub responded well; the harder questions are about identity, detection and who was told.
- [What sgit does that Git does not: ten releases in October, minutes turned into seconds, and an honest map of where Git is still ahead](what-sgit-does-that-git-does-not.md) Ten sgit releases turned minutes into seconds; the honest map of what sgit does that Git does not, and where Git is ahead.
- [AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve](aws-from-a-browser.md) A progress report on our AWS site: Google sign-in, short-lived small roles, two accounts with different reach, and every change a plan you approve.
- [SHarness: the secure harness we could not find, so we built it, a behaviour policy the Linux kernel enforces for every process an agent starts, and we would like your feedback](introducing-sharness.md) SHarness, the secure harness we built when we could not find one: behaviour policies the Linux kernel enforces on every process an agent starts.
- [The SGit Server Factory, a brief: an agent and a pipeline that deploy SG/Send and sgit servers the way the site factory makes websites, a request file in and a live, tested server out, in any AWS region and any account, as an ephemeral Lambda, a Lambda on S3, an EC2 appliance or Fargate, with one bootstrap stack to onboard a new account and no keys anywhere](the-sgit-server-factory.md) A brief for the SGit Server Factory: a request file in, a tested SG/Send and sgit server out, in any AWS account and region, with no keys.
- [The code you do not ship: why the future of software is removing functionality, and who gets paid to keep it small](the-code-you-do-not-ship.md) Code is a liability, the worst bugs sit in features nobody needed, and models make removing it safe. The minimal viable code path, and who maintains it.

### Continued by

- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.
- [Software needs identities and grants too: reach and grant, applied to every program, from the server to the desktop](software-needs-a-grant-too.md) Reach and grant apply one-to-one to software: its own identities, a grant per command, the caller's identity carried to the server, and a contained desktop.
- [The technical engine: we want to be for agent teams what Industrial Light & Magic and Aardman are for films, the studio you hire to build sovereign agent teams, delivered as fully configured, governed repositories, behind partners who keep the customers, the brand and the story](the-technical-engine.md) We want to be for agents what a special-effects house is for films: the open-source engine behind partners who keep the customers. Run agents well? Talk to us.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 605 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=605)

**Posting this article on LinkedIn?** The cover is [a-container-per-user.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-container-per-user.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (123 of 150 characters): A container per user, keys per user: authorisation by encryption, so a tricked process still cannot read anyone else's data

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-container-per-user.html)*
