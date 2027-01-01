# Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know, sgit.ai

> I want Send to move away from the # in its links. Today the key that opens a file travels after the #, which keeps it away from the server and from very little else: it sits in browser history, in chat logs where previews crawl the link, in screenshots, and in reach of extensions and of any script on the page. And the links are long, opaque and messy, so people cannot tell what they are holding. I would rather we moved QR codes. You give someone the address of a site they can trust and a QR code, and depending on what they have set up, they open the file or the secret. The QR code can carry a public key, a file or object ID, a secret sealed to one person's key, or data they decrypt with a key we already share. It can carry a decryption key too, but that is the thing I want to retire: with PKI the secret is sealed to the recipient's public key, so no key to decrypt is in transit at all, and whoever copies the QR code gets ciphertext. This already works on pki.sgit.ai, where you can drop, paste or choose a QR image, and where we have used it to hand a vault key to our CRM. One QR code holds up to 2,953 bytes, and a compact envelope puts a sealed password near 240 characters, so a secret fits in a small code and a file stays where it is, with only its ID and its sealed key in the code. There is a brand in this too: a QR code is an object people can see and move, and SGit Send would be the place where you open it. This brief sets out the case, the payloads, what works today, the sizes, the risks, from QR phishing to accessibility, and what I would like built.

*Source: <https://newsroom.sgit.ai/articles/move-the-qr-code-not-the-key.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know

# Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-20 · [article v1.2.0, 3 versions](versions/move-the-qr-code-not-the-key.md) · [newsroom v0.15.2](https://newsroom.sgit.ai/admin/versions.html) · send-sgit-aisg-sendqr-codespkisecretsurl-fragmentweb-cryptousabilitybrandbriefarticle

***Abstract:** I want Send to move away from the # in its links. Today the key that opens a file travels after the #, which keeps it away from the server and from very little else: it sits in browser history, in chat logs where previews crawl the link, in screenshots, and in reach of extensions and of any script on the page. And the links are long, opaque and messy, so people cannot tell what they are holding. I would rather we moved QR codes. You give someone the address of a site they can trust and a QR code, and depending on what they have set up, they open the file or the secret. The QR code can carry a public key, a file or object ID, a secret sealed to one person's key, or data they decrypt with a key we already share. It can carry a decryption key too, but that is the thing I want to retire: with PKI the secret is sealed to the recipient's public key, so no key to decrypt is in transit at all, and whoever copies the QR code gets ciphertext. This already works on pki.sgit.ai, where you can drop, paste or choose a QR image, and where we have used it to hand a vault key to our CRM. One QR code holds up to 2,953 bytes, and a compact envelope puts a sealed password near 240 characters, so a secret fits in a small code and a file stays where it is, with only its ID and its sealed key in the code. There is a brand in this too: a QR code is an object people can see and move, and SGit Send would be the place where you open it. This brief sets out the case, the payloads, what works today, the sizes, the risks, from QR phishing to accessibility, and what I would like built.*

## In short

- **I want to move away from the # in the links of [SGit Send](https://send.sgit.ai/).** For two reasons: security, and visibility.
- **The # keeps the key from the server, and nothing else.** History, chat previews, screenshots, extensions and page scripts can all see it.
- **Move QR codes instead.** Give someone the site and a QR code; what they have set up decides what it opens.
- **A QR code can carry five things.** A public key, a file or object ID, a sealed secret, data sealed to a shared key, or a decryption key.
- **PKI first.** Seal to the recipient's public key, and no key to decrypt travels at all.
- **It already works.** pki.sgit.ai opens a QR image you drop or paste, and we used it to give our CRM a vault key.
- **It fits.** A sealed password needs about 240 characters; one QR code holds up to 2,953 bytes.
- **It is a brand.** A QR code is an object people can see and move, and SGit Send is where it opens.
A QR code slides across the desk; the link with the key in it is left behind. Made with Nano Banana 3.

## What the # protects, and what it does not

Every SGit Send link I share today has the key after the #. On send.sgit.ai, the decryption key travels after the # in the link, and SG/Send offers a combined link with the key in it, or the link and the key sent separately. The # is there for a good reason: the part after it stays in the browser. The URI standard says "the fragment identifier is separated from the rest of the URI prior to a dereference", and MDN says the fragment is not sent to the server. So the key never reaches us, or Google, or whoever hosts the file.

But that is all it protects against. The link with the key in it is still a whole link, and a link goes everywhere:

- **History.** The browser keeps it, and so does anyone who can open that browser.
- **Chats and email.** The link sits in the log for as long as the chat does, and Slack's own documentation says: "When a link is spotted, Slack crawls it".
- **Screenshots.** Of the address bar, of the chat, of the email.
- **Extensions.** Chrome's documentation says a tab's address "is only present if the extension has the "tabs" permission or has host permissions for the page".
- **The page itself.** Any script running on the page can read the part after the #, as [the threat model for Send](a-threat-model-for-send.md#link) set out.
A key after the # ends up in history, chats, screenshots and extensions; a sealed QR code holds nothing to steal.

In every one of those places, the key is the file. That is the problem I want to remove, not manage.

## The visibility problem

The second problem is that nobody can read these links. An SGit Send link is a long line of random characters, it wraps badly in an email, it breaks when a chat app cuts it, and nothing in it tells the person holding it what it is, who it is for, or whether it is safe to click. It looks messy, and it trains people to click long, opaque links, which is the opposite of what we want them to do.

A QR code is not easier to read, but it is honest about what it is: an object, which you move from one place to another and open in a place you chose. The address of the site is short, known and the same every time, and the QR code carries the rest.

## What a QR code can carry

I want to think of the QR code as the unit we move, and of what is inside it as a choice:

- **A public key.** So someone can seal something to me. A copy of it is harmless; it is meant to be public.
- **A file or object ID.** Where the ciphertext lives. On its own it points at something nobody can read.
- **The secret itself, sealed.** A password, a token or a vault key, sealed to one person's public key. The QR code is the secret, and only that person can open it.
- **Data sealed to a key we already share.** For two people, or two agents, who already have a key in common: the QR code carries the data, and the key never moves again.
- **A decryption key.** What the # carries today. It works, and I want to retire it.
Five things a QR code can carry, and what someone who copies one gets: only a decryption key gives away the file.

Then, depending on what the recipient has set up, the same QR code opens differently: with a vault and a key pair, it opens in their browser; with an agent, it goes into the agent's inbox; with nothing yet, the site asks them to make a key first, and the sender seals to it.

## The site, plus a QR code

So instead of giving someone a link, I give them two things: the website, and the QR code. In five steps:

- **1. I publish my key.** As a QR code, or as my entry on pki.sgit.ai.
- **2. You seal it to me.** The secret, or the file's key and its ID.
- **3. You send me the site and the QR code.** By email, chat, a printout, or in person.
- **4. I drop or paste the QR code on the site.** As an image, or as its text.
- **5. My vault opens it.** In my browser, with my private key, which never leaves it.
Publish a key, seal to it, send the site and the QR code, drop it, open it: no key in the link.

What any channel in between sees is an address anyone may know, and a QR code of ciphertext sealed to my key. That is why it can go by any channel. I wrote the same flow up for secrets in [a secret is a QR code](a-secret-is-a-qr-code.md) and for the service in [Sealed, on send.sgit.ai](sealed-on-send.md); this brief applies it to SGit Send's files as well.

## PKI first, so no key travels

A QR code with a decryption key in it is better than a link only in one way: it is not in the address bar. Copy it, and you have the file. So I would not stop at moving the key from the # into a QR code. The goal is to stop moving keys to decrypt at all.

With PKI, the file is encrypted with a fresh key as it is now, and that key is sealed to the recipient's public key. What travels is the file's ID and the sealed key. The only key that can open it is the recipient's private key, which was made in their browser and stays in their vault, behind a passkey. A copy of the QR code, a screenshot of it, a chat log with it: none of them opens anything.

This also changes what a leak means. With a key in the link, a leaked link is a leaked file, forever. With a sealed QR code, a leak is ciphertext, and the question becomes whether the recipient's key is safe, which is one thing to protect instead of every link ever sent.

## What already works

This is not new for us. pki.sgit.ai already works this way, and I use it:

- **A QR desk.** In the site's own words: "Drop, paste or choose QR images (or a zip of them, or their text)". A key flips into a key exchange; a message for your keys opens.
- **Copy and paste.** Paste a QR image from the clipboard, and it opens. The browser's own QR reader is used where it exists, and the site's reader where it does not; MDN marks that browser reader as limited availability.
- **Messages with a time limit.** A message can carry an expiry inside its signature, so an old QR code shown again reads as expired.
- **Handing over an access key.** A message can carry a grant, "an access key handed over, sealed to the person it is for". That is how we gave a vault key to our CRM: no key pasted into a chat.
- **One QR code per message.** The site caps a QR code at 2,300 characters, under the 2,953 bytes a version 40 code holds at level L.

And the drag and drop and the copy and paste are, honestly, the part that feels good. You see the code, you move it, it opens.

There is one thing pki.sgit.ai still does that I would change: it also offers a link, with the sealed message after the #. That is much safer than a key after the #, because the fragment holds ciphertext for one person's key, but the link has the same visibility problem. On SGit Send, I would make the QR code the default and the link the fallback.

## How much fits

One QR code holds up to 2,953 bytes at version 40 and level L, and 1,273 at level H, which recovers more damage. A small code, version 10, holds 271. The envelope we use today, sgit's hybrid v2, makes a 16-byte password 1,196 characters, as I measured for [Sealed](sealed-on-send.md#size). A compact envelope with a one-off elliptic-curve key per message would be about 243 characters on P-256, and about 199 on X25519.

A sealed password needs about 200 to 240 bytes in a compact envelope; one QR code holds up to 2,953.

So a secret fits in a small code that a phone reads from a screen or a printout. A file does not go in the code at all: the QR code carries its ID and its sealed key, and the file stays as ciphertext in storage, on SG/Send or in the recipient's own Google Drive, as in [storage you sign in with](storage-you-sign-in-with.md). And when something does not fit, the code can be split into parts, as the QRE1 format proposes.

## Brand and usability

I think this is a lot more interesting way of communicating information, and something we can make our own. Everyone shares links. The services I found that move keys in QR codes use them for one step, such as linking a new device to Signal or signing in with a passkey on another device. SGit Send could be the place where the QR code is the thing you share, every time, for a key, a file or a secret.

It also looks like what it is. A QR code is an object you can see on a page, drop on a desk, print, or hand over in person. A sealed one can carry its own small label, who it is from and what it is, outside the ciphertext. That is a better experience than a line of random characters, and it is a visual identity: our QR codes, with a frame and a mark, opened on our site.

## The risks to design around

- **QR phishing.** The NCSC: "QR codes are increasingly being used in phishing emails (a technique sometimes called 'quishing')." Our answer is that our QR codes are opened by dropping them on a site you chose, not by scanning and following a link, and the site shows who sealed it, checked against a fingerprint.
- **A copied QR code.** Anyone can copy one, as with a link. That is why the payload matters: a sealed QR code is ciphertext, a key in a QR code is a key.
- **Dense codes.** Today's envelope makes a dense code that phones read less reliably. The compact envelope is part of this brief, not an option.
- **Phones.** Dragging an image is natural on a laptop and clumsy on a phone, so the site needs a camera scan and a "choose image" button as well.
- **Accessibility.** A QR code is an image. Every one needs its text alongside, to copy, paste or read out, and the site must accept that text as readily as the image.
- **The recipient needs a key.** PKI only works once the person has a key pair. For a first share, the site has to make one in a few seconds, with a passkey, before the sender seals to it.
- **Browser support.** The browser's own QR reader has limited availability, so the site must keep its own reader.

## What I would like built

I would like Send to change in this order:

- **1. QR as the default share.** Every share on SGit Send gives a QR code first, with the site's address, and the link as a fallback.
- **2. Drop and paste on SGit Send.** The same QR desk as pki.sgit.ai, on send.sgit.ai and SG/Send, reading images, text and zips of them.
- **3. Seal to a key.** When the recipient has a public key, published or shared as a QR code, seal the file key to it, and put only the ID and the sealed key in the code.
- **4. The compact envelope.** So a sealed secret stays in a small, scannable code, readable by `sgit pki` and the vault library as well.
- **5. Retire keys in links.** Keep them for people with no key yet, marked as the weaker option, and offer to make a key instead.

All of it is beta, as every service of ours is, and the order is a wish, not a plan with dates.

## What this does not claim

- This is a brief. SGit Send does not share by QR code yet; the parts listed under what already works run today on pki.sgit.ai.
- The compact envelope sizes are estimates from the sizes of their parts, from the Sealed brief; only the hybrid v2 size was measured.
- The QR capacities are the standard's maximums; a printed or photographed code needs margins and good light.
- I did not test every browser's history sync, link preview or extension; the risks are those their documentation describes.
- Sealing to a public key moves the risk to the recipient's private key and device; it does not remove it.

## Where this comes from

- My voice memo of 20 December 2026
- Standards: [RFC 3986, section 3.5](https://www.rfc-editor.org/rfc/rfc3986#section-3.5), and MDN on the [fragment](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment)
- Where a link goes: [Slack link unfurling](https://api.slack.com/reference/messaging/link-unfurling), and [chrome.tabs](https://developer.chrome.com/docs/extensions/reference/api/tabs), Chrome for Developers
- QR codes: [character capacities](https://www.thonky.com/qr-code-tutorial/character-capacities), Thonky; MDN on the [Barcode Detection API](https://developer.mozilla.org/en-US/docs/Web/API/Barcode_Detection_API)
- Risk: [QR codes: what's the real risk?](https://www.ncsc.gov.uk/blog-post/qr-codes-whats-real-risk), NCSC, February 2024
- [pki.sgit.ai](https://pki.sgit.ai/), release v0.2.36: its pages for sending and opening a message, and the code of its QR desk and message format, read on 20 December 2026

Ours:

- [a QR code for copy and paste](a-qr-code-for-copy-and-paste.md), the follow-up: a strip for chats
- [a secret is a QR code](a-secret-is-a-qr-code.md)
- [Sealed, on send.sgit.ai](sealed-on-send.md)
- [secrets.sgit.ai on public keys](secrets-on-public-keys.md)
- [a threat model for Send](a-threat-model-for-send.md)
- [where Send fits](where-send-fits.md)
- [storage you sign in with](storage-you-sign-in-with.md)
- [a key for every person](a-key-for-every-person.md)

## Threads

Vaults & methodStartups & strategySite & engineering[This article as a graph →](graphs.md#move-the-qr-code-not-the-key)

### Builds on

- [A threat model for Send: when there is no server and no data of ours, the thing to protect is the code the browser runs, plus the token, the key in the link, the abuse problem and a few encrypted statistics](a-threat-model-for-send.md) With no server and no data of ours, the risks move to the code the browser runs, the token in the page, the key in the link and abuse.
- [A secret is a QR code and a link to a public key: the workflow the QR experiment opens, who else already does this, and a format to share](a-secret-is-a-qr-code.md) Send a QR code and a link to a public key: the workflow the QR experiment opens, who already does this, and a format to share.
- [Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value](sealed-on-send.md) Secrets sealed to a public key in the browser, from static files and no server, priced by what people choose to pay after using it.
- [Storage you sign in with: which cloud providers let a browser app log in, store an encrypted file in the user's own account and create a share link, with no server of ours, and what each one allows](storage-you-sign-in-with.md) Google Drive, OneDrive and Dropbox let a web page sign in, store and share with no server of ours; Box, GitHub, pCloud and Nextcloud each have a blocker.
- [A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype](a-qr-code-for-copy-and-paste.md) QR codes are built for cameras. For a secret pasted between chats, a wide branded strip with error correction carried 4 KB through JPEG in our tests.
- [secrets.sgit.ai on public keys: no more shared keys, eight ways a secret moves, a vault for the private key, and the commercial service it becomes](secrets-on-public-keys.md) secrets.sgit.ai becomes a service for moving a secret from A to B on public keys only: no shared keys, a vault for the private key, eight scenarios.
- [Where Send fits: file sizes, encryption, storage, expiry and experience across WeTransfer, SwissTransfer, Smash, Wormhole, Proton, Tresorit, Bitwarden, the one-time secret tools and the new agent tools](where-send-fits.md) Free transfers run from 2 GB to 50 GB, the big services hold the keys, and none stores the file in your own account: the gap the new SGit Send takes.
- [A key for every person: how each person's conductor issues them a key for the team's site, seals what is for them, and how a signed message turns the public web into a channel the agents can trust](a-key-for-every-person.md) How each person's conductor issues them a key for the team's site: sealed to you, signed by you, and a lane the agents can trust.

### Continued by

- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [A secret in a picture, the interview: questioned on a voice call about sending keys and secrets as images, the first key swap, why the easy way has to be the safe way, why the crypto does not change, what the envelope is allowed to say, and a sealed supply chain](a-secret-in-a-picture-interview.md) Interviewed on a call about secrets as pictures: signed and sealed on PKI, the first key checked twice, and an envelope that says what it is.
- [The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view](the-image-is-the-invitation.md) ChatGPT took our QR article and designed the envelope: cards whose art carries bytes and whose words say what arrived and how to open it.
- [A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype](a-qr-code-for-copy-and-paste.md) QR codes are built for cameras. For a secret pasted between chats, a wide branded strip with error correction carried 4 KB through JPEG in our tests.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 715 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=715)

**Posting this article on LinkedIn?** The cover is [move-the-qr-code-not-the-key.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/move-the-qr-code-not-the-key.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (120 of 150 characters): Move the QR code, not the key: sharing on Send with QR codes sealed to public keys, instead of keys after the # in links

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/move-the-qr-code-not-the-key.html)*
