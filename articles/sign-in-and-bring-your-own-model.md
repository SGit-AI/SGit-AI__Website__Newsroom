# Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens, sgit.ai

> SGit Send now has a trial of a language model that answers questions about the site, and you sign in with your own OpenRouter account. Your browser gets a key with a limit of one dollar and one day, and the model is on your bill. That solves two problems that stopped us before, how to give people a key and who pays when they use it. It also changes the business model, because our pay per usage now only has to pay for our own work. This is how it works, what it changes, and what is still open.

*Source: <https://newsroom.sgit.ai/articles/sign-in-and-bring-your-own-model.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens

# Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.0.0](versions/sign-in-and-bring-your-own-model.md) · [newsroom v0.15.28](https://newsroom.sgit.ai/admin/versions.html) · sgit-sendopenrouteroauthpkceapi-keysbusiness-modelpay-per-usageno-serverllmarticle

***Abstract:** SGit Send now has a trial of a language model that answers questions about the site, and you sign in with your own OpenRouter account. Your browser gets a key with a limit of one dollar and one day, and the model is on your bill. That solves two problems that stopped us before, how to give people a key and who pays when they use it. It also changes the business model, because our pay per usage now only has to pay for our own work. This is how it works, what it changes, and what is still open.*

SGit Send on 31 December, with our meter at the top and the sign-in at the side.

## In short

- **You sign in with OpenRouter, and your browser gets a key.** We don't make it, sell it, send it or store it on a server.
- **The model is on your bill.** If a thousand people ask a thousand questions each, our model bill is zero.
- **There is a small limit from the start.** The form comes with one dollar and one day, and you can change both.
- **It fixes what stopped us in the summer.** We wanted to sell keys with a limit, and the terms of OpenRouter don't allow that.
- **Pay per usage gets cleaner.** Our price has no tokens in it any more. It is for what SGit Send does.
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

## How it works on SGit Send

Ask Send is the panel beside the page where you ask about [SGit Send](https://send.sgit.ai/). It started with ready answers and no model. Now there is a trial with a model, and this is the sign-in:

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

Now the business model. SGit Send already has pay per usage. It is [the number at the top](https://send.sgit.ai/use/credit/): you start with £5.00, a file takes 5p off, a password takes 2p, and opening is always free. It comes from [paying after the value](paying-after-the-value.md), which this newsroom has used since October.

If we were paying for the tokens, that model would break. Each price would need the cost of the model inside it, and that cost depends on which model, how long the question is, and how many pages it reads. We would have to stop people at zero, because below zero we would be losing real money.

With the sign-in, these are two separate things:

The model is between you and OpenRouter. Our work is between you and us.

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

## What is still open

- **You need an account and some credit.** OpenRouter sells credit from $5, and by card that is $5.80 with the fee. For a person who only wants to ask one question, that is a big step. The ready answers in Ask Send stay free, and need no account.
- **There is a way with no bill at all.** The next version of Ask Send, already in the code, also offers the model that is built into Chrome. It runs on your computer, and it is smaller.
- **The key is in the storage of the tab.** The guide of OpenRouter says not to do that, because any script at that address can read it. We do it because the panel loads again on each page. What limits it is the address of its own, the dollar, and the day. Signing out removes the key from the tab, and at OpenRouter it ends by itself.
- **OpenRouter is one company.** It can change its fees and its terms. [Four free offers](free-models-your-own-key.md) of other companies changed in 2026 alone. The part of the code that talks to it is one file, so that another provider can take its place.
- **We don't get a share.** We bring OpenRouter customers, and I found no programme in its documentation that pays an app for that. In October I called this a big opportunity, and that hasn't changed.
- **Paying us is not open yet.** The meter on SGit Send counts, and the button to top up is still to come.

## What we checked

- We pressed it on the live site on 31 December, with SGit Send v0.2.73 and Ask Send v0.1.2, up to the page of OpenRouter. We did not make an account or ask a question for this article.
- Today it opens only in a browser that is set up for Messages, and with a command typed in the box.
- The steps, the limits and the check of the key come from the code that the site serves.
- The cost of one to three cents is an estimate of the agent, in [its notes on issue 933](https://sovereignwebsite.github.io/Issues__Send/issues/send-933/work/cl-1.send.llm/). The rest is multiplication.

## Sources

- My message of 31 December about the sign-in, the API keys, the cost and our pay per usage model.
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
- [Free models, your own key: what a reader can use from the browser in October 2026, and what they cannot](free-models-your-own-key.md) Which free model APIs a reader can call from a web page with their own key, October 2026: four pass both tests, NVIDIA fails both, and 2026 took a lot away.
- [Ask Send, a brief for a sidebar that answers questions and works with the page](ask-send-a-sidebar-that-works-with-the-page.md) A sidebar for SGit Send where you ask, and the model works with the page. The brief: tools by page and persona, steps that open, Stop, Undo, and the key.

### Continued by

- [Ask Send, a brief for a sidebar that answers questions and works with the page](ask-send-a-sidebar-that-works-with-the-page.md) A sidebar for SGit Send where you ask, and the model works with the page. The brief: tools by page and persona, steps that open, Stop, Undo, and the key.
- [The no-server startup: a blueprint for products that run entirely in the browser, with no server and no database of yours, the user's own AI key, and a team of agents to build them](the-no-server-startup.md) A blueprint for products with no server and no database of yours: static files, the user's own AI key and storage, and agents to build them.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 789 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=789)

**Posting this article on LinkedIn?** The cover is [sign-in-and-bring-your-own-model.jpg](banners/sign-in-and-bring-your-own-model.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (103 of 150 characters): Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/sign-in-and-bring-your-own-model.html)*
