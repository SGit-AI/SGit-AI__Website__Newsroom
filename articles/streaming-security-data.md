# Streaming security data: what Skydive suggests about the next generation of security products, built on two live streams, one of what is happening and one of what is being done, read by small, fast models, and a test for any security vendor, does your product get better when a new model ships, sgit.ai

> OpenAI's Skydive streams a live video feed of the whole desktop to a model and checks what it is about to say or do in real time. OpenAI does not say how the video is processed. My hypothesis is that a light model turns the screen into a compact, semantic version of itself, something like a graph of what is on it, and that the model works on the changes, not on every pixel. Public research makes that plausible: a text view of a screen did better than screenshots in one benchmark, and a streaming video model dropped 82.8% of its visual tokens while keeping 98% of its accuracy. Take that idea out of the desktop and you have two streams: one of situational awareness, what is happening, and one of actions, what is being done. Point them at email, the network, agent actions, business activity or information, and the large majority of security decisions on them need far less than a frontier model. Small probes and classifiers already make those calls. This is how I would build the next generation of security products, and I expect them to be ten to a hundred times more capable than today's. The test for any security product is whether it gets better when OpenAI, Anthropic or Google ship a new model. If it does not, that is a problem. The security market is about $244 billion in 2026. My advice to vendors is to move to open source and combine the models with their knowledge of their sector. It is a large threat and a large opportunity.

*Source: <https://newsroom.sgit.ai/articles/streaming-security-data.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Streaming security data: what Skydive suggests about the next generation of security products, built on two live streams, one of what is happening and one of what is being done, read by small, fast models, and a test for any security vendor, does your product get better when a new model ships

# Streaming security data: what Skydive suggests about the next generation of security products, built on two live streams, one of what is happening and one of what is being done, read by small, fast models, and a test for any security vendor, does your product get better when a new model ships

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-15 · [article v1.1.0, 2 versions](versions/streaming-security-data.md) · [newsroom v0.14.338](https://newsroom.sgit.ai/admin/versions.html) · securitystreamingskydivesmall-modelsprobessituational-awarenesssemantic-graphscybersecurity-marketopen-sourcearticle

***Abstract:** OpenAI's Skydive streams a live video feed of the whole desktop to a model and checks what it is about to say or do in real time. OpenAI does not say how the video is processed. My hypothesis is that a light model turns the screen into a compact, semantic version of itself, something like a graph of what is on it, and that the model works on the changes, not on every pixel. Public research makes that plausible: a text view of a screen did better than screenshots in one benchmark, and a streaming video model dropped 82.8% of its visual tokens while keeping 98% of its accuracy. Take that idea out of the desktop and you have two streams: one of situational awareness, what is happening, and one of actions, what is being done. Point them at email, the network, agent actions, business activity or information, and the large majority of security decisions on them need far less than a frontier model. Small probes and classifiers already make those calls. This is how I would build the next generation of security products, and I expect them to be ten to a hundred times more capable than today's. The test for any security product is whether it gets better when OpenAI, Anthropic or Google ship a new model. If it does not, that is a problem. The security market is about $244 billion in 2026. My advice to vendors is to move to open source and combine the models with their knowledge of their sector. It is a large threat and a large opportunity.*

Two live streams, what is happening and what is being done, read by small, fast models that escalate.Two rivers into fast scanner gates, a reasoning booth for what they flag, then allow or stop. Made with Nano Banana 3.

## In short

- **From Skydive.** OpenAI's new agent streams the whole desktop to a model, and checks what it is about to do in real time.
- **My hypothesis.** A light model turns the screen into a compact, semantic version of itself and works on the changes. OpenAI has not said how it works.
- **Plausible.** A text view of a screen beat screenshots in one benchmark. A streaming model dropped 82.8% of its visual tokens and kept 98% of its accuracy.
- **Two streams.** One of situational awareness, what is happening. One of actions, what is being done.
- **Many domains.** Email, the network, agent actions, business activity, information.
- **Small models are enough for the bulk of decisions.** Probes and classifiers already make them in milliseconds, and escalate the hard ones.
- **Ten to a hundred times.** That is how much more capable I expect security products built this way to be.
- **The test.** Does your product get better when a new model ships? If not, you have a problem.
- **For vendors.** About $244 billion of spending in 2026. Move to open source, and combine the models with your sector knowledge.

## What Skydive shows

In [Skydive and real-time licences](skydive-and-real-time-licences.md) I wrote about OpenAI's new agent. In its own words, Skydive "sends a live video feed of the entire desktop so the model can see the screen continuously" ([OpenAI](https://openai.com/index/meet-skydive/)). Voice goes in as a stream of audio tokens. Its safeguards "check what Skydive is about to say or do in real time".

The safeguards are the part that matters here. OpenAI's system card describes "a faster two-step system that monitors responses and computer actions in real time" ([OpenAI](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive)):

- first-tier probes, "designed to run faster and more efficiently";
- which "escalate flagged content or actions to a new second tier reasoning system";
- run "synchronously, so checks can intervene before a flagged response or action proceeds".

On cybersecurity, the second tier's recall went from 77.3% with the old safeguards to 90.3%. A small, fast check sees everything, and a slower one looks at what it flags.

## My hypothesis: a semantic screen, not pixels

OpenAI publishes nothing about how the video is processed. Its pages say nothing about frame rate, compression, changes between frames or parsing the screen. So what follows is my hypothesis, not a description of Skydive.

I do not think the model reads every frame as pixels. I think a light model turns the screen into a compact version of itself: the windows, the buttons, the text, what can be clicked. Something like a semantic graph of the screen. The large model then works on the changes, not on the whole picture again and again. Not character recognition on every frame, but a live view of what is on screen and what changed.

Public research makes that plausible:

- **Text beat pixels.** In the OSWorld benchmark, GPT-4 with only a text accessibility tree of the screen completed 12.24% of tasks. GPT-4V with only screenshots completed 5.26%, and 11.77% with marked-up screenshots ([OSWorld](https://arxiv.org/html/2404.07972v2)). After filtering, a screen fitted in about 6,000 tokens in nine cases out of ten.
- **Parsers exist.** Microsoft's OmniParser V2 turns a screenshot into a list of the elements on it and what they mean, so any model can act on them ([Microsoft](https://www.microsoft.com/en-us/research/articles/omniparser-v2-turning-any-llm-into-a-computer-use-agent/)). Google's ScreenAI and Apple's Ferret-UI do similar work ([ScreenAI](https://arxiv.org/abs/2402.04615), [Ferret-UI](https://arxiv.org/abs/2404.05719)).
- **A video stream changes little from frame to frame.** TimeChat-Online drops visual tokens that are the same as in the previous frame. It dropped 82.8% of them, ran 1.76 times faster and kept 98% of its accuracy. Its paper's title: "80% Visual Tokens are Naturally Redundant in Streaming Videos" ([arXiv](https://arxiv.org/abs/2504.17343)).
- **Tokens per second are small.** Google's Gemini API samples video at one frame a second, at 66 tokens a frame on low resolution ([Google](https://aistudio.google.com/docs/video-understanding)).
- **Our own agents already do it.** Playwright's MCP server gives agents a text snapshot of a page by default; screenshots are opt-in ([Playwright](https://playwright.dev/mcp/snapshots)).

One more hint: for flagged sessions, OpenAI keeps "a text summary of what was on screen", not the video ([VentureBeat](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime)). That is about what it stores, not what the model reads. It does show that a screen can be written down as text.

## Two streams

Take the idea out of the desktop. A security product built this way has two inputs:

1. **A stream of situational awareness.** What is happening: the state of the screen, the mailbox, the network, the systems, kept as a compact graph and updated with the changes.
2. **A stream of actions.** What is being done: the clicks, the commands, the emails sent, the payments made, the commits pushed, by people and by agents.

The product reads the second against the first. Is this action normal in this situation? Does it break a policy? Should it be stopped before it lands? That is the shape of Skydive's safeguards, and it is the shape of a [control layer](crowsnest-and-the-control-layer.md).

## Customise the streams

The same two streams, pointed at five domains: email, network, actions, business activity and information.The same two streams piped into five rooms, from email to information. Made with Nano Banana 3.

Change what flows through the two streams and you get a different product:

- **Email security.** The situation is who normally writes to whom, about what. The action is this email, this link, this request to change bank details.
- **Network security.** The situation is the normal pattern of each device. The action is this connection, this transfer, this new destination.
- **Action security.** The situation is the task an agent was given and its [licence](skydive-and-real-time-licences.md). The action is the command it is about to run.
- **Business activity.** The situation is how a process normally runs. The action is the payment, the approval, the change of supplier.
- **Information.** The situation is where data lives and who may see it. The action is the copy, the share, the upload.

Some of this exists in parts. Abnormal Security builds a behavioural baseline per identity for email and flags what departs from it ([Abnormal](https://abnormal.ai/blog/behavioral-ai)). Darktrace learns a "pattern of life" for every device on a network ([Darktrace](https://www.darktrace.com/en/network)). Neither says what size of models it uses. What is new is that one approach, with models that understand language, screens and code, now covers all five.

## Small models for the bulk of decisions

Small, fast checks already screen everything and escalate the rest: probes, guard models, two tiers.A stack of pixel frames against a light semantic screen that sends only the changes. Made with Nano Banana 3.

The bulk of security decisions do not need a frontier model. They need a fast answer to a narrow question, on every event, and a way to escalate the hard ones. The evidence that small models can do this:

- **Probes.** Anthropic's next-generation Constitutional Classifiers screen all traffic with a linear probe on the model's own activations, then escalate. They add about 1% of compute, and wrongly refuse 0.05% of harmless queries ([Anthropic](https://www.anthropic.com/research/next-generation-constitutional-classifiers)).
- **Skydive's first tier** is probes too, as above.
- **Guard models.** Meta's Prompt Guard 2 has a 22-million-parameter version that classifies 512 tokens in 19.3 milliseconds on one GPU ([Meta](https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M)). Google's ShieldGemma comes in 2, 9 and 27 billion parameters ([Google](https://huggingface.co/google/shieldgemma-2b)).
- **Narrow models.** Google's Sec-Gemini v1 is trained for security, on Google's threat intelligence ([Google](https://blog.google/security/google-launches-sec-gemini-v1-new/)).

This was the point I made about Skydive: its safeguards are not run on OpenAI's latest model. The cheaper, narrower models are powerful in their place, and they are the ones that can watch a stream in real time.

## Ten to a hundred times

I said years ago, including in talks at OWASP, that AI would transform security. In 2024 I spoke at OWASP Global AppSec in Lisbon about [deterministic GenAI outputs with provenance](https://owaspglobalappseclisbon2024.sched.com/event/1VTaO/deterministic-genai-outputs-with-provenance), and on the Practical AI podcast about [security in the GenAI age](https://changelog.com/practicalai/286). In 2025 I wrote about an [ephemeral GenAI SIEM](https://docs.diniscruz.ai/2025/07/02/ephemeral-genai-siem-a-serverless-graph-driven-approach-to-security-event-management.html) and about [turning customer support audio into real-time security events](https://docs.diniscruz.ai/2025/10/02/project-voice2siem-turning-customer-support-audio-into-real-time-security-events.html), which is this idea for one stream.

Skydive is the moment it becomes concrete. My prediction is that security products built on these two streams will be ten to a hundred times more capable than the ones we have. That is a prediction, not a measurement. The reason is that they can read the situation the way an analyst would, on every event, and not only match the patterns someone wrote down.

## The test for a security product

The test for any security product: does it get better when a new model ships?A new model arrives: one product builds a new floor, the other leaves it at the door. Made with Nano Banana 3.

Here is the test I would put to any security product: when OpenAI, Anthropic or Google ship a new model, does your product get better?

If it does, the product is built on the models. Every release improves the way it reads the situation, and the vendor's work goes into the parts that are theirs: the data, the policies, the sector knowledge.

If it does not, you have a problem. Your product is competing with the models, not riding them, and each release makes the gap wider.

## For security vendors

The market is large. Gartner put worldwide information security spending at about $244 billion for 2026 ([Gartner](https://www.gartner.com/en/documents/6998666)). Much of that is in products that do not pass the test above.

Security companies should be on red alert, and if they were not already, they are late. My advice:

- **Move to open source.** The engine is becoming a commodity. Open code is how you earn trust and how others build on you.
- **Use the models.** Build on them, not against them, so each release makes you better.
- **Bring your sector knowledge.** What a normal payment looks like in a bank, what a normal network looks like in a hospital. That is what the models do not have, and what vendors do.

It is a large threat and a large opportunity, at the same time.

## What this does not claim

- **Skydive's internals.** OpenAI has not said how it processes the video. The semantic screen and the deltas are my hypothesis.
- **Ten to a hundred times** is my prediction, not a measurement.
- **Vendors.** Abnormal and Darktrace describe behavioural baselines; they do not say they use small language models.
- **Market size.** Gartner's figure is for 2026 from its 2025 forecast update. Later updates are reported second-hand.
- **The research numbers** are from benchmarks and papers, not from security products in production.

## Where this comes from

- **The idea.** My voice memo of 15 December 2026, following [Skydive and real-time licences](skydive-and-real-time-licences.md).
- **Skydive.** OpenAI's [launch post](https://openai.com/index/meet-skydive/) and [system card addendum](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive); [VentureBeat](https://venturebeat.com/orchestration/openai-unveils-skydive-a-persistent-audio-visual-agent-that-controls-your-entire-computer-by-voice-in-near-realtime).
- **Screens and streams.** [OSWorld](https://arxiv.org/html/2404.07972v2), [OmniParser V2](https://www.microsoft.com/en-us/research/articles/omniparser-v2-turning-any-llm-into-a-computer-use-agent/), [ScreenAI](https://arxiv.org/abs/2402.04615), [Ferret-UI](https://arxiv.org/abs/2404.05719), [TimeChat-Online](https://arxiv.org/abs/2504.17343), [Gemini video](https://aistudio.google.com/docs/video-understanding), [Playwright MCP](https://playwright.dev/mcp/snapshots).
- **Small models.** [Anthropic](https://www.anthropic.com/research/next-generation-constitutional-classifiers), [Prompt Guard 2](https://huggingface.co/meta-llama/Llama-Prompt-Guard-2-86M), [ShieldGemma](https://huggingface.co/google/shieldgemma-2b), [Sec-Gemini](https://blog.google/security/google-launches-sec-gemini-v1-new/), [Abnormal](https://abnormal.ai/blog/behavioral-ai), [Darktrace](https://www.darktrace.com/en/network).
- **The market.** [Gartner](https://www.gartner.com/en/documents/6998666).
- **Illustrations.** Made with Nano Banana 3 through OpenRouter, from the figures as references.
- **Our earlier work.** [Skydive and real-time licences](skydive-and-real-time-licences.md) and [Crowsnest and the control layer](crowsnest-and-the-control-layer.md).

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#streaming-security-data)

### Builds on

- [Skydive and real-time licences: OpenAI's new agent watches the whole screen as live video and acts at the speed of speech, a step on from remote control, Recall and Siri, and its real-time safety monitors point to Licences to Operate that are checked on every action](skydive-and-real-time-licences.md) OpenAI's Skydive watches the screen as live video and acts at the speed of speech. Its real-time monitors are the idea our licences need.
- [Crowsnest and the control layer: a debrief on a security contract engine that sits outside the agent, turns policies into checks with evidence, maps them to fifteen frameworks and runs in the customer's own estate, and four places where we could try it with our agents](crowsnest-and-the-control-layer.md) Crowsnest works on the control layer outside the agent: policies as contracts, checked on every change, mapped to standards. Four places to start.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 669 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=669)

**Posting this article on LinkedIn?** The cover is [streaming-security-data.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/streaming-security-data.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (140 of 150 characters): Streaming security data: two live streams, small fast models, and a test for every security product: does it get better with each new model?

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/streaming-security-data.html)*
