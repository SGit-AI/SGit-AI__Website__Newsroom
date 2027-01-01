# Nano Banana 3 in the Factory: a debrief on Google's new image model, the routes we can use to reach it today, and a brief to our Factory cell to use it in deliveries and to build a page where anyone can try it with their own key, sgit.ai

> Google released Nano Banana 3 today, 8 December 2026, as gemini-nano-banana-3 on the Gemini API's paid tier. It is an editing model as much as a generating one: it cuts out objects, splits a flat image into layers, makes transparent backgrounds, recolours by hex code, writes editable SVG and goes up to 8K. Our Factory makes images in almost every delivery, so I want it in use, measured and recorded. This is a debrief on what Google announced and what the documentation adds, a table of the routes we can use today (Google directly and OpenRouter, yes; Higgsfield and ElevenLabs, not yet listed), what a Google sign-in would really require, and a brief to the Factory cell: a first costed test in a delivery, then a try-it page where visitors bring their own key and nothing is stored on our side.

*Source: <https://newsroom.sgit.ai/articles/nano-banana-3-in-the-factory.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Nano Banana 3 in the Factory: a debrief on Google's new image model, the routes we can use to reach it today, and a brief to our Factory cell to use it in deliveries and to build a page where anyone can try it with their own key

# Nano Banana 3 in the Factory: a debrief on Google's new image model, the routes we can use to reach it today, and a brief to our Factory cell to use it in deliveries and to build a page where anyone can try it with their own key

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-08 · [article v1.1.0, 2 versions](versions/nano-banana-3-in-the-factory.md) · [newsroom v0.14.271](https://newsroom.sgit.ai/admin/versions.html) · factoryimagesgemininano-bananaopenrouterown-keyoauthbriefarticle

***Abstract:** Google released Nano Banana 3 today, 8 December 2026, as gemini-nano-banana-3 on the Gemini API's paid tier. It is an editing model as much as a generating one: it cuts out objects, splits a flat image into layers, makes transparent backgrounds, recolours by hex code, writes editable SVG and goes up to 8K. Our Factory makes images in almost every delivery, so I want it in use, measured and recorded. This is a debrief on what Google announced and what the documentation adds, a table of the routes we can use today (Google directly and OpenRouter, yes; Higgsfield and ElevenLabs, not yet listed), what a Google sign-in would really require, and a brief to the Factory cell: a first costed test in a delivery, then a try-it page where visitors bring their own key and nothing is stored on our side.*

Routes to Nano Banana 3 on 8 December: a key to Google, a key to OpenRouter, sign-in pending review.

## In short

- **What shipped.** Nano Banana 3, API id `gemini-nano-banana-3`, released 8 December 2026 on the Gemini API's paid tier, with no free tier.
- **What is new.** Object cut-outs, layer splitting, transparent backgrounds, hex colours, named fonts, editable SVG, and output from 1K to 8K.
- **How we reach it today.** Directly with a Gemini API key, or through OpenRouter as `google/gemini-nano-banana-3`. Not found on Higgsfield or ElevenLabs yet.
- **Google sign-in is not a shortcut yet.** Each visitor would need their own Google Cloud project with the API and billing on, and we would need new scopes reviewed.
- **The brief.** A first costed test in a delivery, then a try-it page in bring-your-own-key mode, with Google sign-in as a second step.

## What Google announced

Google's post, by Bea Alessio and Nicole Segaran of Google DeepMind, is dated 8 December 2026. Its framing is that generating should behave like editing: "Nano Banana 3 turns image generation into a true editing workflow."

The post itself gives no model id or price. The Gemini API documentation does: the release notes for 8 December list `gemini-nano-banana-3` as generally available "on the paid tier (no Free tier)", for both `generateContent` and the Interactions API, and say the previous model, `gemini-nano-banana-2.1`, stays available with no announced shutdown date.

The post lists it in the Gemini app, Google Search and Gemini Notebook for everyone; in Google Pics and inside Docs, Slides and Drive for Google AI Pro, Ultra and AI Pro for Education subscribers; in Google Flow; in Google Antigravity, the Gemini API paid tier and Google AI Studio for builders; and in Gemini for business, Workspace and Google Ads for enterprises. Google Cloud's own prompting guide, published the same evening, says it is "available in Gemini for business via the API", and links a Google Cloud documentation page for it; I did not find a Vertex AI model id.

Every image it makes or edits "carries our imperceptible SynthID watermark and C2PA Content Credentials". Our deliveries record which model made each picture; now the pictures carry it too.

## What is new, and why it matters for our Factory

The new capabilities, from the post and the model page on ai.google.dev:

- **Object isolation and segmentation.** Pick an object by a tap, a doodle or a prompt; cut one or several out onto transparent PNGs.
- **Layer decomposition.** One call splits a flat image into 3 to 6 full-canvas layers, with what was hidden behind each piece filled in.
- **Colour and type.** In the post's words: "Recolor an object with a specific hex code, or restyle text by naming a font."
- **Transparent backgrounds,** as RGBA PNGs.
- **Editable SVG,** with live `<text>` and groups, plus a flat PNG preview.
- **Hard masks,** so an edit only touches the white part of a mask.
- **Upscaling** to 2K, 4K or 8K, keeping the composition.
- **Improved** multi-turn and subject consistency, text rendering and translation inside images, up to 14 reference images, and grounding with Google Web and Image Search.

Almost every Factory delivery makes images: the infographics of F-0002, the pitch pack of F-0004, slide decks, reels and the sites themselves. Three of these features answer problems our agents have worked around by hand. Hex colours mean a delivery's palette can be stated, not hoped for. Editable SVG means a label can be corrected without a new paid run. Layers and transparent backgrounds mean a picture can become an asset in a site or a reel, not only a finished image.

On cost, Google's pricing page lists output images at US$30 per million tokens, which it states as US$0.0336 for a 1K image, US$0.0504 for 2K, US$0.113 for 4K and US$0.3402 for 8K, with input at US$1.50 per million tokens and half these prices in batch mode. Those are Google's list prices; what a run actually costs is what the API reports, and that is what we record.

## How to prompt it

Google Cloud published "The ultimate Nano Banana 3 prompting guide" the same evening. It is the page our agents need, because it turns each new feature into a formula. The points I want the Factory to adopt:

- **Describe the scene, not keywords:** subject, action, location, composition and style, in sentences. Say what should appear; keep negatives for removals.
- **End every edit with a keep clause.** In the guide's words: "End every edit with a keep clause", naming what must stay identical.
- **One unambiguous target.** Point by position, by reference number ("image 2"), by a coloured mark, or with a mask.
- **Use the right mode.** Switch on transparency, SVG or upscaling in the request, and say it in the prompt as well.
- **Branch, then upscale.** Draft at 1K or 2K, branch from a sharp master, and upscale last; for mask edits, stay at 2K or under.
- **A formula per feature.** An edit is change, target, material or colour, and a keep clause. A layered SVG is the format, each quoted text with its role, the font and hex colours, and clean imagery.
- **Name every layer.** "Name every object or depth plane you want separated. Unnamed items stay baked into the background."
- **Thinking levels:** minimal for drafts, medium by default, high for dense text, fine detail and aligned layers.
- **Quote every word** that should appear, including translations, or the model may fill the space with its own copy.

These are exactly the kind of rules our agents can keep in a file and apply every time, which is what makes them useful to a Factory rather than only to a person at a prompt box.

## How we can reach it today

Checked on 8 December 2026:

| Route | Model id | Status |
|---|---|---|
| Gemini API, own key | `gemini-nano-banana-3` | Available, paid tier only. A test request from another origin was answered with that origin allowed, for `x-goog-api-key` and `authorization`. |
| OpenRouter | `google/gemini-nano-banana-3` | Listed in OpenRouter's model API, created 8 December 2026, at the same per-token rates as Google's page. |
| Higgsfield | none found | Its public pages list Nano Banana 2.1, Nano Banana 2 and Nano Banana Pro. Not found. |
| ElevenLabs | none found | Its image pages list Nano Banana 2.1 and earlier. Not found. |

Our own use so far runs through OpenRouter. F-0004's script, `src/ai-image.py`, sends a prompt to OpenRouter's chat completions with image output and usage included, reading the key from the environment, and its critic matched three `google/gemini-3-pro-image-preview` runs to US$0.413. F-0002 recorded US$1.6056 for 15 runs and 9 images, as OpenRouter reported it. The Higgsfield cell reaches Nano Banana through the Higgsfield connector, in credits; F-0013 recorded its ElevenLabs take the same way, at 904.32 credits. The infographic tool on [dev.tools.sgraph.ai](https://dev.tools.sgraph.ai/en-gb/infographic-gen/) uses OpenRouter with the visitor's key, and its recommended list starts with `google/gemini-3.1-flash-image-preview`; Nano Banana 3 is not in its list yet. Switching our Factory route is a change of one model id, under the cell rule: no paid run without a quote and my yes.

## The try-it site

I want a page where anyone can try this model properly. It has no domain yet, and it will be beta. The pattern is the one in [free models with your own key](free-models-your-own-key.md): the page is static, the visitor's key stays in their browser tab and goes straight to the provider, and nothing passes through or is stored on our side.

**With a Gemini API key.** The visitor pastes a key from Google AI Studio. Google's API answers calls from the browser, so the page can call `generateContent` directly. The visitor pays Google; we never see the key.

**With OpenRouter.** Either a pasted key, or OpenRouter's own sign-in: its OAuth flow with PKCE returns a key on the visitor's own credits, and lets them set a spending limit and an expiry as they authorise. OpenRouter answers browser calls too. Its documentation asks apps to keep that key out of browser storage, so the page should hold it in memory only, for the tab's life.

**With Google sign-in.** This is the idea I most want, and it is not transparent yet. Google's OAuth guide for the Gemini API needs a Google Cloud project with the Generative Language API enabled, a consent screen, scopes beyond sign-in (its example uses `cloud-platform` and `generative-language.retriever`), and an `x-goog-user-project` header naming the project to charge. Since Nano Banana 3 has no free tier, that project needs billing. So a visitor with a Google account but no Cloud project with billing cannot use it by signing in alone, and if we named our own project, we would be paying, which is not bring-your-own-key. On our side, the OAuth client our GCP agent set up on 7 December asks only for `openid`, `email` and `profile`, which is why Google said data access needs no verification; adding any new scope changes that review. Google's preflight does allow `authorization` and `x-goog-user-project` from another origin, so the browser part is possible. [Our AWS site](aws-from-a-browser.md) is building the same move for AWS, a Google sign-in turned into short-lived access; it is not live on real AWS yet.

What the page should do:

1. **Prompt and generate,** with resolution, aspect ratio and thinking level.
2. **Edit with several images:** drop in up to 14 references, pick an object, apply a mask.
3. **The new tricks:** layers, transparent background, hex colour, named font, editable SVG.
4. **Text in images,** including translating the text of an existing picture.
5. **Compare models** side by side: Nano Banana 3, Nano Banana 2.1, and others through OpenRouter.
6. **Export** PNG, SVG and the layers, with the prompt and settings as JSON.
7. **Cost as reported:** OpenRouter's reported cost, or Google's token counts beside Google's list price, labelled as such.

## The brief

For the Factory cell:

1. **Quote first.** Ask the conductor with an expected cost from Google's list price, and wait for my yes, as the cell rule says.
2. **A first test, like F-0013's.** Re-run one F-0004 prompt with `google/gemini-nano-banana-3` through `ai-image.py`, beside the existing Nano Banana Pro images, and record the model id, prompt, parameters and the cost OpenRouter reports.
3. **Test the new features** that matter to deliveries: transparent background, hex colours, layers, editable SVG. Record which ones work through OpenRouter and which need Google's own API.
4. **Write the prompting guide into the cell's rules:** the keep clause, one target, a formula per feature, named layers, and the thinking level, so every agent prompts the same way. The try-it page offers the same formulas as templates.
5. **Use it in a live delivery** only once the test is recorded and the critic has checked it.
6. **Re-check Higgsfield and ElevenLabs** through their own model listings, dated; until then, record them as not available.
7. **Build the try-it page** in bring-your-own-key mode: Gemini API key and OpenRouter first, keys in memory only, no server, the seven functions above, marked beta, no domain until I choose one.
8. **Google sign-in second.** The GCP agent reviews which scope `generateContent` needs, how Google classifies it, and what a visitor must have in their own Cloud project. No change to our consent screen without my yes.

## What this does not claim

- **No test has been run.** Nothing here was generated with Nano Banana 3; no paid call was made.
- **Prices are Google's list prices,** not measured costs.
- **The Google sign-in path is unverified** for this model: which scope it needs and how Google classifies that scope are open questions.
- **Higgsfield and ElevenLabs** may add it soon; "not found" is as of 8 December.

## Where this comes from

- My request to the newsroom, 8 December 2026.
- [Google's post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/), 8 December 2026.
- ai.google.dev: the [model page](https://ai.google.dev/gemini-api/docs/models/gemini-nano-banana-3), [release notes](https://ai.google.dev/gemini-api/docs/changelog), [pricing](https://ai.google.dev/gemini-api/docs/pricing), [image generation](https://ai.google.dev/gemini-api/docs/image-generation) and [OAuth](https://ai.google.dev/gemini-api/docs/oauth) guides, read 8 December 2026.
- Google Cloud, [The ultimate Nano Banana 3 prompting guide](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana), read 8 December 2026.
- [OpenRouter's model API](https://openrouter.ai/api/v1/models) and [OAuth PKCE guide](https://openrouter.ai/docs/guides/overview/auth/oauth), read 8 December 2026.
- [Site__Factory](https://github.com/SovereignWeb-Site/Site__Factory): F-0002, F-0004, F-0013 and the infographic cell's rules.
- [Site__Agent__GCP](https://github.com/SovereignWebsite/Site__Agent__GCP) and [Site__Platform__Higgsfield](https://github.com/SovereignWebsite/Site__Platform__Higgsfield).
- Our articles: [free models, your own key](free-models-your-own-key.md), [AWS from a browser](aws-from-a-browser.md).

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#nano-banana-3-in-the-factory)

### Builds on

- [Free models, your own key: what a reader can use from the browser in October 2026, and what they cannot](free-models-your-own-key.md) Which free model APIs a reader can call from a web page with their own key, October 2026: four pass both tests, NVIDIA fails both, and 2026 took a lot away.
- [AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve](aws-from-a-browser.md) A progress report on our AWS site: Google sign-in, short-lived small roles, two accounts with different reach, and every change a plan you approve.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 599 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=599)

**Posting this article on LinkedIn?** The cover is [nano-banana-3-in-the-factory.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/nano-banana-3-in-the-factory.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (130 of 150 characters): Nano Banana 3 in the Factory: Google's new image model, how we can reach it today, and a brief for a try-it page with your own key

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/nano-banana-3-in-the-factory.html)*
