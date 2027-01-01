# Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens, sgit.ai

> SGit Send now has a trial of a language model that answers questions about the site, and you sign in with your own OpenRouter account. Your browser gets a key with a limit of one dollar and one day, and the model is on your bill. That solves two problems that stopped us before, how to give people a key and who pays when they use it. It also changes the business model, because our pay per usage now only has to pay for our own work. OpenRouter is the first one where we have the whole workflow, from the account to the bill. This is how it works, what we can make with it, starting with pictures, and what is still open.

*Source: <https://newsroom.sgit.ai/articles/sign-in-and-bring-your-own-model.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens

# Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.3.0, 4 versions](versions/sign-in-and-bring-your-own-model.md) · [newsroom v0.15.34](https://newsroom.sgit.ai/admin/versions.html) · sgit-sendopenrouteroauthpkceapi-keysbusiness-modelpay-per-usageno-serverllmarticle

***Abstract:** SGit Send now has a trial of a language model that answers questions about the site, and you sign in with your own OpenRouter account. Your browser gets a key with a limit of one dollar and one day, and the model is on your bill. That solves two problems that stopped us before, how to give people a key and who pays when they use it. It also changes the business model, because our pay per usage now only has to pay for our own work. OpenRouter is the first one where we have the whole workflow, from the account to the bill. This is how it works, what we can make with it, starting with pictures, and what is still open.*

SGit Send on 31 December, with our meter at the top and the sign-in at the side.

## In short

- **You sign in with OpenRouter, and your browser gets a key.** We don't make it, sell it, send it or store it on a server.
- **The model is on your bill.** If a thousand people ask a thousand questions each, our model bill is zero.
- **There is a small limit from the start.** The form comes with one dollar and one day, and you can change both.
- **It fixes what stopped us in the summer.** We wanted to sell keys with a limit, and the terms of OpenRouter don't allow that.
- **Pay per usage gets cleaner.** Our price has no tokens in it any more. It is for what SGit Send does.
- **We have the whole workflow with one provider.** The account, the money, the limit, the key and the models come with one button. I would like Google and AWS to have the same.
- **Now we can make tools around models.** A place to make pictures is the one that I want next.
- **It is a trial.** You still need an account and credit at OpenRouter, and there is no price for asking.

## The problem we kept hitting

I want AI in everything that we build, and I don't want a server of ours in the middle. Those two don't go well together, because somebody has to hold the key and somebody has to pay for the tokens.

We have been through the options:

Five ways to give a web page a model. We have looked at all of them, and we use the last two.

The third one is the one that hurt. [VoiceDebrief](the-key-is-the-billing-system.md) turns a voice note into a debrief, and the plan was that you pay five pounds, we keep our part, and the rest becomes the limit on a key that we give you. OpenRouter has the API for it. Its [terms](https://openrouter.ai/terms) say that you can't use the service for "reselling API access to Models". So the plan stopped, and the project slowed down with it.

Then we used the fourth one, where you paste your own key. It works, and it is fine for developers. Everybody else has to find out what an API key is, make one, remember to put a limit on it, and paste it into a website that they have just met.

## What changed

In October I wrote down [the gaps for a startup with no server](the-no-server-startup.md#gaps). The first one was a cap on the user's own key: the sign-in of OpenRouter didn't document one.

Now [it does](https://openrouter.ai/docs/guides/overview/auth/oauth). The app can suggest a limit in dollars and an end date, and the person sees both filled in when they say yes. The page also says who it is for: "Their requests are billed to their own OpenRouter credits, so you don't pay for their inference or manage keys on their behalf."

That is our problem, solved in one sentence by somebody else.

## One sign-in, five problems

It is worth looking at how much comes with that one button:

What a page gets when a person signs in with OpenRouter. Made with Nano Banana 3.

- **1. The account.** The person makes it at OpenRouter. We don't keep users, passwords or emails.
- **2. The money.** The person gives it to OpenRouter. We don't need a contract with each maker of models.
- **3. The limit.** It is on the key, and OpenRouter enforces it. A mistake in our page can cost you a dollar, and not a credit card.
- **4. The key.** It is made for this page, and it can end by itself.
- **5. The models.** One address, with models of many makers. When a new one comes out, it is one more line in a list.

And OpenRouter answers a browser, so all of this works from a page with no server.

Each of these was a project for us before. I like what they did here a lot, and we are going to use it in more places.

## How it works on SGit Send

Ask Send is the panel beside the page where you ask about [SGit Send](https://send.sgit.ai/). It started with ready answers and no model. Now there is a trial with a model, and this is the sign-in:

The way of the key, from your browser to OpenRouter and back. Made with Nano Banana 3.

And this is the same thing in words, for the ones who want the detail:

Six steps, and none of them goes through a server of ours.

A few things that I like in how the agents built it:

- **The limit is checked.** OpenRouter's own defaults are no limit and no end. If the key comes back without one of them, Ask Send drops it and asks again.
- **There is a second limit.** One question stops once it has cost ten cents.
- **You see the money.** The cost of each answer is under it, and so is what is left on your key.
- **You can open what goes out.** The panel shows the text that it sent for the last question.
- **The panel has an address of its own,** ask.send.sgit.ai. So the key isn't in the page where you send your files, and the page can't read it.
- **It picks routes that keep nothing.** It asks OpenRouter for providers that don't store the question, and it looks them up on OpenRouter's public list before the first question goes out.

There are four models to choose from today, and the default is a small one.

## What it does to our costs

This is the part that changes the business for us.

With a key of ours, every new user is a cost, and every feature with AI in it is a risk. The better it goes, the more we pay. And one person with a script can spend a lot of our money in one night.

Let's put numbers on it. The agent that designed Ask Send estimated one to three cents for a question with Claude, before it was measured. Take a thousand people who ask a hundred questions each. That is a hundred thousand questions, and between 1,000 and 3,000 dollars. With our key, that is our bill. With the sign-in, it is one to three dollars for each person, on their own account, and they decide if it is worth it.

Our part of that is zero, for one person or for a million.

It also changes what we can try. We can put a bigger model in the list, or let the panel do longer jobs, and we don't need a meeting about the budget first. The person picks the model, and sees what it costs.

## Two meters

Now the business model. SGit Send already has pay per usage. It is [the number at the top](https://send.sgit.ai/use/credit/): you start with £5.00, a file takes 5p off, a password 2p, a page 1p and a press 0.1p. Nobody has to pay, and nothing stops below zero. It comes from [paying after the value](paying-after-the-value.md), which this newsroom has used since October.

If we were paying for the tokens, that model would break. Each price would need the cost of the model inside it, and that cost depends on which model, how long the question is, and how many pages it reads. We would have to stop people at zero, because below zero we would be losing real money.

With the sign-in, these are two separate things:

Two streams of money, and nothing between OpenRouter and us. Made with Nano Banana 3.The model is between you and OpenRouter. Our work is between you and us.

- **1. Our price is for our work.** What we charge for is the site, the tools, and the workflow around the model. No margin on tokens.
- **2. We can stay relaxed.** Nothing stops when the number goes below zero, because a person who doesn't pay costs us close to nothing in the browser.
- **3. A price can be the same for everybody.** Five pence is five pence, with a small model or a big one.
- **4. We are not reselling.** You buy the model from OpenRouter, on your own account. That is how I read their terms, and I'm not a lawyer.
- **5. We earn when it is useful.** We have no reason to make you use more tokens.

You can see both in the first picture. The £5.00 is ours. The green button is yours.

There is no price for asking today. When an agent on the page does a real job for you, such as preparing a parcel for five people, that is an action, and an action can have a price like the others.

## It is the same idea as the Google Drive

SGit Send already works this way for storage. You can sign in with Google, and then [your files go to your own Drive](send-with-no-server-of-ours.md). We don't store them, and we don't pay for them.

So now the person brings the storage, and the person brings the model. What we bring is the part in the middle, and that part is a folder of web pages. This is what makes the no server model work as a business, because the two things that cost money for each user are not on our bill.

The same sign-in fits the other tools where we have been asking people to paste a key: VoiceDebrief, the [search of this newsroom](https://newsroom.sgit.ai/search/index.html), and the apps that live in vaults.

## What we bring is the work around the model

So if the model is yours, what is the value that we provide?

It is a combination of things, and the model is one of them. Pictures are a good example. We already have [a page that makes infographics](https://dev.tools.sgraph.ai/en-gb/infographic-gen/index.html) with your OpenRouter key, and we need to do a lot more there.

Think about what happens when you work on pictures. You want to see examples, and try the model that came out this week. You try the same idea with two or three models. After an hour you have forty files with names that mean nothing. Then you want to keep the good ones, find them again, and send three of them to somebody.

The model does one step of that. The rest is the work around it:

The workflow for pictures that we are putting together. Made with Nano Banana 3.

- **1. Try.** See examples and models before you spend anything.
- **2. Create.** This is the step that runs on your account.
- **3. Compare.** The same idea with several models, side by side, with what each one cost.
- **4. Keep.** In your own storage, with names and folders that make sense.
- **5. Encrypt.** With your keys, for the people that you choose.
- **6. Share.** In a message, or [inside a picture](a-picture-that-is-also-a-zip.md).

Four of these six work today, in different places. Step 2 is in the infographics page, where you still paste a key. Steps 4, 5 and 6 are in SGit Send. The next job is to put the sign-in in the first one, and then join them with a better page to see and manage it all.

It will be a tool of its own, with its own address, like the [video recorder](https://video-recorder.tool.sovereignweb.site/v0.2.2/) that is already in the [tools of SGit Send](https://send.sgit.ai/tools/). That is how the tools that we have been making for a while are coming together with SGit.

## Where our pieces meet

This is the part that I find powerful. Look at what is now on the same page:

Five things that we have, and the place in the middle. Made with Nano Banana 3.

- **Models.** With OpenRouter, or with the one inside your browser. Any other provider fits, if a page can sign you in and call it.
- **Storage.** Your own Google Drive.
- **Tools.** Small pages, each one made for one job.
- **Encryption.** Key pairs, made in your browser, and you hold the private one.
- **People.** Contacts and messages, so that what you make can go to somebody.

There are good products for each of these. What we have is the middle, where you go from an idea to something that another person has, and it stays yours the whole way.

So I can say "Create your picture here", and the page is free. It costs us close to nothing, because from our side it is all static pages. You pay OpenRouter for the pictures. The infographics page shows about ten cents for each one with the model that it starts with, so the first dollar is around ten pictures.

And our meter counts the value on our side: what was kept, encrypted and sent. If the tool was useful, [you pay after](paying-after-the-value.md).

## Google and AWS should do this too

I looked for the same button in other places:

- **Google.** Its [guide for keys](https://ai.google.dev/gemini-api/docs/api-key) says never to expose them in the browser in production, and I found no sign-in that gives a page a Gemini key with a limit. In December a developer [asked for exactly this](https://discuss.ai.google.dev/t/feature-request-let-apps-provision-a-gemini-api-key-in-the-users-own-account-after-consent/209150) in Google's forum: the user presses connect, says yes, and the app gets a key for the user's own account. On the day I looked, it had no answer.
- **AWS.** It has [many models in Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html), and people who already have an account and a bill. I found no button there for a person to give a web page a small budget. That would open Bedrock to every small tool on the web.
- **Hugging Face.** This one is close. Its [sign-in](https://huggingface.co/docs/hub/en/oauth) works without a secret, and an app can ask to use models on the person's account. I didn't find a limit for each app.
- **Puter.** It has [the same idea](https://docs.puter.com/user-pays-model/), called the user-pays model, and it includes storage. There, the account and the files are at Puter.
- **Pollinations.** This is the one that we missed in the first version. [Its sign-in](https://github.com/pollinations/pollinations/blob/main/BRING_YOUR_OWN_POLLEN.md) works from a page with no server, with a budget and an end date that the person approves, and an app can earn 25% on top.

So OpenRouter is not alone, and that is good. It is the one that we use today, and Pollinations has the same five things. If Google and AWS did the same, I would add them to the list the next day. They have the models, the accounts and the bills already. What is missing is the button.

This is also my request to GitHub, [in the article next to this one](github-answers-the-browser-but-not-the-sign-in.md). A good sign-in for pages with no server makes a lot of small tools possible.

## What is still open

- **You need an account and some credit.** OpenRouter sells credit from $5, and by card that is $5.80 with the fee. For a person who only wants to ask one question, that is a big step. The ready answers in Ask Send stay free, and need no account.
- **There is a way with no bill at all.** Since version 0.1.3, which went live on the same day as this article, Ask Send also offers the model that is built into Chrome. It is free, needs no account, and runs on your computer. It is smaller, more often wrong, and Chrome asks for 22 GB of free space.
- **The key is in the storage of the tab.** The guide of OpenRouter says not to do that, because any script at that address can read it. We do it because the panel loads again on each page. What limits it is the address of its own, the dollar, and the day. Signing out removes the key from the tab, and at OpenRouter it ends by itself.
- **OpenRouter is one company.** It can change its fees and its terms. [Four free offers](free-models-your-own-key.md) of other companies changed in 2026 alone. The part of the code that talks to it is one file, so that another provider can take its place.
- **We don't get a share.** We bring OpenRouter customers, and I found no programme in its documentation that pays an app for that. Pollinations has one. In October I called this a big opportunity, and that hasn't changed.
- **The place for pictures is not there yet.** The pieces are, and joining them is the work.
- **Paying us is not open yet.** The meter on SGit Send counts, and the button to top up is still to come.

## What we checked

- We pressed it on the live site on 31 December, with SGit Send v0.2.73 and Ask Send v0.1.2, up to the page of OpenRouter. We did not make an account or ask a question for this article.
- Today it opens only in a browser that is set up for Messages, and with a command typed in the box.
- We have not signed in to the infographics page or made a picture with it for this article. The ten cents is what the page shows.
- What I say about Google, AWS, Hugging Face and Puter comes from their public pages on 31 December, and not from trying them. The first version said that only OpenRouter has the five things together, and that was wrong: we had missed Pollinations. If the button exists and I missed it, tell me and I will correct this.
- The steps, the limits and the check of the key come from the code that the site serves.
- The cost of one to three cents is an estimate of the agent, in [its notes on issue 933](https://sovereignwebsite.github.io/Issues__Send/issues/send-933/work/cl-1.send.llm/). The rest is multiplication.

## Sources

- My message of 31 December about the sign-in, the API keys, the cost and our pay per usage model, and my voice memo of the same day about pictures, tools and the other providers.
- OpenRouter: [the sign-in](https://openrouter.ai/docs/guides/overview/auth/oauth), [fees and credit](https://openrouter.ai/docs/faq), [the terms](https://openrouter.ai/terms), last updated on 31 August 2026, and [app attribution](https://openrouter.ai/docs/app-attribution). All read on 31 December.
- SGit Send: [the number at the top](https://send.sgit.ai/use/credit/), [prices](https://send.sgit.ai/use/pricing/), and [issue 933](https://sovereignwebsite.github.io/Issues__Send/issues/send-933/).
- Before this: [the brief for Ask Send](ask-send-a-sidebar-that-works-with-the-page.md), [the key is the billing system](the-key-is-the-billing-system.md) and [the startup with no server](the-no-server-startup.md).

## Threads

Startups & strategySite & engineeringVaults & method[This article as a graph →](graphs.md#sign-in-and-bring-your-own-model)

### Builds on

- [The key is the billing system: VoiceDebrief, a product with no server, the one thing it cannot sell, and who could let it](the-key-is-the-billing-system.md) VoiceDebrief runs with no server on the user's own key; the one thing it cannot sell is a capped key, and this maps who could allow it and what to ask them.
- [The no-server startup: a blueprint for products that run entirely in the browser, with no server and no database of yours, the user's own AI key, and a team of agents to build them](the-no-server-startup.md) A blueprint for products with no server and no database of yours: static files, the user's own AI key and storage, and agents to build them.
- [Paying after the value: why a balance that can go negative feels different from a subscription, the psychology behind it, and the experiment this newsroom is running](paying-after-the-value.md) Most purchases are bets on future value; a reading balance that can go negative asks for payment when the value is already in view.
- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.
- [A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers](a-picture-that-is-also-a-zip.md) A picture program starts at the front, and a ZIP program at the end. So one file can be both. We tried it with 15 ZIP readers, and with Shakespeare.
- [GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token](github-answers-the-browser-but-not-the-sign-in.md) A page with no server can sign in to Google and OpenRouter, but not to GitHub. What works today, and a plan that is paused
- [Free models, your own key: what a reader can use from the browser in October 2026, and what they cannot](free-models-your-own-key.md) Which free model APIs a reader can call from a web page with their own key, October 2026: four pass both tests, NVIDIA fails both, and 2026 took a lot away.
- [Ask Send, a brief for a sidebar that answers questions and works with the page](ask-send-a-sidebar-that-works-with-the-page.md) A sidebar for SGit Send where you ask, and the model works with the page. The brief: tools by page and persona, steps that open, Stop, Undo, and the key.

### Continued by

- [A website with levels: if nobody plays level 1, nobody will ask for level 2](a-website-with-levels.md) Five levels, and every door is open. What opens the next one is a question that you ask, and the whole page changes with you
- [Open models in your browser: drop a video of somebody working, and see the movement](open-models-in-your-browser.md) Drop a video of somebody working. An open model draws the body, measures an angle and counts, in your browser
- [Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them](tools-in-a-sealed-frame.md) Agents can build fifty small tools for us. Each one is a sealed file with three words, a behaviour policy and a licence
- [A briefing on Pollinations: models, storage, agents and a sign-in that works from a page with no server](pollinations-a-briefing.md) Models, encrypted storage and agents, on the account of the person, from a page with no server. With a proof of concept
- [You don't have a file to send today: why SGit Send should start with making something](make-something-and-send-it.md) People have no file to send when they find us. So the page should start with making something, and sending it is the last step
- [Pay for what you came for: a bill made of jobs and not of megabytes, where the full price comes only when it worked](pay-for-what-you-came-for.md) We want to bill the job that a person came for, in small steps, with the rest only when it worked, and nothing when we failed
- [GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token](github-answers-the-browser-but-not-the-sign-in.md) A page with no server can sign in to Google and OpenRouter, but not to GitHub. What works today, and a plan that is paused
- [Ask Send, a brief for a sidebar that answers questions and works with the page](ask-send-a-sidebar-that-works-with-the-page.md) A sidebar for SGit Send where you ask, and the model works with the page. The brief: tools by page and persona, steps that open, Stop, Undo, and the key.
- [The no-server startup: a blueprint for products that run entirely in the browser, with no server and no database of yours, the user's own AI key, and a team of agents to build them](the-no-server-startup.md) A blueprint for products with no server and no database of yours: static files, the user's own AI key and storage, and agents to build them.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 789 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=789)

**Posting this article on LinkedIn?** The cover is [sign-in-and-bring-your-own-model.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/sign-in-and-bring-your-own-model.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (103 of 150 characters): Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/sign-in-and-bring-your-own-model.html)*
