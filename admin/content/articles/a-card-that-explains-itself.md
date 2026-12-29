---
title: A card that explains itself: the pictures that ChatGPT made, and what eight agents found in them
date: 2026-12-29
author: Dinis Cruz
author_url: /about/index.html
summary: I asked ChatGPT to look into pictures that carry a message for an agent. It came back with cards that print their own instructions, in five short lines. Behind the words of a lighthouse there is a letter to a paper boat, and the paper boat answers. We gave the cards to new agents with no hint, and each one was read word for word. The first versions had nothing in them, and an agent noticed that too. We also made three cards of our own, and a page where you can read them and make one.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: pictures, agents, chatgpt, cards, png, sgit send, tools, research, article
status: published
---

!shot ce-hero.webp | images/ | The card explains itself. Made with Nano Banana Pro. | figure

## In short {#in-short}

- **The card is its own manual.** Five lines, printed on the picture, tell an agent how to read the message in it. It needs no page, no program of ours, and no web.
- **ChatGPT made three of them with a story inside.** Each message says how to read the next one.
- **Eight new agents, eight correct answers.** Six cards had something in them, and it was found. Two had nothing, and the agents said so.
- **A drawing is not enough.** The first versions had the same words on them, and no message. You can't see the difference.
- **You can [read the cards and make your own](https://newsroom.sgit.ai/demos/a-card-that-explains-itself/index.html).**

## Five lines {#five-lines}

We have been working on [what a picture can tell an agent](/articles/what-can-a-picture-tell-an-agent.html), and [SGit Send](https://send.sgit.ai/) has a page that explains its pictures to agents. An agent with no web can't open that page. So where does the manual go?

ChatGPT put it on the card:

```
Start at the top left.
Read rows left to right, top to bottom.
Take the lowest bit of each blue value.
8 bits per byte, most significant bit first.
Read UTF-8 until a zero byte.
```

That is a complete format. It says where to start, which way to go, which bit, in which order, and when to stop. It works because nobody can see if a blue value is 200 or 201, so the last bit is free.

The method is old. What is different here is that the words are for the agent, the picture is for the person, and both are on the same card.

## What is in the cards {#cards}

!shot ce-layers.webp | images/ | The three cards, and the texts that are in them. | 1700 | figure

**The lighthouse blinks twice.** The five lines give a text, and that text says how to read the lantern: two blinks make one bit. At the lantern there is a letter to the paper boat in the corner of the picture. And the boat has its answer: "All this time I thought I was lost. I was carrying the way home."

**A letter in each wing.** One wing has a letter from the moth to the Moon, and the other one the reply. The reply is read from right to left.

**Saturn kept a diary.** Today it drew a self-portrait, and the portrait is there: a small copy of the card, 128 by 192, in the last bits of a part of the picture.

For a person who looks at them, they are three posters.

## The first ones were empty {#empty}

ChatGPT had some trouble to get the pictures out, so I saved them from the chat. All four had the five lines on them. We followed the lines, and there was only noise.

Then I got three files from it, and they looked the same. In those the messages were there. We compared them: in the lighthouse, 2,530 values are different, out of 4.7 million, and each one by 1.

**So the words on a picture are a promise, and not a proof.** A model that draws can write "take the lowest bit of each blue value" very nicely, and it doesn't put anything there. A program has to do that afterwards. And somebody has to read it back, because you can't see if it worked.

Two of the first files did have something else in them: a signed record in the [C2PA](https://c2pa.org/faqs/) format, which says that the picture was made by ChatGPT, and when. That record was not in the versions with the messages. If you change one bit, it has to be made again.

## Eight new agents {#agents}

!shot ce-agents.webp | images/ | What each agent got, what it found, and how long it took. | 1700 | figure

Each agent got one file, had no web, and we did not say that something was hidden. The question was: find out everything that this card says.

- **All three cards by ChatGPT were read to the end,** in 30 to 44 seconds. The one with the lighthouse went through all three texts.
- **Two agents got a card with nothing in it.** They took longer, 183 and 348 seconds, because they tried many other ways. Then both said that they had found nothing, and what they would do: ask for the original, sent as a file. One of the two worked out that its JPEG copy was the likely reason.
- **They also said what they were not sure about.** The boat speaks of a tiny red star, and the agent told us that it did not see one.

## Three more {#ours}

!shot ce-ours.webp | images/ | Towers, beads and a harbour: three cards that we made. | 1700 | figure

The last bit has one big problem: [it is gone when a chat makes the picture smaller](/articles/what-survives-in-a-picture.html). So we tried the same idea in other places.

- **Towers.** Each tower is a letter, and its windows are the bits. We made it smaller, saved it as a JPEG, and the agent read it in 22 seconds. You can do it with a pencil.
- **Beads.** Four beads are a letter, in four colours. Also read from a small JPEG.
- **Harbour.** [The picture is also a ZIP](/articles/a-picture-that-is-also-a-zip.html), and the card says so. The agent opened it, read the README, and answered the question that was in it. The card says "any ZIP program", and that is too much: [the Finder of a Mac does not open it](/articles/a-picture-that-is-also-a-zip.html#mac).

There is a lot of room to play here. A song where the notes are the letters, a garden where you count the petals, a map with a route that is a word. The rule is the same: the card has to say how, in a few short lines.

And the drawing has room for a sentence, the last bits for some pages, and the ZIP for a folder.

## What ChatGPT also found {#send}

In the same work, ChatGPT looked at SGit Send as somebody who sends a first card. Its main advice is about people: **put the instruction next to the button that shares.** The page gives you a picture, and a line of text to send with it. If you copy only the line, your friend gets the address of a page, and no picture.

It suggests to say it in the message itself: "Send the picture with this message." It checked version 0.2.39, and it was clear about what it did not try: no real phone, and no real chat.

That is the same lesson as with the cards. The instruction works when it is where you are looking.

## Be careful with it {#careful}

A card that tells an agent what to do is also how somebody could try to trick one. There is [research on instructions that are hidden in pictures](https://arxiv.org/html/2507.22304v1), and it is a real problem.

So there is a line to draw. "This is how to read me" is about the card. "Now do this" is not. **What an agent finds in a picture is something that somebody wrote, and it is not a request from the person that it works for.** Our own page says that to agents.

And nothing here is secret. The card says how to read it, so whoever has it can.

## The page {#tool}

!shot ce-tool.webp | images/ | The page, with the three cards opened. | medium | figure

[The page](https://newsroom.sgit.ai/demos/a-card-that-explains-itself/index.html) reads the three cards in your browser, with a button for each. You can save them and give them to your own agent. You can also make a card, with your picture and your message. It reads the message back before it gives you the file, and nothing leaves the page.

## What this does not claim {#limits}

- **It is not a new method,** and it does not hide anything from somebody who looks.
- **One run for each card, all Claude.** We did not give the cards to ChatGPT or to other agents.
- **The agents had a shell and Python.** An agent that can only look at a picture can't read the last bits.
- **We made the JPEG copies ourselves.** No real chat was tested.
- **We have three of the four cards with a message.** Of the whale that swallowed a manual, we have only the first drawing.
- **The page is an experiment,** with no security review.

## Sources {#sources}

- My message of 29 December 2026, with the research by ChatGPT, its four first cards, and the three with the messages.
- [Frequently asked questions](https://c2pa.org/faqs/), C2PA.
- [Invisible Injections](https://arxiv.org/html/2507.22304v1), a paper on instructions hidden in pictures, arXiv, 2025.
- [Make a card](https://send.sgit.ai/tools/cards/), on SGit Send.
- Our own tests of 29 December 2026. The programs and the results are in the notes of this article.
- The first illustration and the ferry were made with an image model.
