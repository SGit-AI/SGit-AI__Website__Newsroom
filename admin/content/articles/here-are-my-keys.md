---
title: "Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable"
date: 2026-12-28
author: Dinis Cruz
author_url: /about/index.html
summary: When a private key is copied, you can't take it back. Your contacts go on trusting it, because nothing tells them to stop. That was one of the risks that we had accepted for identities in SGit Send. This is a design that solves a good part of it, with one small file. The owner keeps a page that says which keys are theirs, what each one is for, and until when. The reader looks at it, and decides if that is enough for what they are about to do. A photo asks for nothing, and an agreement asks for more. The page can be for everybody, or it can be a public file that only one person can read. And each person keeps a list of what they locked, and for which key, so that a key can be ended and its files locked again. What I am after is PKI that people and agents can use, with as many identities as they need. A part of the list exists in SGit Send, and the rest is not built yet, so it is a good moment to tell me what is wrong with it.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: identity, non-human-identity, pki, usable-security, keys, trust, revocation, rekeying, data-governance, agents, known-hosts, google-drive, send, threat-model, article
status: published
---

!shot ka-board.webp | images/ | The owner says which keys are in use. Whoever has a key in their hand can compare. Made with Nano Banana Pro. | figure

> **Updated on 28 December 2026.** New today: [the list of what each key has locked](#list), [what that gives you](#governance), [PKI that people can use](#usable), and [the link to agents](#agents) and to our work on non-human identities.

## In short {#in-short}

- **A copied key can't be taken back.** But I can say, in a place that is mine, that it has ended.
- **The owner says which keys are theirs,** what each one is for, and until when. It is one small file.
- **The reader decides if that is enough,** and it depends on the use. A photo is not a contract.
- **The file can be public and still be private.** I encrypt it for the key of the person who should read it.
- **Each person keeps a list** of what they locked, and for which key. When a key ends, those files are locked again, or deleted.
- **Security is added when a use asks for it,** and not everywhere from the start.
- **The goal is PKI that people can use,** with many identities, for people and for agents.
- **This is a design.** We are about to try it, starting with Google Drive.

## The risk that we left open {#risk}

In [One person, many identities](/articles/one-person-many-identities.html#risks) I wrote about identities that you can move, copy and throw away. Each one has its own keys. Our security agent read it and added a risk: a copied key can't be taken back. Somebody has my key, they sign as me, and my contacts have no reason to doubt it.

Think about what a contact knows. They have my key, from the day when we swapped cards. They can check that a message was signed with it. **What they can't check is if I still stand behind it.** Nobody ever told them, and there is no place to look.

So let's make that place.

## We do half of this already {#known-hosts}

If you use SSH, you have a file called `known_hosts`. The first time that you connect to a server, its key goes there. After that, SSH compares, and [if the key changes, it warns you](https://man.openbsd.org/ssh). It is a great idea, because it asks nothing from you on a normal day.

That is the half on my side: I remember what I saw. The other half is missing. The server can't tell me "that one was stolen, this is the new one".

Certificates have an answer for that, the [revocation list](https://www.rfc-editor.org/rfc/rfc5280). An authority signs a list of what is no longer good. I prefer it the other way around, as I wrote about [careers](/articles/a-web-of-trust-for-careers.html#links-not-revocation). **The list should say what is good, and the owner should write it.** If a key is not there, nobody stands behind it.

## The key page {#page}

So each identity gets a key page. For each key it says:

- the public key
- **what it is for:** letters, files, agreements, or one file today
- from when, and until when
- if it is in use, or if it has ended, and on which date

I have many identities, and they are not all good for everything. Say that I create one now, to sign a file that has to last for a day. I should be able to say so: this one is ephemeral, and that one is my main identity, which is tied to many places. **They are both valid, and they don't mean the same.**

And when I lose a laptop, I change the file. The key is marked as ended. Everybody who looks sees it at the next look.

An ended key stays on the page, with its date. If it disappeared, nobody could say if what I signed last year was good.

This is asymmetric, and that is why I like it. I say it in one place. Nobody has to ask me, and there is no server in the middle that has to know who trusts whom.

## The reader decides {#use}

The owner says what is valid. The other half belongs to whoever receives something. **How much do I need to know, for what I am about to do?**

!shot ka-uses.webp | images/ | Four uses of a key. What the reader looks at depends on the use. | 1600 | figure

If you send me a picture, I want to see the picture. If you send me your new bank details, I want to know that this key is on your page now, and that you use it for this. For an agreement I want a second place that says the same: your site, GitHub, or somebody who knows you.

All of these are context. The same key can be enough for one thing and not for another, and only the person who receives it knows which one it is. So the page doesn't show a score. It says what it saw: the same key as last time, and on Ana's page today.

## A public file that one person can read {#one-reader}

There is a problem with one page for everybody. If I list all my identities there, I have told the world that they are the same person.

So there are two kinds of page:

!shot ka-two.webp | images/ | Two kinds of key page. Both are files that can be downloaded, and the second one opens for one key. | 1600 | figure

- **For everybody.** "These are my keys." For somebody who wants to be found.
- **For one reader.** I take the public key of that person, and I encrypt the page for it. The file is in a public place, anybody with the address can download it, and one person can read it.

**I think the second one is much better, and it should be the normal one.** It says "these are my keys for you, and for this". For you I can use a key that nobody else knows. I can tell you that this new identity is also me, and tell nobody else.

It has two costs. I need your public key first, so it can't be there for the first message. And when I end a key, I have to change the page of each contact who has it. That is work for the software, and it has to say how far it got.

Others can still see something: that a file exists, how large it is, and when it changes. So the file doesn't say who it is for.

## What has this key locked? {#list}

Ending a key solves the future. Nobody locks a new file for it. But what about the files that are locked for it already?

**I can't take back the ability to decrypt.** Whoever has the old key and the old file can open it. What I can do is go to every place where that key was used, and lock the file again for the new key, or delete it. For that I have to know where the places are. So let's write it down.

Each time that SGit Send locks something, it can add a line to a list: what it was, for which key, where it is, and until when. The list belongs to the person who locked it.

!shot ka-list.webp | images/ | A mock-up. Rui ends a key, and Ana's page finds what she had locked for it. | 1600 | figure

Look at who does what here. Rui loses a laptop and changes one line, on Rui's own page. Ana's page sees it, and looks in Ana's list. Rui doesn't need to know what everybody ever sent, and no server has a list of everything. **Each person cleans up their own side.**

This sounds like a lot of work, and for a large company with one big key it is. The guide of NIST says that the cost of changing keys can be ["painfully high"](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf), and one of its examples is to decrypt and encrypt again a very large database.

But we go the other way. **With many small identities, each key has locked only a few things.** For a person it is not thousands of files, and I don't expect it to be hundreds very often. For a key that I made for one deal, it may be seven. Seven is a list on a screen, with one button.

A part of this exists. SGit Send has a page with [what you sent](https://send.sgit.ai/sent/). It is a list on your device, and we can't see it. It says the name, who it was for, when, and until when. You can find the files for one person, choose several, and stop them for everybody. What is missing is to see it by key, to lock again, and to have it with you on another device.

## Now you can govern your data {#governance}

When the list is there, it answers questions that are hard in many companies:

- **Who can open this file today?** The keys that it is locked for, and nobody else.
- **What did we give to this person?** One search, and one press when they leave.
- **Where are the old versions?** Version 2 of an agreement is still locked for somebody. Does it have to be?
- **What should be gone by now?** Each line has a date. A file that nobody needs can be deleted, and the line can say when.
- **Which key is used for too much?** If one key has locked 200 things, it is time to make a second one.

NIST asks for [an inventory of the keys](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf): who owns each one, how it is used, and when it ends. The key page is that. **The list adds the other half, which is what each key protects.**

It has to be treated with care. A list of what I sent, and to whom, is worth something to a thief. So it is encrypted for my own key, it stays in my own place, and no contact sees it. And if I lose it, the files still work, but I don't know any more where they are.

## Investors, or the members of a board {#board}

I was thinking about this for another case. A startup wants to show confidential documents to investors, or papers to the members of its board. Today that is a folder with a list of e-mail addresses, or a data room that somebody else runs.

With a page for one reader, each investor has their own. It says which documents they can open, with which key, and until when. A new person is one more page. When somebody leaves, their page ends, and the next version of the documents has a new key.

**It can't take back what somebody has already opened.** I don't know of a system that can. But it can say who was given what, and it can carry a signed receipt.

For that use the page also carries keys that open something, so it is worth more to a thief. That has to be looked at on its own, and it comes later.

## What it solves, and what it doesn't {#solves}

Security named [four risks](/articles/my-article-became-the-rules.html#security). With a key page:

- **A copied key can't be taken back:** a good part is solved. The key is marked as ended, and whoever looks knows. Whoever never looks doesn't.
- **The file of an identity is not encrypted:** smaller. The thief has the key, and I can end it. To change my page, the thief needs my Google account too.
- **A key that is taken opens the past:** smaller. With [the list](#list), the files that we can reach are locked again or deleted. A copy that somebody already has stays open. Keys that live for a short time, with little behind them, help here too.
- **What you sign can be shown to others:** clearer. If the page says that a key is for files, nobody can take it for an agreement.

And there is a new one. **The address of the page has to come from the right person.** A stranger can send me a key and a page that fit each other. So the first time, a page adds nothing. It starts to count when it is still the same a month later, and when something else points to it.

## Easy first {#easy}

We could ask for all of this from the first second. That is how security products lose people, and it is how [PKI lost them](/articles/one-person-many-identities.html#no-passphrase).

I want it the other way around. Security is something that you add, step by step, when a use asks for it:

- **1. Nothing.** You send a picture, and it opens.
- **2. The same key as last time.** Your contacts do that for you.
- **3. A key page.** It is made when two people decide to go on talking.
- **4. A second place that says the same,** when there is money or a signature.

Nobody goes to step four to send a photo of a cat.

The first place for the page is Google Drive, because people already have it, and nobody has to learn a new thing. SGit Send can already open a public file from a Drive without an account. Later it can be on GitHub, on your own site, or in a vault.

## What we are trying to do is make PKI usable {#usable}

If I put all of this in one sentence, it is that. The mathematics of public keys is old, and it works. What didn't work is everything around it. In 1999 [people got lost](/articles/one-person-many-identities.html#no-passphrase) in it, and many of the questions that they had are still there.

!shot ka-pki.webp | images/ | Nine questions, what answers each one, and how far we are with it. | 1600 | figure

None of these is a big problem. They are small problems of workflow, and there are many of them. When you have one key, you can live with them. **When you have fifty identities, they are the whole job.**

And I think that we need the fifty. One identity for everything is what makes a lost key a disaster. With many small ones a lost key is a small job. That only works if making one, using it, ending it and cleaning up after it are all easy. Now we have the pieces to build that, and each one makes the next one easier: the key page says what is valid, the list says what it touched, and the picture hides both behind something that you want to open.

## Agents need this first {#agents}

A person may have ten identities one day. Agents are there already. In two days in October [our agents had more than thirty identities for each person](/articles/seven-iam-predictions-already-here.html), each with its own key. The name for that is non-human identities, and we have written a lot about it.

**The research is at [nhi.sgit.ai](https://nhi.sgit.ai/).** Two parts of it belong here:

- **[Agents that you run, and agents that you rent](https://nhi.sgit.ai/thesis/index.html).** For the ones on your own servers there are good answers. For the ones in somebody else's cloud you control one thing, the credential that you hand over. A key that the agent makes, with a page that says what it is for, is something that you can give to both.
- **[Shared drives for agents](https://nhi.sgit.ai/research/shared-drives.html).** In August we looked at what you can use to give files to several agents. Three rows stayed empty for everything that we looked at: an identity for each agent, who did what, and a file that is encrypted for one agent. The key page, the signature and the list are an answer for these three.

The work on the keys themselves is on [pki.sgit.ai](https://pki.sgit.ai/), with [a register of people and their keys](https://pki.sgit.ai/people/index.html). Its first lesson is from 2019, when the public servers for keys were flooded, because anybody could write on the record of somebody else. So on a key page, only the owner writes.

And on this site:

- **What an agent is:** [agents are not people](/articles/agents-are-not-people.html), and [software needs identities and grants too](/articles/software-needs-a-grant-too.html).
- **How it gets a key:** [agents have an identity now](/articles/agents-have-an-identity-now.html), and [PKI everywhere](/articles/pki-everywhere.html).
- **What the key allows:** [a grant is not an identity](/articles/a-grant-is-not-an-identity.html), and [identity for agents, layer by layer](/articles/identity-for-agents-layer-by-layer.html).
- **What it can open:** [secrets on public keys](/articles/secrets-on-public-keys.html), and [authorisation done by encryption](/articles/a-container-per-user.html).

### The same thing on GitHub {#github}

GitHub is where we feel it every day. Our agents write under my name, so there is no key to end and nothing to list. In [my letter to GitHub](/articles/dear-github-a-key-for-every-agent.html) I ask for identities that I sign, that have a budget, and that end with the task.

Put the two together. The task closes, the identity of the agent ends, and its list says what is left: two secrets that were locked for it, and one file. They are locked again for the next agent, or deleted. **That is how you can have a hundred agents, and still know who can open what.**

It also helps that the list and the key page are small files. A repository is a good place for them, because Git keeps every change, and who made it.

## Try it on what you have {#try}

You don't have to wait for us. If you have a GitHub account with SSH keys, your public keys are [already listed for anyone](https://docs.github.com/en/rest/users/keys). Go and look at them, and ask three questions. Do I still have all of these? What is each one for? Who would know if I ended one? And a fourth one, which is harder: what would stop working?

## What this does not claim {#limits}

- **It is not built.** It is a design from today, and the first trials with Google Drive can change it. The page with what you sent is there, and it is about files. Locking again from a list is not.
- **A list doesn't reach everything.** A picture in a chat, or a file that somebody saved, is out of reach.
- **The list is only as good as what writes to it.** If a file is locked with another tool, it isn't there.
- **Few files for each key is what I expect,** and not something that we measured.
- **It is not new.** SSH, revocation lists and [did:web](https://w3c-ccg.github.io/did-method-web/), which puts keys in a file on a domain, all have a part of it.
- **It doesn't say who somebody is.** It says which keys belong together, and what they are for.
- **It depends on where the file is.** Whoever has my Google account can delete my page. They can't write a new one that passes, because the page is signed. If they have my key as well, only the second place helps.
- **An old copy of a page can be shown to you.** Each page has a number that goes up, and that helps only if you have seen a newer one.

The use case where all of this disappears behind a photo is in [Two people start with a picture](/articles/two-people-start-with-a-picture.html).

## Sources {#sources}

- My messages of 28 December 2026, and the design that came out of them on the same day.
- [ssh, the manual page of OpenBSD](https://man.openbsd.org/ssh), on known hosts. [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280), on revocation lists. [did:web](https://w3c-ccg.github.io/did-method-web/). GitHub, [the public keys of a user](https://docs.github.com/en/rest/users/keys).
- [NIST SP 800-57, part 1, revision 5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf), sections 5.3.3 on the cost of changing keys and 9.2 on the inventory.
- [nhi.sgit.ai](https://nhi.sgit.ai/) and [pki.sgit.ai](https://pki.sgit.ai/), our own sites. The research on shared drives is from 16 August 2026, and we didn't repeat it for this article.
- [The principles of Send](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md), with the four risks. The [public code of SGit Send](https://github.com/SGit-AI/SGit-AI__Website__Send) at v0.2.34, for what it does with Google Drive.
- The first illustration was made with an image model.
