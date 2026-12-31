---
title: Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them
date: 2026-12-31
author: Dinis Cruz
author_url: /about/index.html
summary: Photo editing, albums, slides, songs, clips, translations: these are all small tools that our agents can build now, one website each. The question is how to have fifty of them without having fifty new risks. This is how we built it: each tool is one file in a frame with no origin and no connection, it knows three words, it has a behaviour policy, and its licence to operate is for one fingerprint. There are five working tools, and a bad one that tries to steal your data.
version: v0.15.33
license: https://creativecommons.org/licenses/by/4.0/
tags: sgit-send, tools, agents, sandbox, iframe, csp, agent-behaviour-policy, licence-to-operate, open-weights, hugging-face, webgpu, midi, article
status: published
---

!shot tsf-hero.webp | images/ | One tool in each box, one small hatch, and a tag. Made with Nano Banana 3. | 1600 | figure

## In short {#in-short}

- **Agents build the tools.** Each tool is independent, with its own site and its own small team. They can go to town.
- **We provide them.** The site is the place where you find them, open them, and keep what you made.
- **Each one is sealed.** One file, in a frame with no origin, no connection and no memory.
- **Three words are the whole interface:** open, save and note.
- **Each one has two papers.** A behaviour policy that says what it may do, and a licence to operate for that exact file.
- **You can [try the toolbox](https://newsroom.sgit.ai/demos/tool-box/index.html).** Photo, album, player, slides and clip, and a bad tool that tries to get your data out.

## Why tools? {#why}

[Make something, and then send it](/articles/make-something-and-send-it.html) needs things to make. And each tool is also a door. Somebody who needs to put words on a photo finds a page that does it, with no sign-up and no ads, and discovers that the result can be sent encrypted.

[SGit Send already has a page of tools](https://send.sgit.ai/tools/) for photos, passwords and keys. What changed is how much a new one costs. A small tool, with its page and its tests, is now something that an agent does in one session. I wrote about [a website for every tool](/articles/every-tool-its-own-website.html) in November. This is the next step: how do they come together in one place?

!shot tsf-map.webp | images/ | Twelve tools, in three groups: with no model, with one in the browser, and with your account. | 1600 | figure

- **1. With no model.** Editing a photo, an album, slides, a player, a clip. The browser can do all of this alone. They cost nothing to run, and they work with the internet off.
- **2. With a model in the browser.** Open weights models are small enough now. With [Transformers.js](https://github.com/huggingface/transformers.js) from Hugging Face, the model is downloaded once and then runs on your machine.
- **3. With your account.** Making a picture or a song needs a big model, so here you sign in with [OpenRouter](/articles/sign-in-and-bring-your-own-model.html) or [Pollinations](/articles/pollinations-a-briefing.html), and you pay them.

We tried two from the second group. One model gave labels to a picture of a city by a river, and it put "a city by a river" first, with 0.64. It is 154 MB, and after loading it took 0.8 seconds. Another one translated a sentence from English to French, with 107 MB and 0.7 seconds. The French was right, but "half past five" became "5h30", which in French is the morning. So also for a small tool: show the original next to the result.

## The problem with fifty tools {#problem}

If you put a tool in your page, it is your page. It can read what the page can read, and it can call whoever it wants. With one tool you read the code. With fifty, written by agents and changing each week, one bad line, or one bad library, has everything.

The usual answer is to trust each tool more. Ours is to give each tool less. It is the same idea that we use for the pages inside our vaults: the app runs in a frame, and it has to ask the host for everything.

!shot tsf-frame.webp | images/ | What is around a tool. The page has the files, and the tool gets only what the person opens. | 1600 | figure

- **open.** The page gives the tool the files that you chose.
- **save.** The tool gives a file back. The page looks at the file itself, and not only at its label. A web page is built again from a short list of parts, with no code and no address in it. A picture is drawn again.
- **note.** One line of text, for you.

That is the whole contract. A tool doesn't know if the file came from your computer, from a vault or from a friend. And where it is saved is also not its problem. So one good "open" and "save" in the page, with encryption and with your own storage, is there for all the tools at once.

## Does the frame hold? {#test}

I didn't want to write "it is sandboxed" and stop there. So we built a tool that is bad on purpose, and let it try.

!shot tsf-leak.webp | images/ | Each line adds one more thing around the tool. The surprises are in the middle. | 1600 | figure

- **1. A sandbox alone isn't enough.** The tool can't see your page any more. But it can still send what you opened to any server.
- **2. A strong rule closes nearly all of it.** With a Content-Security-Policy, it can't call, load or post. But it can still go to another address, and carry your data in that address.
- **3. A second frame closes that.** The outer frame is ours, and it refuses every address for what is inside.
- **4. WebRTC was still open.** It is made for video calls, and in Chromium the rule doesn't stop it. So the page takes it away before the tool starts.
- **5. And a new frame brings it back.** A tool that makes a frame inside itself gets a fresh one. So a tool can't make frames, and it can't make a page out of text.

- **6. The file that it saves was the last door.** The first version of this toolbox checked only the label of a saved file. The agent that makes the tools of SGit Send read our code, and saved a web page with a script in it. You download it, open it, and then it can call whoever it wants. Now the page builds the file again, and refuses what it doesn't know.

The last three are the ones that I would have missed. Each time we wrote that nothing got out, and each time the next reader found a way. That is the good reason to publish the code.

!shot tsf-bad.webp | images/ | The bad tool in the toolbox. It tries fourteen things, and you can press the button yourself. | 1600 | figure

In all that we tried since then, nothing got out. That isn't a proof. We tested in Chromium, and not in Firefox or Safari. Five more tricks, about preparing a connection, gave no result even with no protection, so for those the test says nothing. And a picture that is correct can still hide a few letters in its dots, and no frame can see that. That is why a person or another agent still reads the code before a tool gets its licence.

## Two papers for each tool {#papers}

A tool is not an agent, but the question is the same: what may it do, and who said so?

**The behaviour policy** is short, because a sealed tool can do little. This is the one of the photo tool:

- **What it is for:** change the light and the colour of one photo, turn it, crop it and write on it.
- **It may open:** a picture.
- **It may save:** a JPEG.
- **Connections, models, memory:** none.

And here the policy isn't only words. The page reads it and holds the tool to it. When the bad tool tries to save a program, the page refuses, because its policy has nothing under "may save".

**The licence to operate** is for one file, and not for a name. It has the fingerprint of the file. If one letter changes, the tool doesn't start, until somebody gives a licence to the new version. So an agent can write a new version whenever it wants, and what you use only changes after a review. This is how [our agents get their licences](/articles/the-first-licences-to-operate.html), and it works for tools too.

The licences in the toolbox are drafts. Nobody has signed them. They are also on the same site as the tools, so whoever can change a tool there can change its fingerprint too. It protects when the licence is signed with a key that isn't on that site, and the page checks the signature. That is the next step.

!shot tsf-box.webp | images/ | The photo tool with its policy next to it. The picture of Porto was made with Nano Banana 3. | 1600 | figure

## Who does what {#who}

- **1. The agent of the tool** has its own site, its repo and its tests. It decides the design, and it knows the users of that tool.
- **2. A reviewer** reads the code and the policy, lets the test tool try, and gives the licence for that fingerprint.
- **3. The site** takes the file with the licence, puts it in the frame, and does the open and the save.

That is what makes it possible to maintain. The interface is three words, so a tool from today still works when we change the storage. If a tool is broken, we take its licence away, and the others don't notice. And if a better photo tool arrives, it takes the place of the old one.

## Models, licences and the next tools {#next}

The tools with a model need one more door, and it isn't in the toolbox. A sealed tool can't download 154 MB. So the page brings the model, checks its fingerprint, and gives it to the tool as one more file. The rule also has to let the tool run WebAssembly. The tool stays with no connection. [The first one works now](/articles/open-models-in-your-browser.html): it sees a movement in a video.

Some things don't work in this frame at all: the camera, sharing the screen, and copying to the clipboard. So [a recorder](https://tool.sovereignweb.site/) has its own address, where a reviewer reads each version before it is published.

Models have licences too, and the word "open" is not enough. The one that labels pictures is MIT, and the original translation model is Apache 2.0. [A popular one that removes backgrounds](https://huggingface.co/briaai/RMBG-1.4) has a licence of its own, that you have to read before you use it in a service. This belongs in the policy of the tool: which model, which version, which licence.

[Hugging Face](https://huggingface.co/docs/hub/oauth) also has a sign-in for pages with no secret. So it can be the third account that a person brings, next to OpenRouter and Pollinations.

For the songs, I like that MIDI came back. A MIDI file is a small list of notes, so an agent can write one with no music model at all, and the player turns it into sound in your browser.

## No tracking {#tracking}

The point of all this is to bring people to the site, and we do it without following them. A sealed tool can't count, can't call home and can't remember you. The page around it notes that it was opened, as [on this whole site](https://newsroom.sgit.ai/about/index.html), and not what you did with it. What you open stays in your browser.

It also makes the tools easier to believe in. Open one, switch the internet off, and it still works.

## Where this comes from {#sources}

- My voice memo of 31 December 2026.
- [The toolbox](https://newsroom.sgit.ai/demos/tool-box/index.html), with [the code of the host](https://newsroom.sgit.ai/demos/tool-box/host.js) and [the policies](https://newsroom.sgit.ai/demos/tool-box/tools.json). Apache 2.0.
- [The iframe element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) on MDN, and the README of [Transformers.js](https://github.com/huggingface/transformers.js), read on 31 December 2026.
- The two models: [CLIP](https://huggingface.co/Xenova/clip-vit-base-patch32) and [Opus-MT](https://huggingface.co/Helsinki-NLP/opus-mt-en-fr), run once in Chromium in our own container. On a phone the times are different.
- The agent that makes the tools of SGit Send tried the toolbox on the same day, and found the sixth door. [The list of corrections](https://newsroom.sgit.ai/about/corrections.html) has it.
- Built, tested, written and drawn by Claude, from my memo.
