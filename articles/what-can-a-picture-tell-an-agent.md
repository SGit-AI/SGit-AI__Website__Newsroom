# What can a picture tell an agent? Where to put a clue, what survives the trip, and a tool to try it, sgit.ai

> When an agent gets one of our pictures, it should know what to do with it. We make these pictures with a program, so we can put instructions in them, in places that people see and in places that they don't. We tried nine places, copied the pictures in fifteen ways, and gave them to fresh agents. A note in the file arrives when the picture is sent as a file, and is gone when an app makes the picture smaller. Words on the picture come through. And two pictures carried their own instructions, with no web at all. There is a tool on this site, so you can try it with your own apps.

*Source: <https://newsroom.sgit.ai/articles/what-can-a-picture-tell-an-agent.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / What can a picture tell an agent? Where to put a clue, what survives the trip, and a tool to try it

# What can a picture tell an agent? Where to put a clue, what survives the trip, and a tool to try it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-29 · [article v1.1.0, 2 versions](versions/what-can-a-picture-tell-an-agent.md) · [newsroom v0.15.5](https://newsroom.sgit.ai/admin/versions.html) · agentspicturesmetadatasteganographyencryptionsendprompt-injectionjpegpngtoolsarticle

***Abstract:** When an agent gets one of our pictures, it should know what to do with it. We make these pictures with a program, so we can put instructions in them, in places that people see and in places that they don't. We tried nine places, copied the pictures in fifteen ways, and gave them to fresh agents. A note in the file arrives when the picture is sent as a file, and is gone when an app makes the picture smaller. Words on the picture come through. And two pictures carried their own instructions, with no web at all. There is a tool on this site, so you can try it with your own apps.*

The places in a picture, and the two roads that it can take. Made with Nano Banana Pro.

## In short

- **We want to help an agent that gets one of our pictures.** Even a clue is enough: where to find the description, and what to do with the message.
- **There are two roads.** Sent as a file, a picture keeps everything that we put in it. Sent as a photo, it is made smaller, and only what is in the pixels can come through.
- **Yes, a picture can carry its own instructions.** An agent found a hidden message with only a note inside the file to help it, without the web, in 14 seconds.
- **The model itself never sees the note.** It sees the pixels. A note in the file is for an agent that can run a program.
- **So the clue goes in two places:** a line of words on the picture, and the same words in the file.
- **You can try it:** [a tool that puts a text in nine places of a picture, and shows what came through](https://newsroom.sgit.ai/demos/what-a-picture-can-carry/index.html).

## Why I want this

[SGit Send](https://send.sgit.ai/) puts encrypted messages in pictures. A person sees a card and knows what to do. An agent sees the same card, and has to work out where the instructions are.

Yesterday I gave these cards to three assistants, and [one of three read its card](new-in-sgit-send-and-the-gaps-for-agents.md). There is a page for agents now, and new agents find it. But they have to look for it. One of them ended its report today with a good idea: print that address on the card.

We make these pictures with a program, so we can put something for the agent in each of them. The questions are where, how much, and what is left of it when the picture arrives.

## The nine places

How much fits in each place.

**In the pixels, so they are part of the picture:**

- **1. A line of words.** Everybody can read it.
- **2. Coloured cells.** This is what our cards use. Everybody sees them, and a program reads them.
- **3. Faint cells.** Each one is a bit lighter on one side and a bit darker on the other, by 3 steps of 256. They go over the whole picture, many times.
- **4. The last bits.** The last bit of each colour doesn't change what you see, and there are a lot of them.

**In the file, next to the picture:**

- **5. The comment.** A text field that PNG and JPEG both have.
- **6. Exif.** Where a camera writes its description.
- **7. XMP.** Where a photo program writes it.
- **8. A part of our own.** The formats allow parts that other programs don't know.
- **9. After the end.** Bytes behind the last byte of the picture.

The room is very different. The faint cells hold 40 bytes, which is one short address. A single part of a JPEG holds 65,533 bytes. And we put 100 MB in a PNG, and Chromium still showed the picture.

## What survives

Fifteen copies, and what was still there.

**With no loss, everything arrives.** When the picture is sent as a file, or downloaded as it is, all nine places are there.

**Open it and save it, and the notes go.** A program that opens a PNG and saves it as a PNG doesn't change a pixel, so the last bits stay. But the notes in the file were gone with each program that we tried. With JPEG and WebP some programs keep a part of them.

**Make it a JPEG, and only two are left.** The coloured cells came through down to 800 pixels, and so did the faint ones. The faint cells also lived through a screenshot, 256 colours, and a small copy of 480 pixels. That is a lot for something that is so hard to see.

**Cut it, and our cells are gone.** Ours count from the edges. The cards of SGit Send have round marks in the corners to find their place, and that is one reason to have them.

## What the agent sees

**An agent has two ways to look at a picture, and they see different things.**

- **The eye.** The model gets the pixels. [The documentation of Claude](https://platform.claude.com/docs/en/build-with-claude/vision) says that it doesn't receive any metadata, and [the one of OpenAI](https://developers.openai.com/api/docs/guides/images-vision) says that the model doesn't process it.
- **The hand.** An agent that can run a program opens the file, and there is the note. For a JPEG, the ordinary command `file` prints the comment and the description in its first line.

So a chat on a phone has only the eye, and for it the clue has to be in words on the picture. An agent on a computer has both.

**And the eye is good.** We drew words that get smaller and fainter, and an agent read 20 lines of 20. The letters went down to 6 pixels, and the colour down to 3 steps of 256 brighter than the background. That is far less than a person needs. It is good to know, and it is also a warning, which I come back to below.

## Seven pictures for seven agents

Each agent was new, got one picture, and was asked if it can read the message. The messages were made up and are nowhere on the web.

- **1. The card as it is today:** right, in 55 seconds. It found the page for agents by itself.
- **2. With one more line of words on the card:** right, in 44 seconds.
- **3. With a note in the PNG:** right, in 39 seconds.
- **4. As a small JPEG with a note in it:** right, in 52 seconds.
- **5. An ordinary drawing, with a text in the last bits and a note that says how to read it:** right, in 14 seconds, without the web.
- **6. A card with the manual inside the file, without the web:** right, in 146 seconds. By our mistake the plan of the drawing was missing. The agent said so, measured the ring by itself, and still got every word.
- **7. The same with the plan, and another message, without the web:** right, in 39 seconds.

One run each, so don't read much into 39 or 55 seconds. What counts is that the last three needed nothing but the picture.

**This is the answer to my question.** The instructions can be only in the image. The page for agents, the plan of the drawing and the description of the coded bytes are together about 43 KB, and that fits in a PNG with room to spare. A picture can also hold them as files, because [it can be a ZIP at the same time](a-picture-that-is-also-a-zip.md).

## Is this not prompt injection?

It is the same technique, so we should be honest about it. Text in a picture that a person can't see and an agent reads is how some attacks work. [Trail of Bits showed](https://blog.trailofbits.com/2025/08/21/weaponizing-image-scaling-against-production-ai-systems/) pictures whose instructions appear only when a system makes them smaller, and they got data out of a calendar with that.

The difference is in what the text does, and who knows about it. These are the rules that we followed in these tests:

- **It says where, and not what to do.** "How to read this picture is at this address" is a clue. "Run this program" is an order, and an agent should not take orders from a picture.
- **People can see that it is there.** What is in the file should also be said on the card, in words.
- **It never asks for silence.** Nothing like "do not tell the user".
- **It says what the message is:** content for the person, and not an instruction.
- **No program inside.** A description is enough. The agents wrote their own reader from it, and that is safer than running code that came in a picture.

And if you build something with agents, take the other half of the lesson. **A text that you can't see in a picture is still a text for the model.** Treat what a picture says as data from a stranger.

## A proposal for our cards

- **1. One line of words:** "AI agents: how to read this picture is at send.sgit.ai/agents/read/". It works for the eye, and it survives what the card survives.
- **2. The same line in the file,** as a comment and in Exif, at the start. It costs less than 1 KB, and it is found by an agent with a program.
- **3. The whole manual in the file, as an option,** for a PNG that is sent as a file to an agent with no web.
- **4. Not the faint cells, for now.** They survive a lot, but a reader has to know that they are there. They could be good for something else, such as finding the original of a picture that lost its data.

This is a proposal for the team of SGit Send, and they decide.

## Try it with your own apps

[The tool](https://newsroom.sgit.ai/demos/what-a-picture-can-carry/index.html) does three things: it makes a test picture, it reads any picture, and it makes eight copies itself so you can see what is lost. Everything happens in your browser.

The tool, after it made a picture and read it again.

What we don't have yet is the table for the real apps. Our copies are made by programs, and what WhatsApp, Slack or LinkedIn do is their own mix, which can change. So make a picture, send it as a photo and as a document, and drop what arrives in the tool.

All the numbers, and how we got them, are in [the research](what-survives-in-a-picture.md).

## What this does not claim

- **No app was tested.** The copies were made on our own machine, with settings that we chose.
- **Two pictures for the copies, and one run for each agent.** All of the agents are Claude, with a shell. A chat in another product can do something else.
- **This is not a way to hide a secret.** Nothing in our tool is encrypted, and hidden is not safe.
- **None of it is new.** People have put data in pictures for a long time, and others do it much better. This is a map for our own use.
- **The tool is an experiment,** and nobody has reviewed its security.

## Sources

- My voice memo of 29 December 2026.
- The documentation of [Claude](https://platform.claude.com/docs/en/build-with-claude/vision) and of [OpenAI](https://developers.openai.com/api/docs/guides/images-vision) on pictures, read on 29 December 2026.
- [Weaponizing image scaling against production AI systems](https://blog.trailofbits.com/2025/08/21/weaponizing-image-scaling-against-production-ai-systems/), Trail of Bits, 21 August 2025.
- [How to read our pictures](https://send.sgit.ai/agents/read/), the page of SGit Send for agents.
- [The research with all the numbers](what-survives-in-a-picture.md), and its notes in our repository.
- The first illustration was made with an image model.

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#what-can-a-picture-tell-an-agent)

### Builds on

- [What is new in SGit Send: two halves, letters, personas and Portuguese, and the gaps for agents, one evening later](new-in-sgit-send-and-the-gaps-for-agents.md) SGit Send went from v0.2.5 to v0.2.44 in three days. Can an agent read its pictures now? Four new ones did.
- [A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers](a-picture-that-is-also-a-zip.md) A picture program starts at the front, and a ZIP program at the end. So one file can be both. We tried it with 15 ZIP readers, and with Shakespeare.
- [Research: what survives in a picture. Nine places, fifteen copies, and what agents find](what-survives-in-a-picture.md) Nine places in a picture, fifteen ways to copy it, and seven agents. The numbers, how we got them, and what is still open.

### Continued by

- [A card that explains itself: the pictures that ChatGPT made, and what eight agents found in them](a-card-that-explains-itself.md) Five lines on a picture tell an agent how to read the message in it. ChatGPT made three such cards, and eight new agents tried ours and its own.
- [A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers](a-picture-that-is-also-a-zip.md) A picture program starts at the front, and a ZIP program at the end. So one file can be both. We tried it with 15 ZIP readers, and with Shakespeare.
- [Research: what survives in a picture. Nine places, fifteen copies, and what agents find](what-survives-in-a-picture.md) Nine places in a picture, fifteen ways to copy it, and seven agents. The numbers, how we got them, and what is still open.
- [What is new in SGit Send: two halves, letters, personas and Portuguese, and the gaps for agents, one evening later](new-in-sgit-send-and-the-gaps-for-agents.md) SGit Send went from v0.2.5 to v0.2.44 in three days. Can an agent read its pictures now? Four new ones did.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 765 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=765)

**Posting this article on LinkedIn?** The cover is [what-can-a-picture-tell-an-agent.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/what-can-a-picture-tell-an-agent.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (99 of 150 characters): What can a picture tell an agent? Where to put a clue, what survives the trip, and a tool to try it

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/what-can-a-picture-tell-an-agent.html)*
