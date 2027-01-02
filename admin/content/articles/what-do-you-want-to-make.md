---
title: What do you want to make? SGit Send, 42 versions later, and a LinkedIn post with a message inside
date: 2027-01-02
author: Dinis Cruz
author_url: /about/index.html
summary: My last update on SGit Send stopped at v0.2.44. Now it is at v0.2.86. The big change is the question on the home page. It was about sending a file, and now it asks what you want to make. You have a key of your own from the first visit, and you give it away as a picture. You see what each thing costs, and nobody has to pay. Today I posted it on LinkedIn, with a real message in the first page of the carousel. A screenshot of that post opens. This is what is new, why, and what is still missing.
version: v0.15.40
license: https://creativecommons.org/licenses/by/4.0/
tags: send, encryption, pictures, linkedin, carousel, public-keys, personas, google-drive, agents, pricing, beta, article
status: published
---

!shot smk-hero.webp | images/ | Three pages of today's carousel: a message, something to make, and who can open it. | 1600 | figure

## In short {#in-short}

- **[SGit Send](https://send.sgit.ai/) went from v0.2.44 to v0.2.86,** between 29 December and 1 January. That is 42 versions.
- **The home page asks a new question:** "What do you want to make?"
- **You have a key from the first visit,** with no account, and you give it away as a picture.
- **You can see your things:** what you sent, what is in your Google Drive, and what this browser keeps.
- **Each thing has a price, and nobody has to pay it.**
- **I put a message in a LinkedIn post,** and a screenshot of that post opens.
- **Still missing:** one thing for several people at once, and a PDF shown on the page.

## The message in my post {#linkedin}

This morning I posted four screenshots of the site on LinkedIn. They were hard to read, and they didn't explain what it is for. So we made a carousel with ten pages, one idea on each page, and I posted that one.

The first page has a real message in it. The drawing of the planet is the message, encrypted, and its key is in the drawing too. You take a screenshot, give it to [send.sgit.ai/open](https://send.sgit.ai/open/), and read it.

!shot smk-linkedin.webp | images/ | My post on LinkedIn, and what the page shows when you open a screenshot of it. | 1600 | figure

**The picture on the left is my own screenshot, and it opened as it is.** LinkedIn had made the page smaller and compressed it, and there was text and half of another page around it. Before that, we tried seven other versions of that page, such as a phone, a tablet, a small laptop and a compressed JPEG. All of them opened.

There is a limit. In my screenshot the card is about 360 pixels wide. We made a copy where it was about 175 pixels wide, and the page couldn't read that one. So if it doesn't open, make the page larger on your screen first.

You can also save the picture above and give the file to the page, and it opens. It is not a secret: whoever has the picture can read it, and I gave it to everybody.

## From sending to making {#make}

Until last week the page asked for a file. That is a good question when you have a file to send. But on a normal day you don't have one, and then there was nothing to do on the page. I wrote about it in [You don't have a file to send today](/articles/make-something-and-send-it.html).

Some hours after that article, v0.2.78 was live, with "What do you want to make?" at the top:

- **1. A card.** You write a greeting, and it becomes part of the drawing.
- **2. A letter.** You write it and send it at once. For one person only, you swap keys first, and you do that once.
- **3. A recording** of yourself or of your screen, on another page of ours.

And if you have something already, "Choose a file" and "A password" are just below, so the old use is one press away.

## Who can open it {#who}

This is the question that matters for each thing that you send. There are three answers:

- **1. Whoever has the picture.** It is quick, and good for a greeting or a photo. The chat app could open it too, and the page says so.
- **2. Two pictures, for two different chats.** One has the data and the other has its key. Neither opens alone. If you send both in one chat, you have gained nothing.
- **3. Only one person.** You use their key, and nobody else can open it. Not the chat app, and not us.

There are no passphrases to invent any more when you share a secret. That was v0.2.46. Old pictures that have one still open.

## Your key, and you give it away {#key}

!shot smk-key.webp | images/ | The key is an open padlock. A larger file goes to your own Google Drive. | 1600 | figure

Public keys have been around for decades. In my post I said that this finally looks like something that my friends could use, and a lot of that is how it looks. A block of random letters doesn't tell you what to do with it.

Here it is a picture of an open padlock, with your name on it. Whoever has it can lock things for you, and only you can open them. You can post it in a chat, because it opens nothing.

**Since v0.2.57 you have one from the first visit.** There is no account, and the page keeps the key only when you use it. I wrote about why in [You always have a persona](/articles/you-always-have-a-persona.html).

There is a price for having no account: if you delete the data of your browser, the key goes too. So the site now says what it knows about a backup before it removes everything. You can also keep your persona in your own Google Drive, and the site tells you that this file is not encrypted.

## Where your things are {#things}

When there is no account, "where are my files?" is a fair question. These pages answer it:

- **[Your files](https://send.sgit.ai/files/)** has what you sent from this browser, in one list. When you press for it, it also has what is in your Google Drive.
- **[Drive](https://send.sgit.ai/drive/)** shows what SGit Send keeps in your Google Drive, and deletes it there.
- **[What we keep for you](https://send.sgit.ai/kept/)** shows each place, how large it is, and who can read it.

A file up to 20 MB goes inside the picture. Up to 100 MB it can go in your own Google Drive, encrypted before it leaves your browser. Google stores it, and can't read it.

## Your agent, and five pounds {#agents}

!shot smk-agent.webp | images/ | What you can ask an agent today, and the honesty box. | 1600 | figure

**For agents** there is now [a page with the words to use](https://send.sgit.ai/use/with-your-agent/), [a first skill](https://send.sgit.ai/skills/), which is a draft, and a page that says [how to write your own program](https://send.sgit.ai/agents/make/) for our pictures. The request in the picture is a good example. You give your agent your public key, and ask it to make a password that only you can open. The password isn't in the chat. The company that runs the agent may still see it, and the site says that too.

You can also write to some of our own agents, and they can answer. And there is a sidebar, called Ask Send, for the browsers that we have set up for it.

**For the money** we have an honesty box. You start with £5.00, and each thing takes a little off: 5p for a file, 2p for a password, 1p for a page. Nothing stops when you get to zero. The number is kept in your browser, we don't see it, and you could change it. If it is worth something to you, pay for it. [The page about your credit](https://send.sgit.ai/use/credit/) has all the prices, and I explained the idea in [Use it all, see the count, and pay after](/articles/use-it-all-and-pay-after.html).

## Can you check it? {#check}

- **[Check this browser](https://send.sgit.ai/check/)** compares each file of the site that your browser has with the list that we published. It also says what it can't know: a changed page could say that all is well, so the real comparison is with the number on GitHub.
- **Each version is signed,** and the signature is checked before the version goes live. If it doesn't fit, the release stops. That is since v0.2.81.
- **[See what is inside a picture](https://send.sgit.ai/tools/see-inside/)** is a new tool that shows files, notes and hidden data in any picture.

## What is still missing {#missing}

In [the last update](/articles/new-in-sgit-send-and-the-gaps-for-agents.html) I had a list of gaps. This is how it looks now:

- **1. WebP: closed.** The program for agents didn't read it, and now it does.
- **2. Two dates: closed.** The picture said one last day, and the page said another. They name the same day now, and the page says that it may open a little longer.
- **3. A picture that speaks to agents: open.** The card still has no word for an agent, only for a person.
- **4. Several people at once: open.** You make one picture for each of them.
- **5. A PDF on the page: open.** You can save it, and not read it there.
- **6. Somebody from outside: open.** It's a beta, and no outside company has reviewed its security. [If you find a weakness](https://send.sgit.ai/learn/security/bounty/), tell us.

The public list of [what works and what doesn't](https://send.sgit.ai/about/reality/) has 57 things that work and 137 on trial. At the last update it was 52 and 91. So we are adding things faster than we are finishing them.

## Try it {#try}

Start with something small. Make a card for a friend, or give somebody your key and ask for one thing back. Then tell me where you stopped, and what you expected to happen. That is worth a lot to us now.

## Sources {#sources}

- [The version history of SGit Send](https://send.sgit.ai/versions/), v0.2.45 to v0.2.86, and the pages linked above, read on 2 January 2027.
- My post on LinkedIn of 2 January 2027, and my screenshot of it.
- The tries of my agents on the same day, with the live site in Chromium: seven versions of the first page, the finished PDF, and my screenshot.
- The pictures of the carousel are real pages and real pictures from SGit Send. The names, the passwords and the messages in them are made up.
