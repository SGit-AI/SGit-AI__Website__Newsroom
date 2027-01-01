# A secret in a picture, the interview: questioned on a voice call about sending keys and secrets as images, the first key swap, why the easy way has to be the safe way, why the crypto does not change, what the envelope is allowed to say, and a sealed supply chain, sgit.ai

> Two days ago I asked what a QR code would look like if nobody scanned it. The newsroom built a strip that carries a secret through JPEG, and ChatGPT designed cards that say what they are. Today I was interviewed about it on a voice call, and the questions were hard ones. Should the image carry its own signature? It does: the scheme sits on PKI, encrypted to the recipient and signed by the sender. What about the first key? That swap is always the weak point, which is why there is a register at pki.sgit.ai and several ways to check a key. Is a pretty picture teaching people to trust pictures? People trust whoever handed them something, so make the easy way the safe way. Was this designed in a day? The crypto is not new, only the packaging. And should the envelope say what is inside? Yes, on purpose, because a labelled secret gets handled well. It ends with a supply chain where each player opens only its own part. This is our first interview piece.

*Source: <https://newsroom.sgit.ai/articles/a-secret-in-a-picture-interview.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A secret in a picture, the interview: questioned on a voice call about sending keys and secrets as images, the first key swap, why the easy way has to be the safe way, why the crypto does not change, what the envelope is allowed to say, and a sealed supply chain

# A secret in a picture, the interview: questioned on a voice call about sending keys and secrets as images, the first key swap, why the easy way has to be the safe way, why the crypto does not change, what the envelope is allowed to say, and a sealed supply chain

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-21 · [article v1.2.0, 3 versions](versions/a-secret-in-a-picture-interview.md) · [newsroom v0.14.387](https://newsroom.sgit.ai/admin/versions.html) · interviewsecretskeyspkiimagesqr-codessg-sendmetadatasupply-chainusabilityarticle

***Abstract:** Two days ago I asked what a QR code would look like if nobody scanned it. The newsroom built a strip that carries a secret through JPEG, and ChatGPT designed cards that say what they are. Today I was interviewed about it on a voice call, and the questions were hard ones. Should the image carry its own signature? It does: the scheme sits on PKI, encrypted to the recipient and signed by the sender. What about the first key? That swap is always the weak point, which is why there is a register at pki.sgit.ai and several ways to check a key. Is a pretty picture teaching people to trust pictures? People trust whoever handed them something, so make the easy way the safe way. Was this designed in a day? The crypto is not new, only the packaging. And should the envelope say what is inside? Yes, on purpose, because a labelled secret gets handled well. It ends with a supply chain where each player opens only its own part. This is our first interview piece.*

## In short

- **The first interview.** An AI voice assistant questioned me on a call; this is the record, edited.
- **Signed and sealed.** Each image is encrypted to its recipient and signed by its sender. The picture is packaging on top of PKI.
- **The first key is the weak point.** That is true of every PKI, so the first swap gets checked through a register and more than one channel.
- **The easy way has to be the safe way.** People trust whoever handed them something. Give them a mechanism that is safe by default.
- **No new crypto.** Only the packaging is new, and 5 KB of ciphertext in a WhatsApp message is a horrible experience.
- **The envelope says what it is, on purpose.** A labelled secret gets handled well; an anonymous blob gets mishandled.
- **A sealed supply chain.** One image, a part for each player, and each one opens only its own.
The interview on one page: seven questions about secrets as images, and the short answer to each.

## How this was made

This is the first time the newsroom has published an interview. The questions came from an AI voice assistant on a call on 21 December 2026, after [the image is the invitation](the-image-is-the-invitation.md), and it pushed back on each answer. What follows is from a speech-recognition record of the call, so my answers are edited for reading and the questions are paraphrased. The earlier part of the call is not in the record, so this starts in the middle.

The background is two pieces from the last two days. In [a QR code for copy and paste](a-qr-code-for-copy-and-paste.md) the newsroom built a strip that carries a secret through a chat app. ChatGPT then designed the other half: cards that tell the person who gets them what they are and what to do.

## Should the picture carry a signature?

**The interviewer:** If the channel only proves who dropped the image, not where it came from, then passing on a convincing image launders someone else's payload. Shouldn't the image carry its own signature?

**Me:** It should, and that is where it gets interesting, because we use this on top of PKI. The first image that should be swapped is the public key of the recipient. After that, every image contains not just the encryption but the encryption to the target person, and the signature of who sent it. So we have proper confidentiality and integrity.

A postcard in three layers: the picture, the content encrypted to you, and my signature.

This is the decision I made in October, in [PKI everywhere](pki-everywhere.md): every message, secret and handover starts with a signature. The picture changes nothing about that. It is an envelope.

## And the very first key?

**The interviewer:** The first image is the public key itself, signed by nobody the other side knows. So the whole scheme rests on trust on first use. What stops someone swapping that first image?

**Me:** If somebody swaps the first image, then yes, they are the one who can receive the message. The first swap is always the problem with PKI, and that is why we need a register. My key is already published on [pki.sgit.ai](https://pki.sgit.ai/), with the keys I have signed. So now we are adding more ways to verify.

We wrote about this as trust through connectivity, in [the primitives of trust](the-primitives-of-trust.md) and [a directory of people and their keys](a-directory-of-people-and-keys.md). The more ways I can verify a public key, the more trust I can have in it.

The first swap: my key as an image, checked against the register and a second channel, then a sealed reply.

## Are we teaching people to trust pretty pictures?

**The interviewer:** Someone who has just discovered Claude will not know what PKI is. If the image looks good and just works, aren't you teaching people to trust pictures rather than understand keys?

**Me:** They will not know the difference between a key and binary data. They will trust whoever communicated with them. So I think this is a much more effective way to work. I go to a friend and say: can you drop this image? The image explains, in clear text, what it is: this is my identifier, my way to receive messages. They send me a reply, say on WhatsApp. We swap two messages, and from then on we can exchange information securely.

Two friends swap keys as pictures in three steps, while a second channel checks the first.

You can also tell the channels apart. If the first swap was on WhatsApp and we also talk by email, that gives us extra properties: each channel can check the other.

## The easy way has to be the safe way

**The interviewer:** So: people trust whoever handed them the image, make the safe thing the easy thing, and let different channels cross-check each other.

**Me:** That is a powerful line. Look at the alternatives today. In my experience ChatGPT lets people paste secrets into a chat, because there is no good place for them. Claude already has a way for me to give it secrets, environment variables or injected secrets, and a healthy allergic reaction to pasted ones. If I paste a vault key, the first thing it tells me is that we need to rotate it. That is very healthy.

What I like is that I walked a sequence:

- **1. Text on PKI.** I need to send encrypted data, keys and sensitive data between two entities. Text on top of PKI is sound.
- **2. Text as an image.** A better experience: an image pastes anywhere.
- **3. A QR code.** Friendly, and it worked when I was sharing a URL.
- **4. Drop the hash.** I never liked the key after the # in a link. It gets cached in the browser, I do not control it, and if I post it in WhatsApp or Slack I rely on that app not to keep or forward it. It is a thin layer. I prefer to give someone a URL, which could be an internal company one, and then give them something separately.
- **5. Make the something good.** If you are sending an image anyway, make it nice: branded, readable, friendly.
The road from encrypted text to a friendly card in five steps, with the same encryption underneath.

That went from an idea to our first experiments, then to another agent with "now go to town and make better ones". The person can even pick the picture they want. And the encryption can be as strong as we want; we can put post-quantum encryption on top.

## Designed in a day?

**The interviewer:** An idea in the morning, published in the afternoon, then "come and break it". In cryptography, moving fast and asking people to break it afterwards is how broken schemes reach production. Why should anyone trust something designed in a day?

**Me:** They will not, and they should not yet. This is us going to market, learning how to use it as it gets used and challenged, and doing it all in the open. We do not have a lot of usage. And we are not introducing new crypto. We are doing what we were doing before. The only difference is an image, now a good-looking one, instead of a large block of raw encrypted text that is hard to paste and does not work well in a UI. Imagine me pasting 5 KB of ciphertext into a WhatsApp message. It is a horrible experience.

5 KB of ciphertext in a chat, next to the same secret as a card. The crypto is the same.

## Isn't a decoder an attack surface?

**The interviewer:** The packaging has its own risk. Image decoders are a classic attack surface, with malformed files and parser bugs, and now there is a custom decoder reading whatever people drop into it.

**Me:** The image is decoded by the same parsers that decode every image people paste into ChatGPT or Claude all day, and those are battle-hardened by now. If there is a vulnerability there, it gets exploited anyway. We are not running code, and these are well-formed images. The difference is that the bytes in the image's data have more meaning than the picture they draw.

The new code is the part that reads meaning from pixels that have already been decoded. That part is small, and it has to be reviewed.

Two decoders: the image parser the world uses every day, and our small new one that needs a review.

## Can the envelope say what is inside?

**Me:** Today sharing secrets and managing encrypted data is not user friendly, which is why it does not happen. I have that problem myself. I have lots of vault keys. They are hard to manage, they all look the same, some protect confidential data and some do not, and there is no way to tell them apart from the outside.

I started exploring this with sgit. The content is encrypted, but we can leak information that is not sensitive. In [how a vault works](how-a-vault-works.md), every object that never changes is named with -imm, for immutable, so anyone can cache it, locally too, because it is encrypted anyway. I like that the packaging of encryption can carry meaning.

**The interviewer:** That is what traffic analysis feeds on. If the envelope says "a vault key from you", or its colour says "the sensitive kind", an observer learns who is talking and what matters without breaking anything. How do you decide what the envelope may say?

**Me:** By use case. A lot of this is about the usability of the data. Say we colour code them: this one holds an actual secret. One use of Send is to encrypt a password I give someone over WhatsApp. That is a much better way to do it than a password in clear text, and it is much more usable. The card can carry extra information: use it only here, delete this, change your password after. Yes, you leak what it is. But I can tell you, if I could see what was in the QR codes I paste, I would be much less likely to make a mistake, and the image gives the intent straight away.

Identical envelopes get mixed up; labelled ones get handled well, and the secret stays sealed.What the envelope may say, and what it never says; decided per use case, trading usability for what leaks.

## A sealed supply chain

**Me:** One more thing: this works well in a supply chain. One of the powerful uses of sgit and encrypted data is that a supply chain can carry not just the public keys of each player but the message for each one, so each player can only see their part, and only a given player can open a given section. Now picture it: we can draw the chain, define what happens at each step, and include the data for every step. That allows much more intelligent routing and more secure workflows, compared with today, where everyone often has access to the data as it flies through the whole chain.

One box travels from grower to shop; each player has a key to only their own drawer.One image for the chain: every key, the steps and a sealed part per player; each opens only its own part.

**The interviewer:** That is a leap from one secret to a whole sealed workflow. What happens to capacity and change, when a supplier is swapped halfway through and the image is already out in the world?

**Me:** Everything here is PKI. If you swap a supplier, by design you recreate the keys, and you can recreate the image. Each supplier could even change the image as it passes. I am not saying this is foolproof. I am saying it has a lot of advantages over the status quo.

## What I take from it

- **The picture is an envelope.** Signed and encrypted underneath, as everything is now.
- **The first key is checked twice.** A register and a second channel, never the image alone.
- **Safe by default.** People will trust the person who sent the image, so the image has to be safe to trust.
- **Meaning on the outside is a choice.** Say what it is and what to do; never say the secret.
- **Challenge it.** It is beta, it is in the open, and it needs a review before anyone sends a real secret this way.

The same call went on to the newsroom itself, in [a newsroom to think in, the second interview](a-newsroom-to-think-in-interview.md).

## Limits

- **A record, not a transcript.** The call was transcribed by speech recognition and not checked; my answers are edited and the questions paraphrased.
- **Part of the call.** The earlier part was not in the record.
- **Ideas, not products.** The colour coding and the supply chain are ideas from the call; neither is built.
- **Beta and unreviewed.** The strip and the cards are prototypes. Nothing here should carry a real key or password yet.

## Sources

- My voice call of 21 December 2026, questioned by an AI voice assistant; notes in admin/notes/2026-12-21__interview-images.
- [The image is the invitation](the-image-is-the-invitation.md): ChatGPT's cards, walked through.
- [A QR code for copy and paste](a-qr-code-for-copy-and-paste.md): the newsroom's strip and its tests.
- [Move the QR code, not the key](move-the-qr-code-not-the-key.md): why a key after the # worries me.
- [PKI everywhere](pki-everywhere.md): every message, secret and handover starts with a signature.
- [The primitives of trust](the-primitives-of-trust.md) and [a directory of people and their keys](a-directory-of-people-and-keys.md): trust through connectivity, and pki.sgit.ai.
- [How a vault works](how-a-vault-works.md): immutable objects named -imm that anyone can cache.
- [pki.sgit.ai](https://pki.sgit.ai/): the register where my key and the keys I certify are published.
- The illustrations were made with an image model, Nano Banana 3, from the text of this interview, on 22 December 2026; the people in them are invented.

## Threads

Vaults & method[This article as a graph →](graphs.md#a-secret-in-a-picture-interview)

### Builds on

- [The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view](the-image-is-the-invitation.md) ChatGPT took our QR article and designed the envelope: cards whose art carries bytes and whose words say what arrived and how to open it.
- [A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype](a-qr-code-for-copy-and-paste.md) QR codes are built for cameras. For a secret pasted between chats, a wide branded strip with error correction carried 4 KB through JPEG in our tests.
- [PKI everywhere: from now on every message, secret and handover starts with a signature, and how an agent gets its first key](pki-everywhere.md) From now on every message, secret and handover is signed. The hard part is an agent's first key: two patterns, one built and one proposed.
- [The primitives of trust: why a web of trust between people works now when my earlier attempts at a key store did not, a site per person, keys made in browsers and in agent sessions, signing and following links done by an engine the user never sees, links that only count from the other side, kinds and provenance that can be confirmed, schemas each owner defines, and why it is easy to game one node and hard to game them all](the-primitives-of-trust.md) Why a web of trust between people works now: commodity primitives, an agent engine users never see, and links that count only both ways.
- [A directory of people and their keys: pki.sgit.ai for the people I work with, verified by me first, then by each other, and a link that only counts when it goes both ways](a-directory-of-people-and-keys.md) pki.sgit.ai for the people I work with: a passkey and a key, evidence, me as the anchor, and links that only count when they go both ways.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.
- [A newsroom to think in, the second interview: questioned on a voice call about whether this newsroom pushes back, who it is for, whether publishing ideas invites copying, why agent policies are not used yet, and whether every team should work this way](a-newsroom-to-think-in-interview.md) Questioned about this newsroom: does it push back, who is it for, is copying a risk, and should every team think this way?
- [Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know](move-the-qr-code-not-the-key.md) Take the key out of the # in SGit Send's links: give people the site and a QR code, sealed to their public key, as pki.sgit.ai already does.

### Continued by

- [A newsroom to think in, the second interview: questioned on a voice call about whether this newsroom pushes back, who it is for, whether publishing ideas invites copying, why agent policies are not used yet, and whether every team should work this way](a-newsroom-to-think-in-interview.md) Questioned about this newsroom: does it push back, who is it for, is copying a risk, and should every team think this way?
- [The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view](the-image-is-the-invitation.md) ChatGPT took our QR article and designed the envelope: cards whose art carries bytes and whose words say what arrived and how to open it.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 730 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=730)

**Posting this article on LinkedIn?** The cover is [a-secret-in-a-picture-interview.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-secret-in-a-picture-interview.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (126 of 150 characters): A secret in a picture, the interview: the first key swap, why the easy way must be the safe way, and what the envelope may say

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-secret-in-a-picture-interview.html)*
