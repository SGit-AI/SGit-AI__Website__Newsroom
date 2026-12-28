# Voice call, 21 December 2026, 15:36 to 15:52 UTC (the part on record)

Source: a speech-recognition record of a voice call between me and an AI voice assistant that asked the questions. Not typed, not checked; earlier lines were not in the record. My message after the call: "Yeah, I think that's good." (answering "Shall I write this up now as our first interview article?").

Recognition fixes used in the article: "PKI.ski.ai" = pki.sgit.ai; "send.skip.ai" = send.sgit.ai (said as an example, "it could be"); "SKits"/"SKIs" = sgit; "dash IMM" = -imm; "Dennis'" = Dinis's.

Topics, in order:
1. Should the image carry its own signature? Built on PKI: encrypted to the recipient, signed by the sender; the first image swapped is the recipient's public key.
2. Trust on first use: the first swap is always the PKI problem; that is why a register: pki.sgit.ai publishes keys I certify; trust through connectivity, more ways to verify a key, more trust.
3. Teaching people to trust pretty pictures? People trust whoever communicated with them; the card says in clear text whose key it is; two messages on WhatsApp and then secure; channels cross-check (WhatsApp, email).
4. Make the easy way the safe way. ChatGPT lets people paste secrets; Claude has env vars and secret injection and reacts to a pasted vault key by asking to rotate it. The path: text on PKI, text to image, QR code (worked for a URL), drop the URL hash (cached, thin, relies on the medium), a URL plus an image, make it nice, branded. Idea in the morning, experiments, another agent goes to town. Encryption can be as strong as we want, post-quantum on top.
5. Designed in a day? Nobody should trust it yet; go to market, get used and challenged, in the open; no new crypto, only the packaging; 5K of ciphertext on WhatsApp is a horrible experience.
6. Image decoders as attack surface? Images are decoded by battle-hardened parsers people already use; these are well-formed images; the bytes inside have more meaning than the picture; we are not running code.
7. Encryption is not user friendly; many vault keys that look the same; sgit already leaks non-sensitive info (-imm parts can be cached by anyone); the envelope can contain meaning.
8. Metadata and traffic analysis: by use case; colour code; a password over WhatsApp as an image beats clear text; instructions (use it only here, delete this, change your password after); leaking intent is deliberate; less likely to make a mistake, intent straight away.
9. Supply chain: public keys of the players, a message for each, only a given player opens its section, the sequence of steps, intelligent routing; today everyone sees the data as it flies through.
10. Swapping a supplier: PKI, recreate keys and the image; each supplier could change the image. Not foolproof, but advantages over the status quo.
