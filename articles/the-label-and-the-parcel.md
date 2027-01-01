# The label and the parcel: one picture that says what is in it, who approved it, and has the files inside, sgit.ai

> When people send work, they send a ZIP, and the ZIP says nothing. What is in it, is it the final version, and who approved it? That is in an e-mail somewhere. A picture can also be a ZIP, so the picture can be the label. It says what is inside, and it has it inside. Each person who approves adds a signature, and a new stamp on the label. We made a page that packs and opens such parcels, and two agents checked them. One of them got a parcel where one number was changed, and it told us what the number was before.

*Source: <https://newsroom.sgit.ai/articles/the-label-and-the-parcel.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The label and the parcel: one picture that says what is in it, who approved it, and has the files inside

# The label and the parcel: one picture that says what is in it, who approved it, and has the files inside

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-29 · [article v1.1.0, 3 versions](versions/the-label-and-the-parcel.md) · [newsroom v0.15.8](https://newsroom.sgit.ai/admin/versions.html) · pictureszipsignaturessupply chainapprovalsagentsusabilitytoolsarticle

***Abstract:** When people send work, they send a ZIP, and the ZIP says nothing. What is in it, is it the final version, and who approved it? That is in an e-mail somewhere. A picture can also be a ZIP, so the picture can be the label. It says what is inside, and it has it inside. Each person who approves adds a signature, and a new stamp on the label. We made a page that packs and opens such parcels, and two agents checked them. One of them got a parcel where one number was changed, and it told us what the number was before.*

The label and the parcel. Made with Nano Banana Pro.

**Corrected on 29 December.** The first version said that any ZIP program opens a parcel. [The Finder of a Mac does not](a-picture-that-is-also-a-zip.md#mac), and unzip on the same Mac does. The words on the label are different now, and the page can save the files as a normal ZIP.

## In short

- **A ZIP does not say what it is.** A picture does. And [a picture can also be a ZIP](a-picture-that-is-also-a-zip.md).
- **So put the two together:** the picture is the label, and the files are inside.
- **Add signatures,** and the label becomes a stamp. It says who made it and who approved it, and you can check that.
- **We made [a page that packs and opens parcels](https://newsroom.sgit.ai/demos/picture-parcel/index.html).** Drop your files, write a message, and send the picture.
- **It works without us.** unzip and many other programs open the files, and [18 lines of Python](https://newsroom.sgit.ai/demos/picture-parcel/check.py) check the signatures.

## The problem is a very ordinary one

Somebody finishes a piece of work. It is a report, a table and some drawings. They put them in a ZIP, and send it.

What arrives is report-final-v3.zip. To know what that is, you have to open it. To know if it is the final one, you look for the message that came with it. To know who approved it, you look for another message. A week later the ZIP is in a folder, the messages are somewhere else, and it is hard to put it together again.

**The file and what we know about the file travel on different roads.**

With paper this was solved long ago. A parcel has a label, and the label is on the parcel.

## The picture is the label

A parcel. This picture is the whole file: the report and the table are in it.

This is a made-up report about trees. You see what it is, what is inside, who made it and who approved it. You see it in the chat, in the folder and in the e-mail, before you open anything.

And the two files are in the picture. There is no link that stops working, and no second file to lose.

**The label also says how to open it.** We learned that from [the cards that explain themselves](a-card-that-explains-itself.md). It says that it is a ZIP, that you should send it as a file, and where you can check it.

**It also fails in a good way.** If a chat makes the picture smaller, the files are gone, and the label is still there. It says that there were two files, so you know what to ask for.

## Each step signs

What each step has in it, and how it holds on to the one before.

When Ana packs the parcel, the page makes a list of the files with a number for each one, and signs the list. The number changes if the file changes.

Rui opens it, reads the report and presses Approve. Rui gets a new picture, with the same files, a new stamp on the label, and a second signature. That one covers all of the first step. So the approval is for exactly these files, and not for "the report".

There can be more steps. The buyer says that it arrived. Somebody else says that it is not good enough. Each one is added, and none is taken away.

**This is why I think of supply chains.** A thing goes from one company to the next, and each one checks something. Often each check is a document in another system. Here the parcel has its own history, and whoever gets it can read all of it with no account in any system.

## How to use it

The page: pack a parcel on the left, and open one on the right.

- **1. Drop the files,** and say in a few words what they are.
- **2. Press Pack and sign.** The page makes a key for you the first time. There is no account.
- **3. Save the picture, and send it as a file.** On a phone you can share it from the page.
- **4. The other person drops it on the same page.** They can save all of the files as a normal ZIP. They see the message, the files and who signed. Then they can approve it, and send it on.

Nothing leaves the page. The files go from your disk to your browser and back.

## We tried to cheat

We changed parcels in ten ways: a file, a file that is missing, one more file, another label, the words of an approval, the last step taken out, and some more. The program noticed all ten. We also changed one bit in each of 300 places in a parcel, and none of those passed.

Then we gave two parcels to two new agents. We asked what is in it, who approved it, and how far we can rely on that.

- **The good parcel.** The agent found the files and the number, checked both signatures with its own program, and added a useful warning: the names are only typed text, so call Rui and compare the key. It took 33 seconds.
- **The changed parcel.** We had changed 19 trees to 20 in the table. The agent said not to use that number. Then it tried other numbers, and with 19 the table fits the signed number again. So it told us what the table said before. Also 33 seconds.

It noticed one more thing. Rui wrote that the trees by the river were counted, and our question was about the hill. **A signature says what was signed, and you still have to read it.**

## What a signature does not say

- **It says that the same key signed.** It does not say who has the key. Anybody can type "Rui".
- **So compare the key once,** on the phone or in person. After that the page knows it, and says so.
- **The time is what the computer of the signer said.**
- **Two keys are not always two people.**

For companies, there are services that connect a key to a person or a company. We did not try to do that here.

## Others have parts of this

- **Invoices.** In Germany and France there are [invoices that are a PDF for people, with the data for machines inside](https://www.pdflib.com/pdf-knowledge-base/zugferd-and-factur-x/). It is the same idea: one file, two readers.
- **Signed ZIPs.** Europe has a standard for them, called [ASiC](https://en.wikipedia.org/wiki/Associated_Signature_Containers). It has the files and the signatures, and no label that you can see.
- **Signed pictures.** [C2PA](https://c2pa.org/faqs/) puts a signed record in a picture, about where the picture comes from. There the picture is the thing, and here it is the label.
- **Software.** [in-toto](https://in-toto.io/) signs each step in how a program is made, and the next step points to the one before.

I did not find one that has the label, the files and the approvals in one picture.

Our format is small, and it is a first try. For something serious, look at these first. The label could go on top of them.

## Where it could help

- **A report with its data,** so the chart and the numbers stay together.
- **The delivery of a piece of work,** with the words "this is the final version" on it, and the approval of the client.
- **An agent that hands over its work.** The label says what it did, a person approves it, and the next agent can check that before it starts.
- **A certificate that comes with a product,** from the one who made the test to the one who buys.

For things that are secret this is not the tool. Nothing in a parcel is encrypted. [SGit Send](https://send.sgit.ai/) is for that, and a label like this could work there too.

## What this does not claim

- **It is an experiment,** with no security review. The format is called trial 1, and it can change.
- **We did not try it with real companies, on real phones or in real chats.**
- **A signature from this page has no legal meaning** that we know of.
- **The key lives in one browser.** If you delete the data of the site, it is gone, and there is no copy.
- **Some mail and security programs may not like** a picture with something behind it. We did not test any.
- **Two agents, one run each, all Claude.**

## Sources

- My voice memo of 29 December 2026.
- [ZUGFeRD and Factur-X](https://www.pdflib.com/pdf-knowledge-base/zugferd-and-factur-x/), PDFlib.
- [Associated Signature Containers](https://en.wikipedia.org/wiki/Associated_Signature_Containers), Wikipedia.
- [Frequently asked questions](https://c2pa.org/faqs/), C2PA.
- [in-toto](https://in-toto.io/), and [in-toto and SLSA](https://slsa.dev/blog/2023/05/in-toto-and-slsa).
- Our own tests of 29 December 2026. The programs and the results are in the notes of this article.
- The first illustration and the drawing on the label were made with an image model.

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#the-label-and-the-parcel)

### Builds on

- [A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers](a-picture-that-is-also-a-zip.md) A picture program starts at the front, and a ZIP program at the end. So one file can be both. We tried it with 15 ZIP readers, and with Shakespeare.
- [A card that explains itself: the pictures that ChatGPT made, and what eight agents found in them](a-card-that-explains-itself.md) Five lines on a picture tell an agent how to read the message in it. ChatGPT made three such cards, and eight new agents tried ours and its own.

### Continued by

- [A skill is a picture: version, review and signature in one file that you can drop into a chat](a-skill-is-a-picture.md) What does it do, who made it, which version, and what did somebody find who read it? A skill for your agent, in one signed picture that explains itself.
- [The debrief in a picture: you see where things are in the chat, and you open the same picture to see the rest](the-debrief-in-a-picture.md) An agent sends one picture. The front says where we are and what it needs from you, and the presentation is inside. An idea, with mockups.
- [Seven circles and one picture: where SGit Send sits now, who is good at each part, and what we already shipped](seven-circles-and-one-picture.md) Send, keys, origin, approve, explains itself, agents, open: a map of seven areas, who is good at each one, and the part that we have in all of them.
- [A ZIP with a viewer: one picture that opens as a small site, with parts that open only for the right person](a-zip-with-a-viewer.md) Files, a small app that shows them, and a lock for each kind of reader, all in one picture. With a page to try it, and a test with a hostile app.
- [Content Credentials, debriefed: the signed record in a picture, a reader and a writer of 7 KB, and what SGit Send could do with it](content-credentials-debriefed.md) A picture can carry a signed record of who made it. We tried the open format behind it, and made a reader and a writer of 7 KB.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 769 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=769)

**Posting this article on LinkedIn?** The cover is [the-label-and-the-parcel.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-label-and-the-parcel.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (104 of 150 characters): The label and the parcel: one picture that says what is in it, who approved it, and has the files inside

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-label-and-the-parcel.html)*
