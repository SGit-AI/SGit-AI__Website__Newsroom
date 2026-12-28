---
title: The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view
date: 2026-12-21
author: Dinis Cruz
author_url: /about/index.html
summary: Yesterday the newsroom built a strip that carries a secret through JPEG and resizing. Today ChatGPT took that article and answered a different question. Not how the bytes survive, but how the person who receives the picture knows what it is and what to do. It sent back a package of 134 files: an offline app with four views, a guide, an eight-page article, a nine-slide deck, ten cards, 74 artworks in 23 designs, four earlier studies and a test record. Each card has a title, one line of next action, an illustration whose colours carry bytes, opening instructions and a small reading strip. There are five jobs a card can do, a Discreet label that hides the purpose, and two ways to open it, offline or through a website concept that is not live. It uses sample data only, no encryption, and no error correction. Here is what it made, shown screen by screen, and how it fits with our strip.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: sg-send, qr-codes, design, images, chatgpt, ux, secrets, prototype, data-visualisation, article
status: published
---

## In short {#in-short}

- **A different question.** Our strip asked how bytes survive a chat app. ChatGPT asked how the person who gets the picture knows what to do with it.
- **The image is the invitation.** Every card answers three questions: what did I receive, what should I do, where do I start.
- **A whole package.** 134 files: an offline app, a guide, an article, a deck, 10 cards, 74 artworks in 23 designs, four earlier studies and a test record.
- **Four views.** Studio makes a card, Open reads one, Lab traces a byte, Gallery browses the designs.
- **Pictures that hold bytes.** Four colours, two bits a mark, four marks a byte, drawn as petals, ring tiles, wing cells or stars.
- **Honest about its limits.** Sample data only, no encryption, no error correction, and a 4 KiB picture does not survive JPEG.
- **Two halves of one product.** Their cover on top, our ribbon underneath, is where I would like this to go.

!shot sst-cards.webp | images/ | Five cards, five jobs: a key, a Gmail password, a message, a discreet card, a reset; bottom right, the web concept. | 1600 | figure

## What arrived {#what}

Yesterday I wrote [a QR code for copy and paste](/articles/a-qr-code-for-copy-and-paste.html). The newsroom built five pictures that carry a secret between chats, and the ribbon came back from every JPEG and resize test with nothing to repair.

ChatGPT took that article as its starting point, and its guide says so in its last line. What came back, through an SG/Send transfer, was a ZIP of 138 MB with 134 files in it:

- **An app.** SGit-Send-Studio.html, one 6.7 MB file that runs offline in a browser.
- **A guide.** 2,215 words, with a two-minute walkthrough, the design system, the byte encoding and what to test next.
- **An article and a deck.** An eight-page illustrated PDF and nine slides with presenter notes.
- **Cards.** Five offline cards and the same five for a website concept.
- **Artwork.** 74 editions of 23 designs in four collections, with colour guides.
- **Boards.** Comparison sheets: formats, themes, one byte, each collection, the Studio layout.
- **Four earlier studies.** The pages it built on the way to the Studio.
- **Source and checks.** The code, the build script, the fonts, the tests and a test record.

I am not publishing the app here. That will come as a delivery. This is the walk through what it made, with the screens and the pictures.

## The image is the invitation {#idea}

The guide opens with a scene. You find a picture of Saturn in your Downloads folder next week, and the chat that came with it is gone. Could you tell whether someone sent you a message, asked for a reply, or invited you to set up an account?

Its answer is that the picture has to explain itself. In its words: "What did I receive? What should I do with it? Where do I start?" The artwork makes the file recognisable, and plain words carry the instructions. The two have different jobs, so the same drawing can go with any task.

That is the gap in what we built. Our ribbon is a channel: it gets the bytes across. It says nothing to the person holding it. ChatGPT designed the envelope.

Every card has five zones, in a fixed reading order:

- **1. The brand.** SGit Send, and the address, first.
- **2. The job.** A plain title and one sentence about the next action.
- **3. The picture.** An illustration in the middle band, whose colours carry the data.
- **4. How to open it.** Instructions in their own high-contrast area.
- **5. The small print.** Demo status and a machine-readable strip along the bottom edge.

## Studio: make a card {#studio}

The app has four tabs that stay in the same place as you work: Studio, Gallery, Open and Lab. Studio is where a card is made.

!shot sst-studio.webp | images/ | Studio: pick what the recipient should see, the artwork, theme, palette, sample size and where to open it. | 1600 | figure

On the right, from the top:

- **What should the recipient see?** One of five jobs, or Discreet.
- **Artwork.** Any of the 23 designs, with a link to browse them.
- **Theme.** Three or four curated looks for each design, with a "Compare themes" view.
- **Palette.** Four colours, from 28 palettes, which can override the theme.
- **Sample size.** 64 B, 256 B, 1 KiB or 4 KiB of test bytes drawn into the picture.
- **Opening instructions.** Offline Studio, or the website concept.
- **Save PNG** and **Try opening it.**

On the left the card redraws as you change anything, with Previous and Next to step through designs and Enlarge to see it full size. Under the buttons it says, in so many words, that there are no real keys or passwords and the picture contains test bytes.

## Five jobs for one picture {#tasks}

The card can do five things, and each one changes the title and the next step:

- **1. My public key.** "Use this key to send me an encrypted reply." The direction is reversed: the next person is asked to write back.
- **2. An encrypted message.** "Use your own key to read what I sent you." The preview shows a fictional meeting note.
- **3. A Gmail password.** A temporary password for a new account. This is the one it uses to show the trade-off.
- **4. Password reset.** "You’ll choose your own new password." It shows the step, never a password.
- **5. Something for you.** The Discreet card. It leaves out the service and the purpose; only the picture and generic instructions are visible.

!shot sst-gmail.webp | images/ | Choose Gmail password and the Studio warns that anyone can see it is for Gmail, and suggests Discreet. | 1600 | figure

The Gmail case is there on purpose. A label that says Gmail tells anyone who sees the picture, or a forwarded copy of it, which service you use. The Studio warns you in red as soon as you pick it. The guide then goes further than I expected: for an inbox, use Gmail delegation; for a locked-out owner, use Google's recovery; for support, a verified, time-limited, single-use reset, and it cites the OWASP guidance. It ends: never use this prototype to transfer credentials.

## Where do I open it? {#where}

The same card can carry two kinds of instruction.

!shot sst-where.webp | images/ | The same Saturn card twice: open it in the offline Studio, or a website concept marked not live. | 1600 | figure

**Offline Studio** is the one that works. The card says "Open in SGit Send Studio", then how: choose Open and drop the image, or tap Choose PNG on a phone.

**Website concept** changes the destination to send.sgit.ai and the instruction to drop the image on the page. The card is marked CONCEPT / NOT LIVE, and the Studio says it is proposed wording only. That address is ChatGPT's idea of where it could live; nothing is there today.

The guide makes a point I agree with. A picture cannot start an app on its own. In a real service the person should reach the reader through an address they already know, not one printed in an image they did not expect.

## Open: read a card {#open}

The Open tab is the recipient's view. Drop the PNG, or pick one of the five samples.

!shot sst-open.webp | images/ | Open: drop a Studio PNG or try a sample; when the sample bytes match, Preview message shows a fictional note. | 1600 | figure

When the strip and the sample bytes match, it shows what kind of card this is, the design, the colours, the sample size and which instructions it carries. The message itself only appears after you choose Preview message. Then there are three ways on: Edit this card, Inspect in Lab, or Open another.

Under it, one line I would keep in any version of this: "This checks a known pattern. It cannot confirm the sender, printed text or any real credentials."

## One byte, two worlds {#byte}

This is where the picture becomes data. Each coloured mark is one of four colours, so it holds two bits. Four marks hold a byte. A 64-byte sample is 256 marks; a 4 KiB sample is 16,384.

!shot sst-onebyte.webp | images/ | Byte 103 is 0xE4 in both: four petals on Blossom, four tiles on Saturn's rings; the art changes, the value does not. | 1600 | figure

The example it uses is byte 103 of the 256-byte sample, which is 0xE4, or 11 10 01 00. On Blossom those four pairs are the four petals of one flower. On Saturn they are four tiles on one ring. Different palette, different shape, same byte. Each design decides where its marks live and in what order they are read.

## Lab: trace a byte {#lab}

The Lab tab lets you see it for yourself. Pick an artwork and a sample size, move a slider or tap the picture, and it shows which marks hold that byte and what colour each one is.

!shot sst-lab.webp | images/ | Lab: Saturn at 256 B reads back exactly; Blossom at 4 KiB after 60% and JPEG 70 loses 3,136 of 4,096 bytes. | 1600 | figure

It also has an image simulation: original pixels, JPEG at quality 70, or 60% of the size then JPEG 70. And a "Data only" switch that hides the scenery and leaves the marks.

This is the honest part. ChatGPT measured what survives 60% and JPEG 70. Mismatched bytes at 64 B, 256 B, 1 KiB and 4 KiB:

- **Molecule.** 0, 0, 0 and 100.
- **Blossom.** 0, 0, 0 and 3,256.
- **Saturn.** 0, 0, 3 and 917.
- **Visor.** 0, 0, 208 and 3,397.

When the newsroom opened the same Lab in a headless Chromium, Blossom at 4 KiB lost 3,136 of 4,096 bytes, not 3,256. The guide expects that: browser encoders vary, and its numbers describe one run. Its own line on it: "A picture can still look convincing after thousands of bytes have changed."

## The reading strip {#strip}

Along the bottom of every card is a small bar of 32 marks. It is not the payload. It tells the reader which card this is.

!shot sst-strip.webp | images/ | 32 marks in 4 colours are 8 public bytes: id, version, design, theme, palette, size, label and a checksum. | 1600 | figure

The reader regenerates the sampling positions, takes the nearest of the four colours at each one, and compares what it finds with the known sample. If the Website concept was chosen, the label code has 8 added. The guide states plainly what this cannot do: it "cannot establish authorship, authenticate the printed text, detect every edit or protect a secret". And: "The strip has no error correction."

## 23 designs in four collections {#designs}

Here is where ChatGPT went further than I asked. There are 23 designs, 74 curated editions and 28 four-colour palettes, and the bytes are part of each picture.

!shot sst-collections.webp | images/ | Nature, Life and Space: 18 designs, each carrying the same 256 test bytes in wing cells, petals, rings or stars. | 1600 | figure

- **Classic.** Tide, Ticket, Orbit, Loom and Atlas: wave bands, a compact strip, rings, a woven field and tiled groups.
- **Nature.** Monarch, Alpine, Fern, Sunflower, Nautilus and Honeycomb: wing cells, lake reflections, leaflets, seeds, chambers and hexagons.
- **Life.** Double helix, Molecule, Julia set, Blossom, Diatoms and Cell walls.
- **Space.** Saturn, Liftoff, Galaxy, Eclipse, Moon phases and Visor.

Each design has curated themes. Classic has four, Studio, Paper, Pulse and Terminal; the others have three, an original or signature look, Daylight and Night.

!shot sst-moods.webp | images/ | One design, three moods: Monarch and Saturn in their own palette, Daylight and Night, with the same bytes. | 1600 | figure

The Studio has a Compare themes view for this, and the Gallery filters all 23 by collection.

!shot sst-theme-pick.webp | images/ | Compare themes: Saturn in Signature, Daylight and Night, each at 256 B; choosing one resets the palette. | 1600 | figure

!shot sst-gallery.webp | images/ | Gallery: all 23 designs, filtered by collection, each with its default palette; pick one to go back to Studio. | 1600 | figure

## How it got there {#archive}

The package also keeps the studies that came before the Studio, as four archive pages with 29 views between them. They show the thinking.

!shot sst-demos.webp | images/ | The four earlier studies: formats, themes, nature, and life and space, each with sample size and palette controls. | 1600 | figure

The first, Formats, is still headed SG/Send. It asks a plain question: what does the same data look like in five layouts, as a key of 64 bytes, a wrapped key of 256 and a long message of 4 KiB?

!shot sst-formats.webp | images/ | The first study: five layouts for a key, a wrapped key and a long message; denser data, finer marks. | 1600 | figure

The second puts one pattern in four moods, to see what the framing alone changes.

!shot sst-classic.webp | images/ | The Classic five in Studio, Paper, Pulse and Terminal: one 256-byte sample in 20 framings. | 1600 | figure

Then the patterns stop being abstract. Nature turns the marks into wing cells and seeds. Life and Space turn them into petals, rings and stars. By the end the bytes are part of a picture someone might want to keep, which is the point: a card nobody deletes before reading.

## It works on a phone {#phone}

The test record says a browser preview was not available while it was packaged, and lists phone layout as a check still to do. The newsroom opened it in a 390 pixel window. It fits, with no sideways scroll, and the newsroom saw no request leave the page.

!shot sst-phone.webp | images/ | At phone width: Studio, Open and Lab, one column each, with the tabs along the top. | 1600 | figure

## What it tested {#checks}

The test record is short and careful:

- **370 drawing checks.** Every edition at four sizes, plus an alternate palette: bytes equal, coordinates in bounds, sampling pixels unique.
- **97 PNG round trips.** Cards drawn, saved as PNG, read back onto a fresh canvas, and the bytes and settings recovered. An altered identification pixel was rejected each time.
- **Negative cases.** Unframed art, a changed mark, a damaged strip and invalid input were rejected. It notes that a change outside the sampled marks can go unnoticed.
- **Studio interactions.** The controls, filters, the five recipient actions, Lab and all ten bundled PNGs, scripted.
- **The four studies.** 29 views, navigated and checked.

And what it does not establish: browser layout, a real device, drag and drop, mobile file access, assistive technology, or PowerPoint rendering. For live work it asks for a versioned container, authenticated content, recipient checks and failure behaviour before any real secret, with the encryption in a reviewed implementation.

## Two halves of one product {#compare}

Put next to what the newsroom built yesterday, the two are not rivals. They answer different halves of the same brief.

!shot sst-vs.webp | images/ | Our strip moves real bytes through JPEG; ChatGPT's Studio makes the picture explain itself. One product needs both. | 1600 | figure

- **Our ribbon is the channel.** Real bytes, Reed-Solomon, a checksum, tested through JPEG at 50, resizing and WebP. It tells the person nothing.
- **ChatGPT's card is the cover.** A title, a next step, a place to start, a Discreet option, and art people would keep. Its bytes are samples and break under JPEG at 4 KiB.

What I would like next, as wishes:

- **The cover on top, the ribbon underneath.** Keep the five zones, and replace the 32-mark strip with our ribbon, so the payload survives the trip.
- **Discreet by default.** For anything that is not a public key, start with "Something for you".
- **The art carries a little.** The illustration holds a short fingerprint, the ribbon holds the payload.
- **A known address.** The card says where to go; the reader lives somewhere the person already trusts.
- **The user test it proposes.** Give someone a PNG with no message and ask what arrived, who acts next and where they would go.

## What happens next {#next}

The Studio will come as a delivery, on its own page, with the package as it is. I also have a couple of changes for the QR code itself, which will come in a separate piece. The question this answers stays for both: when a picture arrives on its own, can the person who gets it tell what to do?

Later the same day I was questioned about all of this on a voice call, in [a secret in a picture, the interview](/articles/a-secret-in-a-picture-interview.html).

## Limits {#limits}

- **A design study.** The Studio is ChatGPT's offline prototype. It has no encryption, no network and no account integration, and all its examples use sample data.
- **Not live.** The website concept and its address are proposals. Nothing has been built there.
- **Beta.** Both this and our secret strip are beta experiments. Nothing here should carry a real key or password yet.
- **Our checks were short.** The newsroom opened the app in one headless browser, took the screenshots and ran the Lab once; it did not repeat the package's tests.
- **One run.** The compression numbers come from one run in the package and one in our browser, and differ.
- **Not reviewed.** Neither design has had a security review.

## Sources {#sources}

- My message of 21 December 2026, with the SG/Send transfer of the package (the transfer link is not published).
- The package itself: SGit-Send-Guide.md, Checks/Results.md, the cards, artwork, boards, the four studies, the PDF article and the deck, by ChatGPT, 21 December 2026.
- [A QR code for copy and paste](/articles/a-qr-code-for-copy-and-paste.html): the newsroom's secret strip and its tests, which the package names as its starting point.
- [Move the QR code, not the key](/articles/move-the-qr-code-not-the-key.html) and [a secret is a QR code](/articles/a-secret-is-a-qr-code.html): the earlier pieces on QR codes in SGit Send.
- [Gmail: delegate access to your account](https://support.google.com/mail/answer/138350?hl=en), cited in the guide.
- [Google Account recovery](https://support.google.com/accounts/answer/41078?hl=en), cited in the guide.
- [OWASP Forgot Password Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html), cited in the guide.
- Newsroom check, 21 December 2026: the Studio opened from a local file in headless Chromium, every view screenshotted, a 390 pixel layout check and the Lab compression run; notes in admin/notes/2026-12-21__send-studio.
