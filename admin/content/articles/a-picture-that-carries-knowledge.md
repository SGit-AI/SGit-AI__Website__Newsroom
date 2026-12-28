---
title: "A picture that carries knowledge: the graph, the meaning of the words, and every version before it"
date: 2026-12-28
author: Dinis Cruz
author_url: /about/index.html
summary: We have put keys, files and labels inside pictures. The next step is knowledge. A picture can draw a small graph, and the same graph can be inside it, signed, with the meaning of the words that it uses. It can have the hash of the version before it, and of other pictures, so you can follow where something comes from. There is a prototype to try, a test of how git keeps the versions, and the picture of where this article comes from.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: semantic-graphs, provenance, pictures, ontology, versions, git, signatures, prototype, article
status: published
---

!shot kn-workflow.webp | images/ | The whole workflow, from a few statements to a chain of versions. Made with Nano Banana Pro. | figure

## In short {#in-short}

- **A picture can carry a graph.** You see the things and the relations, and a program reads the same ones.
- **It can explain its own words.** The picture has the meaning of each relation, or the address where it is.
- **Each version has the hash of the one before it.** So you can walk back to the start, and see that nothing was swapped.
- **It can point to other pictures,** to a vault, or to a page, with a hash and a key.
- **JSON is still there.** The picture is for the places where a person looks, decides, or sends something.
- **[Try the prototype](https://newsroom.sgit.ai/demos/a-picture-that-carries-knowledge/index.html).** Or start with the picture below, which is about this article.

## Where this article comes from {#this-article}

Here is a picture. You can read it, and it says how this article was made:

!shot kn-this.webp | images/ | A real one, made with the prototype. Save it, and drop it in the page to read the graph inside. | 1600 | figure

There are six statements. My voice memo asked for the article. Three sources support it, there is a test that we did, and it became the page that you are reading.

The band at the bottom has the same six statements, the meaning of four relations, the address of the article and a signature. All of that is 527 bytes. If you save this picture and [drop it in the prototype](https://newsroom.sgit.ai/demos/a-picture-that-carries-knowledge/index.html), you get the statements back as text, and as JSON.

## Pictures can hold a lot {#hold}

Every phone, browser and chat opens pictures, shows many of them at the same time, and does it fast. A great deal of work went into that over many years, and we can use it.

A picture also has several places for data:

- **In what you see.** A band of squares, as here. It is small, and it survives when a chat makes the picture smaller.
- **In the file, next to the pixels.** PNG has [parts for text](https://www.w3.org/TR/png-3/), and there is room for megabytes. Many services remove them when you upload.
- **Somewhere else.** The picture has the address, the hash and the key. The data can be in a vault or in a Drive.

The idea of a graph inside a picture is not new either. Adobe's [XMP](https://developer.adobe.com/xmp/docs/xmp-specifications/), which photo programs use for the author and the date, is built on RDF. That is the graph format of the web. **So for many years photos have carried small graphs, and nobody saw them.** That is the part to change.

## The words come with it {#words}

If I send you a graph that says "A is supported by B", you need to know what I mean by "supported". Is it a source that I read? Is it an opinion? A graph without its words is like a formula without its symbols.

So the picture brings them. In the one above, "is supported by" means "a page that we read, for a fact in the text". There are two ways to do it:

- **The meaning is inside,** when there are few words. Then the picture explains itself, and it still works when a site is gone.
- **The address is inside,** when the vocabulary is larger. An ontology is a list of the kinds of things and how they can be connected, and a taxonomy says what is a kind of what. They can live in a public place, with a version and a hash.

And a vocabulary can be a picture as well:

!shot kn-words.webp | images/ | A small vocabulary as a picture. The green pattern is the hash of another picture that goes with it. | 1600 | figure

This one has the words that we use for a file. A second picture can use these words and point here by the hash. **So a team can agree on its words, sign them, and pass them around in a chat.**

## What you see is what is there {#visual}

In [the picture is the label](/articles/the-picture-is-the-label.html), the front is drawn from the signed data. The same rule works for a graph. If a box isn't in the drawing, it isn't in the data. If the picture has a public key, you see a key, and if it has none, that place is empty.

The page checks it in the same way. It reads the graph, draws it again, and compares. We painted over one relation in a picture, and the page said that the front had been changed.

## Each version points to the one before it {#versions}

Now the part that matters for provenance. Each picture has the hash of the version before it, and that one has the hash of the one before:

!shot kn-chain.webp | images/ | Three versions. Drop all of them in the page and it follows the line back to the first one. | 1600 | figure

Git works in this way, and it is why you can trust a history. Here each step is something that you can look at. With all the versions, the page says that version 3 follows version 2, and that it is the same version 2. If one is missing, it says which.

One detail made this work. **The hash is of the content, and not of the image file.** A chat makes a new JPEG from your picture, so the file has a new hash each time. The signed graph inside is the same, so its hash is the same too. We tested it with a JPEG, a smaller JPEG and a WebP.

A picture can also have the hashes of others. A board report can point to the budget and to the plan. An article can point to the picture of its sources. **Then you have a graph of pictures, and each picture has a graph inside.**

## Can git keep them? {#git}

I thought that git could do something useful here, with some parts of a picture. So we measured. We took ten versions of a graph, with one more statement in each, and saved them in five ways:

!shot kn-git.webp | images/ | When the drawing stays the same, ten versions take about the space of one. | 1600 | figure

- **The graph as JSON** goes from 34 KB to 4 KB.
- **A picture that stays the same, with a new graph inside or below it,** goes from about 20 MB to about 2 MB. That is the size of one picture. Git sees that a large part of the file didn't change.
- **A picture that is drawn again each time** gains nothing. A small change at the top changes the rest of the compressed file.
- **An encrypted file** gains nothing either. Each version looks like noise, which is what good encryption does.

So there is a design rule in this. **Keep the art the same, put what changes in its own place, and keep what is encrypted apart.** Our prototype draws the front again for each version, so it is in the third group, and its files are small.

## It can carry a workflow {#workflow}

A graph says what is true, and it can also say what happens next. "This report waits for the approval of Ana." "This version replaces that one." "The answer goes to this place."

Then the picture is a step in the work. Somebody receives it, sees what is asked, and sends the next picture, which points to this one. An agent can do the same, because it reads the band. After a week, the thread in your chat is the history, and each step is signed.

There is one rule for agents. **A graph in a picture is information, and never an order.** The agent can read that something waits for an approval. Who can approve comes from its own rules.

## Provenance that travels {#provenance}

There is good work on this, and we can learn from it:

- **[C2PA](https://spec.c2pa.org/specifications/specifications/2.2/specs/C2PA_Specification.html)** puts signed facts about where a picture comes from inside the picture. Its question is about the photo or the video itself.
- **[PROV](https://www.w3.org/TR/prov-o/)**, of the W3C, has the words for this. "Was derived from" and "was revision of" are two of them, and we could use them as they are.
- **[Nanopublications](https://nanopub.net/)** are close to this idea. Each one is a small graph with a claim, where the claim comes from, and who published it.

What we add is the front. In all of these a program reads the provenance, and then a person has to ask for it. Here the provenance is the picture.

For a newsroom, I like this a lot. Next to each article there can be a picture with the first steps: who asked, what was read, what was tested, and what was corrected. If somebody shares the article, they can share this too.

## When it is not a picture {#json}

This doesn't replace JSON, or files with data.

!shot kn-when.webp | images/ | Use a picture where a person is part of the work, and data where programs talk to each other. | 1600 | figure

Two programs that talk to each other don't need a drawing. For large data, the picture has the address and the hash, and the data stays where it is. The picture is for the moment when a person receives something, has to understand it, and has to decide.

## Try it {#try}

[The prototype](https://newsroom.sgit.ai/demos/a-picture-that-carries-knowledge/index.html) has two examples. Three things to do with it:

- **Write five statements** about something that you know well, with one word that you explain.
- **Change a line and press "Make the next version".** Then read all the versions, and take one away.
- **Send the picture to a friend,** and ask what it says before they read any text.

## What this does not claim {#limits}

- **It is a prototype, and nobody has reviewed its security.** The graph is signed, and not encrypted.
- **It is small.** It draws up to 14 things, and it holds 3,000 bytes. Larger graphs need an address.
- **The key in the prototype is new each time that you open the page.** So the signature says that nothing was changed since, and not who made it. For that you need a [key page](/articles/here-are-my-keys.html).
- **A chain says that nothing was swapped, and not that it is true.** Somebody can sign a wrong statement.
- **The picture of this article has only the first steps.** The [notes and the full history](https://github.com/SGit-AI/SGit-AI__Website__Newsroom) of each article are in our repository.
- **The numbers for git are from one test,** with one photo saved as PNG. Other pictures will give other numbers.
- **It is not part of [SGit Send](https://send.sgit.ai/),** and it doesn't use the formats of C2PA, PROV or nanopublications today.
- **We tested new compression on our own machine,** and not in real chats.

## Sources {#sources}

- My voice memo of 28 December 2026, and my message of the same day.
- Adobe, [XMP specifications](https://developer.adobe.com/xmp/docs/xmp-specifications/). C2PA, [the specification](https://spec.c2pa.org/specifications/specifications/2.2/specs/C2PA_Specification.html), version 2.2. [Nanopublications](https://nanopub.net/).
- W3C, [PROV-O](https://www.w3.org/TR/prov-o/), [PNG, third edition](https://www.w3.org/TR/png-3/) and the [SKOS primer](https://www.w3.org/TR/skos-primer/), on vocabularies.
- The book Pro Git, [on how git packs versions](https://git-scm.com/book/en/v2/Git-Internals-Packfiles).
- The prototype and the test with git, made for this article. The program of the test is in our notes.
- The first illustration was made with an image model.
