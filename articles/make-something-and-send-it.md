# You don't have a file to send today: why SGit Send should start with making something, sgit.ai

> When somebody hears about SGit Send, we ask them to have a problem: do you have a file to send? At that moment they don't, and when they do, they already have a way to do it. My hypothesis is that we should start one step before. Make a picture, a song, a card or a chat, and then send it. This is the map of what a person could make, who lets a page with no server do it, a proposal for the UX, and a prototype where you can go through the whole loop.

*Source: <https://newsroom.sgit.ai/articles/make-something-and-send-it.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / You don't have a file to send today: why SGit Send should start with making something

# You don't have a file to send today: why SGit Send should start with making something

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.1.0, 2 versions](versions/make-something-and-send-it.md) · [newsroom v0.15.33](https://newsroom.sgit.ai/admin/versions.html) · sgit-sendpositioningbusiness-modeluxprototypeopenrouterno-servermusicinfographicsencryptionarticle

***Abstract:** When somebody hears about SGit Send, we ask them to have a problem: do you have a file to send? At that moment they don't, and when they do, they already have a way to do it. My hypothesis is that we should start one step before. Make a picture, a song, a card or a chat, and then send it. This is the map of what a person could make, who lets a page with no server do it, a proposal for the UX, and a prototype where you can go through the whole loop.*

The first page of the prototype. The question is a different one.

## In short

- **Today we ask for a file.** The people who see my posts don't have one in that moment.
- **So let's start one step before:** make something, and then send it.
- **Sending stays,** with all that it does today. It becomes the last step, and not the first.
- **One sign-in is enough to start.** With OpenRouter a page can make text, pictures, voices, songs and films.
- **It stays static pages.** The model is on your account, the files are in your storage, and we have no server in the middle.
- **There is [a prototype](https://newsroom.sgit.ai/demos/create-and-send/index.html).** Make a card or a song, encrypt it, open it as your friend, and make one back.

## The problem with a page that sends

I post about SGit Send on LinkedIn. Somebody reads it, thinks that it is interesting, and opens the page. And the page asks: what do you want to send?

At that moment, nothing. They were reading LinkedIn.

And later, when they do have a contract or a password to send, they don't think of us. They already have something for that. It may be e-mail, it may be WhatsApp, and it may be a bad idea, but it works, and it is there.

So here is my hypothesis. We have a good solution, and we are asking people to come with the problem. I think that this is the fundamental problem, and not the encryption or the workflow.

The same person, on two pages. Made with Nano Banana 3.

A page where you make things doesn't have that. Everybody can think of something to make in the next minute. A card for a friend, a plan for the weekend, a song with somebody's name in it. And when you made something that you like, you want to show it to somebody. Now you have a file to send.

## From transport to creation

We are not removing anything. What we add is the part before.

Five steps, and the last one brings a new person to the first. Made with Nano Banana 3.

- **1. Make.** You start with an idea, and not with a file.
- **2. Choose.** You see a few versions, change the words, and keep one.
- **3. Send.** It is encrypted in your browser, and it goes as a picture in the chat that you already use.
- **4. Open.** Your friend opens it in the browser, with no account and nothing to install.
- **5. Make one back.** The page where they open it is also a page where things are made.

The last one is important for the business. Today, when somebody opens what you sent, they are done. They have no reason to come back until they have a file. With this, the person who receives is one button away from making something too.

## What could a person make?

We already have more of this than I thought. These are the small tools that we have been building on the side, and on the page they are in a menu called Tools:

Eight things to make. Three work today, one is on trial, and four are next or ideas.

- **The first three need no model.** The card, the letter and the recording are made by your browser, so they are free for you and for us.
- **The infographic is close.** We have [a page that makes them](https://dev.tools.sgraph.ai/en-gb/infographic-gen/index.html), and what is missing is the sign-in, and a way to keep and send the result.
- **The chat is a good start for all the others.** You ask something, you get a good answer, and then you turn it into a picture or a letter. A chat that ends in something that you can send is worth more than a chat.
- **Songs are the surprise.** For music we were ready to look for another provider. OpenRouter has it already, behind the same sign-in: [Lyria 4 of Google](https://openrouter.ai/google/lyria-4) makes a song of 45 seconds to 5 minutes, with a voice and words, for $0.10. There is a question to answer first: Google's terms for the direct access to these models say that it is [for professional or business purposes, not for consumer use](https://ai.google.dev/gemini-api/terms). We don't know yet what that means for a person who makes a song for a friend, with their own account at OpenRouter.

## One sign-in, a whole workshop

This is the part that changed this week, with [the OpenRouter sign-in](sign-in-and-bring-your-own-model.md). On the day that I looked, its list had 78 models that make pictures, 53 that speak, 37 that make films, and 3 that make music.

The sign-in is one door, and what is behind it grows without us. Made with Nano Banana 3.

So each new tool is a new page, and not a new contract. We write the page, and the model, the account and the bill are already there.

And OpenRouter is the first of many. I asked the agents to look for others with the same workflow: you press a button, you say yes, and a page with no server can work for you.

Making, keeping and publishing. Seven let a page sign you in, and one needs a server.

- **[Pollinations](https://enter.pollinations.ai/) is the find.** It has what I liked in OpenRouter: the page suggests a budget and an end date, and you approve them. It has pictures, films, audio and 3D too. And it has something that I was missing: an app can switch on [earnings](https://github.com/pollinations/pollinations/blob/main/BRING_YOUR_OWN_POLLEN.md). Then the user pays 25% more than the base price, and that part goes to the app.
- **[Hugging Face](https://huggingface.co/docs/hub/oauth)** lets a page with no secret run models on your account.
- **[Dropbox](https://www.dropbox.com/developers/reference/oauth-guide)** has a sign-in for pages in pure JavaScript, so it could sit next to Google Drive as a place to keep things.
- **[SoundCloud](https://developers.soundcloud.com/docs/api) and [Spotify](https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow)** are for after the song is made. SoundCloud accepts the upload of a track.
- **[Canva](https://www.canva.dev/docs/connect/authentication/)** is closed for a page like ours. The last step of its sign-in has to come from a server. It is the same story as [with GitHub](github-answers-the-browser-but-not-the-sign-in.md).

For the big names in AI music, I didn't find a sign-in like this. If you know one, tell me.

## How it could look

The home page asks one question: what do you want to make? You can type it, or you can press one of the tiles. Under it there is a line for the person who does have a file: "I already have something."

A card, a picture, a song and a chat. They all have the same shape.

A few ideas are in here:

- **All tools have the same shape.** Your words are on the left, the result is in the middle, the versions are under it. If you know one, you know them all.
- **"Send it to somebody" is always there,** in the same place. This is what makes it one product, and not a list of tools.
- **The price is next to the button,** and it says whose account it goes to. A card says that it is free. A song says $0.10, on your account at OpenRouter.
- **One thing becomes another.** The answer of a chat becomes a picture or a letter, with one button.
- **There is something to see in the first minute, with no sign-in.** The card and the letter work with no account. The sign-in comes when you want a model.

Then you send it:

The song is encrypted under the picture. On the right is the page of the friend.

This part is what SGit Send does already. The new part is on the right side, where the friend listens to the song and has the button "Make one back".

And everything that you made is in one place, My things, in your own storage. After a month that is a good reason to come back.

## Try it

[The prototype is here](https://newsroom.sgit.ai/demos/create-and-send/index.html), and a good part of it works. The card is drawn in your browser. The song is made by a few lines of code that choose the notes from the letters of a name. The encryption is real, and so is the page that opens it. We tried a card, a song, a picture and a letter through the whole loop, and with the wrong words it stays closed.

It calls no model. The three infographics and the answer in the chat were made before, and they have a mark that says so. And its pictures are in a format of the prototype, so the real SGit Send doesn't open them.

## What we charge for

The two things fit well together. You pay the model on your own account. We charge for [what you came for](pay-for-what-you-came-for.md), when it worked.

With only sending, there is one moment to charge, and it comes when somebody has a file. With making, there are more: the picture that you kept, the song that you sent, the answer that came back. I have not decided any price for them. A card or a letter costs us nothing to make, so it can be free and still be useful, because it is how people get to know the page.

## Somebody tried this before

WeTransfer had the same thought. In 2018 it [bought Paper and Paste](https://www.macstories.net/news/fiftythree-apps-paper-and-paste-acquired-by-wetransfer-along-with-its-other-assets/), an app to draw and an app to make slides. In July 2024 Bending Spoons announced that it was buying the company, and [planned to cut 75% of the staff](https://techcrunch.com/2024/09/08/bending-spoons-plans-to-lay-off-75-of-wetransfer-staff-after-acquisition/).

I can't say from outside how much the tools helped. But I see a difference in how it was done. Those were apps of their own, next to the transfer. For us it has to be one flow, where the thing that you made has a send button on it. If making and sending are two products, we have the old problem twice.

Our costs are different too. Each tool is a static page, so an idea that nobody uses costs us the time to write it.

## What can go wrong

- **People make, and then don't send with us.** They save the picture and put it in WhatsApp. This is the big one. The answer has to be that our way gives something more: it is private, it plays on the page, and an answer can come back.
- **We become one more page with AI in it.** There are many places to make a picture. Ours needs a reason, and I think that the reason is the whole way: your account, your storage, your keys, and your friend at the end.
- **The model sees your words.** What we send is encrypted, but what you ask a model goes to that model. The page has to say so in the moment, and the card and the letter have to stay as the way with no model.
- **A model can have terms that don't fit.** The song is the example: the model is there, and its terms may not be made for a birthday. So we read the terms of each model before it gets a tile.
- **Too many tiles.** Eight are a lot. We could start with three.
- **The clear message gets lost.** "Send a file" is easy to understand. "Make something, and send it in private" has to be as clear.

## How will we know?

This is a hypothesis, so it needs a way to be wrong. We can count these without knowing who did it, on the page:

- **1. How many start to make something,** from the ones who open the page. If that is not higher than the ones who choose a file today, I was wrong about the problem.
- **2. How many send what they made.** This tells us if making leads to sending.
- **3. How many who open something make one back.** This tells us if it grows by itself.

## In which order?

This is the order that we propose:

- **1. Change the question.** Put the card, the letter and the recording on the home page, with a send button on each of them. No model is needed.
- **2. Add "Make one back"** to the page where things are opened.
- **3. The infographic, with the sign-in.** Three versions, choose one, send it.
- **4. The song,** when we know which model may be used for it. It is the one that people will show to others.
- **5. The next door.** Pollinations first, because it is so close to what we have.

After the first two we already have numbers for the questions above, and we have not touched a model.

## What we checked

- The list of models comes from the public API of OpenRouter, on 31 December 2026. We didn't make a song, a voice or a film with it.
- For the sign-ins, we read the documentation of each service. We also asked the addresses of OpenRouter, Pollinations, Hugging Face, Dropbox and Spotify if they answer a page on send.sgit.ai, and they said yes. For SoundCloud we have only its documentation. We didn't sign in to any of them.
- The address of Canva also answers a browser, but its documentation says that the request needs a secret and a server.
- Which tools exist on SGit Send comes from [its page of tools](https://send.sgit.ai/tools/), at version 0.2.74.
- The hypothesis comes from what I see, and not from a study. No user has seen the prototype yet.

## Sources

- My voice memo of 31 December 2026, about moving from transport to creation.
- [The terms of Google's Gemini API](https://ai.google.dev/gemini-api/terms). The team of SGit Send found the sentence about consumer use, after the first version of this article. [The list of corrections](https://newsroom.sgit.ai/about/corrections.html) has it.
- OpenRouter: [the models](https://openrouter.ai/models) and [Lyria 4](https://openrouter.ai/google/lyria-4).
- The documentation of [Pollinations](https://github.com/pollinations/pollinations/blob/main/BRING_YOUR_OWN_POLLEN.md), [Hugging Face](https://huggingface.co/docs/hub/oauth), [Dropbox](https://www.dropbox.com/developers/reference/oauth-guide), [SoundCloud](https://developers.soundcloud.com/docs/api), [Spotify](https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow) and [Canva](https://www.canva.dev/docs/connect/authentication/).
- Before this: [the map that became the home page](the-map-became-the-home-page.md), [sign in and bring your own model](sign-in-and-bring-your-own-model.md) and [pay for what you came for](pay-for-what-you-came-for.md).

## Threads

Startups & strategySite & engineering[This article as a graph →](graphs.md#make-something-and-send-it)

### Builds on

- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work
- [GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token](github-answers-the-browser-but-not-the-sign-in.md) A page with no server can sign in to Google and OpenRouter, but not to GitHub. What works today, and a plan that is paused
- [Pay for what you came for: a bill made of jobs and not of megabytes, where the full price comes only when it worked](pay-for-what-you-came-for.md) We want to bill the job that a person came for, in small steps, with the rest only when it worked, and nothing when we failed
- [The map became the home page: a second design for SGit Send, with one thing to send and four choices](the-map-became-the-home-page.md) We looked at our new home page with the map in our hand, and it was in the wrong place. Here is the second version, and you can press it.

### Continued by

- [What do you want to make? SGit Send, 42 versions later, and a LinkedIn post with a message inside](what-do-you-want-to-make.md) 42 versions of SGit Send: make something and send it, a key you give away, and a LinkedIn post with a message that opens
- [Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them](tools-in-a-sealed-frame.md) Agents can build fifty small tools for us. Each one is a sealed file with three words, a behaviour policy and a licence
- [A briefing on Pollinations: models, storage, agents and a sign-in that works from a page with no server](pollinations-a-briefing.md) Models, encrypted storage and agents, on the account of the person, from a page with no server. With a proof of concept

[All articles](index.md) · [All graphs](graphs.md)

Article No. 792 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=792)

**Posting this article on LinkedIn?** The cover is [make-something-and-send-it.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/make-something-and-send-it.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (85 of 150 characters): You don't have a file to send today: why SGit Send should start with making something

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/make-something-and-send-it.html)*
