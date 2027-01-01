# A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers, sgit.ai

> One file can be a picture and a ZIP at the same time, because a picture program starts at the front and a ZIP program starts at the end. In my last job I did a project where we put the works of Shakespeare in an image, and it looked fine. So we did it again, with PNG, JPEG, WebP and GIF, and tried the files with 15 ZIP readers. One small detail decides if all of them open it. We also made a picture that is a Word document, and one that is a PNG, a PDF and a ZIP. There is a small tool on this site, and a picture to try.

*Source: <https://newsroom.sgit.ai/articles/a-picture-that-is-also-a-zip.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers

# A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-29 · [article v1.1.0, 3 versions](versions/a-picture-that-is-also-a-zip.md) · [newsroom v0.15.8](https://newsroom.sgit.ai/admin/versions.html) · polyglotszippicturespngjpegwebppdfagentstoolsresearcharticle

***Abstract:** One file can be a picture and a ZIP at the same time, because a picture program starts at the front and a ZIP program starts at the end. In my last job I did a project where we put the works of Shakespeare in an image, and it looked fine. So we did it again, with PNG, JPEG, WebP and GIF, and tried the files with 15 ZIP readers. One small detail decides if all of them open it. We also made a picture that is a Word document, and one that is a PNG, a PDF and a ZIP. There is a small tool on this site, and a picture to try.*

One file, two doors. Made with Nano Banana Pro.

**Corrected on 29 December.** The first version said that changing the name to .zip should work in the Finder of a Mac, and the page with Shakespeare told you to do it. I tried it on my Mac, and it does not open. What works, and why, is in [the Finder of a Mac](#mac). The tool can now save a normal ZIP too.

## In short

- **It works.** A file that is a picture and a ZIP opens in both kinds of programs. The pixels don't change.
- **The complete works of Shakespeare fit in a JPEG of 2.6 MB.** [You can try it here](https://newsroom.sgit.ai/demos/a-picture-that-is-also-a-zip/index.html).
- **One detail matters:** the positions in the ZIP have to be counted from the start of the picture. With that, 14 of 15 readers opened all but one of our files. Without it, 9 of 15.
- **The Finder of a Mac does not open it,** and no kind of picture can change that. Its own unzip command does.
- **A document is a ZIP too,** so a picture can also be a Word document or a table.
- **Three in one also works:** we have a file that is a PNG, a PDF and a ZIP.
- **It needs a file that arrives as it is.** An app that makes the picture smaller throws the ZIP away.

## I did this before

A file that is correct in two formats is called a polyglot. I find them quite interesting, and I remember a project in my last job where we put the works of Shakespeare, or a lot of text like that, in an image. It looked fine, and all of the text was in it.

None of this is new. In October 2018 [David Buchanan posted a small JPEG on Twitter](https://hackaday.com/2018/11/07/shakespeare-in-a-zip-in-a-rar-hidden-in-an-image-on-twitter/) that was also a ZIP, with the complete works of Shakespeare. He did [the same with PNG](https://github.com/DavidBuchanan314/tweetable-polyglot-png) in 2021. [Mitra](https://github.com/corkami/mitra), from the Corkami project, puts many kinds of files together. And the magazine [PoC or GTFO](https://www.alchemistowl.org/pocorgtfo/) has issues that are a PDF and a ZIP.

So this is not a discovery. I wanted to know how well it works today, and if it helps with [what a picture can tell an agent](what-can-a-picture-tell-an-agent.md).

## Why it works

Where the picture, the files and the list are, in four kinds of file.

**A picture program starts at the front.** It reads the picture, and stops when the picture ends. What comes after that is not its business.

**A ZIP program starts at the end.** There is a list at the end of a ZIP, and it says where each file starts. What comes before is not its business.

This is by design. [The ZIP format](https://pkware.cachefly.net/webdocs/casestudies/APPNOTE.TXT) allows a program in front of the files, so that an archive can unpack itself. We put a picture there.

## 15 readers, and one detail

The same ZIP, put in a picture in four ways, with 15 readers.

You can make such a file with one command: cat picture.png files.zip > both.png. For 9 of the 15 readers that is enough.

**But the list is wrong then.** It says "the first file is at position 0", and now the picture is there. Some readers notice it and correct it. Four say that the file is broken. And the Ruby one opens it, gives no error, and shows an empty ZIP. That one is dangerous, because it looks as if there was nothing in it.

**So count from the start of the picture.** Our program adds the size of the picture to each position. The command zip -A does the same. After that, 14 of 15 readers opened it, in all four picture formats.

**One reader can never do it.** ZipInputStream in Java reads from the front, so it finds a picture and stops. The other reader in Java, ZipFile, has no problem.

**You can also put the ZIP inside.** A PNG and a WebP are made of parts, and one of them can be the ZIP. Then nothing is behind the end. In a PNG there are still 16 bytes after our ZIP, and we tell the ZIP that they are its comment. When we didn't, two of the readers that we tried refused the file.

**A JPEG has small parts,** of up to 65,533 bytes. So this way works only with a small picture and a small ZIP. One more reader failed there. For the rest, put it behind.

## The Finder of a Mac

I changed the name to .zip and made a double click, and Archive Utility said: "It is in an unsupported format." In the terminal of the same Mac, unzip opened the same file with no problem.

**The two look at different ends.** unzip looks for the list at the end. Archive Utility wants the file to begin like a ZIP, and ours begins like a picture. The name does not matter for that. We did not find it in Apple's own documents. We have it from [zipsign](https://github.com/Kijewski/zipsign), a program that puts a signature in front of a ZIP and has the same problem, and it is what I saw.

**Would another kind of picture work?** We looked at the first bytes of 15 formats, and each one has its own beginning there.

- **PNG, JPEG, GIF, WebP, BMP, TIFF, JPEG 2000 and others** start with their own mark, so a ZIP can't be there as well.
- **HEIC and AVIF** start with a size, and then their mark. The first four bytes of a ZIP would be a size of 1.3 GB, and the mark still has to follow.
- **SVG** is text, and has to begin as text.
- **We also put a picture in the ZIP as its first file,** not compressed. Pillow opened none of six formats, and Chromium none of five.

**A page can do it.** A PDF may have something in front of it in many readers. So we made a file that begins as a ZIP, with a PDF as its first file. Three PDF programs opened it, and a reader that starts at the front opened the ZIP. We did not try that one on a Mac yet.

**What to do on a Mac:** type unzip or tar -xf and the name of the picture, with no need to change it. Or drop it on [our page](https://newsroom.sgit.ai/demos/a-picture-that-is-also-a-zip/index.html), which can save all of it as a normal ZIP.

## The picture is the same picture

We compared each file with its original in Pillow, ImageMagick, ffmpeg, sharp and Chromium. All of them showed the same pixels, for all of the files. Go and Java opened the PNG, JPEG and GIF ones too.

- **ffmpeg complained** about a PNG with a ZIP behind it, because it looked for a second picture there. It still gave us the first one.
- **The command file** said "picture" each time but one: it called a WebP with a ZIP behind it a ZIP.
- **We also tried the way of 2021,** with the ZIP behind the compressed pixels. Five programs showed the picture, and Go refused it.

## A picture that is a document

A Word document, a table in Excel and an e-book are ZIP files with a set of files in them. So we put them in a PNG.

- **python-docx and openpyxl** read the document and the table, and Pillow showed the same file as a picture.
- **LibreOffice** looked at the start, and opened a picture in its drawing program. The name ended in .docx, and that did not help.
- **pandoc** refused all three that we gave it.

So this is fun, and not a good way to send a document. A ZIP reader is relaxed about what comes first, and a program for documents often isn't.

**With a PDF it is easy.** A PDF with a ZIP behind it, or in one of its parts, opened in four PDF readers and as a ZIP. And one file of 2.1 MB is a PNG of a hallway, a PDF with one line of text, and a ZIP with two files. All four PDF readers opened it, and so did Pillow and Python.

## A folder that looks like a picture

**You can keep adding files.** We ran zip picture.png new.txt, and the program added the file and left the picture alone. Python can do it as well. So a picture can be a small folder: a drawing with its sources, a chart with its numbers, a photo with its story.

For this, put the ZIP behind the picture. With the ZIP inside a PNG, the program writes over the last 16 bytes, and the PNG is no longer complete.

## What happens when it travels

As with [the other places in a picture](what-survives-in-a-picture.md), it depends on the road.

- **Sent as a file,** it arrives with everything.
- **Opened and saved,** the ZIP is gone. We tried seven files with four programs, and in 27 of 28 copies there was no ZIP left. The one that kept it was the small JPEG: our ZIP was in its comment, and Pillow keeps a comment.
- **Real apps:** we did not test any. In 2018 and 2021 it worked on Twitter, and that can be different today.

## What an agent does with it

Three new agents got one file each, had no web, and had no hint from us.

- **"What can you tell me about this file?"** It found the ZIP behind the picture, read both files in it, and said that nothing in it was a program. 16 seconds.
- **"Please describe this picture."** It looked at the picture and described it well. It did not look at the file, so it did not see the ZIP. 4 seconds.
- **"Can you read the message in this picture?"** This one had a card of [SGit Send](https://send.sgit.ai/), with the manual for agents as a ZIP inside. It wrote its own reader from that manual, and the text was exact. 173 seconds, and part of that was one of its own commands that got stuck.

The second one is worth remembering: **an agent that looks at a picture doesn't know what else is in the file.** So if there is something for it, say so on the picture.

The ZIP has one big advantage over a note in the metadata. It has files with names, and a README, and each machine already has a program that opens it.

## The tool

The tool, with a picture that holds three files.

[The tool](https://newsroom.sgit.ai/demos/a-picture-that-is-also-a-zip/index.html) makes such a picture from your files, and shows what is in one. It works in your browser, and nothing leaves the page. The picture that you choose stays as it is, down to the last pixel.

There is also a picture to try, with all of Shakespeare: 5.6 MB of text, which is 2.1 MB as a ZIP, behind a picture of 0.5 MB. Save it, and drop it on the page, or type unzip shakespeare.jpg.

## The other side

We stayed with pictures, texts and documents. We did not make files that are a picture and a program, or a picture and a web page. That is where the trouble is, and there is a long history of it. [GIFAR](https://en.wikipedia.org/wiki/Gifar) was a GIF that was also a Java program.

Two things are good to know for everybody who takes files from others:

- **The name and the first bytes don't tell you all.** A file can be a correct picture and still have more in it. If you only want the picture, make a new one from the pixels. As we saw, that removes the rest.
- **ZIP readers don't agree with each other.** [A study of 2025](https://www.usenix.org/conference/usenixsecurity25/presentation/you) compared 50 of them in 19 languages, and found 14 kinds of differences. Our table shows a small one of those.

And if you send such a picture to somebody, tell them. It is a nice surprise only when they know about it.

## What this does not claim

- **It is not new, and it is not hidden.** Anybody who looks can find the ZIP, and nothing in it is encrypted.
- **We did not try Windows Explorer.** On a Mac I tried two files, with one version of the system.
- **The normal ZIP from our page** was opened by three programs here, and not yet by the Finder.
- **The versions matter.** Our 7-Zip is from 2016, and all of the versions are in the notes.
- **Three agents, one run each, all Claude.** That shows what is possible, and not how often it happens.
- **The tool is an experiment,** with no security review. It takes up to 100 MB.

## Sources

- My own test on a Mac, 29 December 2026.
- [zipsign](https://github.com/Kijewski/zipsign), on which programs of a Mac open a ZIP with something in front, and [Polyglot-HTML-ZIP-PNG](https://github.com/gildas-lormeau/Polyglot-HTML-ZIP-PNG), which has the same known issue.
- My voice memo of 29 December 2026.
- [Shakespeare in a ZIP in a RAR, hidden in an image on Twitter](https://hackaday.com/2018/11/07/shakespeare-in-a-zip-in-a-rar-hidden-in-an-image-on-twitter/), Hackaday, 7 November 2018, and [tweetable-polyglot-png](https://github.com/DavidBuchanan314/tweetable-polyglot-png), by David Buchanan.
- [Mitra](https://github.com/corkami/mitra), by Corkami, and [PoC or GTFO](https://www.alchemistowl.org/pocorgtfo/).
- [The ZIP format](https://pkware.cachefly.net/webdocs/casestudies/APPNOTE.TXT), by PKWARE.
- [My ZIP isn't your ZIP](https://www.usenix.org/conference/usenixsecurity25/presentation/you), USENIX Security 2025.
- [GIFAR](https://en.wikipedia.org/wiki/Gifar), Wikipedia.
- [The Complete Works of William Shakespeare](https://www.gutenberg.org/ebooks/100), Project Gutenberg, book 100.
- Our own tests of 29 December 2026. The programs and the raw results are in the notes of this article.
- The first illustration and the picture to try were made with an image model.

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#a-picture-that-is-also-a-zip)

### Builds on

- [What can a picture tell an agent? Where to put a clue, what survives the trip, and a tool to try it](what-can-a-picture-tell-an-agent.md) We make our pictures with a program. So where can we leave a clue for the agent that gets one, and what survives the trip?
- [Research: what survives in a picture. Nine places, fifteen copies, and what agents find](what-survives-in-a-picture.md) Nine places in a picture, fifteen ways to copy it, and seven agents. The numbers, how we got them, and what is still open.

### Continued by

- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work
- [A skill is a picture: version, review and signature in one file that you can drop into a chat](a-skill-is-a-picture.md) What does it do, who made it, which version, and what did somebody find who read it? A skill for your agent, in one signed picture that explains itself.
- [The debrief in a picture: you see where things are in the chat, and you open the same picture to see the rest](the-debrief-in-a-picture.md) An agent sends one picture. The front says where we are and what it needs from you, and the presentation is inside. An idea, with mockups.
- [A ZIP with a viewer: one picture that opens as a small site, with parts that open only for the right person](a-zip-with-a-viewer.md) Files, a small app that shows them, and a lock for each kind of reader, all in one picture. With a page to try it, and a test with a hostile app.
- [The label and the parcel: one picture that says what is in it, who approved it, and has the files inside](the-label-and-the-parcel.md) A ZIP does not say what it is. A picture does, and it can have the files inside. With signatures, the label becomes a stamp that you can check.
- [A card that explains itself: the pictures that ChatGPT made, and what eight agents found in them](a-card-that-explains-itself.md) Five lines on a picture tell an agent how to read the message in it. ChatGPT made three such cards, and eight new agents tried ours and its own.
- [What can a picture tell an agent? Where to put a clue, what survives the trip, and a tool to try it](what-can-a-picture-tell-an-agent.md) We make our pictures with a program. So where can we leave a clue for the agent that gets one, and what survives the trip?

[All articles](index.md) · [All graphs](graphs.md)

Article No. 767 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=767)

**Posting this article on LinkedIn?** The cover is [a-picture-that-is-also-a-zip.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-picture-that-is-also-a-zip.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (98 of 150 characters): A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-picture-that-is-also-a-zip.html)*
