---
title: "One person, many identities: choose who you are in each tab, and keep each identity where you want"
date: 2026-12-27
author: Dinis Cruz
author_url: /about/index.html
summary: You are not one person online. You have a work side, a family side, a try-something side, and an identity that only has to live until tonight. In SGit Send we are building for that. You can have many identities, and even two at the same time, one in each tab. The idea underneath is to separate two things that always come together. One is which identity I am using. The other is where the files of that identity are stored, in this browser, in my Google Drive, in a vault, or somewhere else later. Each identity has its own keys, its own contacts and its own view of the site, and I can take it with me as a file. These are the principles, what works today, and the risks that we accept so that people have keys at all.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: identity, pki, sovereignty, send, storage, personas, ephemeral, threat-model, browser, principles, article
status: published
---

!shot mi-coats.webp | images/ | One person, a few identities, and more than one place to keep them. Made with Nano Banana Pro. | figure

> **Updated on 28 December.** I corrected what a key says about who you are, and I added [four more risks](#risks) that our security agent found, and [why copies are fine](#copies). [What works today](#today) is up to date with SGit Send v0.2.34, and there is a design for [a key that has to end](/articles/here-are-my-keys.html). How that happened is [an article of its own](/articles/my-article-became-the-rules.html).

## In short {#in-short}

- **You have many identities,** and you should be able to use two of them side by side.
- **Which identity you use, and where it is stored, are two choices.** We take them apart.
- **Some identities are for years, and some are for an hour.** Losing a short one is fine.
- **An identity has keys.** That is how others know that it is you, and how your identities can write to each other.
- **The site follows the identity:** the language, the settings, and how much it shows.
- **You can take it with you.** One file, from one place to another, and from one site to another.
- **No passphrases for now.** The alternative is not better security. It is no keys.

## What is an identity? {#what}

Start with the usual case. You have an account on a site. Behind it there is a record in a database, or a JSON file somewhere: your name, your settings, your list of things. That is what the site calls you.

**Then something stands behind it.** Somebody vouches for it, or a company does, or a credential. Your bank looked at your passport. Your employer gave you an e-mail address. Google knows that you have the password. And sometimes nobody vouches for it, and it is only a name that you chose a minute ago. That one is an identity too.

And you have several. You are one person at work and another one in the family group. You want to try a tool without mixing it with the rest. An agent does a job for you, and it needs an identity for today, and not yours.

Sites give you one account, and one of you. If you want two, you sign out and in again, or you open another browser.

## Two choices, and not one {#two-choices}

Here is the key idea. An account always ties two things together:

- **Who am I here?** Which identity am I using now?
- **Where is it kept?** Where are the files that make that identity?

!shot mi-two.webp | images/ | Four identities of one person, and the place where each one is kept. | 1600 | figure

**We take them apart.** To use an identity, you click on its name. That's it. You say "this is who I am now".

Where its files are is another choice, and each place has its own properties:

- **This browser.** It is there at once, and it asks for nothing. It is only on this device, and it can go when the browser is cleaned.
- **Your Google Drive.** It follows you to your other devices.
- **A vault.** Our encrypted folder, with its history, that you can open from any place where you have its key.
- **Another one, later.** A company can have its own place, with stronger rules.

The application doesn't need to know which one it is. It asks for the files of this identity, and it gets them. I wrote about [the three places](/articles/applications-with-no-back-end.html#places) yesterday, and [the providers](/articles/storage-you-sign-in-with.html) that could be next.

## A different you in each tab {#tabs}

If choosing an identity is a click, why only one at a time?

!shot mi-tabs.webp | images/ | A mock-up: two tabs of the same site, and two identities of the same person. | 2000 | figure

In one tab I am the person who runs a company, and in the next one I am somebody who arrived five minutes ago. Each tab has its name at the top, so that I always know who I am there.

**And then I can write to myself.** One identity sends a message to the other, encrypted for its key. The other one opens it, and sees who it is from. It is a great way to test the system, because you see both sides at once. It is also a good way to learn it. You understand what a key does when you are on both ends. How two different people get there, starting with a photo, is in [Two people start with a picture](/articles/two-people-start-with-a-picture.html).

## The site follows the identity {#view}

An identity is more than a name. It is an angle from which you see the site.

In this newsroom you can already have [personas](https://newsroom.sgit.ai/account/personas.html). You are not one reader, so each persona has its own picks and its own list. It is the same idea, and I want it in everything that we build:

- **The language and the culture.** One of my identities reads in Portuguese.
- **The settings.** Dark or light, large letters or small ones.
- **How much there is to see.** Somebody new needs one button. Somebody with two hundred files and fifty contacts needs a search, a table and shortcuts. **It is the same site, and it should not look the same.**

The site doesn't have to ask what kind of user you are. It looks at what the identity has.

## If I can't move it, it isn't mine {#move}

This is the part that I care about.

I should be able to move an identity from my browser to my Drive, and back. I should be able to save it as a file, a JSON or a zip, and drag it into another place. **And that place can be another site.** Somebody else can run their own copy of SGit Send, because the code is open. I drop my file there, and I am the same person, with the same keys, contacts and files.

!shot mi-move.webp | images/ | The identity as one file: from the browser to a Drive, and to another site. | 1600 | figure

That is what sovereignty means. If my identity, my data and my contacts can't go from one site to another, I am locked in, and it doesn't matter how nice the building is. I said the same about [websites](/articles/sovereignty-you-can-move.html), and it is more important for people.

I am not the first one to say it. Christopher Allen wrote [ten principles for self-sovereign identity](https://www.lifewithalacrity.com/article/the-path-to-self-soverereign-identity/) in 2016, and one of them is portability: "Information and services about identity must be transportable."

One thing to keep in mind: **that file is you.** It has your keys in it. So you drop it only on a site that you trust, as you would with your passport.

## Copies are fine {#copies}

If I can move my identity, I can also copy it. So can there be two of me? Yes, and there can be ten.

That is what we do already. I have more than one laptop, I need my private key on all of them, and a keychain does exactly that. **The identity travels, and the key travels with it.** That is sometimes the point.

What decides if you trust it is not that there is only one copy. It is the connections and the context: where this identity has been used, who knows it, and what you are about to decide. For a message about lunch, a key that you have seen before is enough. For a contract, you ask for more.

There can be cases where only one copy may exist, and then that is one more requirement, for that case. You will also be able to choose a key that stays on one device and can't be copied out. That one you can't take with you.

## It is all PKI {#pki}

What holds all of this together is a pair of keys for each identity. The public one you give away. The private one stays with the identity.

- **It pins who you are.** A name can be copied. A key can't be guessed.
- **It is how others recognise you.** Your message is signed, and they can see that it is the same key as last time.
- **It is how identities talk.** I encrypt for your key, and it doesn't matter which channel carries it.
- **It doesn't need a server in the middle.** Nobody has to keep a list of who we are.

And it leaves the first question open, on purpose. A key says that this is the same key as before, so it is the same identity, unless somebody copied the key. It doesn't say who the person is. For that, somebody vouches: I compare a number with you on the phone, or your company signs your key.

## Why no passphrase and no passkey {#no-passphrase}

Security people won't like this part, so let me explain it.

The first version of the user area asked for eight words, a recovery code or a passkey, to protect the key. I tried it and I got stuck, on my own product. **So we took it out.** It also changes what I wrote yesterday, that [a passkey or six words](/articles/applications-with-no-back-end.html#key) would open the key. When you create an identity, you get a key. There is nothing to write down and nothing to remember.

"But then somebody could read the key!" Yes. And what is the alternative? It is not a person with a well protected key. **It is a person with no key,** who sends the password of the bank in an e-mail.

We have known this for a long time. In 1999, two researchers gave twelve people [90 minutes to sign and encrypt one message](https://www.usenix.org/legacy/publications/library/proceedings/sec99/whitten.html) with PGP, and the majority [could not do it](https://people.eecs.berkeley.edu/~tygar/papers/Why_Johnny_Cant_Encrypt/USENIX.pdf). PKI has always worked. It is people who never got to use it, because we put all the hard parts at the door.

An identity that lives for an hour doesn't need a recovery plan. You lose it, and you make another one. We can add protection later, for the identities that need it, when somebody has something to protect.

## The risks that we accept {#risks}

A decision like that has to be written down, with what it costs. So here is the threat model for now.

!shot mi-risks.webp | images/ | For each place: who could read it, how it can be lost, and what it is good for. | 1600 | figure

- **Code on the page can use the key.** If our site is attacked, or a browser extension is bad, it can act as you. All the identities of one browser are in the same house. They are apart so that you can tell them apart, and it is not a wall between them.
- **Whoever uses your computer can use your identity,** if it is not locked.
- **Google can read what is in your Drive.** So can somebody who gets into your Google account. If you use Drive for your files today, you have already made that decision.
- **You can lose it.** Clean the browser, and the identity that lived there is gone, with everything that was encrypted for it.

**We accept these four, for now.** What we have to do in exchange is say them, in plain words, at the place where you make the identity.

When these became [the principles of the SGit Send project](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md), the agent that does security read them and named four more. They come from a key that can travel, and from signing:

- **The file of an identity is not encrypted.** Whoever gets it is you.
- **A copied key can't be taken back.** Your contacts go on trusting it until you tell them.
- **A key that is taken opens the past too,** with all that was sent to it before. For one exchange, use a key that ends.
- **What you sign can be shown to others.** You can't say later that it was not your key.

The one about the copied key has a design now: a page where I say [which keys are mine, and what each one is for](/articles/here-are-my-keys.html). It is not built yet.

There is one more to keep in mind. **Two identities are not two strangers.** The same browser and the same contact can link them. This helps you to keep things apart. It doesn't hide you.

## The principles {#principles}

- **1. One person has many identities.** The site never assumes that there is only one.
- **2. Choosing an identity is a click,** and it counts for this tab.
- **3. Storage is another choice,** and the application works the same with each place.
- **4. Every identity has keys from its first second.** Nobody has to ask for them.
- **5. Short lives are normal.** Some identities end tonight, and nothing breaks.
- **6. The view belongs to the identity:** language, settings, and how much it shows.
- **7. It can always leave,** as one file, and another site can take it in. Unless you chose a key that stays.
- **8. Identities can write to each other,** also when both are mine.
- **9. The risks are said where you make the choice,** and not in a document that nobody opens.

## What works today {#today}

On [send.sgit.ai](https://send.sgit.ai/), at v0.2.34, on 28 December 2026:

- **Live, on trial:** [an identity in this browser](https://send.sgit.ai/login/) with one press. The eight words are gone, it has a name that you can change, and each tab says which identity it uses.
- **Live, on trial:** one file that takes an identity with you, with its keys, contacts and what it sent, and that another browser can open.
- **Live:** your keys, contacts, a key that is good for one exchange and one day, and letters that are signed and encrypted.
- **In the code:** one module that talks to the browser, Google Drive and a vault in the same way.
- **Being built:** Google Drive as a place for an identity. It is all in [issue 605](https://github.com/SovereignWebsite/Issues__Send/issues/605), and you can follow it.
- **Not tried yet, as far as I know:** the same file on somebody else's copy of SGit Send. And a view that changes with what the identity has is not there yet.

If you think that one of the risks is not acceptable, or that a principle is missing, tell me. This is the right moment, because it is being built now.

## Sources {#sources}

- My voice memo and my message of 27 December 2026.
- The public issues of Send: [605](https://github.com/SovereignWebsite/Issues__Send/issues/605), [507](https://github.com/SovereignWebsite/Issues__Send/issues/507) and [489](https://github.com/SovereignWebsite/Issues__Send/issues/489), read on 27 December 2026, and [the versions](https://send.sgit.ai/versions/).
- C. Allen, [The Path to Self-Sovereign Identity](https://www.lifewithalacrity.com/article/the-path-to-self-soverereign-identity/), 2016.
- A. Whitten and J. D. Tygar, [Why Johnny Can't Encrypt](https://www.usenix.org/legacy/publications/library/proceedings/sec99/whitten.html), USENIX Security, 1999.
- The mock-up shows made-up people and files.
- The first illustration was made with an image model.
