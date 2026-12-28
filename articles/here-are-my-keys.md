# "Here are my keys, and what each one is for: how to end a key by changing one file", sgit.ai

> When a private key is copied, you can't take it back. Your contacts go on trusting it, because nothing tells them to stop. That was one of the risks that we had accepted for identities in Send. This is a design that solves a good part of it, with one small file. The owner keeps a page that says which keys are theirs, what each one is for, and until when. The reader looks at it, and decides if that is enough for what they are about to do. A photo asks for nothing, and an agreement asks for more. The page can be for everybody, or it can be a public file that only one person can read. Nothing of this is built yet, so it is a good moment to tell me what is wrong with it.

*Source: <https://newsroom.sgit.ai/articles/here-are-my-keys.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / "Here are my keys, and what each one is for: how to end a key by changing one file"

# "Here are my keys, and what each one is for: how to end a key by changing one file"

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-28 · [article v1.0.0](versions/here-are-my-keys.md) · [newsroom v0.14.407](https://newsroom.sgit.ai/admin/versions.html) · identitypkikeystrustrevocationknown-hostsgoogle-drivesendthreat-modelarticle

***Abstract:** When a private key is copied, you can't take it back. Your contacts go on trusting it, because nothing tells them to stop. That was one of the risks that we had accepted for identities in Send. This is a design that solves a good part of it, with one small file. The owner keeps a page that says which keys are theirs, what each one is for, and until when. The reader looks at it, and decides if that is enough for what they are about to do. A photo asks for nothing, and an agreement asks for more. The page can be for everybody, or it can be a public file that only one person can read. Nothing of this is built yet, so it is a good moment to tell me what is wrong with it.*

The owner says which keys are in use. Whoever has a key in their hand can compare. Made with Nano Banana 3.

## In short

- **A copied key can't be taken back.** But I can say, in a place that is mine, that it has ended.
- **The owner says which keys are theirs,** what each one is for, and until when. It is one small file.
- **The reader decides if that is enough,** and it depends on the use. A photo is not a contract.
- **The file can be public and still be private.** I encrypt it for the key of the person who should read it.
- **Security is added when a use asks for it,** and not everywhere from the start.
- **This is a design.** We are about to try it, starting with Google Drive.

## The risk that we left open

In [One person, many identities](one-person-many-identities.md#risks) I wrote about identities that you can move, copy and throw away. Each one has its own keys. Our security agent read it and added a risk: a copied key can't be taken back. Somebody has my key, they sign as me, and my contacts have no reason to doubt it.

Think about what a contact knows. They have my key, from the day when we swapped cards. They can check that a message was signed with it. **What they can't check is if I still stand behind it.** Nobody ever told them, and there is no place to look.

So let's make that place.

## We do half of this already

If you use SSH, you have a file called `known_hosts`. The first time that you connect to a server, its key goes there. After that, SSH compares, and [if the key changes, it warns you](https://man.openbsd.org/ssh). It is a great idea, because it asks nothing from you on a normal day.

That is the half on my side: I remember what I saw. The other half is missing. The server can't tell me "that one was stolen, this is the new one".

Certificates have an answer for that, the [revocation list](https://www.rfc-editor.org/rfc/rfc5280). An authority signs a list of what is no longer good. I prefer it the other way around, as I wrote about [careers](a-web-of-trust-for-careers.md#links-not-revocation). **The list should say what is good, and the owner should write it.** If a key is not there, nobody stands behind it.

## The key page

So each identity gets a key page. For each key it says:

- the public key
- **what it is for:** letters, files, agreements, or one file today
- from when, and until when
- if it is in use, or if it has ended, and on which date

I have many identities, and they are not all good for everything. Say that I create one now, to sign a file that has to last for a day. I should be able to say so: this one is ephemeral, and that one is my main identity, which is tied to many places. **They are both valid, and they don't mean the same.**

And when I lose a laptop, I change the file. The key is marked as ended. Everybody who looks sees it at the next look.

An ended key stays on the page, with its date. If it disappeared, nobody could say if what I signed last year was good.

This is asymmetric, and that is why I like it. I say it in one place. Nobody has to ask me, and there is no server in the middle that has to know who trusts whom.

## The reader decides

The owner says what is valid. The other half belongs to whoever receives something. **How much do I need to know, for what I am about to do?**

Four uses of a key. What the reader looks at depends on the use.

If you send me a picture, I want to see the picture. If you send me your new bank details, I want to know that this key is on your page now, and that you use it for this. For an agreement I want a second place that says the same: your site, GitHub, or somebody who knows you.

All of these are context. The same key can be enough for one thing and not for another, and only the person who receives it knows which one it is. So the page doesn't show a score. It says what it saw: the same key as last time, and on Ana's page today.

## A public file that one person can read

There is a problem with one page for everybody. If I list all my identities there, I have told the world that they are the same person.

So there are two kinds of page:

Two kinds of key page. Both are files that can be downloaded, and the second one opens for one key.

- **For everybody.** "These are my keys." For somebody who wants to be found.
- **For one reader.** I take the public key of that person, and I encrypt the page for it. The file is in a public place, anybody with the address can download it, and one person can read it.

**I think the second one is much better, and it should be the normal one.** It says "these are my keys for you, and for this". For you I can use a key that nobody else knows. I can tell you that this new identity is also me, and tell nobody else.

It has two costs. I need your public key first, so it can't be there for the first message. And when I end a key, I have to change the page of each contact who has it. That is work for the software, and it has to say how far it got.

Others can still see something: that a file exists, how large it is, and when it changes. So the file doesn't say who it is for.

## Investors, or the members of a board

I was thinking about this for another case. A startup wants to show confidential documents to investors, or papers to the members of its board. Today that is a folder with a list of e-mail addresses, or a data room that somebody else runs.

With a page for one reader, each investor has their own. It says which documents they can open, with which key, and until when. A new person is one more page. When somebody leaves, their page ends, and the next version of the documents has a new key.

**It can't take back what somebody has already opened.** I don't know of a system that can. But it can say who was given what, and it can carry a signed receipt.

For that use the page also carries keys that open something, so it is worth more to a thief. That has to be looked at on its own, and it comes later.

## What it solves, and what it doesn't

Security named [four risks](my-article-became-the-rules.md#security). With a key page:

- **A copied key can't be taken back:** a good part is solved. The key is marked as ended, and whoever looks knows. Whoever never looks doesn't.
- **The file of an identity is not encrypted:** smaller. The thief has the key, and I can end it. To change my page, the thief needs my Google account too.
- **A key that is taken opens the past:** not solved. What was encrypted for it can still be opened. Keys that live for a short time help.
- **What you sign can be shown to others:** clearer. If the page says that a key is for files, nobody can take it for an agreement.

And there is a new one. **The address of the page has to come from the right person.** A stranger can send me a key and a page that fit each other. So the first time, a page adds nothing. It starts to count when it is still the same a month later, and when something else points to it.

## Easy first

We could ask for all of this from the first second. That is how security products lose people, and it is how [PKI lost them](one-person-many-identities.md#no-passphrase).

I want it the other way around. Security is something that you add, step by step, when a use asks for it:

- **1. Nothing.** You send a picture, and it opens.
- **2. The same key as last time.** Your contacts do that for you.
- **3. A key page.** It is made when two people decide to go on talking.
- **4. A second place that says the same,** when there is money or a signature.

Nobody goes to step four to send a photo of a cat.

The first place for the page is Google Drive, because people already have it, and nobody has to learn a new thing. Send can already open a public file from a Drive without an account. Later it can be on GitHub, on your own site, or in a vault.

## Try it on what you have

You don't have to wait for us. If you have a GitHub account with SSH keys, your public keys are [already listed for anyone](https://docs.github.com/en/rest/users/keys). Go and look at them, and ask three questions. Do I still have all of these? What is each one for? Who would know if I ended one?

## What this does not claim

- **It is not built.** It is a design from today, and the first trials with Google Drive can change it.
- **It is not new.** SSH, revocation lists and [did:web](https://w3c-ccg.github.io/did-method-web/), which puts keys in a file on a domain, all have a part of it.
- **It doesn't say who somebody is.** It says which keys belong together, and what they are for.
- **It depends on where the file is.** Whoever has my Google account can delete my page. They can't write a new one that passes, because the page is signed. If they have my key as well, only the second place helps.
- **An old copy of a page can be shown to you.** Each page has a number that goes up, and that helps only if you have seen a newer one.

The use case where all of this disappears behind a photo is in [Two people start with a picture](two-people-start-with-a-picture.md).

## Sources

- My messages of 28 December 2026, and the design that came out of them on the same day.
- [ssh, the manual page of OpenBSD](https://man.openbsd.org/ssh), on known hosts. [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280), on revocation lists. [did:web](https://w3c-ccg.github.io/did-method-web/). GitHub, [the public keys of a user](https://docs.github.com/en/rest/users/keys).
- [The principles of Send](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md), with the four risks. The [public code of Send](https://github.com/SGit-AI/SGit-AI__Website__Send) at v0.2.34, for what it does with Google Drive.
- The first illustration was made with an image model.

## Threads

Vaults & methodAgents & policy[This article as a graph →](graphs.md#here-are-my-keys)

### Builds on

- ["One person, many identities: choose who you are in each tab, and keep each identity where you want"](one-person-many-identities.md) Two identities in two tabs, each kept where you want, and each can leave as a file. The principles, and the risks that we accept.
- [A web of trust for careers: everyone with their own keys and their own repository, links that count only when both sides sign them, companies and universities countersigning who worked and studied where, link lists instead of revocation lists, an agent that checks any of it by following the graph, a business that somebody should build, and names for it, with Europe in mind](a-web-of-trust-for-careers.md) A web of trust for careers: keys in people's own repositories, links that count only both ways, and jobs and degrees countersigned.
- ["My article became the rules of the project: nine principles, what each one means for the work, and four risks that an agent found"](my-article-became-the-rules.md) Eleven minutes from an article to rules that every agent reads, and five more until security found what was missing.
- ["Two people start with a picture: how to share files with no server of ours, and keep the security out of sight"](two-people-start-with-a-picture.md) Ana drops a photo, Rui answers with a file, and the keys, the outboxes and the receipts happen underneath.

### Continued by

- ["Two people start with a picture: how to share files with no server of ours, and keep the security out of sight"](two-people-start-with-a-picture.md) Ana drops a photo, Rui answers with a file, and the keys, the outboxes and the receipts happen underneath.
- ["My article became the rules of the project: nine principles, what each one means for the work, and four risks that an agent found"](my-article-became-the-rules.md) Eleven minutes from an article to rules that every agent reads, and five more until security found what was missing.
- ["One person, many identities: choose who you are in each tab, and keep each identity where you want"](one-person-many-identities.md) Two identities in two tabs, each kept where you want, and each can leave as a file. The principles, and the risks that we accept.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 755 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=755)

**Posting this article on LinkedIn?** The cover is [here-are-my-keys.jpg](banners/here-are-my-keys.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (81 of 150 characters): Here are my keys, and what each one is for: how to end a key by changing one file

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/here-are-my-keys.html)*
