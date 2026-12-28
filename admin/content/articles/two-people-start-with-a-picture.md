---
title: "Two people start with a picture: how to share files with no server of ours, and keep the security out of sight"
date: 2026-12-28
author: Dinis Cruz
author_url: /about/index.html
summary: Ana drops a photo on a page, gets a picture, and sends it in the chat that she already uses. Rui drops the picture on the page, sees the photo, and answers with a file. From there they can go on for years, with large files, signatures and receipts, and nobody had to learn what a key is. This is the design for how two people will talk to each other in SGit Send. Each one has an outbox in their own Google Drive, writes only there, and reads the other one. Pictures, cards and letters work today, and the outboxes are what we want to try next. It starts by giving something to the other person, and the security arrives when it is needed.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: send, encryption, identity, sharing, google-drive, onboarding, usability, receipts, use-case, article
status: published
---

!shot pp-windows.webp | images/ | Each one keeps their own shelf, and what travels between them is sealed. Made with Nano Banana Pro. | figure

## In short {#in-short}

- **The first message gives something.** It is a photo or a file, and not a request to set up security.
- **The key travels with it,** inside the picture. The answer brings the other key back.
- **After that, each person has an outbox** in their own Google Drive. I write only in mine, and I read yours.
- **The list of what I opened is your receipt.**
- **Nobody has to know the words** key, outbox or signature.
- **Pictures, cards and letters work today.** The outboxes are a design, and we start by trying it.

## Security asks first, and that is the problem {#problem}

Try to send somebody an encrypted file. The first thing that happens is that you ask them for something. Make an account. Install this. Send me your key. They wanted a photo, and they got homework.

So they say "just e-mail it to me", and that is what you do.

I want to turn this around. **The first thing that you send is the thing that they want.** Everything that the security needs goes along with it, and they find out later, or never.

## The story {#story}

!shot pp-story.webp | images/ | On the left what they see, on the right what happens underneath. Ana and Rui are made up. | 1600 | figure

Ana drops a photo on SGit Send and gets a picture, which she sends in the chat that they use. Rui drops that picture on SGit Send, and he sees the photo. There is no account, and no question.

He wants to answer. He drops a file, and the page asks him one thing: keep this conversation going? He says yes, and sends his picture back. When Ana opens it, she says yes too, and sends one last picture.

**That is the whole setup.** From then on she drops a file on his name.

Look at the right side. In those minutes, two people made keys, swapped them, got a place to put files, and told each other where it is. Until now, we asked people to do all of that by hand.

If Ana has done this before with somebody else, the last picture is not needed. Her address can go with the first one.

## The picture says what is inside {#signs}

We have been making pictures that carry encrypted data for some days now, and I wrote about [the cards](/articles/the-cloud-is-the-message.html). The one for letters has a detail that I really like. You can see what is in it.

!shot pp-signs.webp | images/ | SGit Send draws the stamp and the seal today. The fourth sign, for the key page, is a proposal. | 1600 | figure

- **The stamp is the public key** of the person who wrote it. The same key always has the same pattern.
- **The red seal is the signature.** If there is no seal, it was not signed.
- **The envelope is the message,** in thousands of small coloured marks.

Now we want to add one more sign, for the [key page](/articles/here-are-my-keys.html). That is the file where Ana says which keys are hers and what they are for. The sign says if there is one, if everybody can read it or one person can, and it shows the name of the file and the start of its id.

What is printed is a help, and not a proof. Anybody can draw a stamp. The page that opens the picture checks what is inside it. How these pictures could look, with other colours, other drawings and the brand of a company, is in [an article of its own](/articles/what-could-an-encrypted-picture-look-like.html).

## I write in mine, and I read yours {#outboxes}

How do two people exchange files with no server of ours between them? The usual answer is a shared folder, and there somebody has to give somebody else the right to write in their place.

!shot pp-outboxes.webp | images/ | Two outboxes. Each person writes in one place, which is their own. | 1600 | figure

**Here, nobody writes in somebody else's Drive.** Ana has an outbox for Rui, and Rui has one for Ana. Each of them puts things in their own, encrypted for the other person and signed. Each of them reads the other one.

I like what comes out of this:

- **The files are yours.** What you sent is in your Drive, and you can delete it.
- **You need no permission.** Rui doesn't have to let Ana in.
- **We are not in the middle.** We don't have the files, and we don't have the keys. Google has the files, and it can't read them.
- **It can move.** An outbox is a list and some files. Tomorrow it can be in a vault, or on your own server.

## The receipt comes for free {#receipt}

In his outbox, Rui also keeps a list of what he has opened. His page reads file number seven, and it writes: number seven was opened with my key. It is signed.

Ana's page reads that list, and now she knows that it arrived. Then it asks her a good question: do you still need this file, or can we take it out?

It says "opened with my key", and it doesn't say "read". Nobody can know if somebody read a file. And Rui can switch it off.

## As much security as you need {#security}

When Rui gets a photo, the page only looks if it is the same key as last time. When he gets a new bank account to pay, it looks at Ana's key page first, and it says what it found. When they sign an agreement, it asks for a second place.

It is the same two people and the same files. What changed is what they are doing. I wrote about that part in [Here are my keys](/articles/here-are-my-keys.html).

And when Ana loses her laptop, she presses "stop using this key". Rui's page sees it before the next file goes to her, and tells him.

## If one of them says no {#no}

Then nothing breaks. Rui doesn't have a Google account, or he doesn't want this. They go on with pictures, as today. **The outbox is a faster way, and it is not a condition.**

I think this is important for anything that we want people to adopt. Each step has to be useful by itself, and you can stop at any of them.

## Try the part that exists {#now}

You can do the beginning of this today, for free and with no account:

- **1. Send somebody a photo,** with [SGit Send](https://send.sgit.ai/), as a picture. Use one that you don't mind sharing, because whoever has that picture can open it. In the chat, attach it as a file: when a chat makes a photo smaller, what is inside is lost.
- **2. Swap cards.** [Write to each other](https://send.sgit.ai/use-cases/write-to-each-other/) starts with your card. Send it, and get theirs back.
- **3. Write a letter.** Only the browser where their card was made opens it.
- **4. Compare the number, once, on a call.** That is when you know that there is nobody in between.

You can also do it alone, with two tabs and [two identities](/articles/one-person-many-identities.html#tabs). You see both sides at once.

## What we try first {#first}

Before we build the outboxes, there are things about Google Drive that we have to measure. How long does it take until somebody else sees a change? Can somebody with the link get an older version? What happens in a company that doesn't allow public files? How often may a page look?

There is one hard point already. When Rui comes back tomorrow, his page can read Ana's outbox at once. To write the receipt, it needs him to sign in to Google again. So a receipt can come late, and Ana's page has to say that no receipt doesn't mean "not opened".

## What this does not claim {#limits}

- **The outboxes, the key pages and the receipts are not built.** The story is a design from 28 December 2026.
- **The first picture opens for whoever has it.** Ana doesn't have Rui's key at that moment. After his answer, everything is encrypted for one person.
- **Some chats squeeze pictures.** Cards and letters are made to survive that. A picture with a whole photo inside is not, so the start of this story still needs work.
- **A swap in a chat doesn't prove who is there.** Comparing the number does, and the page has to offer it at a good moment.
- **Google sees something:** that files exist, how large they are, and when they change.
- **It is for two people.** Groups are another problem.
- **SGit Send is in beta.**

## Sources {#sources}

- My messages of 28 December 2026, and the design that came out of them on the same day.
- SGit Send at v0.2.34: [Write to each other](https://send.sgit.ai/use-cases/write-to-each-other/), [what a letter is and what it proves](https://send.sgit.ai/learn/what-a-letter-proves/), and its [public code](https://github.com/SGit-AI/SGit-AI__Website__Send), with the drawing of the stamp and the seal.
- The public issues [574](https://github.com/SovereignWebsite/Issues__Send/issues/574), on letters, and [605](https://github.com/SovereignWebsite/Issues__Send/issues/605), on identities.
- Google, [notifications for changes in Drive](https://developers.google.com/workspace/drive/api/guides/push), which need a web server. That is why the page looks when it is open.
- The first illustration was made with an image model.
