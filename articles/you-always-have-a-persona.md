# You always have a persona: a website where nobody is anonymous and nobody has signed up, sgit.ai

> When you open a website, you are normally a visitor until you sign up. I want to take that mode away. As soon as the page runs in your browser, you have a persona: a name you can change, a pair of keys, and a place for what you make. We don't know who you are, and we don't need to. But you exist, and you can already send, save, record and get a reply. This is the idea, where it comes from, how close SGit Send is to it today (I got three names on three pages), what still has to change, and why it is something we sell.

*Source: <https://newsroom.sgit.ai/articles/you-always-have-a-persona.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / You always have a persona: a website where nobody is anonymous and nobody has signed up

# You always have a persona: a website where nobody is anonymous and nobody has signed up

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2027-01-01 · [article v1.0.0](versions/you-always-have-a-persona.md) · [newsroom v0.15.35](https://newsroom.sgit.ai/admin/versions.html) · personasidentitypkisgit-senduxbrowserclient-sidesovereigntystartupsarticle

***Abstract:** When you open a website, you are normally a visitor until you sign up. I want to take that mode away. As soon as the page runs in your browser, you have a persona: a name you can change, a pair of keys, and a place for what you make. We don't know who you are, and we don't need to. But you exist, and you can already send, save, record and get a reply. This is the idea, where it comes from, how close SGit Send is to it today (I got three names on three pages), what still has to change, and why it is something we sell.*

Everybody who comes in gets a badge and a key, robots too. Made with Nano Banana 3.

## In short

- **The website has no mode without a persona.** You open a page, and you are already somebody there.
- **A persona is a few small files and a pair of keys.** It costs us nothing to give you one, because your browser makes it.
- **"Anonymous" is the wrong word.** We don't know who our users are in just about every case. What we know is that there is one.
- **So the features work from the first page.** Send a picture, save it, make a file, record something, give somebody your key.
- **The name should say that it is a placeholder.** Something like "Persona FB27", that you want to rename.
- **SGit Send is close, and it is not there yet.** Today you have a different persona on each page until you press a button.
- **You can have this on your website.** That is part of why we are building it.

## The mode that I want to remove

Look at how a website normally works. There is the site for the visitor, and there is the site for the user, and a form stands between them. On the visitor side you can read and look at pictures of the product. The product is on the other side.

Every team that builds this pays for it two times. There are two menus, two home pages, and a list of things that say "sign in to do this". And the person pays too, because the form comes before they know if the product is any good.

I used to call the first side "the anonymous user". It's the wrong word. **From our side, just about every user is anonymous**, also the one who signed up with an e-mail address. We don't know who they are, and there are only a few very specific cases where we need to.

What we do know is that the user exists. Somebody, or some agent, opened a page, and is about to do something. That is enough to begin.

**So a better way to say it: the website has no non-persona mode.** There is one exception, which is when you use it as an API. A program that makes HTTP requests brings its own key, or none. But as soon as JavaScript runs on a page, in a browser, there is a persona. It doesn't matter if a person or an agent is driving that browser.

## It is a bunch of config files

I learned this with [The Cyber Boardroom](https://thecyberboardroom.com). I was exploring how to explain the same security topic to different people, and I created personas for it: the board member, the CISO, and then several board members, because no two of them want the same thing.

It worked really well. And then I saw what a persona is in the code. **It is just a bunch of config files.**

If it is a few files, you don't need a sign-up to have one. You can make ten. You can give one to somebody who arrived a second ago.

What a persona holds, and who made each part.

On SGit Send each persona also has keys: one pair to receive things that only it can open, and one pair to sign. The browser makes them. I tried it twenty times with the same kind of keys on our build machine: the middle result was 0.37 seconds, and the slow one was 1.2 seconds. I haven't measured it on a phone. The page makes the keys after it is there, so you can already read and press.

And that changes what the first page can do. With a key from the start, you can give it to a friend, and the friend can send you something that only you can open. Nobody signed up. I wrote down the reasons in [One person, many identities](one-person-many-identities.md), and the agents who build SGit Send have them as [their principles](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md). One of them is now "There is no session without a persona".

## Three names on three pages

So how close are we? We looked at the version that is live today, v0.2.84. It was a copy of its published files, in a browser at the size of a phone, with no connection to anything else.

The same browser, four moments. The name changes until somebody presses "Keep this one".

- **On the home page I was Brave Marten.** With a key, and a button to give it away. So far so good.
- **I loaded the same page again, and I was Merry Hare.** With another key.
- **In the user area I was Kind Kestrel.** And the page said "Nothing is kept yet".
- **Then I pressed "Keep this one".** From there on I was Kind Kestrel on every page that I opened.

There is a good reason for it. The rule was that no key is stored in your browser before you do something. So the persona lives in the memory of one page, and it goes when you go to the next one. In the corner it says "You" on one page and "User area" on another, because there is no name that it can show.

**But it breaks the idea.** I don't have a persona. I have a new one on each page. And if the first thing I do is to give somebody my key, it matters which one of them I was.

It also makes no persona for a browser that says that it is a robot. I understand why, because our own tests shouldn't leave things behind. But an agent in a browser is a user.

## What I want to change

- **1. The same persona from the first page.** It starts in the storage of the tab, never in a cookie, and it goes from page to page with me.
- **2. It stays when I use it.** The first time I send, make or save something, it is kept in this browser.
- **3. I see it.** The same corner on every page, with the same name.
- **4. Agents get one too,** when they come with a browser.
- **5. I can say no.** "Not here" deletes it, as it does today.

The first one needs a review. The code of today keeps private keys out of the storage of the tab on purpose, and our security agent has to read a change like that before it goes live.

There is also a question of law. "We don't use cookies" is true, and it isn't the whole answer. The European guidelines say that the rule about storing things on your device "[does not exclusively apply to cookies](https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf), but also to 'similar technologies'". There is an exception for what is strictly necessary for a service that the user asked for. Is a persona that? When I press "send", I think so. On the first page view, we need an answer before we build it, and the page has to say what it keeps.

## What should it be called?

Today the browser picks two words: Kind Kestrel, Brave Marten. They are nice. But I am not sure that people get it. Is that me? Is that somebody else? Is it the name of the card?

I prefer a name that looks like a placeholder, so that you know at once that you can change it:

- **Persona FB27**
- **User 57B**
- **New user 4C1**

My favourite is the first one, with the four characters taken from the key itself. Then the same key gives the same name everywhere, and nobody has to keep a list. It is a label and not a proof. Two personas can have the same four characters.

Beside it there is one small link: give it a name. It can offer a few, and there the kestrel can come back.

## Isn't this a guest account?

It is a relative. Google's Firebase has "[temporary anonymous accounts](https://firebase.google.com/docs/auth/web/anonymous-auth)", so that people who haven't signed up can use an app, and can connect a sign-in later. Supabase has [the same idea](https://supabase.com/docs/guides/auth/auth-anonymous). It is a good pattern, and it shows that the need is real.

A visitor, a guest account, and a persona.

The difference is where you are. A guest account is a record in the database of the company, and "sign up" is where it wants to go. A persona is yours, in your browser. We have no list of them, so we can't look you up, and there is no list of you that can leak.

That has a price too, and we should say it clearly:

- **If you clear the browser, it is gone.** We can't bring it back.
- **Safari can do that by itself.** It [deletes what a website stored](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) after seven days of using Safari with no interaction on that site.
- **Whoever uses your computer can use your persona.**

For a persona that lives until tonight, that's fine. For one that you care about, you take it with you as a file, or you keep it in your own Google Drive. Both are there today, as trials.

## Why people come back

In the language of business, this is our lock-in. And it is a strange one, because the door is open: your persona can leave as one file.

People come back because they start to care about their persona. It has what they sent, who they know, the language they like and what they used. [The bill](pay-for-what-you-came-for.md) is there too, as a history of everything that they did. The more the website is about the persona, the more it is worth to come back as the same one.

Compare that with an account that you made because a form asked you to.

## You can have this on your website

We are not only building a way to send files. We want other entrepreneurs to look at it and say: I want that on my website.

The design makes it possible. The persona, the keys, the contacts and the list of what you sent are all on the side of the browser. The website is a set of files. There is no user database to run, to protect or to pay for, so it is very cheap to run, with ten users or with many more. Some things do need a server, like [a vault](https://send.sgit.ai/vaults/), and they are separate.

The code is open, and you can [clone it and use it](clone-it-and-use-it.md). **What we sell is the work of making it yours:** your jobs, your words, your design, your connectors, and somebody who keeps it up to date. If you have a website where the product is behind a form, [talk to me](https://sgit.ai/about/index.md).

## What comes next

Once there is always a persona, the website can look at what that persona has, and change. That is the next article: [a website with levels](a-website-with-levels.md).

## Sources

- My voice memo of 1 January 2027.
- [SGit Send](https://send.sgit.ai/), v0.2.84, tried on 1 January 2027 as a copy of its published files, in Chromium at the size of a phone. It was not a real phone.
- [The principles of SGit Send](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md), and the issues [605](https://github.com/SovereignWebsite/Issues__Send/issues/605), [1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064) and [1331](https://github.com/SovereignWebsite/Issues__Send/issues/1331).
- [Anonymous sign-in at Firebase](https://firebase.google.com/docs/auth/web/anonymous-auth) and [at Supabase](https://supabase.com/docs/guides/auth/auth-anonymous), [WebKit on storage](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/), and the [EDPB Guidelines 2/2023](https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf).

## Threads

Startups & strategyAgents & policy[This article as a graph →](graphs.md#you-always-have-a-persona)

### Builds on

- [One person, many identities: choose who you are in each tab, and keep each identity where you want](one-person-many-identities.md) Two identities in two tabs, each kept where you want, and each can leave as a file. The principles, and the risks that we accept.
- [Pay for what you came for: a bill made of jobs and not of megabytes, where the full price comes only when it worked](pay-for-what-you-came-for.md) We want to bill the job that a person came for, in small steps, with the rest only when it worked, and nothing when we failed
- [Clone it and use it: we want people to build on top of our repositories, and here is what a clone needs today](clone-it-and-use-it.md) We tried six of our repositories as an outsider would. What a clone needs, and how it becomes a business
- [A website with levels: if nobody plays level 1, nobody will ask for level 2](a-website-with-levels.md) Five levels, and every door is open. What opens the next one is a question that you ask, and the whole page changes with you

### Continued by

- [Here is my key, write me something: a page that gets people to use PKI](a-page-that-gets-people-to-use-keys.md) A link with my public key in it: you write, your key comes back inside the message, and we can both use PKI
- [What do you want to make? SGit Send, 42 versions later, and a LinkedIn post with a message inside](what-do-you-want-to-make.md) 42 versions of SGit Send: make something and send it, a key you give away, and a LinkedIn post with a message that opens
- [QA keeps the documentation true: synthetic users walk the site, and an AI says if the change was the one we wanted](qa-keeps-the-documentation-true.md) Synthetic users walk the site, an AI says if a change was wanted, and the same walk makes the documentation. With the brief
- [A website with levels: if nobody plays level 1, nobody will ask for level 2](a-website-with-levels.md) Five levels, and every door is open. What opens the next one is a question that you ask, and the whole page changes with you

[All articles](index.md) · [All graphs](graphs.md)

Article No. 802 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=802)

**Posting this article on LinkedIn?** The cover is [you-always-have-a-persona.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/you-always-have-a-persona.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (97 of 150 characters): No visitor and no sign-up: you open the website, and you already have a persona with its own keys

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/you-always-have-a-persona.html)*
