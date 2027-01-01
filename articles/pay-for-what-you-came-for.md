# Pay for what you came for: a bill made of jobs and not of megabytes, where the full price comes only when it worked, sgit.ai

> Pay as you go normally counts what the machine did: requests, megabytes, tokens. I want it to count what the person came for, such as a file sent or a password passed on. A job is made of small steps. Each step costs a little, the rest comes when the whole thing worked, and it costs nothing if it failed because of us. Jobs can sit inside other jobs, and the bill stays in your browser. This is the idea, the first two jobs that are live on SGit Send, and the questions that are still open.

*Source: <https://newsroom.sgit.ai/articles/pay-for-what-you-came-for.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Pay for what you came for: a bill made of jobs and not of megabytes, where the full price comes only when it worked

# Pay for what you came for: a bill made of jobs and not of megabytes, where the full price comes only when it worked

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.1.0, 2 versions](versions/pay-for-what-you-came-for.md) · [newsroom v0.15.34](https://newsroom.sgit.ai/admin/versions.html) · business-modelpay-per-usagebillingpricingsgit-sendsellable-unitsobservabilitysemantic-graphno-serverarticle

***Abstract:** Pay as you go normally counts what the machine did: requests, megabytes, tokens. I want it to count what the person came for, such as a file sent or a password passed on. A job is made of small steps. Each step costs a little, the rest comes when the whole thing worked, and it costs nothing if it failed because of us. Jobs can sit inside other jobs, and the bill stays in your browser. This is the idea, the first two jobs that are live on SGit Send, and the questions that are still open.*

The bill of the machine, and the bill of the person. Made with Nano Banana 3.

## In short

- **Pay as you go normally counts the machine.** I want to count what the person got.
- **A job has a price, and it is made of steps.** The steps cost a little, and the rest comes when the job worked.
- **If it fails because of us, it costs nothing.**
- **It is fractal.** A job can hold other jobs, as deep as you want to go.
- **Each website has its own list of jobs,** in one file that the site reads.
- **The bill is also your history.** Everything that you do is on it, in your browser.
- **The first two jobs are live.** Sending a file and passing on a password are counted in this way on SGit Send since version 0.2.79. There is also a draft to click, with more of them.

## What the bill counts today

If you use a cloud service, the bill is about the service. So many requests, so many gigabytes, so many seconds. With language models it is tokens. These are real costs for somebody, so I understand why they are on the bill. But try to explain one to a person who only wanted to send a contract.

There is another problem. With that kind of bill, a bad day costs more than a good one. If the page is confusing and you have to try three times, you used more, so you pay more. And the company that made the confusing page earns more.

We are now in a good place to do this differently. On [SGit Send](https://send.sgit.ai/) the files go to your own storage, and [the model is on your own account](sign-in-and-bring-your-own-model.md). So we don't have a pile of technical costs to pass on to you. What is left to charge for is the value.

## A job, and its steps

A job is something that you came to do. Send a file. Pass on a password. Take the place out of a photo.

A job has one price, and it is made of steps. Let's say that sending a file is a job of 10p, and that it has five steps of 1p each. That is my example to explain it, and not a price. On SGit Send a file is 5p, and it stays at 5p. This is what happens:

The same job, with four endings. The numbers are an example.

- **1. It worked.** You paid 5p on the way, and the other 5p come at the end.
- **2. You stop in the middle.** You pay for the steps that you did, and nothing more.
- **3. You go back and choose again.** A step counts once, so changing your mind is free.
- **4. It fails because of us.** You get the steps back.

The part that I like is the end. Half of the price only comes when you got what you came for. So we earn when the page works, and we have a very good reason to fix the step where people give up.

And there is no double billing. If opening a page is a step of the job, it isn't charged again next to it.

## Jobs inside jobs

This is where it gets interesting, because it is fractal. An item is made of items, that are made of items:

One of the jobs in the first version, four levels deep. Made with Nano Banana 3.

If two people want to write to each other in private, they first swap cards, and one of them writes a letter. Swapping cards has its own steps, and one of those is to compare a number on a call, which also has steps.

Each of these is worth something by itself. If you swap cards today and never write the letter, you still know that it is really them. So that job can finish, and have its price. If you do go on and write the letter, the price of the bigger job holds everything, and you don't pay for the parts again.

## Every website has its own jobs

None of this is about files or passwords. It is about the context, and the context is different on each site.

On this newsroom, a job is to read an article, and the price already [depends on how much you read and what it was worth to you](the-reading-account-as-built.md). On [my brother's site](sellable-units.md) it is a lesson or a score. In [a tool for pictures](sign-in-and-bring-your-own-model.md#around) it is a set of pictures that you kept and sent to somebody.

So the list has to be data. In the first version it is one JSON file, with the jobs, the steps, the prices, and if each one is switched on. The website reads that file, and an admin page shows it. Changing what we charge for is an edit of a file, and not a change in the code.

There is also a graph on top of it. It connects each job with what the person gets, how we know that it worked, and what we count. So we can ask which jobs give people the same thing, or which ones we have no way to see.

## When has it worked?

This is the hard question, and it is harder for us, because we have no server that watches.

Three ways to know that a job is done, and how sure each one is.

A photo without its location is easy: the page saved it, so the page knows. When you send a file, the page only sees that the picture was copied, shared or saved. If it arrived, nobody tells us. So the honest thing is to charge when it leaves, and to say so.

The bill itself stays in your browser. We never see it. For this, what we want to add on our side is how many jobs were started and how many finished, without who, and without any amount. That is not decided yet. If a hundred people start a job and forty finish it, that tells us where to work next.

## The bill is also your history

If each thing that you do is on the bill, then the bill is also a list of what you did. That is useful by itself. When did I send that file? Did I finish it?

So I want everything on the site to be there: the pages, the actions, the clicks. Each one can cost something very small, and it is written down in your own browser. The jobs sit on top of that, and give it a shape. You open "Send a file, done", and the steps are inside.

It is the same list for two uses, the money and the memory. And it is yours, because it never leaves your browser unless you take it with you as a file.

## We are not the first

Charging for the result is a real thing already, mainly for customer support with AI. Intercom charges [$0.99 per outcome](https://fin.ai/pricing) for its agent, once per conversation, and nothing if the customer asks for a human.

What I think is different here is the size and the place. These are pennies, for a person and not for a company. They have steps, so stopping in the middle has a fair price too. And all of it is counted on your side.

It also continues what we do with [paying after the value](paying-after-the-value.md). There, you start with some credit, and you pay when you already know what you got. Now the units on that bill are also things that you recognise.

## Try it

One of my agents made [a draft that you can click through](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.billing/usage/). It uses the 5p of today, so each step is half a penny, and 2.5p come when it worked. Take the job one step at a time, stop in the middle, or let it fail:

The draft of the page. The entries are made up, and nothing is paid.

The first two jobs of that draft are on SGit Send now. A person sees the total on [the page about the number](https://send.sgit.ai/use/credit/), and this is how it is counted:

- **Send a file, 5p.** Open it, choose the file, choose the way, encrypt it, hand it over. Each of the five steps is half a penny, and the other 2.5p come when it worked.
- **Send a password, 2p.** Type it, put it in a picture, hand it over. Three steps of half a penny, and the last half when it worked.
- **If it failed because of us, it costs nothing.** And a file that goes with an access key of your own takes nothing off either.

The other jobs are still in the draft. There is also [the list of jobs](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.billing/units/), with six jobs and all their steps, and the graph to walk through.

## What is still open

- **Nobody has paid yet.** Paying isn't open. I decided that everything on the site costs something, and to keep the 5p for a file. The split into steps came from an agent, and it is a first try.
- **Is it fair to charge for a step that nobody presses?** Encrypting the file is one of the five steps, and it happens by itself.
- **How the small things and the jobs live together.** A page costs a penny and a press a tenth of a penny. When they belong to a job, they are not charged next to it. The question is if a penny is right for the pages outside of any job.
- **We see that a file left, and not that it arrived.** So the word "worked" means a bit less than I would like.
- **All or nothing.** Another way is that no step costs anything, and the whole price comes at the end. If you cancel half way, you pay nothing. That is for later.
- **When does a job end that nobody finishes?** The first proposal was after one day. On the live site it ends when you leave the page or cancel, and it goes on if you come back to it.

## Sources

- My messages of 31 December 2026 to the billing agent of SGit Send, about everything on the site being on the bill, jobs made of steps, charging at the end, items inside items, and one file that the website reads.
- The first version by that agent, of the same day: [the page to click](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.billing/usage/) and [the list of jobs](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send.billing/units/). We clicked through the three endings on that page for the picture above.
- [Prices on SGit Send](https://send.sgit.ai/use/pricing/) and [the pricing of Fin](https://fin.ai/pricing), read on 31 December.
- Before this: [sellable units](sellable-units.md), [paying after the value](paying-after-the-value.md) and [the reading account, as built](the-reading-account-as-built.md).

## Threads

Startups & strategyGraphs & knowledgeSite & engineering[This article as a graph →](graphs.md#pay-for-what-you-came-for)

### Builds on

- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work
- [The reading account, as built: the meter, the credit, Stripe top-ups and the account in your own vault are running today; checking each payment and signing it is what is proposed](the-reading-account-as-built.md) The meter, the credit, Stripe top-ups and the account in your own vault run today; checking payments is what is proposed.
- [Sellable units: applying api.newsroom.sgit.ai to my brother's website, the reading meter on a composer's site that does not look like a newsroom, the pathways from a viewer to a buyer, and every lesson, score and master as something to sell](sellable-units.md) The newsroom's reading meter on a composer's site: sellable units, pathways to a buyer, and CC BY with a paid licence.
- [Paying after the value: why a balance that can go negative feels different from a subscription, the psychology behind it, and the experiment this newsroom is running](paying-after-the-value.md) Most purchases are bets on future value; a reading balance that can go negative asks for payment when the value is already in view.

### Continued by

- [You always have a persona: a website where nobody is anonymous and nobody has signed up](you-always-have-a-persona.md) No visitor, no sign-up. You open the page and you are somebody: a name, a pair of keys, and a place for what you make
- [Use it all, see the count, and pay after: what kind of "free" SGit Send has](use-it-all-and-pay-after.md) Free to use, with prices, and you pay after. A map of who did this before, what people paid, and what is different
- [You don't have a file to send today: why SGit Send should start with making something](make-something-and-send-it.md) People have no file to send when they find us. So the page should start with making something, and sending it is the last step

[All articles](index.md) · [All graphs](graphs.md)

Article No. 791 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=791)

**Posting this article on LinkedIn?** The cover is [pay-for-what-you-came-for.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/pay-for-what-you-came-for.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (115 of 150 characters): Pay for what you came for: a bill made of jobs and not of megabytes, where the full price comes only when it worked

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/pay-for-what-you-came-for.html)*
