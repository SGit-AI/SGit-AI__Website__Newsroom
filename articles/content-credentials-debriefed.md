# Content Credentials, debriefed: the signed record in a picture, a reader and a writer of 7 KB, and what SGit Send could do with it, sgit.ai

> The pictures that I get from ChatGPT have a signed record in them, in a format called C2PA. I asked for a debrief, with tests. The format is open, it works for ZIP and Word files too, and we made a small reader and writer that run in the browser. Here is what it can say, what it can not, and the order in which I would add it.

*Source: <https://newsroom.sgit.ai/articles/content-credentials-debriefed.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Content Credentials, debriefed: the signed record in a picture, a reader and a writer of 7 KB, and what SGit Send could do with it

# Content Credentials, debriefed: the signed record in a picture, a reader and a writer of 7 KB, and what SGit Send could do with it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-29 · [article v1.0.0](versions/content-credentials-debriefed.md) · [newsroom v0.15.9](https://newsroom.sgit.ai/admin/versions.html) · c2pacontent-credentialsprovenancesignaturespictureszipagentssgit-sendchatgptdebrieftoolsarticle

***Abstract:** The pictures that I get from ChatGPT have a signed record in them, in a format called C2PA. I asked for a debrief, with tests. The format is open, it works for ZIP and Word files too, and we made a small reader and writer that run in the browser. Here is what it can say, what it can not, and the order in which I would add it.*

The back of a picture can tell where it has been. Made with Nano Banana Pro.

## In short

- **A picture can carry a signed record.** It says who made it, with what, and what happened after that. ChatGPT already adds one.
- **It is an open format.** It is called C2PA, and Content Credentials is its public name. It costs nothing to use.
- **It is not only for pictures.** We signed a ZIP, a Word document and a PDF with it.
- **You can read and write it in the browser.** We made [a page that does both](https://newsroom.sgit.ai/demos/who-signed-this-picture/index.html), with 7 KB of code.
- **It can hold a message.** For example "I read it, and the numbers are right", with a name and a signature.
- **A name in it is only as good as its certificate.** Anybody can type a name, so the reader has to say which names were checked.

## What is in a picture from ChatGPT

I had two pictures from ChatGPT with a record in them, from [the cards that explain themselves](a-card-that-explains-itself.md). This is what the record of the whale says:

- **Who signed:** OpenAI Media Service, with a certificate from SSL.com.
- **What:** made by an AI model, with ChatGPT.
- **When:** 29 December 2026, 12:17 UTC.
- **After that:** changed to another format, and a watermark was added.

It does not have the prompt or my name in it. The versions with a hidden message have no record any more.

OpenAI says the same on [its help page](https://help.openai.com/en/articles/8912793-c2pa-in-chatgpt-images). The metadata can go away when a platform, an editor or a conversion touches the file. That is why there is a watermark too, and [a page where you can check](https://openai.com/verify).

## How it works

One PNG with three signed steps: the first by ChatGPT, and two that we added.

**The record is a part of the file.** In a PNG it is one more part before the pixels, and in a ZIP it is one more file. Programs that don't know it pass over it.

**Each step has a list of facts, and one signature.** One of the facts is a number that is made from all the other bytes of the file. If one byte changes, the number does not fit.

**A new step keeps the old one.** It holds a number made from the step before. So the record of ChatGPT is still there, whole, after I add mine.

## What we tried

We used the official library and our own small programs, on 29 December.

- **Changes are found.** A changed pixel, a changed message, and bytes added at the end: each one was reported. We also changed 400 bits, one at a time, and our reader saw all 400.
- **Damaged records don't pass.** We damaged 1,000 of them, and none was shown as good. The first version of our reader could get stuck on one, and we corrected that.
- **Opened and saved again,** the picture has no record. That looks the same as a picture that never had one.
- **ZIP, Word and PDF work.** The signed ZIP still opens as a ZIP, also in a program that reads from the front. If you add a file to it, the reader says so.
- **A picture that is also a ZIP works too.** The record moves the ZIP, so its positions have to be corrected first. Our writer does that.
- **An approval on top of a ChatGPT picture works,** and the official library accepts it.

## Three traps

**"Trusted" is only about the last step.** We added a step to the ChatGPT picture, and told the library to trust only our own test certificate. It said "Trusted" for the file. It gave no warning that the first signer was not on our list. So a reader has to show each step, with its own answer.

**A reader can call home.** A file can say that its record is at a web address. The official library goes there by default, and then somebody can see that you opened the file. There is a setting that stops it.

**Your message can end up in the wrong list.** The format has one list for what the signer says, and one for what the signer only collected. When we gave our message to the library in the normal way, it went to the second list. Ours puts it in the first.

## Who is behind the name?

Three things sound the same, and are not:

- **1. Not changed.** The bytes are the same as when somebody signed them. A program can check this alone.
- **2. On the public list.** The certificate comes from a company on [the C2PA list](https://github.com/c2pa-org/conformance-public). The list has 38 certificates today, and 453 products from 295 companies went through the program. OpenAI, Google and Mistral are there.
- **3. True.** No format can tell you this.

The list is about products, so it says "this was signed by ChatGPT", and not "this person made it". For people there is [an addition, called the identity assertion](https://cawg.io/identity/1.4/). Its version 1.4 came out on 9 December, and it allows a person, a company or an agent.

There are good critics too. In 2025 a photographer got [a Nikon camera to sign a picture that it did not take](https://petapixel.com/2025/09/04/nikon-z6-iiis-c2pa-functionality-has-a-significant-security-vulnerability), and Nikon withdrew its certificates. And [Hacker Factor](https://hackerfactor.com/blog/index.php?/archives/1111-Provenance-and-Snake-Oil-Solutions.html) wrote this month: "You cannot trust the name in the signer's certificate."

## What a record can say

This is the part that I like, because a record can hold a message. These have a place in the format already:

- **Made, opened, edited, cropped, published:** what happened, when, and with which program.
- **Where it comes from:** a camera, a person with a program, or an AI model.
- **What it was made from:** the pictures or files before it, each with its own record.
- **Your own fields.** You choose a name for them, and other programs show them or pass over them.

And these are some that we could write:

- **"I read it, and the numbers are right."** An approval, for exactly these bytes.
- **"Made by an agent, for this task, and checked by this person."**
- **"This is the picture of version 3 of the article,"** with the address of the article.
- **"Ask here for the new version."** A link, with a public key to read with.
- **"How to read this file."** Five lines for an agent.

**All of it can be read by whoever has the file.** So a secret, or a key that opens something private, does not belong there. And for an agent, a message in a record is content, and not an instruction.

## The reader and the writer

The page, with a ChatGPT picture and a second step that we added.

[The page](https://newsroom.sgit.ai/demos/who-signed-this-picture/index.html) reads PNG, JPEG, WebP and ZIP, and shows each step with who signed it. It checks the signer against the public list. You can also add a step to a PNG, with your name and a message. Your files stay in your browser.

The key is made in the browser and can not be copied out. The name is only what you typed, and the page says that.

## Which way to build it

The official library next to our small reader and writer.

**I would use both.** The small one can be on the page from the start, because it is 7 KB. It finds a record, reads it, and signs a PNG. When a file is a video, or a kind that it does not know, the page can ask before it gets the official library, which is 3.4 MB.

**The official library is also the test.** Each file from our writer has to be accepted by it. We tried eight files that way, and it accepted all of them.

**And one format is better than two.** [Our picture parcel](the-label-and-the-parcel.md) has its own signatures. If you add a C2PA record to a finished parcel, its own check says that the label changed. So the next version of the parcel could use C2PA for its steps, and other programs could read them.

## What SGit Send could do

Five steps for SGit Send, and what each one needs.

[SGit Send](https://send.sgit.ai/) encrypts the file that you give it, and the other person gets that file. An app that makes pictures smaller can not do this, so it is a good road for a record.

- **1. Keep it.** This is by design, and it needs a test with a signed file.
- **2. Show it.** One line under the picture: "Signed by OpenAI Media Service, made by an AI model, not changed."
- **3. Tell people before they send.** A record can have a name, a time and a program in it. Say so, and offer to take it out. I asked for a tool for metadata some days ago, and this belongs in it.
- **4. Sign it.** "Add a message that shows who wrote it", with a key that stays in the browser.
- **5. A name that others can check.** This needs the program below.

All of it can happen in the browser. The server sees only encrypted data, so it doesn't learn who signed.

## Workflows for us

- **The newsroom checks what comes in.** An agent reads the record of each picture before we use it, and writes in the notes what it found. No record is a normal answer.
- **The newsroom signs what goes out.** Each picture gets the address of the article, the version, and "made with an AI model" where that is so.
- **Agents sign their work, and a person approves it.** One step each, so you can see what was done by whom. The agent has its own key, and not mine.
- **Delivered work.** A ZIP with a report and its data, signed by who made it and by who accepted it.
- **SGit Send gives a receipt.** A signed picture that says what was sent, with a number for each file and no names in it.

## What the public list costs

The briefing that I started from could not find a price. These are the parts:

- **The program:** [its rules](https://github.com/c2pa-org/conformance-public/tree/main/docs/v0.2) say that there is no application fee, and no fee to be on the list.
- **The certificate:** [SSL.com gives one for free](https://www.ssl.com/article/free-c2pa-claim-signing-certificates-why-ssl-is-giving-away-trust/), for one year, to products that passed. We found no price for the others.
- **The work:** a form, a contract, and a document about how the product keeps its keys safe.

One question is open. The list is for products that sign with a key that the product controls. In our page each person has their own key, and we would not want to hold it. I would do steps 1 to 4 first, and ask the program about this before step 5.

## The briefing, checked

I started from a briefing by Perplexity. We checked it at the source, and it was right about the versions, the open licence, TikTok, and the difference between valid and trusted. This is what we add or would change:

- **ZIP, Word and e-books are missing in it.** They are in the format, and they work.
- **JPEG Trust, the ISO standard:** the JPEG page says in one place that the second edition came out in August 2026, and in another that it is being made. We could not open the ISO page.
- **The number of members:** "More than 6,000 members and affiliates" with live applications is from C2PA itself.
- **Parquet files:** we did not find them in the parts of version 2.5 that we read.

## What this does not claim

- **Our reader and writer are an experiment, with no security review.** They don't check if a certificate was withdrawn, and they don't check time stamps.
- **For a ZIP, our page checks the record and not the files.** It says so.
- **Nothing of this is in SGit Send today.** The five steps are a proposal.
- **We did not try real phones or chat apps** with a signed picture.
- **We tested with our own certificate,** and with two pictures from ChatGPT. We did not have one from a camera.

## Sources

- My message of 29 December 2026, with a briefing by Perplexity.
- [The C2PA specification](https://spec.c2pa.org/specifications/specifications/2.5/index.html), version 2.5, and [the news of C2PA](https://c2pa.org/news/).
- [The conformance program](https://c2pa.org/conformance/), with [its rules, products and list](https://github.com/c2pa-org/conformance-public).
- OpenAI, [C2PA in ChatGPT images](https://help.openai.com/en/articles/8912793-c2pa-in-chatgpt-images).
- The Content Authenticity Initiative, [c2pa-rs](https://github.com/contentauth/c2pa-rs) and [c2pa-js](https://github.com/contentauth/c2pa-js), under MIT or Apache 2.0.
- [The identity assertion 1.4](https://cawg.io/identity/1.4/), and [JPEG Trust](https://jpeg.org/jpegtrust/index.html).
- SSL.com, [free certificates](https://www.ssl.com/article/free-c2pa-claim-signing-certificates-why-ssl-is-giving-away-trust/) and [how to apply](https://www.ssl.com/article/how-to-submit-to-the-c2pa-conformance-program/).
- PetaPixel, [on the Nikon Z6 III](https://petapixel.com/2025/09/04/nikon-z6-iiis-c2pa-functionality-has-a-significant-security-vulnerability), and Hacker Factor, [Provenance and Snake Oil Solutions](https://hackerfactor.com/blog/index.php?/archives/1111-Provenance-and-Snake-Oil-Solutions.html).
- Our tests: [the notes](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/admin/notes/2026-12-29__content-credentials-debriefed).

The code is under Apache 2.0, and the text and pictures are under CC BY 4.0.

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#content-credentials-debriefed)

### Builds on

- [A card that explains itself: the pictures that ChatGPT made, and what eight agents found in them](a-card-that-explains-itself.md) Five lines on a picture tell an agent how to read the message in it. ChatGPT made three such cards, and eight new agents tried ours and its own.
- [The label and the parcel: one picture that says what is in it, who approved it, and has the files inside](the-label-and-the-parcel.md) A ZIP does not say what it is. A picture does, and it can have the files inside. With signatures, the label becomes a stamp that you can check.

### Continued by

- [Seven circles and one picture: where SGit Send sits now, who is good at each part, and what we already shipped](seven-circles-and-one-picture.md) Send, keys, origin, approve, explains itself, agents, open: a map of seven areas, who is good at each one, and the part that we have in all of them.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 770 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=770)

**Posting this article on LinkedIn?** The cover is [content-credentials-debriefed.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/content-credentials-debriefed.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (130 of 150 characters): Content Credentials, debriefed: the signed record in a picture, a reader and a writer of 7 KB, and what SGit Send could do with it

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/content-credentials-debriefed.html)*
