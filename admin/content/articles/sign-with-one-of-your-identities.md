---
title: Sign with one of your identities: a key for today, that I vouch for, that my company vouches for
date: 2026-12-29
author: Dinis Cruz
author_url: /about/index.html
summary: I have many identities, and I should be able to sign a document with the one that fits. A key that lives until tonight is good for that, if something more stable stands behind it. So we made a page where an identity vouches for another one, you sign a document, and you send it as a picture. The other person compares one number, and the page checks the rest. The example is a licence for an agent, and now the signature is in the picture as data.
version: v0.15.10
license: https://creativecommons.org/licenses/by/4.0/
tags: signatures, identities, pki, documents, google-docs, licence-to-operate, vouching, ephemeral-keys, eidas, sgit-send, tools, article
status: published
---

!shot sg-hero.webp | images/ | One thread, from the document to the big seal. Made with Nano Banana Pro. | 1600 | figure

## In short {#in-short}

- **I want to sign a document with one of my identities.** Sometimes a small one, and sometimes one that my company stands behind.
- **Identities can be a chain.** My company vouches for me, I vouch for a key that lives until tonight, and that key signs.
- **[There is a page to try it](https://newsroom.sgit.ai/demos/sign-a-document/index.html).** You choose who you are, you sign, and you get a picture with the document and the signature in it.
- **The other person compares one number,** the one of the company, and the page checks the rest.
- **It works for our licences to operate.** Until now the signature was somewhere else, and now it can be in the picture.
- **It says that a key agreed.** Which person has the key, and what it is worth in law, are other questions.

## Sign as who? {#who}

I wrote that [one person has many identities](/articles/one-person-many-identities.html), and that you should be able to choose one in each tab. Reading is the easy half. What if I want to say yes to something?

If I sign the house rules of an event, a new key is fine. If I sign a term sheet, you want to know that my company knows about me. It is the same page and the same button. The difference is who stands behind the key.

## A chain {#chain}

!shot sg-chain.webp | images/ | The example: three keys and one document. | 1700 | figure

Read it from the right:

- **The document** was signed by a key that is good only today.
- **That key** has a note, signed by my stable key: this is me, until tonight, and it can sign documents.
- **My stable key** has a note too, signed by my company: this person can sign, and can vouch for others, until next year.

Why not sign with the stable key? Because the key for today can be on a phone, in a browser or with an agent. If I lose it, it is worth nothing tomorrow. The stable key can stay in a safer place, and I take it out once a day.

This is not a new idea. It is how websites prove who they are. In software, [Sigstore](https://docs.sigstore.dev/fulcio/overview/) gives a developer a certificate that is good for 10 minutes, based on their e-mail address. What I want is the same thing for a person and a document, with names that I choose.

## The page {#page}

!shot sg-ids.webp | images/ | Step 1: three identities, and who vouches for each one. | 1600 | figure

- **1. Your identities.** You make them in the page, and they stay in your browser. The page can use the private keys, and it can't read them.
- **2. Sign.** You drop the document, you read it, you write what you agree to, and you choose who you are.
- **3. Send the picture.** It has the document, the sentence, the signature and the chain.
- **4. The other person drops it on the page,** and sees this:

!shot sg-check.webp | images/ | What the other person sees, before they compare the number. | medium | figure

You can do it with two people too. You send me your card, I compare the number with you, and I vouch for you from my browser. You paste my answer, and from then on your signatures have my name behind them.

A note says what the new key can do, until when, and if it can vouch for others. The key for today can't, and the page refuses it if it tries. Nobody can give more time than they have.

## What about a Google Doc? {#google}

A Google Doc is alive. I sign it, somebody changes a word, and what did I sign?

So for now you download it as a PDF, and you sign that file. If one byte is different, the check says so. Keep the file that you signed, because we did not test if a second download gives the same bytes.

Google has its own [eSignature](https://support.google.com/docs/answer/12315692?hl=en) for this, in some of its paid plans. It also makes a PDF from the document, and it can add an audit trail. There, the request and the audit trail come from Google. Here, you choose who stands behind the signature.

A good next step is a page that connects to my Drive. It takes the PDF of a document, I sign it with one of my identities, and it puts the signed picture next to the document.

## The licence to operate {#licence}

We already do a part of this. Our agents have [a licence to operate](/articles/the-first-licences-to-operate.html), and before an agent can work, somebody signs it. We also made pictures of the licences. But the signature was a commit in a repository, and the picture was only a drawing.

The example in the page is such a licence, made up. It says what the agent is for, what it may do and what it may not do. **The picture now has the licence, the signature and the chain in it.** So whoever gets the picture can check it, without asking me for a link.

Then an agent can show its licence, and another agent can check it before it answers.

## We were here before {#before}

I had the feeling that we already did some of this, and we did:

- **On 7 December** we tried a page where I sign a statement of an agent with my Google sign-in. The sign-in carries the number of the statement, so it is for that text and no other.
- **On 27 December** the agent that works on our CRM wrote a plan for a document to sign in SGit Send. Its question is a good one: who has to be convinced of what?
- **On [pki.sgit.ai](https://pki.sgit.ai/)** one key can already vouch for another. That is how [my notes from a browser](/articles/a-pen-and-a-key.html) are checked as mine.

That plan has the sentence that I would keep: "This key agreed to this document". It is what the page can know.

## What a signature is worth {#law}

In Europe there are [three levels](https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/What+is+eSignature), and the top one is called qualified. The European Commission says that only this one has the same legal effect as a signature by hand, everywhere in the EU. That needs a certificate from a provider that is checked, and a special device or service.

What we made is not that, and we did not ask a lawyer which level it has. Between two people who know each other, for a yes that both want to keep, I think that it is already useful. And a chain can have a strong first link later: a company certificate, or a national identity.

## What we checked {#checked}

- **We changed 400 letters** in a signed agreement, one at a time, and none passed.
- **We changed the document,** cut the chain, changed a name, and signed after the end. The check found each one, and says what is wrong.
- **We let the key for today vouch for another key,** and it was refused.
- **We used a voucher as an agreement,** and it was refused too.
- **We did it with two browsers,** where one vouches for the other.

## What this does not claim {#limits}

- **It is an experiment, with no security review.**
- **The time is what the computer of the signer says.** Somebody who keeps an old key can turn the clock back, and sign with yesterday's date. For this you need a time from somebody else.
- **You can't take a note back yet.** It ends at its date. A page that says [which keys are still good](/articles/here-are-my-keys.html) is the missing piece.
- **A name is what somebody typed.** That is why you compare the number of the first key, and why the number on the picture is not enough.
- **The page doesn't show a PDF.** You read it in another program, and that program can show it in its own way.
- **If you clear the data of the site, your identities are gone.** There is no copy.
- **It has to be sent as a file.** A chat that makes the picture smaller removes the document and the signature.

## Sources {#sources}

- My voice memo of 29 December 2026.
- The European Commission, [What is eSignature](https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/What+is+eSignature).
- Google, [Send signature requests and sign documents with eSignature](https://support.google.com/docs/answer/12315692?hl=en).
- Sigstore, [Fulcio](https://docs.sigstore.dev/fulcio/overview/), on certificates of 10 minutes.
- The plan for a document to sign, in [issue 611 of SGit Send](https://sovereignwebsite.github.io/Issues__Send/issues/send-611/).
- Our tests: [the notes](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/admin/notes/2026-12-29__sign-with-one-of-your-identities).

The code is under Apache 2.0, and the text and pictures are under CC BY 4.0.
