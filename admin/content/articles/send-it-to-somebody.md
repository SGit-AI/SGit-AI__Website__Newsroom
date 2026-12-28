---
title: "Send it to somebody: which design of send.sgit.ai I would choose, why it does not connect yet, and a working prototype with the other person in it"
date: 2026-12-24
author: Dinis Cruz
author_url: /about/index.html
summary: We want to compete on usability with send.sgit.ai, and I still feel that the message does not connect. We have ten designs of the home page, and a version being built today that puts the drop box on the first screen, which is right. What I miss in all of them is the other person. Sending is between two people, and every page shows one of them. So here is my choice, and a working prototype with two people and their own chat between them. You drop a file, it is encrypted in your browser, the other person opens it with one press, and the main button they see is "Send one back". The keys travel with the files, so after one answer you are connected, and nobody had to learn what a key is.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: send, usability, design, prototype, encryption, file-sharing, public-keys, google-drive, user-experience, article
status: published
---

!shot sts-houses.webp | images/ | Two people, and something on its way between them. Made with Nano Banana 3. | figure

## In short {#in-short}

- **We compete on usability.** The encryption matters, and it has to be there without asking for attention.
- **It does not connect yet.** Ten designs of the home page, and in none of them can you drop a file to send.
- **The version being built today fixes that.** I would keep it, with the night sky.
- **What is missing is the other person.** Every page shows one side of something that two people do.
- **So I would show both.** [Try the prototype](https://newsroom.sgit.ai/demos/send-to-somebody/index.html): drop a file, be the person who gets it, and send one back.
- **Keys travel with the files.** After one answer the two of you are connected, and nobody made a key on purpose.
- **Ask "Who can open it?",** and leave "Where is it kept?" for later.

## It does not connect yet {#problem}

[SGit Send](https://send.sgit.ai/) can do a lot now. A password goes inside a picture. A file goes out as a link, or for one person only. And sending through your own Google Drive, with no server of ours, is built and waits for the next release.

I still feel that the message is not getting through. I looked at the live home page the way that somebody new would, on a phone:

- **It has a title and two buttons, and both of them lead to another page.** That page asks again what you want to send.
- **There is a warning before there is a benefit.** To send a file you need an access key, which we make by hand.
- **It explains how, before it says what for.** The words are about locking, keys, pictures and servers. People come with a photo, a contract or a password, and with somebody in mind.
- **There are 98 words on that first screen.** On the same phone, WeTransfer has 24 and Wormhole has 57.

The number of words is a rough measure. It does say how much somebody has to get through before they start.

## Ten designs, and my choice {#designs}

!shot sts-ten.webp | images/ | The ten designs that anybody can switch between on send.sgit.ai, on 24 December 2026. | 2000 | figure

The team made ten designs, with Claude and ChatGPT working apart, and [they are all public](https://send.sgit.ai/designs/). I like how different they are. This is what I would take from them:

- **1. Dusk.** The night sky, which I already chose. It is calm, and a white box stands out on it.
- **2. One thing.** The question. "What do you want to do?" with three answers is as clear as a page can be.
- **3. By post.** The idea that something travels to somebody. It has an envelope with "To the person that you choose" on it, and that is close to what I am looking for.
- **4. Workbench.** What our server would get, live, while you type. It is good evidence, and it belongs one page further in.
- **5. The picture, 6. The whale, 7. Psst, 8. The jumper.** They make you smile and remember. I would use them for the cards that carry a secret, and for posts.
- **9. Departures and 10. Lights on.** Movement, and windows with people behind them.

They share one gap. I checked the pages: the only box that takes a file is there for opening a picture that you received. **To send something, you have to go to another page in all ten.**

That is changing as I write. [Issue 385](https://sovereignwebsite.github.io/Issues__Send/issues/send-385/) puts the box on the home page: "Drop or paste anything here". I ran that version on my side, and it is the one that I would choose. The rest of this article is about what I would add to it.

## Where is the other person? {#person}

Sending is something that two people do. All our pages show one of them.

The person who receives is also how SGit Send grows. They did not choose us, they have never heard of us, and what they see in the first five seconds is our introduction. For each file that is sent, somebody new arrives.

So this is the home page that I would like:

!shot sts-mock.webp | images/ | A mock-up of the home page: your box on the left, and what the other person sees on the right. | 2000 | figure

- **The title says what you came for:** "Send it to somebody".
- **The box is the product.** Drop, choose, paste or type, in one place.
- **On the right is what Maren sees.** Maren is made up. The picture that you dropped arrives, with nothing to install and no account.
- **The encryption is one line,** and it is a fact that you can check: we cannot read it.
- **The menu has four words.** Security, prices, code, articles and the rest are still there, one step away.

## Try it {#prototype}

Words about usability only go so far, so there is [a prototype that works](https://newsroom.sgit.ai/demos/send-to-somebody/index.html). You play both people. The encryption is real and runs in the page. The chat, Maren and the Google Drive are played by the page, and what you drop does not leave it.

!shot sts-open.webp | images/ | Maren opened the picture. In the middle, the chat that both of you use already. | 2000 | figure

**For you, it is three presses.** Choose the file, press Send, and share the link in the chat that you use already. You can also drag the link into the chat.

**For Maren, it is two.** The link, and then "Open it". The picture is there, large, on the page.

**Then comes the part that I care about.** The main button under the picture is "Send one back".

!shot sts-connected.webp | images/ | After one answer the two are connected, and the chat can no longer read what they send. | 2000 | figure

Under each message there is a small question: "Could the chat read it?" Press it, and the page tries. With the first link the answer is yes, because the key is inside the link. With the answer from Maren it is no. We could write a page about that difference, and I think that one press explains it better.

## Keys that nobody has to make {#keys}

Today a person who wants the safer way goes to a page about keys, makes one, saves a backup, gives the public part to somebody, and adds the other person as a contact. Each step makes sense, and together they are a lot to ask.

In the prototype it happens on the way:

!shot sts-keys.webp | images/ | How the keys travel: with the first file, and with the answer. | 1600 | figure

- **When you send,** your browser makes a key for you and puts the public part inside the encrypted file.
- **When Maren answers,** the answer is encrypted for you alone, and Maren's public key comes with it.
- **From then on,** "Only Maren" is the first choice. There are no words to say on a call, and there is no key in the link.

A contact is then somebody that you have sent something to. That is how it works in our heads as well.

This has a limit that we should say openly. The first message is as safe as the chat that carries the link. Somebody who controls that chat could put a different key in the middle. For a holiday picture that is fine. For something serious, the two of you compare a short line on a call, and the product should offer that at the right moment.

And a key that lives in one browser can be lost. Before we lean on it, the encrypted copy in your own Drive has to work, which is planned.

## Ask who, and not where {#who}

The version being built today is short at the start: 30 words in the box, and the prototype has 27. After you choose the file it has 85 words and 18 buttons and fields, and the prototype has 33 and 4.

!shot sts-numbers.webp | images/ | Words, buttons and fields in the box, on a phone. | 1600 | figure

It is not a fair race, because a prototype has less to do: no real Google, no access key, and no settings. The difference is still useful, because of the question behind it. The version being built asks **how it goes**: your own Google Drive, or a link through SGit Send. That is our question. The person has another one: **who can open it?**

I would ask that one, with a good answer chosen already:

- **A file:** whoever has the link.
- **A password or a message that you type:** the link, and words that you say on a call.
- **Somebody you know:** only that person.

Where it is kept can have a default as well. When you are signed in to Google, it is your Drive. When you are not, we ask you to sign in at the moment that you press Send, and one line says why: it is free, and it stays yours.

## Three movements {#motion}

I would like some animation, and I would like each one to explain something:

- **The name of the file turns into scrambled letters** as it leaves your box. That is the encryption, in half a second.
- **The packet goes to your storage, and we are not on its path.** That is the part about us never having it.
- **It becomes a picture again on the other side.** That is the reason to come back.

The first two are in the prototype. All of them stop for people who have asked their device for less movement.

For everything else, a [short film](https://sovereignwebsite.github.io/Issues__Send/issues/send-372/) or a carousel can explain more, away from the box.

## What I would do now {#changes}

!shot sts-changes.webp | images/ | Seven changes, with the public issue where there is one. | 1600 | figure

Four of these have an issue already, and three are being built today. The new ones are small in code and large in effect: ask who it is for, make "Send one back" the main button, and let the keys travel with the file.

**And then we test it with people.** Five of them, on their own phone, with one sentence: "Send this picture to me." I would like to see three things. How long until it arrives. What they say out loud when they stop. And whether they send a second one without being asked. Our synthetic users can find the broken parts first, and only people can tell us if it connects.

## What this does not claim {#limits}

- **The prototype is not the product.** It has not had a security review. Please use made-up files.
- **It does not send anything.** With no server of ours, a link still travels in your chat, in both directions. Nothing rings on the other side by itself.
- **Google is built and not live.** The live site says that it is coming. The first real file went through on 24 December.
- **I counted words and buttons with a script.** I have not timed people yet, so "easier" is my opinion until we do.
- **Google still sees something:** that there is a file, how large it is and when it was fetched.

The other half of this is who it is for, and where they are. That is the next article: [Start with the use case](/articles/start-with-the-use-case.html).

## Sources {#sources}

- My voice memo of 24 December 2026.
- [send.sgit.ai](https://send.sgit.ai/), version 0.1.43, [its designs](https://send.sgit.ai/designs/), and the branch for issue 385 in [its repository](https://github.com/SGit-AI/SGit-AI__Website__Send), all looked at on 24 December 2026.
- The public issues of Send: [385](https://sovereignwebsite.github.io/Issues__Send/issues/send-385/), [386](https://sovereignwebsite.github.io/Issues__Send/issues/send-386/), [393](https://sovereignwebsite.github.io/Issues__Send/issues/send-393/), [407](https://sovereignwebsite.github.io/Issues__Send/issues/send-407/) and [372](https://sovereignwebsite.github.io/Issues__Send/issues/send-372/).
- The first screens of [WeTransfer](https://wetransfer.com/) and [Wormhole](https://wormhole.app/), counted by the same script on the same day.
- Before this one: [Where Send fits](/articles/where-send-fits.html), [Send, with no server of ours](/articles/send-with-no-server-of-ours.html) and [The image is the invitation](/articles/the-image-is-the-invitation.html).
- The first illustration was made with an image model.
