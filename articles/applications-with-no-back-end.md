# Applications with no back end: three places to keep things, two ways to sign in, and nobody else who can read them, sgit.ai

> While we built SGit Send, we ended up with the parts of a new type of application. It has a login, an identity, files and secrets, and it has no back end of ours. There are three places to keep things: the browser, the person's own Google Drive, and an encrypted vault. There are two kinds of account: one that lives in this browser and can end tonight, and one that follows you to every device. The first one is also a very good way to give an AI agent a short-lived identity. This is the design, what works today and what does not, and where I think that it goes after SGit Send.

*Source: <https://newsroom.sgit.ai/articles/applications-with-no-back-end.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Applications with no back end: three places to keep things, two ways to sign in, and nobody else who can read them

# Applications with no back end: three places to keep things, two ways to sign in, and nobody else who can read them

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-26 · [article v1.3.0, 6 versions](versions/applications-with-no-back-end.md) · [newsroom v0.15.3](https://newsroom.sgit.ai/admin/versions.html) · architectureno-back-endsendidentitypublic-keyspasskeysgoogle-drivevaultslocal-storageagentscliarticle

***Abstract:** While we built SGit Send, we ended up with the parts of a new type of application. It has a login, an identity, files and secrets, and it has no back end of ours. There are three places to keep things: the browser, the person's own Google Drive, and an encrypted vault. There are two kinds of account: one that lives in this browser and can end tonight, and one that follows you to every device. The first one is also a very good way to give an AI agent a short-lived identity. This is the design, what works today and what does not, and where I think that it goes after SGit Send.*

A house that stands on nobody's land, and three places for its boxes. Made with Nano Banana Pro.

## In short

- **We are making applications with a login and no back end.** SGit Send is the first one.
- **Three places to keep things:** this browser, your own Google Drive, and a vault. You can use more than one.
- **Your browser encrypts first,** so what is private can't be read in any of the three.
- **Two kinds of account:** one only in this browser, for a short time, and one with Google, that follows you.
- **The short one is also for agents.** An identity for one job, with an end.
- **It gives people their own files back,** and it shows them what is kept, and where.
- **This is the design.** The parts exist. The login page and the file area are being built now.

## The question that we never answered

SGit Send was always good at one thing: you send, somebody opens. And then what?

People sent something, closed the page, and there was nothing to come back to. No list, no files, no place that was theirs. To give them that, everybody builds the same thing: a server, a database, a table with users, a page for a forgotten password. And from that day you hold everybody's data, and you have to protect it.

I don't want to hold it. And this week I saw that we already have the parts to do it in another way.

## Three places to keep things

Three places with different strengths, and encryption before any of them.

- **The browser.** Every browser can keep things for a site. It is there at once, and it asks for nothing. It is also only on this device, and Safari [removes it after seven days](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) of use without a visit to the site.
- **The person's own Google Drive.** Files that they can see, and also something that few people know: [a hidden folder](https://developers.google.com/workspace/drive/api/guides/appdata) that belongs to one application. Google says that it "is only accessible by your app".
- **A vault.** Our encrypted folder, with every version kept, that you can share by giving somebody its key.

Each one is good at something different, so the application should not have to choose. The plan has [one small module](https://github.com/SovereignWebsite/Issues__Send/issues/508) with the same five calls for the three of them: list, read, write, remove, and "what can you do?".

## Where does the private key go?

This was the hard question, and it is why PKI never reached normal people. If you have a private key, where do you keep it? On this laptop, and then you lose the laptop. On our server, and then we have it.

**The hidden folder is a good answer.** Your key goes there, encrypted, and it is on each device where you sign in. Google keeps something that it can't read. We don't have it at all.

What opens it is a passkey: your face, your finger, or the lock of your phone. And because one way in is not enough, there are others for the same file: six words, or a recovery code on paper. The plan says that nobody should be able to remove the last one.

## Two ways to sign in

An account only in this browser, and an account that follows you.

**Only in this browser.** One press, and you have an account: a key and a list, made here. No password and no e-mail address. It can end when you close the tab, or after a day. It is good for somebody else's computer, for a try, and for one task.

**With Google.** The same account, encrypted, in your own Drive. Now your phone has it too.

You can start with the first one, and later press "keep this". Nothing is lost on the way. And in both cases there is one thing that we don't have: a list of users. We couldn't tell you who has an account, and that is good.

## The short one is for agents

I think that this is a very powerful part, and we have not talked about it enough.

When an agent does a job for you, which identity does it use? Too often it is yours, with everything that you can do. An account that lives in one place, for one job, and then ends is what an agent should have.

- **You make it, you see it in your list, and you end it.**
- **It never holds your own key.**
- **It works outside a browser,** because it is a small file with a key, a name and an end date.

And for that we need a command line. There are two ways to do it, and I want to try both. One is a small program. The other is only instructions: a page that says the format, the steps and the answers to check against, and the agent writes the code by itself. We did that for [the REST API of SGit Send](https://send.sgit.ai/use/rest-api/), and I would like to see how far it goes.

One thing that an end date can't do: what was encrypted for that key before can still be opened by whoever has a copy of the key.

## Your own area

Now put those together, and SGit Send stops being a page that you use once.

A mock-up: your files, where each one is, and what is kept in each place.

You sign in, and you have your files, your secrets, what you sent and what you got. **Where each one is kept is only a column.** It can be in your browser, in your Drive, in a vault, or in more than one.

It becomes a file manager in the browser, and it takes away some of the black magic. Google shows you how large that hidden folder is, and not what is in it. We will show you what is there, for each place, with a button to take it out.

## After SGit Send

These parts have nothing to do with sending files. A login, an identity, a place to keep things, and then something to do with them. That is a kit for applications.

- **Videos.** We have a recorder that runs in the browser. You record, and today you save the file somewhere. With this you have all your videos in one place, and you send one from there.
- **A CRM.** This is where we go next. The people that you know are your data, so they should be in your place, and not in ours.
- **Yours.** All of SGit Send is open source. If you build something for people, you could start from here, and never have a database to lose.

We wrote before about [a studio](inside-the-no-server-studio.md) and [a startup](the-no-server-startup.md) with no server. What is new is the person: now they can come back.

## What it cannot do

- **Nobody can bring back a lost key.** We can't reset it, because we never had it. That is why there has to be more than one way in.
- **Two devices can write at the same moment.** A database solves that for you, and here we have to do it with care.
- **The page itself has to be honest.** The code comes from our site each time, so you trust that code. It is public, and the part that encrypts has a fixed version and a hash.
- **You depend on Google for one of the places.** It deletes the hidden folder [when somebody removes the application](https://developers.google.com/workspace/drive/api/guides/appdata). So a copy has to be somewhere else.
- **We can't count users.** We can count devices, a little, and that is all.
- **Some things need a server.** Work while nobody is there, or many people in one document, are not for this.

## What works today

- **Live:** your key, your contacts, the list of what you sent, and vaults, each on its own page and in one browser. Some of these are on trial, and so is sending through your own Drive.
- **Being built:** the encrypted file with several ways to open it. The team says that a first version is made.
- **Next:** the login page and the module for the three places.
- **Not known yet:** how the hidden folder behaves with many files, and how long a sign-in lasts. [Somebody has that question](https://github.com/SovereignWebsite/Issues__Send/issues/511).

You can follow all of it [on the public list](https://github.com/SovereignWebsite/Issues__Send/issues/485). And if you build applications, tell me what you would make with this.

## Sources

- My message to the SGit Send team of 26 December 2026, and the issues that came from it: [485](https://github.com/SovereignWebsite/Issues__Send/issues/485), [486](https://github.com/SovereignWebsite/Issues__Send/issues/486), and [507](https://github.com/SovereignWebsite/Issues__Send/issues/507) to 514.
- Google, [Store application-specific data](https://developers.google.com/workspace/drive/api/guides/appdata), and WebKit, [on the seven days](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/), read on 26 December 2026.
- [What works on SGit Send](https://send.sgit.ai/about/reality/), at v0.2.5.
- The mock-up shows made-up people and files.
- The first illustration was made with an image model.

## Threads

Site & engineeringVaults & method[This article as a graph →](graphs.md#applications-with-no-back-end)

### Builds on

- [Inside the no-server studio: an infographic studio built to the no-server blueprint, what is real, what is simulated, and the business plan in its vault](inside-the-no-server-studio.md) An infographic studio built to the no-server blueprint, mostly simulated, in a vault: what is real, the business plan, and a bug found live.
- [The no-server startup: a blueprint for products that run entirely in the browser, with no server and no database of yours, the user's own AI key, and a team of agents to build them](the-no-server-startup.md) A blueprint for products with no server and no database of yours: static files, the user's own AI key and storage, and agents to build them.

### Continued by

- [One person, many identities: choose who you are in each tab, and keep each identity where you want](one-person-many-identities.md) Two identities in two tabs, each kept where you want, and each can leave as a file. The principles, and the risks that we accept.
- [Send has its first release: put a file, a folder or a password in a picture, and send it in any chat](send-0-2-the-first-release.md) The first release of SGit Send: a file, a folder or a password goes in a picture. What it does, one real try, and what is missing.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 748 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=748)

**Posting this article on LinkedIn?** The cover is [applications-with-no-back-end.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/applications-with-no-back-end.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (114 of 150 characters): Applications with no back end: three places to keep things, two ways to sign in, and nobody else who can read them

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/applications-with-no-back-end.html)*
