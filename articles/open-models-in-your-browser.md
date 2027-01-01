# Open models in your browser: drop a video of somebody working, and see the movement, sgit.ai

> There are thousands of open models that do one useful thing well, and it is still hard for a physiotherapist or a padel coach to use one. So we took one that sees how a body moves, and put it in a page. You drop a video, it draws the body, measures an angle, counts the repetitions, and makes a report that you can send encrypted. The video stays in your browser, and the model runs in a frame with no connection. This is how we built it, what else is out there, including AMALIA and the other European models, and where it goes wrong.

*Source: <https://newsroom.sgit.ai/articles/open-models-in-your-browser.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Open models in your browser: drop a video of somebody working, and see the movement

# Open models in your browser: drop a video of somebody working, and see the movement

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.0.0](versions/open-models-in-your-browser.md) · [newsroom v0.15.33](https://newsroom.sgit.ai/admin/versions.html) · open-modelshugging-faceamaliaeuropean-aiposepadelhealthcarebrowserwebassemblysandboxsgit-sendarticle

***Abstract:** There are thousands of open models that do one useful thing well, and it is still hard for a physiotherapist or a padel coach to use one. So we took one that sees how a body moves, and put it in a page. You drop a video, it draws the body, measures an angle, counts the repetitions, and makes a report that you can send encrypted. The video stays in your browser, and the model runs in a frame with no connection. This is how we built it, what else is out there, including AMALIA and the other European models, and where it goes wrong.*

Four made-up players, found by an open model in a browser. Picture made with Seedream 5.5.

## In short

I want to show powerful things to people who are not technical, and who are very good at what they do. They know what a good movement looks like. A model can help them to see it again, and to show it to somebody else.

[Try it: see the movement](https://newsroom.sgit.ai/demos/see-the-movement/index.html). Open a video of somebody who gets up from a chair, or press an example. A small open model finds the body in each moment. You get the angle of the knee over time, the number of repetitions, and a place for your own words. Then you save a report.

- **1. The video doesn't leave your browser.** The model comes to you, and not the other way round.
- **2. The code that sees your video can't connect to anything.** It runs in the sealed frame from [the toolbox](tools-in-a-sealed-frame.md).
- **3. It isn't a medical device.** It draws, measures and counts. What it means is for you to say.

## Why open models?

An open model is one that you can download and run yourself. It has a licence, a size, and a page that says what it was made for. For small jobs, that changes three things.

- **Where the data goes.** It can stay where it is. For a video of a patient, that is the start of the conversation.
- **What it costs.** The computer of the person does the work. We pay for the page, and not for each video.
- **What stays.** The file that we checked today is the same file in a year. Nobody can change it under your feet.
Six jobs that a small open model does in a browser. The licences are the ones on their pages.

The hard part is the last step. A model on Hugging Face is a file and a page of instructions. The person who needs it is standing beside a padel court.

## How does our example work?

A made-up person gets up from a chair three times. The faces are hidden from the start.

- **1. The page brings the model.** It is [the Pose Landmarker of Google's MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker), in its small version. With its code it is 20 MB. The code and the project are under Apache 2.0.
- **2. The page checks it.** Each file has to have the SHA-256 fingerprint that we wrote down. If one byte is different, it doesn't start.
- **3. The frame gets the model and your video.** From there it has no connection, no storage, and no way to open another page. I asked it to fetch a page from another site, and the browser refused.
- **4. It gives back two kinds of file.** A report, or the numbers. The page builds the report again from a short list of parts, so there is no code in it, and it refuses anything else.
- **5. You decide who gets it.** The report goes to one person with [SGit Send](https://send.sgit.ai/), encrypted before it leaves, or into a vault.

The page brings the model from Google and from jsDelivr, so they see your internet address. They don't see the video. After that you can switch the internet off.

The behaviour policy of the toolbox needed two more permissions for this: to run WebAssembly, and to read a file that the tool made itself. That is the good thing about a policy that starts from "nothing". Each new permission is a line that somebody can read.

## And the padel?

I remembered that one of our padel pieces used a model that follows the players. I looked, and I can't find an article of ours that names it. So here is what exists.

- **[padel_analytics](https://github.com/Joao-M-Silva/padel_analytics)** follows the players, their bodies and the ball, and draws where they were on the court. Its licence is for non-commercial use, and it needs a graphics card with 8 GB.
- **[PadelTracker100](https://pmc.ncbi.nlm.nih.gov/articles/PMC12926558/)** is a set of padel videos with the positions marked, under CC BY 4.0. It is a good base for tests.
- **YOLO** has fast models that see bodies too. On the same picture, a small one found all four players at the first try. Its licence is the AGPL, which asks for more from a product that isn't open.

Our small model found two of the four players. It misses the ones who are small and far away. So we added a button: "Look closer, in pieces". It cuts the picture into overlapping pieces, looks at each one, and puts the bodies together. Then it found all four, in about two seconds. That is a job where a person who knows padel can tell in one look if the result is right.

## Who is it for?

Six people and six uses. All made up, as a start for your own.

Take a made-up physiotherapist. A patient films three times from a chair at home, on a phone. The patient opens the page, hides the face, and saves the report. It goes encrypted to the practice. The physiotherapist sees the same movement, the angle at each moment, and writes back.

Nothing in that story needs a server with the videos of patients. And the pieces are already here: the page, the sealed frame, SGit Send and the vault.

We can add the next steps one by one. Two reports side by side, before and after. A teacher who marks the right moment. A story that the person tells, with [speech to text](https://huggingface.co/onnx-community/whisper-base) in the same browser. The report is a file, so each tool can open what another one made.

## What about AMALIA, and the rest of Europe?

[AMALIA](https://amaliallm.pt/) is the Portuguese language model, made for the Portuguese of Portugal. [Its 9B version](https://huggingface.co/amalia-llm/AMALIA-9B-0626-DPO) is on Hugging Face since the summer, under Apache 2.0. INESC TEC writes that it took [18 months and 5.5 million euros](https://bip.inesctec.pt/en/noticias/portugals-new-large-language-model-unveiled-amalia-bears-the-inesc-tec-signature/), and that the public can't use it directly: it is a base for others to build on. The page of the 9B version showed 860 downloads in the last month.

Eleven European language models. No service was listed on their pages on 31 December 2026.

I looked at eleven open language models from Europe. For all of them, the list of services that run the model for you was empty on Hugging Face. So you can have the file, and there is no button to try it from your own page. The work and the public money are there. The last step is missing, and that is a step that we know how to do.

A model with 9 billion parameters is too big for a page on a phone. It needs a machine, for the hours when somebody uses it. That is a different project from the one in this article, and one that I want to do.

## Four ways to run one

The two green ones are in the example of today.

The third way is close to what we did with [your own account for models](sign-in-and-bring-your-own-model.md). Hugging Face has [a sign-in for any website](https://huggingface.co/docs/hub/oauth), and the person decides what the page may do: read the models that they have access to, or use their credit to run one. We haven't tried it yet. It also needs an app to be registered there.

A model of its own can live at an address of its own, too. Then the browser keeps it apart from everything else, and the storage of one doesn't touch the storage of another.

## Where does it go wrong?

- **One camera sees a flat picture.** The angle is right only when the person is seen from the side. When an arm covers the body, the model guesses. [A review of 2026](https://www.jmir.org/2026/1/e91609) says the same about systems with one camera.
- **It depends on the movement.** [In one study](https://preprints.jmir.org/preprint/102399/accepted) with 15 adults and a phone, the agreement was good for a squat, lower for getting up from a chair, and poor for standing on one leg.
- **Our test was small.** It has made-up pictures, and a film of three pictures in a row. It proves that the page works, and it says nothing about real patients.
- **What you say about it matters.** In Europe, software for a medical purpose [can be a medical device](https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en), and then it has rules to follow. Ours shows a movement, and gives no diagnosis.
- **A person in a video has a say.** Ask first. The tool can hide the face, or keep only the lines.
- **"Open" has many licences.** Read it before you build. One says no to business, and another says no to a whole region, as I found in [the article about film remixes](can-i-remix-a-film.md).

## What's next?

I would like to have the films of people who are good at something, and see what they do with this. Then the question is which model is right for which job, and that is [the next article, about our own evals](our-own-evals.md).

## Sources

My voice memo of 31 December 2026. The pages of the models on Hugging Face, read on the same day. [MediaPipe on GitHub](https://github.com/google-ai-edge/mediapipe). [The report on AMALIA](https://arxiv.org/abs/2603.26511). The two health studies were read as a summary. The page was tried in Chromium on a computer, with the files from their public addresses. The people in the pictures don't exist.

## Threads

Site & engineeringStartups & strategy[This article as a graph →](graphs.md#open-models-in-your-browser)

### Builds on

- [Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them](tools-in-a-sealed-frame.md) Agents can build fifty small tools for us. Each one is a sealed file with three words, a behaviour policy and a licence
- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work
- [Can I remix a film with AI? The law, the money, and a short that needs nobody's permission](can-i-remix-a-film.md) Famous actors, and Darth Vader in the office: who can say no, who gets the money, and why YouTube leaves it up
- [Our own evals: write 16 cases, compare the models, and improve the behaviour policy](our-own-evals.md) 16 cases, three models, one behaviour policy. What our first evals show, and why they belong in a vault

### Continued by

- [Our own evals: write 16 cases, compare the models, and improve the behaviour policy](our-own-evals.md) 16 cases, three models, one behaviour policy. What our first evals show, and why they belong in a vault
- [Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them](tools-in-a-sealed-frame.md) Agents can build fifty small tools for us. Each one is a sealed file with three words, a behaviour policy and a licence

[All articles](index.md) · [All graphs](graphs.md)

Article No. 799 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=799)

**Posting this article on LinkedIn?** The cover is [open-models-in-your-browser.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/open-models-in-your-browser.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (95 of 150 characters): Drop a video of somebody working, and an open model shows you the movement, in your own browser

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/open-models-in-your-browser.html)*
