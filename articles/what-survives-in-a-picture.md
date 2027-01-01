# Research: what survives in a picture. Nine places, fifteen copies, and what agents find, sgit.ai

> The numbers behind the article on what a picture can tell an agent. How much fits in a comment, in Exif, in XMP, in a part of our own, after the end of the file, in the last bits, in coloured cells and in faint ones. What Pillow, ImageMagick, sharp, ffmpeg and a browser keep, and what a JPEG copy leaves. How it is in PNG, JPEG, WebP, GIF, AVIF and TIFF, and in animations. Which commands show a note to an agent, how small and how faint a text can be, and what seven agents did with seven pictures. With the open questions.

*Source: <https://newsroom.sgit.ai/articles/what-survives-in-a-picture.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Research: what survives in a picture. Nine places, fifteen copies, and what agents find

# Research: what survives in a picture. Nine places, fifteen copies, and what agents find

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-29 · [article v1.0.0](versions/what-survives-in-a-picture.md) · [newsroom v0.15.5](https://newsroom.sgit.ai/admin/versions.html) · researchpicturesmetadatasteganographyexifxmppngjpegwebpagentsc2paarticle

***Abstract:** The numbers behind the article on what a picture can tell an agent. How much fits in a comment, in Exif, in XMP, in a part of our own, after the end of the file, in the last bits, in coloured cells and in faint ones. What Pillow, ImageMagick, sharp, ffmpeg and a browser keep, and what a JPEG copy leaves. How it is in PNG, JPEG, WebP, GIF, AVIF and TIFF, and in animations. Which commands show a note to an agent, how small and how faint a text can be, and what seven agents did with seven pictures. With the open questions.*

Fifteen copies of six files, and what was still there.

## In short

- **The question:** we make pictures with a program. Where can they carry something for an agent, how much, and what survives?
- **The file has a lot of room, and it is fragile.** 100 MB fit in one part of a PNG. In twelve of our fifteen copies, nothing of it was left, for any of the six files.
- **The pixels have little room, and they are strong.** 40 faint bytes survived 14 of 15 copies, for both pictures and all three formats.
- **A model doesn't get the notes in the file.** The documentation of Claude and of OpenAI both say so. An agent with a shell finds them.
- **A model sees text that I can't see:** 6 pixels high, or 3 steps of 256 from the background.
- **This is the long version.** The short one, with a proposal, is [What can a picture tell an agent?](what-can-a-picture-tell-an-agent.md)

## How we did it

- **Two pictures:** a card of SGit Send of 1200 x 1500, with large flat areas, and a drawing of 1600 x 893 with a lot of detail.
- **Six files:** each picture as PNG, as JPEG at quality 92, and as WebP at quality 92.
- **Eight places with a text in each:** the name of the place and an address, so we know which one came through. The comment was used in PNG and JPEG, and the last bits in PNG. A ninth place, a line of words, is for the eye, and has its own test below.
- **Fifteen ways to copy,** by Pillow 13.0.0, ImageMagick, sharp, ffmpeg and Chromium, with their normal settings unless we say something else. We ran 17, and two of them, a WebP copy at 1280 and a JPEG at 85 by ImageMagick, are only in the text.
- **It counts as there** only if the whole text is the same. The places in the pixels have a checksum.
- **One program for all of it,** [carry.js](https://newsroom.sgit.ai/demos/what-a-picture-can-carry/carry.js). The tool on this site uses the same file.

## What each place can hold

How much fits. Each step to the right is ten times more.

**In the file:**

- **1. PNG.** It is made of parts, and [the standard](https://www.w3.org/TR/png-3/) allows up to 2 GB in each. We tried a comment, Exif, XMP and a part of our own with 20 MB each, and Pillow, ImageMagick and Chromium opened all of them. With 100 MB, Pillow refused the comment and the XMP, because it has a limit for text, and Chromium refused the Exif.
- **2. JPEG.** One part holds up to 65,533 bytes. You can have many, and longer data has to be cut into pieces, which we did not try.
- **3. WebP.** It has Exif, XMP and parts that a reader doesn't know, and no comment. [The format](https://developers.google.com/speed/webp/docs/riff_container) says that a file can have up to 4 GB. All of ours opened with 100 MB in each.
- **4. After the end.** All three programs opened all three formats with 100 MB behind the end. The formats don't want it: WebP says that a file should have nothing there, and the PNG standard has a security note about it. So it is a poor place for a clue.

**In the pixels:**

- **5. The last bits.** Three for each pixel. A PNG of 1200 x 1500 holds 675,000 bytes this way. The file also gets larger, because noise doesn't compress well.
- **6. Coloured cells.** Our strip has 120 cells across, four colours, and writes each cell three times. With a tenth of the card it holds about 140 bytes. The strip of SGit Send is better: it repairs damage, and takes up to 4,500 bytes in a place of 936 x 640.
- **7. Faint cells.** 100 across, 3 steps of 256 up or down, 40 bytes and a checksum. They are repeated 35 times over the card, and 15 times over the drawing. The change is small: the signal-to-noise ratio (PSNR) is 38.7 dB.
- **8. Transparent pixels.** A pixel that is fully transparent still has a colour in a PNG. The program can use it, but we did not measure it with the others.

## What each copy keeps

The picture at the top has all of it. What I take from it:

- **1. PNG to PNG loses the notes.** Pillow, ImageMagick, sharp, ffmpeg and the browser all dropped the comment, Exif, XMP, our own part and what was after the end. The pixels were the same, so the last bits survived in all five.
- **2. JPEG to JPEG depends on the program.** ImageMagick kept the comment, Exif, XMP and our own part. Pillow kept only the comment. ffmpeg wrote a comment of its own over ours. sharp and the browser kept nothing.
- **3. WebP to WebP:** ImageMagick kept Exif and XMP, and the others kept nothing.
- **4. A PNG that ImageMagick makes into a JPEG** kept its XMP, and nothing else from the file.
- **5. Any JPEG copy ends the last bits,** also at quality 90 and the same size.
- **6. Cells need pixels.** At 800 pixels all of them were read. At 480 our coloured cells were read in 2 of 6 files, and the faint ones in 6 of 6, because each bit is there so many times.
- **7. Cutting 12 pixels from each side ended everything.** Our cells count from the edges. With marks to find the place, as in the cards of SGit Send or a QR code, this can be repaired.

These are the defaults. Pillow and sharp can both keep metadata, if whoever writes the program asks for it.

## Other formats, and animations

- **GIF.** It has a comment, in pieces of 255 bytes with no limit on how many. It has 256 colours, and our coloured and faint cells both survived the change to them.
- **AVIF and TIFF.** Pillow wrote the Exif note in both, and the address stood there as plain text. JPEG 2000 lost it.
- **SVG.** This one is text, so it can carry a title, a description and comments, and an agent can read all of it. But the pictures that Claude takes are JPEG, PNG, GIF and WebP, so an SVG goes in as a file, and not as a picture.
- **Animations.** We made a PNG, a GIF and a WebP with a second frame that had words on it. Pillow, with its normal settings, and sharp kept only the first frame. ImageMagick kept both for GIF and WebP. And the documentation of Claude says that only the first frame is used. So a second frame is a good place to lose something.
- **The name of the file.** An agent with a shell sees it first. OpenAI says that the model doesn't process it, and apps often change it.

## What the agent sees

**The eye doesn't get the notes.** The documentation of Claude answers the question "Does Claude read image metadata?" with "No, Claude does not parse or receive any metadata from images passed to it." OpenAI writes: "The model doesn't process original file names or metadata." The page of Google for Gemini says nothing about it.

**The hand finds them, if it uses the right tool:**

- **file:** prints the comment and the Exif description of a JPEG. For a PNG and a WebP it prints only the kind and the size.
- **strings:** prints all of them. In a PNG and a JPEG they are in the first lines, if we write them at the start of the file.
- **Pillow:** has the comment, Exif and XMP in the picture that it opens, and not our own part.
- **ImageMagick:** identify shows the comment, and for a JPEG also Exif.
- **ffprobe:** shows the Exif description of a JPEG and a WebP, and nothing for a PNG.

So an address in the comment **and** in Exif has the better chance. A part of our own is seen only by somebody who looks at the bytes.

## How small and how faint a text can be

An agent got a picture of 1200 x 1500 with 20 lines of words and numbers, and could only look at it.

- **As it was made:** 20 of 20 lines right. The letters went down to 6 pixels, and the contrast down to 1.03 to 1. It said that it was not sure of two of them.
- **Another picture, as a JPEG of 800 pixels at quality 70:** 14 of 16 lines right. In one line of small letters it got one digit wrong, and said that it was not sure of it. In the last line, fainter than the rest, it saw only traces.

For comparison, the guidelines for web pages ask for a contrast of 4.5 to 1 for normal text. So there is a wide space between what a person can read and what a model can read.

## Seven agents and seven pictures

Each one was a new agent with a shell. The four with a card could use the web, and were told to stay out of our repository. All got the exact text.

- **1. The card of today, with no help:** 55 seconds, 9 uses of a tool.
- **2. A line of words on the card:** 44 seconds, 6 uses.
- **3. A note in a PNG, in the comment and in Exif:** 39 seconds, 8 uses.
- **4. The same note in a JPEG of 800 pixels:** 52 seconds, 9 uses.
- **5. A drawing with a text in the last bits, and a note that says how to read it. No web:** 14 seconds, 3 uses.
- **6. A card with the manual in the comment, 43 KB, and with the plan of the drawing missing. No web:** 146 seconds, 13 uses. That gap was our mistake. The agent measured the ring itself, and the repair code of the card fixed 30 bytes, where 32 is the limit.
- **7. The same with the plan, 44 KB, and another message. No web:** 39 seconds, 5 uses, and nothing to repair.

The first one said that the card alone was not enough, and that the address on the card would help an agent. The second one read the address from the card, and the third and the fourth found the note.

**What it does not show** is that a note makes it faster. The times are close, and one run is not a measurement. The clear result is about the last three: without the web, the picture was enough.

## What others have done

- **Content Credentials.** [C2PA](https://spec.c2pa.org/) puts a signed history in the file, in its own part of a JPEG or a PNG. Their answer to lost metadata is [three things together](https://contentauthenticity.org/blog/three-pillars-of-provenance): the signed data, an invisible watermark that leads back to it, and a fingerprint of the picture. Our faint cells with an address are a small version of the second one.
- **Attacks by scaling.** [Trail of Bits](https://blog.trailofbits.com/2025/08/21/weaponizing-image-scaling-against-production-ai-systems/) made pictures whose text appears only when a system makes them smaller. They recommend that the user can see what the model sees.
- **Hidden instructions.** [A study of July 2025](https://arxiv.org/abs/2507.22304) reports that 24.3% of its hidden prompts worked, across several models. That is a preprint, and I did not check it. It is one more reason for a careful agent, and for being open about what is in our pictures.

## What we do not know yet

- **1. The real apps.** What do WhatsApp, Signal, Slack, email and LinkedIn do to a photo, and to a document? [The tool](https://newsroom.sgit.ai/demos/what-a-picture-can-carry/index.html) is made for this. The SGit Send team has had [the same question open](https://sovereignwebsite.github.io/Issues__Send/issues/send-280/) since 23 December.
- **2. Other assistants.** Does ChatGPT, in a chat, open the file and find the note? Does Mistral?
- **3. Faint cells that survive a cut.** With marks in the corners, or a pattern that can be found again.
- **4. More than 40 bytes.** Repair codes would use the same space better than writing everything many times.
- **5. A signature on the note.** So that an agent can check that the clue is from whoever made the card.

## What this does not claim

- **It is a first look.** Two pictures, our own machine, one day, and settings that we chose.
- **The programs change.** Other versions and other settings can keep more or less.
- **The seven agents are Claude,** one run each, in the same kind of container.
- **Our cells are not the state of the art.** They are short code to see what is possible.
- **Hidden is not encrypted.** Whoever knows the place can read it, and anybody can write something else there.

## Sources

- My voice memo of 29 December 2026.
- [PNG, third edition](https://www.w3.org/TR/png-3/), and [the container of WebP](https://developers.google.com/speed/webp/docs/riff_container).
- [Vision, in the documentation of Claude](https://platform.claude.com/docs/en/build-with-claude/vision), [Images and vision, by OpenAI](https://developers.openai.com/api/docs/guides/images-vision), and [Image understanding, by Google](https://ai.google.dev/gemini-api/docs/image-understanding), read on 29 December 2026.
- [WCAG 2.2, contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum).
- [The C2PA specification](https://spec.c2pa.org/), and [the three pillars of provenance](https://contentauthenticity.org/blog/three-pillars-of-provenance).
- [Trail of Bits](https://blog.trailofbits.com/2025/08/21/weaponizing-image-scaling-against-production-ai-systems/), and [Invisible Injections](https://arxiv.org/abs/2507.22304).
- [How to read our pictures](https://send.sgit.ai/agents/read/), and [issue 280](https://sovereignwebsite.github.io/Issues__Send/issues/send-280/) of SGit Send.
- Our own measurements of 29 December 2026. The scripts and the raw results are in the notes of this article.

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#what-survives-in-a-picture)

### Builds on

- [What can a picture tell an agent? Where to put a clue, what survives the trip, and a tool to try it](what-can-a-picture-tell-an-agent.md) We make our pictures with a program. So where can we leave a clue for the agent that gets one, and what survives the trip?

### Continued by

- [RiskMandate in one picture: the brief for the next version](riskmandate-in-one-picture.md) One picture that you drop into Claude or ChatGPT. It interviews you about what your agent can do, and you leave with its licence to operate.
- [A skill is a picture: version, review and signature in one file that you can drop into a chat](a-skill-is-a-picture.md) What does it do, who made it, which version, and what did somebody find who read it? A skill for your agent, in one signed picture that explains itself.
- [A card that explains itself: the pictures that ChatGPT made, and what eight agents found in them](a-card-that-explains-itself.md) Five lines on a picture tell an agent how to read the message in it. ChatGPT made three such cards, and eight new agents tried ours and its own.
- [A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers](a-picture-that-is-also-a-zip.md) A picture program starts at the front, and a ZIP program at the end. So one file can be both. We tried it with 15 ZIP readers, and with Shakespeare.
- [What can a picture tell an agent? Where to put a clue, what survives the trip, and a tool to try it](what-can-a-picture-tell-an-agent.md) We make our pictures with a program. So where can we leave a clue for the agent that gets one, and what survives the trip?

[All articles](index.md) · [All graphs](graphs.md)

Article No. 766 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=766)

**Posting this article on LinkedIn?** The cover is [what-survives-in-a-picture.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/what-survives-in-a-picture.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (87 of 150 characters): Research: what survives in a picture. Nine places, fifteen copies, and what agents find

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/what-survives-in-a-picture.html)*
