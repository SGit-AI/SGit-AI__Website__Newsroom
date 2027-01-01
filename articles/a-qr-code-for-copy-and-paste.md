# A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype, sgit.ai

> QR codes are made for cameras, so they are square, black and white, and they top out at 2,953 bytes. Nobody scans the codes I need. They copy and paste them, from one chat or agent session to another, to move a key or a secret between our environments. So the design can change. I asked for a set of alternatives with no constraints, and the newsroom built five as a working prototype in the browser. The ribbon is a wide strip of coloured cells with our mark at one end and Reed-Solomon error correction inside: it carried 4.2 KB through JPEG at quality 50, through resizing and through WebP in our tests. Noise, one pixel for three bytes, carries 146 KB but needs the PNG unchanged. Art hides 316 KB in a branded picture, also lossless only. Skyline and tower draw a short fingerprint as bars, flat or in 3D, so both sides can compare it by eye. The picture only ever carries ciphertext; the key travels another way. Everything is beta, and the next step is a review.

*Source: <https://newsroom.sgit.ai/articles/a-qr-code-for-copy-and-paste.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype

# A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-20 · [article v1.2.0, 3 versions](versions/a-qr-code-for-copy-and-paste.md) · [newsroom v0.14.384](https://newsroom.sgit.ai/admin/versions.html) · qr-codesbarcodessecretskeysencryptionsteganographyreed-solomoncopy-and-pastechatbrandingprototypesg-sendarticle

***Abstract:** QR codes are made for cameras, so they are square, black and white, and they top out at 2,953 bytes. Nobody scans the codes I need. They copy and paste them, from one chat or agent session to another, to move a key or a secret between our environments. So the design can change. I asked for a set of alternatives with no constraints, and the newsroom built five as a working prototype in the browser. The ribbon is a wide strip of coloured cells with our mark at one end and Reed-Solomon error correction inside: it carried 4.2 KB through JPEG at quality 50, through resizing and through WebP in our tests. Noise, one pixel for three bytes, carries 146 KB but needs the PNG unchanged. Art hides 316 KB in a branded picture, also lossless only. Skyline and tower draw a short fingerprint as bars, flat or in 3D, so both sides can compare it by eye. The picture only ever carries ciphertext; the key travels another way. Everything is beta, and the next step is a review.*

**A correction, 22 December 2026.** The ribbon below was tested with one long secret of 4,200 bytes. With short ones, such as a password, this prototype does not read every strip, even from an undamaged copy: 463 of 500 on white, and none on a dark card. It never showed a wrong secret. A repaired version read 20,000 of 20,000, in [issue 166](https://sovereignwebsite.github.io/Issues__Send/issues/send-166/). The demo linked here is still the first version. The story is in [we run our work on issues now](we-run-on-issues-now.md).

## In short

- **Not for cameras.** The codes I need are copied and pasted between chats and agent sessions, not scanned.
- **So the design can change.** Wide instead of square, in colour, with our brand, and no need to be read by a QR app.
- **Five designs, built.** Ribbon, noise, art, skyline and tower, in [a prototype you can try](https://newsroom.sgit.ai/demos/secret-strip/index.html).
- **The ribbon is the one to use.** 4.2 KB in a 1805 by 465 pixel strip, through every test, JPEG at quality 50 included.
- **More room needs a clean copy.** Noise carries 146 KB and art 316 KB, but only if the PNG arrives unchanged.
- **The picture is ciphertext.** The key goes another way, never in the same chat.
Seal in the browser, draw the bytes as a strip, paste it, read it back, open it with a key sent another way.

## Codes that nobody scans

QR codes are interesting, but they look big for what they do, and they are square. The reason is the camera: a phone has to find the code at an angle, in bad light, on a crumpled ticket. In my voice memo of 20 December 2026 I asked a different question. If we assume no constraints, what would a QR code look like if people copy and paste it instead of scanning it?

That is the case I have. I want to send keys and secrets between our environments: a public key, a private key, a token, from one agent session to another, from my machine to a chat, from a vault to a ticket. A picture pastes into nearly every chat window. Text gets reformatted, wrapped and sometimes logged in places I did not expect. A picture that needs to be rendered, and then decoded on the other side, is a different kind of envelope.

This builds on two earlier pieces. In October, two AI sessions passed keys and an encrypted message to each other through QR codes and a screenshot, and in [a secret is a QR code](a-secret-is-a-qr-code.md) I proposed a format for it, QRE1. Earlier today, in [move the QR code, not the key](move-the-qr-code-not-the-key.md), I asked for Send to share QR codes instead of links with a key after the #. Both use standard QR codes, and where a phone has to read the code, they should. Between two chat windows, nothing forces that shape.

So the brief was: more room than a QR code, an encrypted message that looks good, or looks like noise on purpose, horizontal so it sits well in a chat, our branding or someone else's, and maybe some 3D. It does not have to be compatible with QR, because no QR reader will ever see it.

## What already exists

A research pass found the same ceiling everywhere. A [QR code at version 40](https://en.wikipedia.org/wiki/QR_code), the top size, holds 2,953 bytes of binary data at error correction level L. [Data Matrix](https://en.wikipedia.org/wiki/Data_Matrix), [Aztec](https://en.wikipedia.org/wiki/Aztec_Code) and [Han Xin](https://en.wikipedia.org/wiki/Han_Xin_code) are in the same range of one to three kilobytes.

A few are closer to what I want:

- **1. PDF417 is wide.** A [stacked code](https://en.wikipedia.org/wiki/PDF417) used on boarding passes. A [reverse-engineered write-up](https://conduition.io/coding/ticketmaster/) of Ticketmaster's SafeTix found a PDF417 carrying a token and two time-based codes that change every 15 seconds.
- **2. JAB Code is in colour.** The only standardised colour code, [ISO/IEC 23634](https://en.wikipedia.org/wiki/JAB_Code), with 8 colours by default and [now MIT licensed](https://raw.githubusercontent.com/jabcode/jabcode/master/LICENSE).
- **3. Cimbar is dense.** An open design made for a screen and a phone camera: [7,500 bytes in a 1024 by 1024 frame](https://github.com/sz3/libcimbar/blob/master/PERFORMANCE.md), using 16 shapes and 4 colours, and much more as an animation.
- **4. Brand codes are short.** [Spotify Codes](https://boonepeter.github.io/posts/2020-11-10-spotify-codes) are bars of 8 heights for a 37-bit reference, [Snapcodes](https://www.ioactive.com/cracking-the-snapcode/) carry 128 bits, and [App Clip Codes](https://developer.apple.com/documentation/appclip/encoding-a-url-in-an-app-clip-code) a compressed web address. They look good because they carry little and look the rest up on a server.
- **5. Hidden watermarks are tiny.** Methods that survive compression carry tens of bits: [StegaStamp 56](https://ar5iv.labs.arxiv.org/html/1904.05343), [Google's SynthID 136](https://arxiv.org/html/2510.09263v1). Enough for a fingerprint, not for a key.

Microsoft tried a colour code of its own, Microsoft Tag, from 2009, and [shut it down in 2015](https://techcrunch.com/2013/08/19/microsoft-gives-up-on-its-tag-barcode-service-schedules-it-for-shutdown-in-2015/amp/). It carried only an ID, resolved by Microsoft's server. Our code has to carry the secret itself, with no server.

## What a chat does to a picture

A camera is a noisy channel; copy and paste is a clean one, until the app gets involved. Several apps recompress what you paste:

- **WhatsApp** sends photos at [standard or HD quality](https://faq.whatsapp.com/759301289012856/?cms_platform=android); sending the image as a document keeps the file as it was.
- **Telegram** converts a photo to JPEG; [sent as a file](https://help.beeper.com/telegram-are-your-images-sent-as-a-file), it stays as it was.
- **Signal Desktop**, in [its source code](https://github.com/signalapp/Signal-Desktop/blob/main/ts/util/scaleImageToLevel.dom.ts), redraws every image: at standard quality, no more than 1600 pixels on the long edge and a JPEG at 0.7, while small images keep their size.
- **Slack** has [stripped location data](https://techcrunch.com/2020/05/11/slack-strips-location-data/) from photos since 2020, so metadata is not a safe place for the payload.
- **Claude** [scales an image down](https://platform.claude.com/docs/en/build-with-claude/vision) when its long edge is over 1,568 pixels, in the standard tier.

That gave the design two rules. The data must live in the pixels, not in the file's metadata. And the main style must survive a JPEG and a resize, because I will not always control which app sits in the middle.

## Five pictures for one secret

The newsroom built five styles on one byte layer: a length, a checksum and Reed-Solomon error correction, the same family of codes that QR uses. One reader tries all five.

The same 3.4 KB bundle as a ribbon and as art, 146 KB as noise, and a fingerprint as skyline and tower.

- **1. Ribbon.** Coloured cells in a wide frame, 2 bits a cell, with our mark in a square at the left. The main style.
- **2. Noise.** Every pixel is three bytes of ciphertext. It looks like static on an old television, and that is the point: encrypted data looks random.
- **3. Art.** A branded picture, here waves in our colours, with the data in the two bottom bits of each colour. You see the picture, not the code.
- **4. Skyline.** Mirrored bars of 8 heights, the idea behind Spotify Codes, stretched out to carry a fingerprint of the key.
- **5. Tower.** The skyline drawn as blocks in 3D. The reader ignores the tops and sides and measures only the front faces.

The skyline and the tower are not for the secret. They are for the moment two people, or two agents, want to check that they hold the same key. A fingerprint as a picture is easier to compare by eye than 32 characters of hexadecimal.

## Inside the ribbon

The ribbon borrows its frame from Data Matrix: two solid edges to find the code, and two edges that alternate dark and light, like a clock, so the reader can count the rows and columns even after the picture was resized.

A ribbon drawn large: clock row and column, solid edges, the brand square, mode cells, colours, then data and parity.

Three choices make it brandable:

- **1. A brand square the reader never reads.** It can hold our mark, a customer's logo, or a picture someone uploads. It costs no error correction, because it is outside the data.
- **2. Colours it learns.** The first cells after the mode show the four colours in order. The reader takes the palette from them, so any brand colours work, as long as they differ enough.
- **3. A shape for chat.** The strip is four times wider than it is tall. In a chat, a square QR code takes the whole column; a strip sits in a line.

Inside, the sealed bytes come with their length and a CRC32 checksum, and a quarter of every block is Reed-Solomon parity. The blocks are interleaved, so a smudge across one part of the picture is spread thin over all of them.

## What survives the trip

I asked for tests, not claims. The newsroom took a 4,200-byte payload, drew it in each style, put it through what a chat app might do, and read it back.

A 4,200-byte payload in each style, read back after JPEG, WebP and resizing; red means lost.

The ribbon with 2 bits a cell at 5 pixels came back from every test with nothing to repair: JPEG at 90, 70 and 50, the Signal-style 1600 pixels and JPEG 70, the Claude-style resize, shrunk to 60%, and WebP. Smaller cells or more colours give more room in less space, and start to need the error correction. At 3 bits and 4 pixels, shrinking to 60% lost it.

The tower taught us something on the way. Its first version read back only 18 times in 40 after JPEG at 60: the dark teal sides of each block, smeared by the compression, merged with the navy fronts and the teal end bars, so the reader saw bars that were not there. Pale sides fixed it, 40 in 40. In a code that is also a picture, the decoration has to stay far, in colour, from anything the reader measures.

Noise and art behave as expected: exact when the PNG arrives byte for byte, lost after any JPEG. Those two are for the paths I control, such as a vault, a file attachment or an agent session that keeps the original.

These are my tests with an image library, not with the apps themselves. Apps change their settings, so the next step is to paste real strips through each app and record what arrives.

## How much fits

A secret is small. The research found that an [age](https://raw.githubusercontent.com/FiloSottile/age/main/README.md) private key is 74 characters, and a 32-byte secret sealed with age is 232 bytes. An RSA 4096 public key armoured in PGP is about 3,130 bytes.

QR holds 2,953 bytes; the ribbon has room for 4,316 and survives JPEG; noise and art hold far more on a clean path.

The size to plan for is post-quantum. age now offers a hybrid recipient with ML-KEM-768, and that public key is about 1,959 characters, against 62 for the classic one. A ribbon has room for that with space to spare, and it grows wider for more: the prototype makes the strip as long as the payload needs.

## The key goes another way

The picture never carries anything readable. In the prototype, the browser seals the text with AES-256-GCM under a fresh random key, and only the sealed bytes become pixels. The key is shown separately, to be sent another way: a different app, a call, or a vault. Anyone who has the picture and not the key has noise.

That still leaves two things to design. The first is to seal to the recipient's public key instead of a shared one, so no key has to travel at all. QRE1 already does that, with a one-off X25519 key for each message, and a ribbon can carry QRE1 frames as its payload: its 4 KB holds several. The second comes from the tickets: SafeTix codes expire every few seconds, so a screenshot is worthless. A strip can carry an expiry time and a signature inside the sealed bytes, and the reader can refuse a stale one.

## What I did not build yet

- **1. An animated strip.** [TXQR](https://divan.dev/posts/fountaincodes/) sent about 13 KB in half a second as animated QR codes with fountain codes, where any large enough set of frames rebuilds the file. An animated ribbon could carry a document.
- **2. A real 3D object.** The tower is 3D in its drawing, not in its data. A rendered object, turned and lit, with the data on its faces, is the next design to try.
- **3. Art that survives compression.** Today's art style is lossless only. A learned watermark can carry a fingerprint through JPEG, so the picture could prove which key it belongs to, even after a chat app recompressed it.
- **4. A reader in SG/Send.** The natural home is next to the vault: paste the picture, get the file. That is a decision for the team, and it needs a review first.

A day later, ChatGPT took this article and designed the other half: a card that tells the person who receives the picture what it is and how to open it. I walk through it in [the image is the invitation](the-image-is-the-invitation.md).

## Try it

The prototype is at [newsroom.sgit.ai/demos/secret-strip](https://newsroom.sgit.ai/demos/secret-strip/index.html). It makes a demo key in your browser, seals it, and draws it in the style you pick, in your colours and with your logo if you upload one. Copy the picture, paste it into the box below, paste the key, and it opens. The button with the larger bundle makes a fresh RSA 4096 key, about 3.5 KB of text, to show a ribbon with something real in it. Nothing leaves the page.

## Limits

- **A prototype, beta.** Nobody has reviewed the code or the cryptography. Do not paste a real secret into it.
- **My tests, not the apps.** The robustness results come from an image library imitating what apps do, not from pasting into each app.
- **The picture leaks a little.** It shows that a secret was sent, and roughly how big it is.
- **The key is the weak point.** If the key travels in the same chat as the picture, the encryption buys nothing.
- **Colours need contrast.** A custom palette with two colours close together will fail to read.

## Sources

- My voice memo of 20 December 2026
- Codes: [QR code](https://en.wikipedia.org/wiki/QR_code), [Data Matrix](https://en.wikipedia.org/wiki/Data_Matrix), [Aztec](https://en.wikipedia.org/wiki/Aztec_Code), [Han Xin](https://en.wikipedia.org/wiki/Han_Xin_code), [PDF417](https://en.wikipedia.org/wiki/PDF417), [JAB Code](https://en.wikipedia.org/wiki/JAB_Code) and [its licence](https://raw.githubusercontent.com/jabcode/jabcode/master/LICENSE), [cimbar performance](https://github.com/sz3/libcimbar/blob/master/PERFORMANCE.md), [Microsoft Tag shutdown](https://techcrunch.com/2013/08/19/microsoft-gives-up-on-its-tag-barcode-service-schedules-it-for-shutdown-in-2015/amp/)
- Brand codes: [Spotify Codes, reverse-engineered](https://boonepeter.github.io/posts/2020-11-10-spotify-codes), [Snapcodes, reverse-engineered](https://www.ioactive.com/cracking-the-snapcode/), [Apple App Clip Codes](https://developer.apple.com/documentation/appclip/encoding-a-url-in-an-app-clip-code), [SafeTix, reverse-engineered](https://conduition.io/coding/ticketmaster/)
- Watermarks: [StegaStamp](https://ar5iv.labs.arxiv.org/html/1904.05343), [SynthID](https://arxiv.org/html/2510.09263v1)
- Animation: [TXQR and fountain codes](https://divan.dev/posts/fountaincodes/)
- Chat apps: [WhatsApp help](https://faq.whatsapp.com/759301289012856/?cms_platform=android), [Telegram files](https://help.beeper.com/telegram-are-your-images-sent-as-a-file), [Signal Desktop source](https://github.com/signalapp/Signal-Desktop/blob/main/ts/util/scaleImageToLevel.dom.ts), [Slack and location data](https://techcrunch.com/2020/05/11/slack-strips-location-data/), [Claude vision](https://platform.claude.com/docs/en/build-with-claude/vision)
- Keys: [age README](https://raw.githubusercontent.com/FiloSottile/age/main/README.md); the RSA size was measured with GnuPG
- The prototype's tests: 20 December 2026, with sharp; [the code](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/admin/notes/2026-12-20__secret-strip)

Ours:

- [a secret is a QR code](a-secret-is-a-qr-code.md)
- [move the QR code, not the key](move-the-qr-code-not-the-key.md)
- [secrets.sgit.ai on public keys](secrets-on-public-keys.md)
- [handing secrets to agents](handing-secrets-to-agents.md)
- [a personal agent that keeps your secrets](a-personal-agent-that-keeps-your-secrets.md)

## Threads

Vaults & method[This article as a graph →](graphs.md#a-qr-code-for-copy-and-paste)

### Builds on

- [We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai](we-run-on-issues-now.md) How a day of talking became 209 public issues that agents take and close, what went wrong, and what is coming to SGit Send.
- [A secret is a QR code and a link to a public key: the workflow the QR experiment opens, who else already does this, and a format to share](a-secret-is-a-qr-code.md) Send a QR code and a link to a public key: the workflow the QR experiment opens, who already does this, and a format to share.
- [Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know](move-the-qr-code-not-the-key.md) Take the key out of the # in SGit Send's links: give people the site and a QR code, sealed to their public key, as pki.sgit.ai already does.
- [The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view](the-image-is-the-invitation.md) ChatGPT took our QR article and designed the envelope: cards whose art carries bytes and whose words say what arrived and how to open it.
- [secrets.sgit.ai on public keys: no more shared keys, eight ways a secret moves, a vault for the private key, and the commercial service it becomes](secrets-on-public-keys.md) secrets.sgit.ai becomes a service for moving a secret from A to B on public keys only: no shared keys, a vault for the private key, eight scenarios.
- [Handing secrets to agents and browsers: SG/Send's next focus, a key pair where the work runs, one-time drops, and a brief for a site that does only this](handing-secrets-to-agents.md) SG/Send's next focus: agents and browsers make their own key pair, owners encrypt to it, the drop is read once, and the secret never enters the chat.
- [A personal agent that keeps your secrets: the 2026 agents read through behaviour policy and encryption, and a privacy-first design on vaults, enclaves and the browser](a-personal-agent-that-keeps-your-secrets.md) The 2026 personal agents read through behaviour policy and encryption, and a design on vaults, an attested enclave and the browser where no vendor holds a key.

### Continued by

- [What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run](v0-14-what-we-learned.md) Ten lessons from sixty days of a newsroom that agents run: what happened, what we changed, and what is still open.
- [We run our work on issues now: how a day of talking became 209 public tasks that any agent can pick up, what closed on the first day, what went wrong, and what is coming to send.sgit.ai](we-run-on-issues-now.md) How a day of talking became 209 public issues that agents take and close, what went wrong, and what is coming to SGit Send.
- [A secret in a picture, the interview: questioned on a voice call about sending keys and secrets as images, the first key swap, why the easy way has to be the safe way, why the crypto does not change, what the envelope is allowed to say, and a sealed supply chain](a-secret-in-a-picture-interview.md) Interviewed on a call about secrets as pictures: signed and sealed on PKI, the first key checked twice, and an envelope that says what it is.
- [The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view](the-image-is-the-invitation.md) ChatGPT took our QR article and designed the envelope: cards whose art carries bytes and whose words say what arrived and how to open it.
- [Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know](move-the-qr-code-not-the-key.md) Take the key out of the # in SGit Send's links: give people the site and a QR code, sealed to their public key, as pki.sgit.ai already does.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 727 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=727)

**Posting this article on LinkedIn?** The cover is [a-qr-code-for-copy-and-paste.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-qr-code-for-copy-and-paste.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (128 of 150 characters): A QR code for copy and paste: a wide, branded strip that carries a 4 KB secret through a chat app's JPEG, and four other designs

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-qr-code-for-copy-and-paste.html)*
