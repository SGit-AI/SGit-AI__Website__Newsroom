# Publish your own key: a page on your own site where people find your public key, and check later that it is still there, sgit.ai

> Public keys work when you know whose key it is, and people never had an easy place to put theirs. With what we have today there is one: your own site. You clone a small repository, publish it with GitHub Pages, and your key is at an address that people already connect with you. I read it from there, compare it with you once, and look again before I send something that matters. There is a working example, and a list of what is missing in SGit Send.

*Source: <https://newsroom.sgit.ai/articles/publish-your-own-key.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Publish your own key: a page on your own site where people find your public key, and check later that it is still there

# Publish your own key: a page on your own site where people find your public key, and check later that it is still there

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.0.0](versions/publish-your-own-key.md) · [newsroom v0.15.32](https://newsroom.sgit.ai/admin/versions.html) · pkipublic-keysidentitygithub-pageswell-knowndid-websgit-sendcontactsagentstrustarticle

***Abstract:** Public keys work when you know whose key it is, and people never had an easy place to put theirs. With what we have today there is one: your own site. You clone a small repository, publish it with GitHub Pages, and your key is at an address that people already connect with you. I read it from there, compare it with you once, and look again before I send something that matters. There is a working example, and a list of what is missing in SGit Send.*

Take an open padlock from the door. Only the person inside can open it again. Made with Nano Banana 3.

## In short

- **Your public key goes on your own site.** At one known address, so that people and agents find it.
- **Trust comes from what the site means to me.** If I know that it's your site, I have a good reason to believe that it's your key.
- **We are in a position to do this now.** The keys, the contacts and the short text to compare exist. What is missing is small.
- **[There is a working example](https://newsroom.sgit.ai/demos/your-own-key/index.html).** It makes the files for your site, reads somebody else's, and tells you when a key changed.
- **A key on a site is not a passport.** It shows who controls the site. The rest you check once, on a call.

## The problem was never the maths

A public key is like an open padlock. You give copies to everybody, they lock things with it, and only you can open them. It has worked for decades.

What didn't work is the question before that: is this padlock really yours? The big answer was to pay a company to say so, and the other answer was a web of signatures that few people could use. In between there was nothing for a normal person.

But people have something else now. They have a site, a profile, a repository, a page at work. I already know that a certain address is yours, because we have used it for years. So let the key live there. It is connectivity, and trust that comes from meaning.

## Clone, publish, done

Four steps for you, and three for the person who wants to send you something.

This is how the example works:

- **1. Make your key** on [SGit Send](https://send.sgit.ai/keys/). The private half stays in your browser.
- **2. Copy the public half,** and paste it into [the example](https://newsroom.sgit.ai/demos/your-own-key/index.html), with the address of your site.
- **3. Get a small site as a ZIP.** It has a page for people, a file for programs, and the steps for GitHub Pages. There is only the public half in it.
- **4. Put it online.** In a new repository, or in the site that you have.

Then I type your address. The page finds the file, calculates the fingerprint itself, and shows me the short text that we compare on a call. After that I save it for SGit Send.

Reading the key of a made-up doctor, at her own address.

We tried that last step with the code of SGit Send v0.2.77. Its Contacts page reads the file, shows who is in it, and says that a file can't prove whose key it is. That is the right thing to say.

## One place to look

If each person puts the key in another place, nobody finds it. So there has to be a rule. Before we made one, we looked at who has one already:

Where a key is published today, in seven other places.

There is no lack of standards. Each one is for another kind of key or another job, and none of them holds the pair that SGit Send uses, with a name and what each key is for.

The one that is close to what we need is `did:web`. It has a rule that I like, because it works for a person with a domain and for a person with only a GitHub page:

- **Your own domain:** `https://example.com/.well-known/send-card.json`
- **A folder on a site:** `https://name.github.io/my-key/send-card.json`

The name `send-card.json` isn't new. The team of SGit Send [proposed it on 24 December](https://sovereignwebsite.github.io/Issues__Send/issues/send-412/), and we kept it. So this is their idea with a working example, and it is still a proposal. If it is useful, the same file can also be written as `did.json` for programs that know that one.

One detail for people who use GitHub Pages: a folder that starts with a dot can be left out when the site is published. It depends on how you publish, and [the current version of GitHub's own upload step leaves them out](https://github.com/actions/upload-pages-artifact/blob/main/action.yml) if you don't say otherwise. The example writes the file in both places, so the address with a folder doesn't need the dot.

## Is it still there?

This is the part that I like. A key that you got in a message is a copy, and you never know if it is still good. A key on a site is something that you can look at again.

What the page says, when it looks for the second time.

So before I send you something that matters, my browser looks again. If it's the same key, nothing happens. If you say on your page that the old key ended and that there is a new one, I hear that, and we compare the new one. And if the key changed and nobody says why, it stops me.

An old key isn't deleted. It stays in the list, with the word "ended". That connects to the page that we described in [Here are my keys](here-are-my-keys.md), where the owner says what each key is for, and until when.

## A doctor, and her agent

Take Dr Ana, who doesn't exist. She has a small site for her practice. Today her patients send test results by email, or in a chat.

With her key on her own site, a patient sends a document that only she can open. She changes nothing on her site except one file. When she sends a report back, and signs it, the patient can check that it comes from the same key that is on her page.

And there are two keys in her file. The second one is for the agent that does her bookings. So the patient sees that the message comes from the agent and not from the doctor, and that it is an agent that she put on her own page. We already do a version of this: the keys of our agents are in our repositories, and SGit Send [reads them again before each release](https://send.sgit.ai/contacts/).

This is a technical example, and not advice on health data. A practice has rules to follow that a key doesn't answer.

## What SGit Send still needs

I asked if we can do this without many changes. This is the list, and it is short:

- **1. A field for an address in Contacts.** Type the site, and the key arrives. Today it takes a file, a picture or a text.
- **2. Remember where a key came from,** and look again before sending.
- **3. A button "Put it on my site"** next to the key, that gives you the files.
- **4. The signing key in the file.** The two made-up people have one in theirs. The form of the example takes only the key that encrypts.
- **5. The new key signed by the old one.** Then a change of key can prove itself, when the old one isn't lost.

The first one needs a decision, and not only code. Today the Contacts page can't connect to anything, on purpose, and that is a good rule. To read a key from any site, a page has to be able to connect to any site. A small page apart, that only reads keys, is one way to keep the rule where it is.

## What it doesn't prove

- **It shows who controls the site.** If somebody takes over the site or its domain, they can change the key. People who saw the old one are stopped. A person who looks for the first time isn't.
- **So the first time matters.** Compare the short text on a call, or in person. Once is enough for that key.
- **A key isn't a person.** It shows that somebody has the private half.
- **The site can see that you looked.** Your browser asks it for the file, so it sees your internet address.
- **It isn't instant.** GitHub Pages lets a browser keep a file for 10 minutes. The example asks for a fresh copy.
- **Not all sites allow it.** A page can only read the file if the other site lets it. GitHub Pages does.
- **Who publishes a key also publishes a name.** If you don't want that connection to be public, give the key to people in a message.

## The number to look at

One of our KPIs is how many pairs of keys get created. It has a problem: the browser makes them, and we never see them, which is how it should be.

A published key is different. Its owner put it there for others to find. So the number that we can count, with no tracking at all, is how many people chose to publish one. It is also the better number, because a key that nobody can find doesn't help anyone.

If you want to be one of the first, [start here](https://newsroom.sgit.ai/demos/your-own-key/index.html). The idea of cloning a small repository and making it yours is in [the article before this one](clone-it-and-use-it.md).

## Where this comes from

- My voice memo of 31 December 2026.
- [The working example](https://newsroom.sgit.ai/demos/your-own-key/index.html) and [its code](https://newsroom.sgit.ai/demos/your-own-key/app.js), Apache 2.0. It uses the key modules of SGit Send. Tried in Chromium, and with a clone of SGit Send v0.2.77 on our own machine. Nobody has published a site with it yet.
- [Issue 412 of SGit Send](https://sovereignwebsite.github.io/Issues__Send/issues/send-412/), with the registers of keys that the team looked at on 24 December 2026. It is closed as an idea that we keep.
- [The list of well-known addresses at IANA](https://www.iana.org/assignments/well-known-uris/well-known-uris.xhtml), [did:web](https://w3c-ccg.github.io/did-method-web/), [the Web Key Directory](https://datatracker.ietf.org/doc/html/draft-koch-openpgp-webkey-service), [security.txt](https://www.rfc-editor.org/rfc/rfc9116.txt), [NIP-05 of Nostr](https://github.com/nostr-protocol/nips/blob/master/05.md) and [the agent card of A2A](https://a2a-protocol.org/latest/specification/), read on 31 December 2026.
- Built, tried, written and drawn by Claude, from my memo.

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#publish-your-own-key)

### Builds on

- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.
- [Clone it and use it: we want people to build on top of our repositories, and here is what a clone needs today](clone-it-and-use-it.md) We tried six of our repositories as an outsider would. What a clone needs, and how it becomes a business

### Continued by

- [Connect once: how to make PKI usable, and what to call it](connect-once.md) One exchange, and then you can send each other anything. What to call it, and how companies can say who works there
- [Here is my key, write me something: a page that gets people to use PKI](a-page-that-gets-people-to-use-keys.md) A link with my public key in it: you write, your key comes back inside the message, and we can both use PKI
- [Clone it and use it: we want people to build on top of our repositories, and here is what a clone needs today](clone-it-and-use-it.md) We tried six of our repositories as an outsider would. What a clone needs, and how it becomes a business

[All articles](index.md) · [All graphs](graphs.md)

Article No. 795 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=795)

**Posting this article on LinkedIn?** The cover is [publish-your-own-key.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/publish-your-own-key.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (85 of 150 characters): Publish your own key, on your own site, where people can check that it is still there

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/publish-your-own-key.html)*
