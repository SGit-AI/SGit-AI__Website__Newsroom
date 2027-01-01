# Keys after payment: how to hand vault keys and access keys to customers once they have paid, what Stripe does and does not do after the money is taken, what FastSpring, Paddle, Lemon Squeezy, Polar, Gumroad and Square offer instead, and a design where the key is sealed to the buyer's own public key, keys are stock, and a payment provider can sell them without ever holding one, sgit.ai

> We now have things people want to buy: secure sends, vaults, access keys to our servers, and agentic cells. What they are buying, in the end, is a key. So we need a good way to hand a key to someone who has just paid, and today we do not have one. Our Stripe integration is a payment link, a payment, and a redirect. My research shows the picture is a little better than I thought, and still not enough. Stripe takes the money and screens fraud very well, sends a signed webhook and can put the session id in the redirect; it has products and prices, but no stock, it does not generate keys, and it knows nothing about the buyer's keys; its Workflows can chain Stripe's own actions after a payment, in preview, with custom code still in private preview. Others go further on keys: FastSpring can sell from a pre-defined list of keys, which is stock, or call your server; Paddle Classic did the same with an uploaded list; Lemon Squeezy, Polar and Gumroad generate keys per sale; Square has none. Not one of them seals a key to the buyer's own public key. So here is the design I want: the buyer's browser makes a key pair before checkout; Stripe takes the money; one small serverless function takes a key from our stock, seals it to the buyer's key, signs it, and hands it back as a link and a QR code that only they can open. And for stock managed by someone else: give the provider claim codes, not keys.

*Source: <https://newsroom.sgit.ai/articles/keys-after-payment.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Keys after payment: how to hand vault keys and access keys to customers once they have paid, what Stripe does and does not do after the money is taken, what FastSpring, Paddle, Lemon Squeezy, Polar, Gumroad and Square offer instead, and a design where the key is sealed to the buyer's own public key, keys are stock, and a payment provider can sell them without ever holding one

# Keys after payment: how to hand vault keys and access keys to customers once they have paid, what Stripe does and does not do after the money is taken, what FastSpring, Paddle, Lemon Squeezy, Polar, Gumroad and Square offer instead, and a design where the key is sealed to the buyer's own public key, keys are stock, and a payment provider can sell them without ever holding one

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-17 · [article v1.0.0](versions/keys-after-payment.md) · [newsroom v0.14.139](https://newsroom.sgit.ai/admin/versions.html) · paymentsstripekeyspkivaultsqr-codesproductarticle

***Abstract:** We now have things people want to buy: secure sends, vaults, access keys to our servers, and agentic cells. What they are buying, in the end, is a key. So we need a good way to hand a key to someone who has just paid, and today we do not have one. Our Stripe integration is a payment link, a payment, and a redirect. My research shows the picture is a little better than I thought, and still not enough. Stripe takes the money and screens fraud very well, sends a signed webhook and can put the session id in the redirect; it has products and prices, but no stock, it does not generate keys, and it knows nothing about the buyer's keys; its Workflows can chain Stripe's own actions after a payment, in preview, with custom code still in private preview. Others go further on keys: FastSpring can sell from a pre-defined list of keys, which is stock, or call your server; Paddle Classic did the same with an uploaded list; Lemon Squeezy, Polar and Gumroad generate keys per sale; Square has none. Not one of them seals a key to the buyer's own public key. So here is the design I want: the buyer's browser makes a key pair before checkout; Stripe takes the money; one small serverless function takes a key from our stock, seals it to the buyer's key, signs it, and hands it back as a link and a QR code that only they can open. And for stock managed by someone else: give the provider claim codes, not keys.*

A key only the buyer can open: their key pair, Stripe for the money, our function seals the key, a QR code.

## In short

- **What we sell is, in the end, a key:** a vault key, an access key to a server, a cell.
- **Stripe takes the money well,** and stops there: no stock, no keys, no buyer keys.
- **Others do more:** FastSpring sells from a list of keys, Paddle Classic did, others generate keys.
- **None seals a key to the buyer's own public key.**
- **So: Stripe for the money, one serverless function for the key,** sealed and signed, shown as a QR code.
- **Keys as stock:** give a provider claim codes, not keys, and let it count them.

## The problem

We now have good reasons for people to buy things from us: secure sends, vaults, access keys to our servers, and, since this week, their own agentic cells ([your own agentic cell, end to end](your-own-agentic-cell.md)). In almost every case, what they are buying, in the end, is a key: a vault key, an access token, a licence.

Our payments today are simple: I put a Stripe payment link on a page, the person goes to Stripe, pays, and is redirected back. That is all. What happens next, handing over the key, has to be built, and I wanted to know whether I was right that Stripe gives me nothing for it, and what the alternatives do.

## What Stripe does, and does not

I was partly right. Stripe is very good at the payment: checkout, cards and wallets, fraud screening, receipts. After the money, it gives you the building blocks and not the building:

- **A reference you choose.** A checkout session, or a payment link through a URL parameter, can carry a `client_reference_id`, up to 200 characters, which comes back in the webhook. Stripe warns not to put secrets in it ([Stripe](https://docs.stripe.com/payment-links/url-parameters)).
- **A signed webhook,** `checkout.session.completed`, and Stripe's advice to fulfil from the webhook, not the success page, because customers may never reach it, and to make fulfilment safe to run twice ([Stripe](https://docs.stripe.com/checkout/custom-checkout/fulfill-orders)).
- **A redirect** with the session id in it, so your own page can look the order up.
- **Products and prices,** but no stock: nothing counts how many keys are left.
- **Entitlements,** a list of features a customer has, which your app reads; Stripe does not enforce them for you.
- **Workflows,** in public preview: chains of Stripe's own API actions, run on events. Custom code, scripts on Stripe's runtime or your own remote functions, is in private preview ([Stripe](https://docs.stripe.com/workflows/custom-actions)).

What it does not do: generate keys, hold a batch of keys and sell them one at a time, or know anything about the buyer's own keys. There is no PKI for customers. So with Stripe, the key hand-over is ours to build.

## What the others do

Who can hand over a key after a payment: Stripe, FastSpring, Paddle, Lemon Squeezy, Polar, Gumroad, Square.

- **FastSpring** is the closest to what I wanted. A product can deliver keys from a pre-defined list you paste in, which is stock, from a script FastSpring runs, or from a call to your own server during the order, and shows the key on the completion page, in the receipt and in the account ([FastSpring](https://developer.fastspring.com/docs/license-key-fulfillments)).
- **Paddle Classic** did the same with an uploaded list, one key emailed per sale; when the list ran out, Paddle contacted you for more. Paddle Billing, its current platform, signals a completed transaction by webhook, and the rest is yours ([Paddle](https://www.paddle.com/help/start/set-up-paddle/which-fulfillment-method-to-choose)).
- **Lemon Squeezy, Polar and Gumroad** generate a key per sale and give you an API to validate it; I found no way to import your own keys into Lemon Squeezy, and Polar's validation is hosted, so not for offline use.
- **Square** takes payments and sends signed webhooks; a seller asking about product keys was told it does not issue them.

So the idea of keys as stock exists: FastSpring and Paddle Classic both sell from a list. But in every case the provider holds your keys in clear and hands them over in clear, by email or on a page. And not one of them knows the buyer's public key.

## The design I want

The ideal starts before the payment: the buyer already has a key pair. On our page, their browser makes one, with pki.sgit.ai's module, the private half never leaving the browser ([a secret is a QR code](a-secret-is-a-qr-code.md)). Then:

1. **Checkout** on Stripe, with the buyer's key fingerprint as the `client_reference_id`. A fingerprint is public, so it is exactly the kind of thing Stripe says is fine to pass; their public key itself is published beside it or posted from the page.
2. **The webhook** reaches one small serverless function, a Lambda: it checks Stripe's signature, fetches the session from Stripe to confirm it is paid, and records the session id once, so a retried webhook cannot issue a second key.
3. **One key from stock:** taken from a vault of pre-made keys, each used once, or minted for this sale.
4. **Sealed and signed:** the key is sealed to the buyer's public key and signed with ours, as a pki.sgit.ai message, a link and a QR code.
5. **The redirect** brings the buyer back to our page with the session id; the page shows the sealed link as a QR code, and only their private key, in their browser, can open it. An email copy can carry the same link, useless to anyone else.

Stripe never sees a key; the key never travels in clear; and the redirect really does carry the secret, because what it carries can only be opened by the person who paid. This is the same pattern we use for patient vaults and for onboarding a person to a cell ([patient vaults, answered](patient-vaults-answered.md)).

## Keys as stock

Keys as stock: give the provider claim codes, let it count them; the buyer claims, we seal the real key.

I like keys as stock: make 50, sell 50, and the count is the inventory. I would love a provider to manage that stock for me, and FastSpring can. But I do not want any provider holding real vault keys.

So the answer is claim codes. Make a batch of 50 random, single-use codes, worth nothing on their own, and keep the 50 real keys in our own vault. Load the codes into a provider that sells from a list. The provider sells one code per sale, counts the stock and stops at zero. The buyer comes to our page with the code and their public key; the code is spent; we seal the real key to them. A leaked code can be claimed once and is then dead, and a real key never sat in someone else's database. The same batch can go to a reseller, an event, or an agent with a budget.

## What I would do now

- **Keep Stripe for the money** and the fraud screening; it is very good at that part.
- **Build the one function** for the key: webhook, check, stock, seal, redirect. It is small, serverless and ours.
- **Make the buyer's key pair part of checkout,** so every key we hand over is sealed from the first sale.
- **Try claim codes on a list-based provider** for anything sold through someone else.
- **Watch Stripe Workflows' custom code:** when it is generally available, part of the function could move into Stripe.

## What this does not claim

- **Provider features change;** this is from their documentation and community reports, read on 17 November 2026, and some details come from secondary sources.
- **The design is mine and not built yet;** the pieces, the pki.sgit.ai module, vaults and lanes, exist.
- **Fees, tax and merchant-of-record questions** are a separate decision from key delivery.

## Where this comes from

Stripe's documentation on [payment link parameters](https://docs.stripe.com/payment-links/url-parameters), [fulfilling orders](https://docs.stripe.com/checkout/custom-checkout/fulfill-orders) and [Workflows custom actions](https://docs.stripe.com/workflows/custom-actions), and its [Dahlia changelog](https://docs.stripe.com/changelog/dahlia); FastSpring on [license key fulfilment](https://developer.fastspring.com/docs/license-key-fulfillments); Paddle on [fulfilment methods](https://www.paddle.com/help/start/set-up-paddle/which-fulfillment-method-to-choose) and [transaction.completed](https://developer.paddle.com/webhooks/transactions/transaction-completed); the Lemon Squeezy and Polar license key APIs; a [Square community thread](https://community.squareup.com/t5/Archived-Discussions-Read-Only/Does-Square-have-the-ability-to-issue-a-Product-License-Key-with/m-p/661866); all read on 17 November 2026. Earlier on this site: [your own agentic cell, end to end](your-own-agentic-cell.md), [a secret is a QR code](a-secret-is-a-qr-code.md), [patient vaults, answered](patient-vaults-answered.md).

## Threads

Startups & strategySite & engineering[This article as a graph →](graphs.md#keys-after-payment)

### Builds on

- [Your own agentic cell, end to end: how a person asks for a site like the ones we made for Yiheng Wang and Silvio Switha, through a key pair in the browser, a vault they fill themselves and the site factory, with only three human gates, and then continues in their own Claude on their own repository](your-own-agentic-cell.md) How a person gets their own agentic cell: a key pair in the browser, a vault they fill themselves, the site factory, and then their own Claude.
- [A secret is a QR code and a link to a public key: the workflow the QR experiment opens, who else already does this, and a format to share](a-secret-is-a-qr-code.md) Send a QR code and a link to a public key: the workflow the QR experiment opens, who already does this, and a format to share.
- [Patient vaults, answered point by point: the seven questions a healthcare team asked before putting any real patient data into sgit vaults, on the live date, the patient's address, the storage region, erasure, backing up the clinic's key, per-patient tokens and writing from another site, and why QR codes and public keys are how a clinic and its patients should pass keys and links](patient-vaults-answered.md) Seven questions a healthcare team asked before putting real patient data into sgit vaults, answered, and why QR codes should carry keys and links.

### Continued by

- [From the can to the table: mapping how a farmer in Portugal could sell 400 litres of olive oil straight to the people who want it, with the law, the costs, a prototype shop and an agent team](from-the-can-to-the-table.md) 400 litres of olive oil: bulk pays €1,200 to €1,540; bottles sold direct could leave up to €7,550. The law, the costs, four routes and a prototype shop.
- [Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours](synthetic-users-are-qa.md) Synthetic users are QA acting as the user: they catch bugs, replay known ones, check the docs, and each carries a signed key so we know its traffic.
- [What Sealed opens up: once anyone can seal a secret to a public key from a web page, a company can publish one and be reached safely, for vulnerability reports, whistleblowing and messages to public bodies, as a white-label service on its own domain, or from a repository anyone can clone and host](what-sealed-opens-up.md) Once anyone can seal to a public key from a web page, a company can be reached safely: reports, whistleblowing, white label, a clone.
- [Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value](sealed-on-send.md) Secrets sealed to a public key in the browser, from static files and no server, priced by what people choose to pay after using it.
- [The website cell: what we now sell, a GitHub repository fully set up with a live site on its own address, a CLAUDE.md and a behaviour policy, five designs by a team of agents, and then the site is yours to change with your own Claude, what it should cost, how it compares with Wix, Squarespace, Framer, Lovable and a freelancer, who already sells something close to it, and where to find buyers and partners](the-website-cell.md) The website cell mapped: a repository fully set up, five designs by agents, owned with your own Claude; price, competitors, partners.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 454 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=454)

**Posting this article on LinkedIn?** The cover is [keys-after-payment.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/keys-after-payment.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (91 of 150 characters): Keys after payment: how to hand vault keys and access keys to customers once they have paid

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/keys-after-payment.html)*
