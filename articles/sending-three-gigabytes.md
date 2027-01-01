# Sending three gigabytes: how a video I could not send from Black Hat became a large file lab in the SGit Vaults iOS app, twelve proofs of concept in under sixteen hours, and a 634 MB copy made on the phone, encrypted there and opened by an agent, sgit.ai

> At Black Hat Europe I recorded a 30-minute video with another speaker, about 3 GB, and could not send it from my phone to the agent waiting for it. Chrome lost the page when the phone locked, Safari's conversion hung, and the upload crashed. On 8 December I asked the agent that leads our SGit iOS cell to research how a native app could do it, and to build it. By 09:16 UTC the next day the app had a large file lab with twelve proofs of concept: bring a file in, encrypt and send it in parts, keep going when the phone locks, resume, make it smaller, transcribe, receive. The 3.78 GB original did not get through in one go: iOS ended the upload after 251 of its 387 parts. So I made a 480p copy on the phone, 634 MB in 1 min 15 s, and sent it in 64 encrypted parts over 5G in 8 min 8 s. An agent downloaded it, decrypted it and found the same SHA-256. It is a beta lab on a dev server, and the one-hour limit on part URLs still stops the longest uploads.

*Source: <https://newsroom.sgit.ai/articles/sending-three-gigabytes.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Sending three gigabytes: how a video I could not send from Black Hat became a large file lab in the SGit Vaults iOS app, twelve proofs of concept in under sixteen hours, and a 634 MB copy made on the phone, encrypted there and opened by an agent

# Sending three gigabytes: how a video I could not send from Black Hat became a large file lab in the SGit Vaults iOS app, twelve proofs of concept in under sixteen hours, and a 634 MB copy made on the phone, encrypted there and opened by an agent

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-09 · [article v1.0.0](versions/sending-three-gigabytes.md) · [newsroom v0.14.272](https://newsroom.sgit.ai/admin/versions.html) · sgitsg-sendioslarge-filesencryptionagentssovereign-websitearticle

***Abstract:** At Black Hat Europe I recorded a 30-minute video with another speaker, about 3 GB, and could not send it from my phone to the agent waiting for it. Chrome lost the page when the phone locked, Safari's conversion hung, and the upload crashed. On 8 December I asked the agent that leads our SGit iOS cell to research how a native app could do it, and to build it. By 09:16 UTC the next day the app had a large file lab with twelve proofs of concept: bring a file in, encrypt and send it in parts, keep going when the phone locks, resume, make it smaller, transcribe, receive. The 3.78 GB original did not get through in one go: iOS ended the upload after 251 of its 387 parts. So I made a 480p copy on the phone, 634 MB in 1 min 15 s, and sent it in 64 encrypted parts over 5G in 8 min 8 s. An agent downloaded it, decrypted it and found the same SHA-256. It is a beta lab on a dev server, and the one-hour limit on part URLs still stops the longest uploads.*

Twelve POCs over two days, passed, partial or built; below, the 3 GB video made smaller, encrypted, sent and opened.

## In short

- **A real problem.** At Black Hat Europe I recorded a video of about 3 GB and could not send it from my iPhone. Chrome, Safari and the upload page each failed in a different way.
- **Twelve proofs of concept.** Between 17:53 UTC on 8 December and 09:16 UTC on 9 December, the agent leading our SGit iOS cell built a large file lab into the SGit Vaults app, one screen per POC.
- **The 3 GB walkthrough.** The 3.78 GB original reached 251 of 387 parts before iOS ended the upload. A 480p copy, 634 MB, made on the phone, went in 64 encrypted parts in 8 min 8 s, and an agent opened it with the same hash.
- **Encrypted on the phone.** Every byte that reaches the server is ciphertext. The key stays in the link, after the `#`.
- **Still a lab.** Beta, on the dev server, with my phone as the only test device and an hour as the longest an upload can take.

## The problem, the lab, and the 3 GB video

At Black Hat Europe I recorded a video of myself with another speaker. It was about 3 GB, and an agent was waiting for it. I could not send it. In Chrome on iOS, my phone locked and Chrome came back to an empty page: the upload was gone. In Safari, iOS's conversion step for 3 GB kept hanging, and when it came through, the page crashed on the upload screen.

We have tried this before, in the browser, for a long time ([from sending a file to sgit](from-send-to-sgit.md)). What is different now is that we have a native iOS app, built and shipped by agents ([shipping an iOS app with agents](shipping-an-ios-app-with-agents.md)). As the agent recorded my words in its brief: "The difference between now and last time we tried to do this is that last time we didn't have a native iOS application, and now we do, and I think that's what's going to make the whole difference."

So on 8 December, at about 17:30 UTC, I gave the agent that leads the SGit iOS cell a brief: research how a native app can upload very large files, map the options by maturity, write a strategy and code it. Two rules came within twenty minutes. Encryption is mandatory: nothing that reaches a server is ever unencrypted. And the upload must never be lost: "It's okay if the user is limited by their own bandwidth. What's not okay is for the thing to fail and have to start again."

Before writing any Swift, the agent proved the server side from its container on the dev server: a 25 MiB transfer in three parts, downloaded back and decrypted identical, and then 50 MiB, 500 MiB and 1 GiB through a Python pipeline (the 1 GiB upload took 30 s). Then it built the lab, one screen per POC, in this order:

1. **POC 1, bring a file in** (17:53 UTC). Photos hands over the original, not a converted copy. A 20.3 MB video gave the same SHA-256 on every copy.
2. **POC 2, encrypt and send in parts** (17:53). The file is sealed with AES-GCM a piece at a time and each 10 MiB part goes to its own upload URL as soon as it is ready. First success on my phone at 19:55: 20.3 MB in 12.3 s.
3. **POC 8, talk to an agent** (18:10). The run log and the file's link, sealed to an agent's key. The agent opened my 20.3 MB file and found the same hash the phone had computed.
4. **POC 9, test the network** (19:47), with every request split into DNS, TCP, TLS, send, wait and receive.
5. **POC 4, resume; POC 5, see it, cut it, make it smaller; POC 7, the network rule** (20:38). A pause keeps the parts on the server. POC 5 can make a video 1080p, 720p, 540p, 480p or sound only.
6. **POC 3, keep going when the phone locks; POC 6, a transcript on the phone** (21:09). POC 3 asks iOS for a continued-processing task, with progress on the Lock Screen.
7. **POC 10, receive; POC 11, the files on this phone; POC 12, sent and received with QR codes** (09:16 on 9 December), with a dashboard that colours each part by its attempts.

That is twelve, not the eight I remembered.

On the evening of 8 December I tried the 3.78 GB original. It started sending 387 parts of 10 MiB; I stopped it after 67 to save mobile data. On the morning of 9 December, with POC 3 in the build, I tried again. On Wi-Fi it sent 251 parts, 2.45 GB, in 21 min 56 s. Then the Wi-Fi gave way to a weak 5G signal, the parts slowed and needed retries, and at about 08:15 UTC iOS ended the task. The 251 parts stayed on the server, but they cannot be finished after the hour their upload URLs last.

So I did what I had said in the brief: "3 gigabytes, for me, this has too much quality." In POC 5 I made the whole 30:56 recording 480p. The first two attempts failed with "Operation Interrupted", probably because the app left the front. The third made 634 MB, 16.4% of the original, in 1 min 15 s. POC 2 sent it in 64 parts in 8 min 8 s, 10.9 Mbit/s on average, with the encryption taking 2.80 s of that. At 09:00 UTC the agent downloaded it in 45.5 s: 664,848,604 bytes, the AES-GCM tag valid, a matching SHA-256, and a 640×360 H.264 video with sound.

## How it works

- **On the phone, first.** The file is copied into the app without conversion and hashed. If it is a video, it can be cut, split or made smaller with Apple's own export presets, before anything is sent.
- **In parts, as it is read.** The app makes a new 256-bit key, then reads the file and seals it with AES-GCM in a stream, so encryption runs a part or two ahead of the uploads and memory stays bounded. Parts go up in parallel.
- **To an SG/Send transfer.** Each part is a plain upload to a pre-signed storage URL. The server only ever holds ciphertext. The link the app makes carries the key after the `#`, which a browser never sends to the server ([how a vault works](how-a-vault-works.md)).
- **Never lost, as far as it can.** A part with no byte moving for 45 s is tried again; a part that fails six times waits, encrypted on the phone, and is tried in rounds.
- **Put back together.** Storage joins the parts; the receiver downloads ranges in parallel, decrypts and checks.

## Why it could be a product of its own

This was my problem, and it is solved for a 634 MB file. I think it is also a product in its own right, separate from vaults: send a very large file from a phone, encrypted on the phone, with every step visible, and never start again. The first user is not a person but the agent that was waiting for my video. Files are a way to talk to agents, so they should be as small as the agent needs, which is why making the file smaller comes before sending it.

It is a beta, on SG/Send's dev server, with no price and no name yet. It sits next to our work on sharing secrets with public keys ([sealed, on send.sgit.ai](sealed-on-send.md)).

## What does not work yet

- **Uploads longer than an hour.** Every part URL expires after 3,600 s and there is no way to sign it again. It is the first of six requests the agent wrote to the SG/Send team.
- **The original never finished.** 251 of 387 parts, then iOS ended the task. Why it ended twice is open: only the last run's log was kept.
- **Making it smaller can be interrupted.** The export is not yet under a continued-processing task.
- **Resume needs the phone's journal.** The server cannot list the parts it holds.
- **Six POCs have no result on the phone yet:** 6, 7, 9, 10, 11 and 12. Resume has not been recorded completing.
- **Vaults come later.** I asked for transfers first.
- **The clean-up is small so far.** Build C tidied the screens with a dashboard and a waiting state for parts. Dismissing the keyboard on scroll is still queued.

## What this does not claim

- **Sizes are as the app reports them**, in binary units: "3.78 GB" is the app's figure for the original. My memo said "about 600 MB"; the record says 634 MB.
- **Quotes from the brief** are the agent's record of my words, "close to his words", not a transcript.
- **One phone, one network, one video.** These are lab results, not a benchmark.

## Where this comes from

- The SGit Vaults app's code, in [voicedebrief/VoiceDebrief__App__iOS](https://github.com/voicedebrief/VoiceDebrief__App__iOS): lab commits cc04ade, 25b10d5, 4643a72, bf95be7, 626a78e and 922855c (`Apps/SGit/Sources/Lab/`), read 9 December 2026.
- The cell's notes on branch `work/sgit-ios-cell`: `cell/large-files/README.md`, `03-brief.md`, `sgsend-requests.md` and `cell/now.md`, read 9 December 2026.
- The agent's home, [Site__Agent__Dev-iOS](https://github.com/SovereignWebsite/Site__Agent__Dev-iOS), and the cell repository [AgileCell__App__SGit-iOS](https://github.com/SovereignWebsite/AgileCell__App__SGit-iOS).
- My memo of 8 December. The diagram is mine.

## Threads

Vaults & methodSite & engineering[This article as a graph →](graphs.md#sending-three-gigabytes)

### Builds on

- [From sending a file to sgit: eight months of SG/Send, told by its own briefs and commits, and how a file-sharing service became encrypted version control and vaults](from-send-to-sgit.md) Eight months of SG/Send, checked against its own briefs and commits: how file sharing became sgit and vaults, the pace, and what the market said.
- [Shipping an iOS app with agents: how our agents build, test and send native apps to TestFlight from a Linux container, with CI on a Mac as the compiler, signing done once through the App Store Connect API, every green push in testers' hands, and what the three doors to users took for us, internal testers in about an hour, external testers in half a day to a day, and the App Store still waiting after eight days](shipping-an-ios-app-with-agents.md) How our agents ship iOS apps from Linux containers via CI on a Mac, and what TestFlight and App Store review actually took.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.
- [Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value](sealed-on-send.md) Secrets sealed to a public key in the browser, from static files and no server, priced by what people choose to pay after using it.

### Continued by

- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.
- [Post-quantum in practice: what a quantum computer would break in an SG vault, why stacking algorithms is already how the web does it, and who will actually be able to run the attack](post-quantum-in-practice.md) A quantum computer would not break an SG vault's AES-256 files; it would break the RSA sealing and signatures. What replaces RSA, and who could run it.
- [Building tools is the rule, not the exception: why professionals need engineering teams and access to development all the time, why technology is a continuous flow of small problems solved and never a one-off, and how a set of interviews recorded at Black Hat became a pipeline of small tools](building-tools-is-the-rule.md) Technology is a flow of small problems solved, never a one-off. Publishing my Black Hat interviews needed a chain of small tools, and the bar keeps rising.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 600 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=600)

**Posting this article on LinkedIn?** The cover is [sending-three-gigabytes.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/sending-three-gigabytes.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (137 of 150 characters): Sending three gigabytes: a video I could not send from Black Hat, twelve POCs in our iOS app, and a 634 MB encrypted copy an agent opened

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/sending-three-gigabytes.html)*
