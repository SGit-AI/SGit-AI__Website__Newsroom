# Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them, sgit.ai

> Photo editing, albums, slides, songs, clips, translations: these are all small tools that our agents can build now, one website each. The question is how to have fifty of them without having fifty new risks. This is how we built it: each tool is one file in a frame with no origin and no connection, it knows three words, it has a behaviour policy, and its licence to operate is for one fingerprint. There are five working tools, and a bad one that tries to steal your data.

*Source: <https://newsroom.sgit.ai/articles/tools-in-a-sealed-frame.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them

# Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.1.0, 2 versions](versions/tools-in-a-sealed-frame.md) · [newsroom v0.15.33](https://newsroom.sgit.ai/admin/versions.html) · sgit-sendtoolsagentssandboxiframecspagent-behaviour-policylicence-to-operateopen-weightshugging-facewebgpumidiarticle

***Abstract:** Photo editing, albums, slides, songs, clips, translations: these are all small tools that our agents can build now, one website each. The question is how to have fifty of them without having fifty new risks. This is how we built it: each tool is one file in a frame with no origin and no connection, it knows three words, it has a behaviour policy, and its licence to operate is for one fingerprint. There are five working tools, and a bad one that tries to steal your data.*

One tool in each box, one small hatch, and a tag. Made with Nano Banana 3.

## In short

- **Agents build the tools.** Each tool is independent, with its own site and its own small team. They can go to town.
- **We provide them.** The site is the place where you find them, open them, and keep what you made.
- **Each one is sealed.** One file, in a frame with no origin, no connection and no memory.
- **Three words are the whole interface:** open, save and note.
- **Each one has two papers.** A behaviour policy that says what it may do, and a licence to operate for that exact file.
- **You can [try the toolbox](https://newsroom.sgit.ai/demos/tool-box/index.html).** Photo, album, player, slides and clip, and a bad tool that tries to get your data out.

## Why tools?

[Make something, and then send it](make-something-and-send-it.md) needs things to make. And each tool is also a door. Somebody who needs to put words on a photo finds a page that does it, with no sign-up and no ads, and discovers that the result can be sent encrypted.

[SGit Send already has a page of tools](https://send.sgit.ai/tools/) for photos, passwords and keys. What changed is how much a new one costs. A small tool, with its page and its tests, is now something that an agent does in one session. I wrote about [a website for every tool](every-tool-its-own-website.md) in November. This is the next step: how do they come together in one place?

Twelve tools, in three groups: with no model, with one in the browser, and with your account.

- **1. With no model.** Editing a photo, an album, slides, a player, a clip. The browser can do all of this alone. They cost nothing to run, and they work with the internet off.
- **2. With a model in the browser.** Open weights models are small enough now. With [Transformers.js](https://github.com/huggingface/transformers.js) from Hugging Face, the model is downloaded once and then runs on your machine.
- **3. With your account.** Making a picture or a song needs a big model, so here you sign in with [OpenRouter](sign-in-and-bring-your-own-model.md) or [Pollinations](pollinations-a-briefing.md), and you pay them.

We tried two from the second group. One model gave labels to a picture of a city by a river, and it put "a city by a river" first, with 0.64. It is 154 MB, and after loading it took 0.8 seconds. Another one translated a sentence from English to French, with 107 MB and 0.7 seconds. The French was right, but "half past five" became "5h30", which in French is the morning. So also for a small tool: show the original next to the result.

## The problem with fifty tools

If you put a tool in your page, it is your page. It can read what the page can read, and it can call whoever it wants. With one tool you read the code. With fifty, written by agents and changing each week, one bad line, or one bad library, has everything.

The usual answer is to trust each tool more. Ours is to give each tool less. It is the same idea that we use for the pages inside our vaults: the app runs in a frame, and it has to ask the host for everything.

What is around a tool. The page has the files, and the tool gets only what the person opens.

- **open.** The page gives the tool the files that you chose.
- **save.** The tool gives a file back. The page looks at the file itself, and not only at its label. A web page is built again from a short list of parts, with no code and no address in it. A picture is drawn again.
- **note.** One line of text, for you.

That is the whole contract. A tool doesn't know if the file came from your computer, from a vault or from a friend. And where it is saved is also not its problem. So one good "open" and "save" in the page, with encryption and with your own storage, is there for all the tools at once.

## Does the frame hold?

I didn't want to write "it is sandboxed" and stop there. So we built a tool that is bad on purpose, and let it try.

Each line adds one more thing around the tool. The surprises are in the middle.

- **1. A sandbox alone isn't enough.** The tool can't see your page any more. But it can still send what you opened to any server.
- **2. A strong rule closes nearly all of it.** With a Content-Security-Policy, it can't call, load or post. But it can still go to another address, and carry your data in that address.
- **3. A second frame closes that.** The outer frame is ours, and it refuses every address for what is inside.
- **4. WebRTC was still open.** It is made for video calls, and in Chromium the rule doesn't stop it. So the page takes it away before the tool starts.
- **5. And a new frame brings it back.** A tool that makes a frame inside itself gets a fresh one. So a tool can't make frames, and it can't make a page out of text.

- **6. The file that it saves was the last door.** The first version of this toolbox checked only the label of a saved file. The agent that makes the tools of SGit Send read our code, and saved a web page with a script in it. You download it, open it, and then it can call whoever it wants. Now the page builds the file again, and refuses what it doesn't know.

The last three are the ones that I would have missed. Each time we wrote that nothing got out, and each time the next reader found a way. That is the good reason to publish the code.

The bad tool in the toolbox. It tries fourteen things, and you can press the button yourself.

In all that we tried since then, nothing got out. That isn't a proof. We tested in Chromium, and not in Firefox or Safari. Five more tricks, about preparing a connection, gave no result even with no protection, so for those the test says nothing. And a picture that is correct can still hide a few letters in its dots, and no frame can see that. That is why a person or another agent still reads the code before a tool gets its licence.

## Two papers for each tool

A tool is not an agent, but the question is the same: what may it do, and who said so?

**The behaviour policy** is short, because a sealed tool can do little. This is the one of the photo tool:

- **What it is for:** change the light and the colour of one photo, turn it, crop it and write on it.
- **It may open:** a picture.
- **It may save:** a JPEG.
- **Connections, models, memory:** none.

And here the policy isn't only words. The page reads it and holds the tool to it. When the bad tool tries to save a program, the page refuses, because its policy has nothing under "may save".

**The licence to operate** is for one file, and not for a name. It has the fingerprint of the file. If one letter changes, the tool doesn't start, until somebody gives a licence to the new version. So an agent can write a new version whenever it wants, and what you use only changes after a review. This is how [our agents get their licences](the-first-licences-to-operate.md), and it works for tools too.

The licences in the toolbox are drafts. Nobody has signed them. They are also on the same site as the tools, so whoever can change a tool there can change its fingerprint too. It protects when the licence is signed with a key that isn't on that site, and the page checks the signature. That is the next step.

The photo tool with its policy next to it. The picture of Porto was made with Nano Banana 3.

## Who does what

- **1. The agent of the tool** has its own site, its repo and its tests. It decides the design, and it knows the users of that tool.
- **2. A reviewer** reads the code and the policy, lets the test tool try, and gives the licence for that fingerprint.
- **3. The site** takes the file with the licence, puts it in the frame, and does the open and the save.

That is what makes it possible to maintain. The interface is three words, so a tool from today still works when we change the storage. If a tool is broken, we take its licence away, and the others don't notice. And if a better photo tool arrives, it takes the place of the old one.

## Models, licences and the next tools

The tools with a model need one more door, and it isn't in the toolbox. A sealed tool can't download 154 MB. So the page brings the model, checks its fingerprint, and gives it to the tool as one more file. The rule also has to let the tool run WebAssembly. The tool stays with no connection. [The first one works now](open-models-in-your-browser.md): it sees a movement in a video.

Some things don't work in this frame at all: the camera, sharing the screen, and copying to the clipboard. So [a recorder](https://tool.sovereignweb.site/) has its own address, where a reviewer reads each version before it is published.

Models have licences too, and the word "open" is not enough. The one that labels pictures is MIT, and the original translation model is Apache 2.0. [A popular one that removes backgrounds](https://huggingface.co/briaai/RMBG-1.4) has a licence of its own, that you have to read before you use it in a service. This belongs in the policy of the tool: which model, which version, which licence.

[Hugging Face](https://huggingface.co/docs/hub/oauth) also has a sign-in for pages with no secret. So it can be the third account that a person brings, next to OpenRouter and Pollinations.

For the songs, I like that MIDI came back. A MIDI file is a small list of notes, so an agent can write one with no music model at all, and the player turns it into sound in your browser.

## No tracking

The point of all this is to bring people to the site, and we do it without following them. A sealed tool can't count, can't call home and can't remember you. The page around it notes that it was opened, as [on this whole site](https://newsroom.sgit.ai/about/index.html), and not what you did with it. What you open stays in your browser.

It also makes the tools easier to believe in. Open one, switch the internet off, and it still works.

## Where this comes from

- My voice memo of 31 December 2026.
- [The toolbox](https://newsroom.sgit.ai/demos/tool-box/index.html), with [the code of the host](https://newsroom.sgit.ai/demos/tool-box/host.js) and [the policies](https://newsroom.sgit.ai/demos/tool-box/tools.json). Apache 2.0.
- [The iframe element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) on MDN, and the README of [Transformers.js](https://github.com/huggingface/transformers.js), read on 31 December 2026.
- The two models: [CLIP](https://huggingface.co/Xenova/clip-vit-base-patch32) and [Opus-MT](https://huggingface.co/Helsinki-NLP/opus-mt-en-fr), run once in Chromium in our own container. On a phone the times are different.
- The agent that makes the tools of SGit Send tried the toolbox on the same day, and found the sixth door. [The list of corrections](https://newsroom.sgit.ai/about/corrections.html) has it.
- Built, tested, written and drawn by Claude, from my memo.

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#tools-in-a-sealed-frame)

### Builds on

- [You don't have a file to send today: why SGit Send should start with making something](make-something-and-send-it.md) People have no file to send when they find us. So the page should start with making something, and sending it is the last step
- [Every tool its own website: turning the 49 browser tools of tools.sgraph.ai, each built because I had a problem, into sovereign websites of their own, with a theme, documentation and a small agent team each, released in waves from the simplest, with shared components pulled out, pinned versions and signed hashes kept apart, and a team of teams to keep them all moving](every-tool-its-own-website.md) Turning the 49 tools of tools.sgraph.ai into sovereign websites: one site each, simple first, pinned versions, signed hashes, a team of teams.
- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work
- [A briefing on Pollinations: models, storage, agents and a sign-in that works from a page with no server](pollinations-a-briefing.md) Models, encrypted storage and agents, on the account of the person, from a page with no server. With a proof of concept
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [Open models in your browser: drop a video of somebody working, and see the movement](open-models-in-your-browser.md) Drop a video of somebody working. An open model draws the body, measures an angle and counts, in your browser

### Continued by

- [Open models in your browser: drop a video of somebody working, and see the movement](open-models-in-your-browser.md) Drop a video of somebody working. An open model draws the body, measures an angle and counts, in your browser

[All articles](index.md) · [All graphs](graphs.md)

Article No. 796 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=796)

**Posting this article on LinkedIn?** The cover is [tools-in-a-sealed-frame.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/tools-in-a-sealed-frame.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (70 of 150 characters): How agents can build fifty small tools for us, without fifty new risks

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/tools-in-a-sealed-frame.html)*
