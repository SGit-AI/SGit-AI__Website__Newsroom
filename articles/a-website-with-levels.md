# A website with levels: if nobody plays level 1, nobody will ask for level 2, sgit.ai

> A lot of our pages are designed for people who already want more. Keep it in your Drive, connect your model, open a vault. But if somebody never sent one small file, why would they ask how to send a large one? So I want the website to have levels. Each level solves a problem that you only have because you used the one before, and the whole page changes with what your persona has done and connected. These are the five levels that I see in SGit Send today, the question that opens each one, where we put level 3 in front of level 1, and how we find out if anybody is playing.

*Source: <https://newsroom.sgit.ai/articles/a-website-with-levels.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A website with levels: if nobody plays level 1, nobody will ask for level 2

# A website with levels: if nobody plays level 1, nobody will ask for level 2

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2027-01-01 · [article v1.0.0](versions/a-website-with-levels.md) · [newsroom v0.15.35](https://newsroom.sgit.ai/admin/versions.html) · uxonboardinglevelspersonasprogressive-disclosuresgit-sendgoogle-driveopenroutervaultsproductarticle

***Abstract:** A lot of our pages are designed for people who already want more. Keep it in your Drive, connect your model, open a vault. But if somebody never sent one small file, why would they ask how to send a large one? So I want the website to have levels. Each level solves a problem that you only have because you used the one before, and the whole page changes with what your persona has done and connected. These are the five levels that I see in SGit Send today, the question that opens each one, where we put level 3 in front of level 1, and how we find out if anybody is playing.*

Five rooms, and every door is open. Made with Nano Banana 3.

## In short

- **A website can have levels, like a game.** Each one has its own features and its own way to look.
- **Level 1 has to be great by itself.** It works the second you arrive, with [the persona that you always have](you-always-have-a-persona.md).
- **What opens a level is a question that you ask.** "Can I send something larger?" "Can I have this on my phone too?"
- **If level 1 isn't played, level 2 doesn't matter.** It solves the same problem for somebody who has more of it.
- **The whole page should change,** and not only one button.
- **The doors stay open.** Who knows what they want goes straight there.
- **Our job now is level 1.** Get it used.

## We design for people with things

I keep coming back to this idea of people with things. They have files, contacts, projects, and two laptops and a phone. They want folders, sync, history and search.

I still feel that a lot of our website is made for them. It is natural, because we are like that. When you build a product you live in its last level.

But look at who arrives. They came from a link, they have thirty seconds, and they have one thing in their hand: a photo, a password, a PDF. **If they never share one megabyte, they won't want to share twenty, or a hundred.** And if they never ask how to keep this on another machine, they probably don't need Google Drive.

The problem that level 2 solves is the same one as in level 1. There is only more of it.

## Five levels

Here is how I see it with what exists in [SGit Send](https://send.sgit.ai/) today:

Five levels of SGit Send, and the question that opens the next one. Limits of v0.2.84.

**Level 1: you arrive.** You have a persona and a key. You can send a file of up to 20 MB in a picture, pass on a password, make a card, write a letter, record something, and open what you got. There is no sign-in, and for the picture nothing goes to a server.

**Level 2: you come back.** You want to find what you sent, and who you sent it to. So you keep your persona in this browser and you give it a name. Now there are contacts and a list.

**Level 3: you want it in your own place.** "I don't want to drop a 20 MB picture on somebody." "I want this on my phone too." You connect your Google Drive. The files can have up to 100 MB, the other person gets a small picture, and you can take the file back.

**Level 4: you bring your tools.** You connect [your OpenRouter account](sign-in-and-bring-your-own-model.md), and the website has models, on your bill and with your limit. Today they answer questions, and make pictures, text and sound that you can send. The next step is that they work with what you already have here.

**Level 5: you work with others.** People and agents share a vault, with its history and its keys.

These are different states of work. Level 1 and level 2 are there, as trials. Level 3 is there too, and parts of it still [need a person with a real Google account](https://github.com/SovereignWebsite/Issues__Send/issues/1162) to try them. Level 4 is on trial, on websites of ours that stand beside SGit Send. For level 5 you need an access key that a person gives you by hand, so nobody can walk in alone yet.

## Level 3 in front of level 1

It is easy to get the order wrong. We did it.

Today an AI agent walked through our workflows, step by step, and wrote down where a person would stop. One of the places is on the first workflow that we have. The home page says "No account needed". You choose a file. And the large button of the next screen says "Sign in with Google and send".

The way without an account is there, one press away. But we put the button of level 3 in front of somebody who was in the middle of level 1.

A sketch of the same screen for two people. This is an idea, and not how it looks today.

With levels, the page knows better. The file has 2 MB and nobody connected a Drive, so the button says "Put it in a picture". Another persona has a Drive and a file of 60 MB, and for them the button is the Drive.

## The page looks at what you have

How does the website know the level? It looks at the persona. I don't want a form with "are you a beginner or an expert?".

- **What did you do?** One file sent, or two hundred.
- **What do you have?** Contacts, a second device, a vault.
- **What did you connect?** Google Drive, OpenRouter, others later.
- **What did you choose?** Language, colours, more on the screen or less.

All of it is in your browser. The page changes there, and nobody has to tell a server which level you are on.

**And it should be the entire page.** At level 1 the home page is one question: what do you want to send? At level 2 it starts with your people and what you sent. At level 4 there is a place to ask, and you choose what it can see. It is the same website with the same address, and two people who sit side by side see two different things.

This is where having everything on the client side pays off. A new page for level 2 is a few files. We can try it with some personas, look at it, and throw it away tomorrow.

## The rules that I want

- **1. Every level is complete.** You can stay at level 1 for years and never feel that something is missing.
- **2. No locks.** The levels say what we show first. Somebody who arrives with a 90 MB film goes to Google Drive in one press.
- **3. One new thing at a time,** and when you need it. The moment to talk about Google Drive is when the file is too large.
- **4. The page says what changed.** "You have contacts now, so they are here."
- **5. You can go back.** If you liked the small page, you keep the small page.

## Others did parts of this

Jakob Nielsen wrote about [progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/) in 2006: "Initially, show users only a few" of the options, and offer the others when somebody asks.

Stack Overflow has [privileges](https://stackoverflow.com/help/privileges) that come with reputation. You earn points, and you can do more.

And SGit Send already has [six badges](https://github.com/SovereignWebsite/Issues__Send/issues/316), for things like the first secret that you encrypted, or the first key that you compared with somebody.

What I want is close to the first one. A game gives you the next level because you won. **Here you get it because you need it.** The badges can stay as the fun part.

## Is anybody playing?

That is the real question, and levels make it easier to ask. In place of "do people like the site?", there is one number for each door:

- **Level 1:** how many personas made something, and how many of the things were opened by somebody else?
- **Level 2:** how many came back on another day?
- **Level 3:** how many connected a place of their own after a file was too large?
- **Level 4 and 5:** how many connected a model, or shared a vault?

We can count only some of these today. SGit Send counts steps and not people, and it has to stay like that. I have no numbers to show you yet. If the first one is small, then we know where to work, and it is not on level 4.

## The same for your website

This works for any product where people have to sign up to see what it does. What is your level 1? What can somebody do in the first thirty seconds that is worth something to them, and with no account?

Then, what is the question that they ask next? That is your level 2, and the place for your connectors, your team features and your price.

We sell this too: the persona from the first second, the levels, and the connections to Google Drive, OpenRouter and the vaults, [as components that you can use](clone-it-and-use-it.md) and with our help to make them yours. It runs in the browser, so you can have all of this without a back end for it. [Talk to me](https://sgit.ai/about/index.md) if you want it.

## Next: who tests the levels?

If there are many personas and five levels, then somebody has to walk through all of them, again and again. That is a job for synthetic users, and it is what I want to write about next.

## Sources

- My voice memo of 1 January 2027.
- [SGit Send](https://send.sgit.ai/) v0.2.84, its pages and its list of features, read on 1 January 2027: 20 MB in a picture, 100 MB through Google Drive.
- A walk through the workflows of v0.2.84 by one of our AI agents, 1 January 2027. Where a person would stop is its judgement, and no person was asked. The walk gets its own article.
- [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/), Nielsen Norman Group, and [Privileges](https://stackoverflow.com/help/privileges), Stack Overflow.

## Threads

Startups & strategySite & engineering[This article as a graph →](graphs.md#a-website-with-levels)

### Builds on

- [You always have a persona: a website where nobody is anonymous and nobody has signed up](you-always-have-a-persona.md) No visitor, no sign-up. You open the page and you are somebody: a name, a pair of keys, and a place for what you make
- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work
- [Clone it and use it: we want people to build on top of our repositories, and here is what a clone needs today](clone-it-and-use-it.md) We tried six of our repositories as an outsider would. What a clone needs, and how it becomes a business

### Continued by

- [Where am I, how did I get here, and what comes next? Why we need to map the user journeys](map-the-user-journeys.md) Each page should say which journeys go through it, how you got there, what comes next, and who has signed it
- [QA keeps the documentation true: synthetic users walk the site, and an AI says if the change was the one we wanted](qa-keeps-the-documentation-true.md) Synthetic users walk the site, an AI says if a change was wanted, and the same walk makes the documentation. With the brief
- [You always have a persona: a website where nobody is anonymous and nobody has signed up](you-always-have-a-persona.md) No visitor, no sign-up. You open the page and you are somebody: a name, a pair of keys, and a place for what you make

[All articles](index.md) · [All graphs](graphs.md)

Article No. 801 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=801)

**Posting this article on LinkedIn?** The cover is [a-website-with-levels.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-website-with-levels.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (68 of 150 characters): If nobody plays level 1 of your website, nobody will ask for level 2

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-website-with-levels.html)*
