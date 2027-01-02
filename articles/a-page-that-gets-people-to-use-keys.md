# Here is my key, write me something: a page that gets people to use PKI, sgit.ai

> I want to send a link to my colleagues and say "come and try this". So this is a page for that, and it works. When you open it you have a key pair already. If the link came from me, my public key is in it, and you can write to me at once. Your message is a picture, your own key goes inside it, and so I can answer. One link out, one picture back, and we both have each other's key. You can also be two people on one screen and drag the pictures between them. For the ones who need it, there is a refresher on public and private keys, with real keys that you can try. It is a prototype for a page of SGit Send.

*Source: <https://newsroom.sgit.ai/articles/a-page-that-gets-people-to-use-keys.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Here is my key, write me something: a page that gets people to use PKI

# Here is my key, write me something: a page that gets people to use PKI

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2027-01-02 · [article v1.0.0](versions/a-page-that-gets-people-to-use-keys.md) · [newsroom v0.15.40](https://newsroom.sgit.ai/admin/versions.html) · pkipublic-keyprivate-keyusable-securitykeyssgit-sendweb-componentsonboardingprototypeencryptionsignaturesarticle

***Abstract:** I want to send a link to my colleagues and say "come and try this". So this is a page for that, and it works. When you open it you have a key pair already. If the link came from me, my public key is in it, and you can write to me at once. Your message is a picture, your own key goes inside it, and so I can answer. One link out, one picture back, and we both have each other's key. You can also be two people on one screen and drag the pictures between them. For the ones who need it, there is a refresher on public and private keys, with real keys that you can try. It is a prototype for a page of SGit Send.*

You give away the padlocks, and you keep the key. Made with Nano Banana 3.

## In short

- **We have PKI on SGit Send, and I want people to use it.** So I need a page that I can send to my colleagues.
- **[This is the page, and it works](https://newsroom.sgit.ai/demos/pki/index.html).** It is a prototype. The Send team is making its own page about PKI at the same time.
- **Your keys are ready when the page opens.** There is no "create a key" step.
- **The link can have my key in it.** You write to me, your key goes inside the message, and I can answer.
- **My own key is on the page already.** If you know me, send me a message.
- **You can be two people on one screen,** and drag the pictures between them.
- **There is a refresher,** with your own keys, for the ones who last thought about this at university.

## The message that I want to send

It goes like this:

Hey guys, come and try this out. Here is my key, write me something.

And then a link. That should be all that they need. They are a little technical, and they don't have a lot of time. Some of them may need a refresher.

[SGit Send](https://send.sgit.ai/) has all the parts already. You get a key on your first visit, a key is a picture of an open padlock, and a letter is a picture that only one person can open. I wrote about those in [today's article on the last 42 versions](what-do-you-want-to-make.md#key). But they are on different pages: the keys in one, the contacts in another, and the letter in a third. If I send you there, you have to know what you are looking for.

**So the question is what the page looks like when I only send you one link.**

## One link out, one picture back

The link has the key of one person. The picture that comes back has the key of the other.

- **1. I press "Copy a link with my key".** My public key is in the link itself.
- **2. You open it.** The page says whose key it is, and the box to write is right there. In the meantime it made two keys for you.
- **3. You write, and you get a picture.** It is locked with my public key. You send it to me in any chat.
- **4. I drop it on my page, and it opens.** Your key was inside, with your signature. So now I can write to you.

We never did a key exchange as a step. **The first message is the key exchange.** That comes from how a letter of SGit Send works: it always carries the whole key card of who wrote it.

The key in the link is after the `#`, and [a browser doesn't send that part to the server](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment). It's a public key, so it wouldn't be a secret anyway. But nobody needs to know whose links you open.

## Be the two people

What if nobody is around? Then you press one button, and there is a second person beside you, with their own keys.

Two people on one screen, each with their own keys. You drag the pictures across.

You drag your padlock to the other side. You write from there, and you drag the letter back. It opens on your side. If you drop it on the side that wrote it, it doesn't open there, and that is the point.

There is also a button that puts the second person in a new window. Or use two browsers, side by side.

**I think that this is where it makes sense for people.** You don't read that only the private key opens it. You try the wrong side, and it says no.

This needs web components. The key, the box to write, the place to open and the list of people are four small elements, and each one has a person: `<pki-desk person="me">`. So a second person is one more line of HTML. The same elements can go on a contact page, or on a site of yours.

## Make the key as soon as they arrive

I think that we should create the public key as soon as somebody opens the page. Making a key is a question that people can't answer when they arrive, because they don't know yet what it is for.

But a key is something that stays in your browser, and you should know about it. So there are two moments:

- **When you open the page,** the keys are made in its memory. Nothing is stored.
- **When you press "Keep my keys in this browser",** they are stored there. Until then the page says what happens if you close it.

SGit Send is close to that today: the key is in the memory of the page, and the browser keeps it at the first press that needs it. It also has a small banner at the bottom, which says what each thing costs and that the list is kept in this browser. **That banner is a good place for the key too:** one sentence on what we keep locally, one OK, and then the private key goes there.

## A page with people to write to

A public key can be given to everybody. So why not put mine on the page? If you know me, send me a message.

So here it is. I made it on SGit Send today, and the picture is the key:

My public key. Save it, and drop it on the page or on SGit Send.

It is on the page too. **If you open it without a link from somebody else, you can write to me.** You send me the picture in the chat where we talk already, I open it on SGit Send, and I can answer you from there.

The page reads a list, a small file with one key card for each person, and they are in your contacts when you arrive. Mine is the first one. After that it can have other people who say yes: a small address book of people who want to be written to, so that you have somebody to try it with.

A key on a page only says that whoever controls the page put it there. That is the same as [a key on your own site](publish-your-own-key.md), and the next step is the same too: you compare once.

## Two keys, in one minute

This part of the page is for the ones who need to remember how it works.

The refresher: four pictures, and then your own keys to try it with.

- **Two keys are made together.** One is public, the open padlock. The other one is private, and it stays with you.
- **You give the padlock away.** Whoever has it can lock something for you. It can't open anything.
- **Only your private key opens it.** The person who wrote it can't open it again, and neither can the chat.
- **It also works the other way.** Your private key signs, and everybody who has your public key can check that it was you.

Then you try it. You lock a text and see what it looks like. You open it with your key, and then you try with another one. You sign it, change one letter, and check again. The signature doesn't fit any more.

**What I like about these keys is what you don't have to do.** Nobody has to send a password first, on another channel. The chat in the middle doesn't have to be trusted with the content. And you can tell who wrote it.

## What it doesn't do

- **It doesn't say who somebody is.** The name on a key is what they call themselves. Both pages show the same number of 40 digits when nobody changed a key on the way, so you read it to each other once, on a call.
- **It doesn't hide that you talk.** The chat sees that you sent a picture, and when.
- **The prototype has no backup of the private key.** If you clear the browser, the letters that were written to you stay closed. SGit Send has a backup.
- **The keys live on this site, and not on SGit Send.** A letter for a key of SGit Send opens there, and mine is one of those. Use it for something small, and not for a real secret.

## What goes to SGit Send

The Send team is making its own page already, in [issue 1490](https://github.com/SovereignWebsite/Issues__Send/issues/1490). It is for somebody who has never heard of PKI, and it ends with that person having used a key. You lock something for a made-up friend, and you see that only the friend can open it. It also explains keys that you can throw away, which mine doesn't.

Mine is for the day when you want to send a link with your own key to people that you know. **So these are things to add to their page, and not another page:**

- **The four elements,** in this order when somebody invited you: who it was, write, your key, open.
- **A link with a key in it,** that opens the page with the box to write in front.
- **The whole side of a person takes the picture,** and not only the box. In our first version the box was below the screen, and nobody could have dragged anything there.
- **A second person, with one button,** for whoever is alone.
- **The refresher, with real keys,** and below it the details for the technical reader.
- **A list of people who want to be written to,** which starts with my key.
- **The sentence about the private key** in the banner that we have already.

The elements use the modules of SGit Send as they are: the same key card, the same letter, the same drawing. We made a key on the prototype and gave its picture to SGit Send, and it said "Somebody sent you their key".

## What we tried

We ran it in Chromium, on a screen of 1,280 pixels and one the size of a phone. Two separate browsers swapped a link and two letters, and both showed the same number to compare. Two people on one page swapped a key and a letter by dragging. A letter for somebody else didn't open. We also made a key on SGit Send, wrote to it from the page, and the letter opened on SGit Send, with the signature checked.

We did not try it on a real phone, in Safari or Firefox, or by dragging from one window to another. That last one is the next thing to try. If it doesn't work on yours, save the picture and choose it, and let me know which browser you have.

**So, come and try it:** [newsroom.sgit.ai/demos/pki](https://newsroom.sgit.ai/demos/pki/index.html).

## Sources

- My voice memo of 2 January 2027.
- The prototype, with its code: [the page](https://newsroom.sgit.ai/demos/pki/index.html), [the components](https://newsroom.sgit.ai/demos/pki/app.js) and [the keys](https://newsroom.sgit.ai/demos/pki/person.js). The code is under Apache 2.0, and the text and pictures are under CC BY 4.0.
- SGit Send v0.2.86: [Keys](https://send.sgit.ai/keys/), [Contacts](https://send.sgit.ai/contacts/) and [Versions](https://send.sgit.ai/versions/). The prototype uses its modules for cards, letters and drawings.
- MDN, [URI fragment](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment), and [SubtleCrypto](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto), which does the work in the browser.
- Before this: [What do you want to make?](what-do-you-want-to-make.md), [You always have a persona](you-always-have-a-persona.md), [Publish your own key](publish-your-own-key.md) and [Here are my keys](here-are-my-keys.md).

## Threads

Site & engineeringVaults & method[This article as a graph →](graphs.md#a-page-that-gets-people-to-use-keys)

### Builds on

- [What do you want to make? SGit Send, 42 versions later, and a LinkedIn post with a message inside](what-do-you-want-to-make.md) 42 versions of SGit Send: make something and send it, a key you give away, and a LinkedIn post with a message that opens
- [Publish your own key: a page on your own site where people find your public key, and check later that it is still there](publish-your-own-key.md) Your public key, at your own address. People read it there, compare it once, and see later if it changed
- [You always have a persona: a website where nobody is anonymous and nobody has signed up](you-always-have-a-persona.md) No visitor, no sign-up. You open the page and you are somebody: a name, a pair of keys, and a place for what you make
- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.

### Continued by

- [Connect once: how to make PKI usable, and what to call it](connect-once.md) One exchange, and then you can send each other anything. What to call it, and how companies can say who works there

[All articles](index.md) · [All graphs](graphs.md)

Article No. 807 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=807)

**Posting this article on LinkedIn?** The cover is [a-page-that-gets-people-to-use-keys.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-page-that-gets-people-to-use-keys.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (70 of 150 characters): Here is my key, write me something: a page that gets people to use PKI

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-page-that-gets-people-to-use-keys.html)*
