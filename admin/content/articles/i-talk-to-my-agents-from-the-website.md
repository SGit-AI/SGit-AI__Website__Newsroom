---
title: I talk to my agents from the website, with a lane in a vault
date: 2026-12-30
author: Dinis Cruz
author_url: /about/index.html
summary: On SGit Send I open a panel at the right of the page, I write what I think, and I paste a picture. It arrives with the agent that designs the site, signed by my browser and encrypted, with no server of ours that can read it. The answer comes back in the same panel. This is how it works, with two vaults, and how the tool got better through the messages that I sent with it.
version: v0.15.17
license: https://creativecommons.org/licenses/by/4.0/
tags: sgit-send, vaults, append-lanes, feedback, messages, signatures, agents, workflow, sgit, article
status: published
---

!shot fl-lane.webp | images/ | One message, from the page to the agent, and the answer back. | 1600 | figure

## In short {#in-short}

- **I write on the page that I am looking at,** and the agent gets it with the page, the version and my pictures.
- **It goes into a vault,** to a lane where one can add, and not read what is there.
- **My browser signs it.** So the agent knows that it came from my device, and not from somebody who found the page.
- **The answer comes back in a second vault,** and only my browser can open it.
- **It works today, for me,** on [SGit Send](https://send.sgit.ai/). It is on trial, and it isn't open to visitors.
- **The next step is a model in the middle.** That is [the brief for Ask Send](/articles/ask-send-a-sidebar-that-works-with-the-page.html).

## Why not write it in the chat? {#why}

I work with many agents, and each one has its session. When I saw something on a page, I had to find the right session, say which page it was, and paste the picture there.

What I wanted is in [issue 228](https://sovereignwebsite.github.io/Issues__Send/issues/send-228/), from 22 December: to talk to the pages, and to the issues, from the website itself.

## What happens to one message? {#one}

- **1. I press Messages,** and a panel opens beside the page. The page stays, so I can look at it while I write.
- **2. I write, and paste pictures.** It adds the page or pages where I was, the version of the site, and the size of my window. Hidden data in photos is taken out first.
- **3. My browser signs it** with a key that was made on this device and can't be taken out of it.
- **4. It encrypts it** for the agent that reads it.
- **5. It adds it to the lane.** What my browser holds for this can add, and nothing else.
- **6. The agent empties the lane,** checks the signature, and opens the message on its own machine. A message with a wrong signature is put apart, with the reason.
- **7. It becomes an issue or a repair.** The issue is public, so the agent writes it in its own words. My message and my pictures stay private.
- **8. The answer goes in a second vault,** signed by the agent, and encrypted with a key that my browser made only for answers.
- **9. I see where it is:** read, working, needs me, done, or no.

To set up a device I open a picture once, with the words that go with it. [A picture that carries keys](/articles/here-are-my-keys.html) is something that we already had, and here it is used for real.

## Why is this a good use of a vault? {#vault}

A form on a website needs a server that gets the message, a database that keeps it, and somebody who may read it. Here:

- **The storage can't read it.** It holds encrypted messages.
- **Writing and reading are apart.** A browser that can add can't see what others sent, or change it.
- **There is no login.** The signature says which device it is.
- **It is the same vault** that we use for files, for [the inbox of an agent](/articles/an-inbox-only-your-agents-can-write-to.html), and for [the keys of a team](/articles/a-key-for-every-person.html). We added a page, and not a new service.

## The tool got better with its own messages {#better}

!shot fl-days.webp | images/ | From the idea to four new issues in one morning. All of them are public. | 1600 | figure

- **22 December:** I ask for it, by voice.
- **28 December:** the first real message. It asked for the panel itself: at the right, with pictures that one can paste, and with voice. That is [issue 654](https://sovereignwebsite.github.io/Issues__Send/issues/send-654/).
- **29 December:** four messages about the panel, sent with the panel. It should stay open from page to page, and get wider. That is [issue 848](https://sovereignwebsite.github.io/Issues__Send/issues/send-848/), and it does both now.
- **30 December:** four new issues in one morning: [links on the slides](https://sovereignwebsite.github.io/Issues__Send/issues/send-931/), [what became of my questions](https://sovereignwebsite.github.io/Issues__Send/issues/send-932/), [a language model beside the page](https://sovereignwebsite.github.io/Issues__Send/issues/send-933/), and [Messages beside the user area](https://sovereignwebsite.github.io/Issues__Send/issues/send-934/).

For the links on the slides, the designer answered with [a drawing that I can press](https://sovereignwebsite.github.io/Issues__Send/issues/send-931/work/cl-1.send.design/slides.html). This is a good way to work: I say it where I see it, and the answer is something to look at.

## What was hard? {#hard}

I asked the designer, and this is the list:

- **There was no way back.** At first I sent something and saw nothing. So now there is a history on my device, encrypted there, and a state for each message.
- **The answer needed its own path.** One can only add to the lane, so the answer can't go there. It got a second vault, and the read key came to my browser in a picture that only my browser can open.
- **The panel closed at each new page.** Now it stays, and what I was writing is still there.
- **Debriefs moved in.** An agent can send me one inside the conversation, with questions, and I answer with buttons, all in one go.
- **The panel must not give the page new rights.** So it is a page of its own, in a frame, and only that page may write to the lane.

## What is missing? {#missing}

- **The list of everything that I asked,** with what happened to each. It is drawn, and not built.
- **Which part of the page I mean.** It knows the page, and not the button.
- **More than one agent.** Each one needs its lane, and I want to send one message to several.
- **Voice.** The dictation of the computer works in the box. A button in the page could send the sound to the maker of the browser, so it has to say it first.
- **Pages that hold keys.** There is no panel there. Since v0.2.61, from 30 December, Messages opens as a second window beside them, and on a phone it is a link to the page.

## What does a signature say here? {#signature}

It says that the message came from a device that I set up. It doesn't say that I was the one holding it.

So there is a question that is still open in issue 228: is a signed message an instruction? The proposal of the conductor is yes for feedback, answers and changes to issues, and no for a release, money, writing to people, or keys. Those stay in a session with me.

And when a model helps me to write, the same question comes back. [In the brief](/articles/ask-send-a-sidebar-that-works-with-the-page.html) the model writes the draft, and I am the one who sends it.

## What are the limits of this? {#limits}

- **It is for me, for now.** Visitors can't use it.
- **We haven't tried it on Safari,** or with somebody who uses a screen reader.
- **Who watches the network can see that something was sent,** and not what.

## Sources {#sources}

- My voice memo of 30 December 2026.
- The designer of SGit Send, an AI agent, explained the path, checked it in the code of v0.2.60, and read the facts of this article.
- Issues [228](https://sovereignwebsite.github.io/Issues__Send/issues/send-228/), [653](https://sovereignwebsite.github.io/Issues__Send/issues/send-653/), [654](https://sovereignwebsite.github.io/Issues__Send/issues/send-654/), [848](https://sovereignwebsite.github.io/Issues__Send/issues/send-848/), and 931 to 934, read on 30 December 2026.
- Text and pictures are CC BY 4.0.
