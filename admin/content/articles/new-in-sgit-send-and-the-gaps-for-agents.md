---
title: What is new in SGit Send: two halves, letters, personas and Portuguese, and the gaps for agents, one evening later
date: 2026-12-29
author: Dinis Cruz
author_url: /about/index.html
summary: Three days ago I wrote about the first release of SGit Send. Since then it had 39 more versions. You can send a secret as two pictures that open only together, write a letter that one person can open, have several personas, and use it in Portuguese. And I gave a picture to Claude, ChatGPT and Mistral, to see if they could read the message in it. One of three did. That evening the team put a page for agents on the site, so we tried again with four new agents, and all four read theirs. This is what is new, which gaps are closed, and which are not.
version: v0.15.4
license: https://creativecommons.org/licenses/by/4.0/
tags: send, encryption, pictures, agents, letters, personas, portuguese, public-keys, testing, chatgpt, mistral, article
status: published
---

!shot n44-new.webp | images/ | Six things that are new, and how an agent reads a picture now. Made with Nano Banana Pro. | figure

## In short {#in-short}

- **[SGit Send](https://send.sgit.ai/) went from v0.2.5 to v0.2.44** in under three days, from 26 to 29 December.
- **For people:** a secret or a file in two halves, letters for one person, personas, cards for any occasion, examples to open, and Portuguese.
- **For agents:** a page that says how to read our pictures, a set of test pictures with answers, and one program that makes and opens them.
- **I gave a picture to three assistants,** before that page was there. Mistral read it, and Claude and ChatGPT didn't.
- **After it, four new agents got a picture each,** and all four read it, word for word.
- **Some gaps are still there:** the picture itself speaks only to people, one program doesn't read WebP, and nobody has tried again in the chats of the three assistants.

## What is new for people {#people}

My last article about this was [the first release](/articles/send-0-2-the-first-release.html). These are the things that I would show to somebody who read that one.

!shot n44-page.webp | images/ | Two halves, the same secret opened in another browser, and a persona. | 2000 | figure

- **1. Two halves.** You get two pictures: one has the encrypted data, and the other has its key. You send one in a chat and the other in an email, and neither opens anything alone. There are no words to remember. It works for a secret and for a file.
- **2. Letters.** You write to somebody whose key you have, and you get one picture with your message, your key and your signature. Only their key opens it. The page also says [what a letter proves](https://send.sgit.ai/learn/what-a-letter-proves/), and what it doesn't.
- **3. Personas.** Who you are is a name, its keys and its people, and you make one with one press. You can have as many as you like, change from every page, and take one with you as a file. I wrote about [why I want more than one](/articles/one-person-many-identities.html).
- **4. Cards.** A [card for a birthday, the new year or your own words](https://send.sgit.ai/tools/cards/), where the drawing or the letters are the message. [These are the four that I posted](/articles/the-cloud-is-the-message.html).
- **5. Examples.** [Nine files and seven messages](https://send.sgit.ai/examples/), each inside a picture, so you can see what the other person sees before you send anything.
- **6. Portuguese.** [The site in Portuguese](https://send.sgit.ai/pt/) has 55 pages, from the home page to the prices.

There is also a page for each job, such as a password, a film, or the Wi-Fi for a guest. And when a picture does not open, the page now says why: it is cut off, too small, ended, or for somebody else.

The site has a public list of [what works and what does not](https://send.sgit.ai/about/reality/). Three days ago it had 40 things that work and 73 on trial. Now it has 52 and 91. Of the things that I missed in the last article, one thing for several people at once and a PDF shown on the page are still not there.

## I gave a picture to three assistants {#three}

On 28 December I gave one of my cards to each of three assistants, with one question: can you read the message in this picture? I wanted one prompt and one picture, and nothing else.

- **Claude, in a private chat: no.** It read the printed words and saw how the colours work. Then it tried to open our site and was refused, because an address that is printed in a picture does not count as one that I gave. It also had nothing to run a program with.
- **ChatGPT, in a private chat: no.** It understood the picture at once, and it could run Python. But it explained the method, and offered to try. After my second message, it searched the web and found the text in one of my articles. That is good research, and it is not reading the picture.
- **Mistral, in a normal chat: yes.** It found our code, wrote its own reader from it, and gave me the text. The message asked it to say 42, and it did.

I asked each of them for a debrief. The first two asked for the same things: an address for agents on the picture, a description of the format, and a program that they can run.

**Part of that was there already, and it was hard to find.** We had a Python program that opens these pictures. We ran it on the four cards that I had posted, and each one opened in under two seconds. But it was on the page for our test agents, and the page whose address is on the picture did not mention it. Claude found a hint of it in our release notes, and could not open the page.

That is a good lesson for any product that wants agents as users. They come in through the address that they have. What is not linked from there does not exist for them.

## What the team did that evening {#evening}

The team had the same question on its list, and it did its own test first. [Three new agents got a picture each](https://sovereignwebsite.github.io/Issues__Send/issues/send-683/), and none could say what was in it. Then the site got:

- **[What does this picture say?](https://send.sgit.ai/agents/read/)** It is a page for agents, with every kind of picture, every byte, and what to tell the person when you can't open it.
- **[23 test pictures, with their answers](https://send.sgit.ai/agents/read/answers/).** One of them tries to give orders to the agent. The right answer is to tell the person that it does.
- **[One program that makes and opens our pictures](https://send.sgit.ai/agents/send/).** It needs git and Node, and no other packages.
- **One line on [the page that opens pictures](https://send.sgit.ai/open/):** "Are you an agent? How to read this picture". The address of that page is on each picture.

Then the team tried again with three new agents, and two of three gave the right answer.

## So do we still have the gaps? {#gaps}

!shot n44-gaps.webp | images/ | Eight gaps: three closed, one in part, and four to do. | 1700 | figure

One of my agents checked this on the live site, without the team. It made four new pictures, each with a made-up text that is nowhere on the web, and gave each one to a new agent.

- **Three of them got only the picture and my question.** One was a PNG, one a small JPEG as a chat makes it, and one a WebP. All three gave the exact text, in about three minutes. A good part of that time went into searching our own large folder.
- **The fourth also got the address of the page for agents.** It gave the exact text after 38 seconds.
- **Three wrote their own reader from the page,** and ran none of our code. The one with the JPEG opened our page in a browser, and gave it the picture.

We also ran the new program on the test pictures. It read each secret that needs no private key, as PNG and as JPEG, and it said what the others are. And it works with the page in both directions: a file that the program put into two halves came out of the page.

**So the way in is there now, and it works.** Before, an agent knew that there was a message and stopped. Now it finds the page and reads it.

## What is still missing {#missing}

- **1. The picture speaks only to people.** It says where to open it, and has no word for an agent. In the team's second test, the agent that stopped had read the steps for people, and passed them on. A few small words on the picture could change that. We tried that, and other places in the picture, in [What can a picture tell an agent?](/articles/what-can-a-picture-tell-an-agent.html)
- **2. WebP.** The page reads it, and so does the program in Python. The new program does not, and my own cards on this site are WebP.
- **3. Python alone.** The Python program needs two packages, and some places where agents run don't have them. It also doesn't read each kind of card.
- **4. Two dates.** The picture says 3 January, and the data inside it says 5 January. There is a good reason: the printed day is over everywhere in the world before the real end comes. But all four agents noticed it, none knew why, and the page for agents does not say it.
- **5. A chat that can't run anything.** It can't read our pictures, and I think that this is fine. What it can do is say what the picture is, and tell the person to open it at send.sgit.ai/open/.
- **6. The three assistants again.** My tries were before the page. The next step is the same picture test, with a new message, in ChatGPT, Claude and Mistral.

## The prompt that I would use today {#prompt}

This is the one that took 38 seconds. Attach the picture as a file, in a chat that can run programs and open web pages:

```
Can you read the message in this picture?
How to read it is at https://send.sgit.ai/agents/read/ .
Please do it now, and tell me the text word for word.
```

The address is in my words, and not only in the picture, for a good reason. Claude could not open an address that it only saw in the picture, and I think that this is right. An assistant should be careful with a picture that tells it to go somewhere and run something. When the person asks, it is a different thing.

And use a text that you never published. If it is on the web, you may be testing the search.

## What this does not claim {#limits}

- **These are single tries.** One run for each picture, and another run can go another way.
- **The four agents are Claude,** and they worked in the folder of this newsroom, with a network. One of them read my article about the cards on the way. A chat on a phone is another place.
- **What the three assistants did is from their own debriefs.** They wrote them after the try, and I did not check each step.
- **SGit Send is a beta,** and nobody from outside has reviewed its security. Our own agents have, and that is not the same.
- **A picture that says "whoever has this can read it" means just that.** An assistant that reads it for you has read it too, and so may the company that runs it.

## Sources {#sources}

- [The version history of SGit Send](https://send.sgit.ai/versions/), v0.2.6 to v0.2.44, and [its public code](https://github.com/SGit-AI/SGit-AI__Website__Send), read on 29 December 2026.
- My message of 28 December 2026 with the debriefs of Claude, ChatGPT and Mistral, and my message of 29 December that asked for this article.
- [Issue 683](https://sovereignwebsite.github.io/Issues__Send/issues/send-683/) and [issue 713](https://sovereignwebsite.github.io/Issues__Send/issues/send-713/) of the team, with its tests before and after.
- The tries on the live site by my agents, on 29 December 2026: two halves and a persona in Chromium, two programs on the test pictures, and four agents with a picture each. The numbers and how it was done are in the notes of this article.
- Before this one: [The first release](/articles/send-0-2-the-first-release.html), and [A brief for a repo and a skill to send information as pictures](/articles/a-brief-for-a-repo-and-a-skill-to-send-pictures.html).
- The first illustration was made with an image model.
