# Post-quantum in practice: what a quantum computer would break in an SG vault, why stacking algorithms is already how the web does it, and who will actually be able to run the attack, sgit.ai

> Everyone is talking about post-quantum cryptography, so I asked for a research briefing on the threat and on how practical it is. I had four questions. Why not just add entropy, use much bigger keys, or stack two or three algorithms on top of each other, given that encrypting a 3 GB file on SG/Send takes seconds and the real cost is bandwidth? Is my understanding right that today's SG vaults would not be easy to break, even with a quantum computer? Who will be able to run such an attack? And does it matter, given that anyone who could run it already has other ways in? The answers are reassuring, with one clear exception. The vault files are protected by AES-256, a symmetric cipher, and a quantum computer only halves its strength, to a level nobody expects to reach. The part a quantum computer would break is the public-key layer: the RSA-4096 keys that seal secrets for a recipient, and the signatures. Data sealed with those keys today could be recorded and opened later. Stacking algorithms is exactly what the web now does for key exchange, pairing a classical algorithm with a post-quantum one, on 73% of human HTTPS connections. Much bigger RSA keys do not help; the experiment needed a terabyte key. The machines to run the attack do not exist yet. The estimates have fallen twentyfold since 2019, the experts give 28 to 49% odds within ten years, and the first ones will belong to a few governments and companies who already have other ways in.

*Source: <https://newsroom.sgit.ai/articles/post-quantum-in-practice.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Post-quantum in practice: what a quantum computer would break in an SG vault, why stacking algorithms is already how the web does it, and who will actually be able to run the attack

# Post-quantum in practice: what a quantum computer would break in an SG vault, why stacking algorithms is already how the web does it, and who will actually be able to run the attack

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-19 · [article v1.2.0, 3 versions](versions/post-quantum-in-practice.md) · [newsroom v0.14.368](https://newsroom.sgit.ai/admin/versions.html) · post-quantumcryptographyquantum-computingsgitvaultsaesrsaml-kemhybridthreat-modelcrypto-agilitybriefingarticle

***Abstract:** Everyone is talking about post-quantum cryptography, so I asked for a research briefing on the threat and on how practical it is. I had four questions. Why not just add entropy, use much bigger keys, or stack two or three algorithms on top of each other, given that encrypting a 3 GB file on SG/Send takes seconds and the real cost is bandwidth? Is my understanding right that today's SG vaults would not be easy to break, even with a quantum computer? Who will be able to run such an attack? And does it matter, given that anyone who could run it already has other ways in? The answers are reassuring, with one clear exception. The vault files are protected by AES-256, a symmetric cipher, and a quantum computer only halves its strength, to a level nobody expects to reach. The part a quantum computer would break is the public-key layer: the RSA-4096 keys that seal secrets for a recipient, and the signatures. Data sealed with those keys today could be recorded and opened later. Stacking algorithms is exactly what the web now does for key exchange, pairing a classical algorithm with a post-quantum one, on 73% of human HTTPS connections. Much bigger RSA keys do not help; the experiment needed a terabyte key. The machines to run the attack do not exist yet. The estimates have fallen twentyfold since 2019, the experts give 28 to 49% odds within ten years, and the first ones will belong to a few governments and companies who already have other ways in.*

## In short

- **Updated on 21 December.** This article missed the NSA advisory of 2 December, which asks for an immediate move and puts the elliptic curves behind our signatures on the list to inventory. See [Opus and Sonnet 5.6, debriefed](opus-and-sonnet-5-6-debriefed.md#keys).
- **The vault files are safe.** They are encrypted with AES-256-GCM. A quantum computer only halves that strength, leaving 128 bits of work, done one step after another.
- **The generated vault key is strong.** Its 24 characters carry about 124 bits. A passphrase you chose yourself is the weak point, and that was true before quantum computers.
- **The public-key layer is what would break.** RSA-4096 sealing and the ECDSA and Ed25519 signatures fall to Shor's algorithm, once a large enough machine exists.
- **Harvest now, decrypt later is the real risk.** Anything sealed with RSA today can be stored and opened in ten or fifteen years.
- **RSA has replacements.** ML-KEM to seal keys, ML-DSA to sign, SLH-DSA as a hash-based backup, all NIST standards since 2024.
- **Stacking algorithms is already standard.** Hybrid key exchange pairs X25519 with ML-KEM, and an attacker must break both. It protects 73% of human HTTPS connections.
- **Bigger RSA keys do not help.** Post-quantum RSA was demonstrated with a terabyte public key.
- **The cost is bandwidth, not CPU.** Encrypting 3 GiB took about 2 seconds here; uploading it at 100 Mbit/s takes over 4 minutes.
- **The machines do not exist yet.** The estimates have fallen to under 100,000 physical qubits; today's chips have about a hundred.
- **The first owners will already have other ways in.** For everyone else, the five-dollar wrench stays cheaper.
A quantum machine hums in a fortified lab while a burglar picks the office lock. Made with Nano Banana 3.

## The questions

Post-quantum cryptography is everywhere this year, so I asked for a research briefing on the threat and on how practical it is. These were my questions, close to how I asked them.

- **Why not just make it harder?** More entropy, more complex algorithms, much bigger keys, multiple keys, or two or three algorithms one on top of the other.
- **What does it cost?** When I send 3 GB on SG/Send, as in [sending three gigabytes](sending-three-gigabytes.md), the time spent encrypting and decrypting is small. Bandwidth is the cost.
- **Are our vaults at risk?** My understanding is that even today's SG vaults would not be easy to break, even after quantum computers arrive.
- **Who will be able to run it?** Just because a lab can do something does not mean everybody can, or that the people attacking you will.
- **Does it matter?** Whoever can run this already has other capabilities.

This builds on [Nobody needs to break the maths](nobody-needs-to-break-the-maths.md), which argued that cryptography is one small layer of security and attackers go around it.

## Two algorithms, two different threats

Quantum computers threaten cryptography in two different ways.

**Shor's algorithm breaks public-key cryptography.** RSA and elliptic curves rest on factoring and discrete logarithms. A large enough quantum computer solves both efficiently. NIST's 2016 report says this would render "all public key cryptosystems based on such assumptions impotent", and marks RSA, ECDSA and ECDH as no longer secure.

**Grover's algorithm only weakens symmetric cryptography.** It speeds up a brute-force search quadratically, which in effect halves the key length. NIST's answer is short: "doubling the key size will be sufficient to preserve security." It goes further in its FAQ. Grover's steps have to run one after another, and "it is quite likely that Grover's algorithm will provide little or no advantage in attacking AES, and AES 128 will remain secure for decades to come."

The UK's NCSC agrees: symmetric algorithms such as AES, with keys of 128 bits or more, "can continue to be used." Cloudflare puts it in one line: "symmetric ciphers, such as AES-GCM, are already post-quantum secure."

So the question for any system is which parts use public keys.

## What would break in an SG vault

I read the cryptography in the sgit-ai 0.27.0 source to answer this.

The vault's files and generated key hold up; RSA sealing and the signatures are what Shor's algorithm would break.

- **The files.** Each file is encrypted with AES-256-GCM, using its own key derived with HKDF-SHA256. Grover leaves 128 bits of work. That is safe.
- **The vault key.** sgit derives the AES key from the passphrase with PBKDF2-SHA256, at 600,000 iterations. A generated passphrase is 24 characters from 36 symbols, which is about 124 bits. A Grover search would need around 2^62 steps, each one a full 600,000-round PBKDF2 run inside the quantum computer, one after another. A December 2026 study found that a Grover attack on passwords only beats a single ordinary GPU at a search space of about 59.5 bits, and that its theoretical gain "does not necessarily translate into a practical advantage for password cracking". So you are right: that is not an easy target.
- **A passphrase you chose.** This is the weak point, and it has nothing to do with quantum. Germany's BSI notes that "a security level of 120 bits is usually unreachable due to the lack of entropy in human-generated passwords". A weak passphrase falls to an ordinary computer first.
- **Sealing for a recipient.** sgit's PKI encrypts for a recipient with RSA-4096 and OAEP, which wraps an AES-256-GCM key. Shor breaks the RSA part. Whoever records a sealed message today could unwrap the AES key once a large quantum computer exists.
- **Signatures.** Signing keys are ECDSA P-256, and Ed25519 for SSH-style signing. Shor would let an attacker forge them. Forgery only matters once the machine exists, so signatures can be replaced later than encryption; anything that must be trusted for decades is the exception.
- **The connection.** The data is encrypted before it leaves the device, so a broken TLS connection reveals ciphertext. It could also reveal the access token and which vaults were touched.

The short answer to my question: the vault data is not the problem. The public-key wrapping around it is.

## Harvest now, decrypt later

The urgent risk is not tomorrow's machine; it is today's recording. NIST's 2026 transition report names "the "harvest now, decrypt later" threat in which adversaries collect encrypted data now with the goal of decrypting it once quantum technology matures."

Apple's description of the threat matches: quantum computers with this capability do not exist yet, but "extremely well-resourced attackers can already prepare for their possible arrival by taking advantage of the steep decrease in modern data storage costs."

The test comes from Michele Mosca, quoted in the same NIST report: add how long the data must stay secret to how long a migration takes. If the total is longer than the time until a quantum computer exists, you are already late.

For an SG vault, that means a sealed message is the thing to protect. Files encrypted only with the vault key are not exposed in the same way.

Robotic arms stack sealed boxes in a vast archive while the calendar's pages fly off. Made with Nano Banana 3.

## Can we stack algorithms? We already do

This was my first question, and the answer is yes: the industry has done it for public keys.

Hybrid key exchange needs both algorithms broken; a cipher cascade is a hedge, not double strength.

**Hybrid key exchange is the stack.** Browsers and servers now pair X25519 with ML-KEM-768 in one handshake. Cloudflare's 2026 review says it "pairs a proven classical algorithm with a new post-quantum one, so the connection stays secure as long as either holds." It reports that "73% of human HTTPS connections are protected by post-quantum encryption." Signal's PQXDH means "any attacker must break both X25519 and CRYSTALS-Kyber". Apple's PQ3 for iMessage says defeating it "requires defeating both the existing, classical ECC cryptography and the new post-quantum primitives."

**There are reasons to keep the old algorithm in the stack.** SIKE, a post-quantum candidate, was broken in 2022 on an ordinary computer "in about ten minutes on a single core". New algorithms need time to earn trust, so the old one stays as the safety net.

**The standards bodies are cautious about the cost.** NIST says hybrids "add complexity to implementations and architectures, which can increase security risks and costs". NCSC adds that once a quantum computer exists, "a PQ/T hybrid scheme will provide no more security than a single post-quantum algorithm but with significantly more complexity and overhead." BSI, on the other hand, currently recommends the hybrid approach.

A parcel held by an old brass padlock and a new lattice lock; to get in, open both. Made with Nano Banana 3.

**Stacking symmetric ciphers is different.** Encrypting with AES-256 and then ChaCha20 does not double the key length. A meet-in-the-middle attack defeats double encryption with about 2^k work and 2^k storage, which is why Triple DES used three keys. The Handbook of Applied Cryptography gives the honest floor: a cascade of independently keyed ciphers is no easier to break than its first cipher. Since AES-256 is not the weak point against quantum, a cascade is a hedge against an unknown flaw in one cipher. It costs CPU and code, not bandwidth.

**Much bigger RSA keys do not help.** Bernstein and colleagues showed it could be done: post-quantum RSA with a terabyte public key. Generating it took about four days. One encryption with a 256 GB key took a little over 100 hours. Their own framing is that it "relies heavily on the faint possibility of dramatic improvements in attacks". The fix for RSA is to replace it, not enlarge it.

**Multiple keys help in a different way.** Splitting a secret so that two keys or two people are needed limits theft and mistakes. It does not stop Shor, which breaks each RSA key separately.

## What replaces RSA

RSA is not broken today. No quantum computer can run Shor's algorithm at this size, and RSA-4096 still resists every classical attack. It is on a timetable: NIST deprecates it after 2030 and disallows it after 2035. These are the replacements to use or watch.

NIST's replacements: ML-KEM to seal keys, ML-DSA to sign, SLH-DSA as the hash-based backup.

- **ML-KEM, FIPS 203, to seal keys.** It replaces RSA encryption and elliptic-curve key exchange. It is based on lattices, and its three sizes aim to match AES-128, AES-192 and AES-256. It is the one deployed in browsers today, alongside X25519. For sgit, ML-KEM-768 or ML-KEM-1024 would wrap the AES key.
- **ML-DSA, FIPS 204, to sign.** NIST calls it the primary standard for digital signatures. It replaces RSA, ECDSA and Ed25519 signatures. The cost is size: Cloudflare estimates that using ML-DSA-44 for every signature in a TLS handshake adds 15 kB.
- **SLH-DSA, FIPS 205, the hash-based backup.** It rests only on hash functions, which makes it the conservative choice, with larger signatures and slower signing. NIST describes it as "a backup method in case ML-DSA proves vulnerable."
- **FN-DSA, based on Falcon, coming next.** Its signature and public key together are about 1,563 bytes, but Cloudflare warns that signing safely is hard, because it needs constant-time floating-point arithmetic.
- **HQC, a backup for ML-KEM.** It uses different mathematics, codes rather than lattices, so a flaw in lattices would not break both. NIST expects the final standard in 2027.
- **LMS and XMSS, stateful hash-based signatures.** The signer must never use a one-time key twice, so NIST says they are "not intended for general use but may be useful for applications like software and firmware signing."

For sgit, the natural pairing is ML-KEM next to RSA-OAEP for sealing, and ML-DSA next to ECDSA or Ed25519 for signing, each as a hybrid at first. SLH-DSA is worth considering for long-lived roots of trust, such as the keys that sign agent keys at pki.sgit.ai.

## The cost is bandwidth, not CPU

You are right about the cost. I measured it in this newsroom's container on 19 December.

Encrypting 3 GiB took seconds on one core; uploading it at 100 Mbit/s takes over four minutes.

- **AES-256-GCM** encrypted 3 GiB in about 2.2 seconds on one core, using Python's cryptography library.
- **ChaCha20-Poly1305** took about 3.1 seconds. Both, one after the other, about 5.3 seconds.
- **PBKDF2 at 600,000 rounds** took 0.4 seconds, once per vault key.
- **Uploading 3 GiB** at 100 Mbit/s takes about 258 seconds; at 1 Gbit/s, about 26.

Layered symmetric encryption barely changes the file size: AES-GCM adds 28 bytes per object. The post-quantum overhead is in the keys. ML-KEM-768 sends 1,184 bytes one way and 1,088 the other, against 64 bytes in total for X25519. That matters for millions of short handshakes, not for one 3 GB file. A sealed message to one recipient would grow by about a kilobyte.

So for SG/Send, the extra cost of post-quantum sealing is close to nothing.

## Who will be able to run it

The resource estimates are falling fast. The hardware is far behind.

Estimates for RSA-2048 fell from 20 million qubits to under 100,000; a 2024 chip had 105.

- **2019.** Gidney and Ekerå: RSA-2048 "in 8 hours using 20 million noisy qubits".
- **2025.** Gidney: "less than a week by a quantum computer with less than a million noisy qubits."
- **February 2026.** The Pinnacle architecture: RSA-2048 "can be factored with fewer than one hundred thousand physical qubits".
- **March 2026.** Google's researchers, for 256-bit elliptic curves: runs "in minutes using fewer than half a million physical qubits". They withheld the circuits and published a zero-knowledge proof instead.

The machines: Google's Willow chip, in December 2024, had 105 qubits. A December 2026 review of the field found that the big logical-qubit counts come from detecting errors or discarding bad runs; active error correction has been shown on one or two logical qubits. IBM plans Starling, with 200 logical qubits, for 2029, in a dedicated IBM Quantum Data Center.

The timelines:

- **Expert opinion.** The Global Risk Institute's 2025 survey of 26 experts puts a cryptographically relevant quantum computer at "quite possible (28-49%) within the next 10 years, and likely (51-70%) in the next 15."
- **Google** moved its own migration target to 2029.
- **NIST** "will deprecate quantum-vulnerable public-key cryptography after 2030 and disallow its use under NIST standards and guidelines after 2035."
- **NCSC** sets 2028, 2031 and 2035, ending with "Complete migration to PQC of all your systems, services and products".
- **The EU** asks member states to start by the end of 2026, and to finish for critical infrastructure no later than the end of 2030.

Your point stands. The first machines will be few, expensive and owned by a handful of governments and large companies. NIST expects quantum hardware to "be more expensive to build and use than classical hardware". NCSC says harvesting old data "is only likely to be worthwhile for very high-value information." The attackers who will own those machines already go around the maths, as the Snowden disclosures showed. For a company, the attacker is still more likely to phish a password or misuse an agent's permissions.

That does not make migration optional; it makes it a planned engineering job, not a panic.

## What we could do in sgit

These are proposals for discussion, not decisions. Any change to sgit's cryptography is my call and needs review.

- **1. Add ML-KEM to sealing, alongside RSA.** Wrap the AES key with both RSA-OAEP and ML-KEM-768, so an attacker must break both. This is the same hybrid the web uses, and it fixes the harvest-now risk.
- **2. Plan post-quantum signatures.** ML-DSA, standardised in FIPS 204, as a hybrid with today's keys, and SLH-DSA for long-lived roots. Signatures can come after sealing.
- **3. Keep AES-256-GCM.** It is already the post-quantum part.
- **4. Keep generating the vault key.** Warn when a person chooses a short passphrase, and consider a memory-hard function such as Argon2id, which BSI recommends.
- **5. Keep the payload versioned.** sgit's sealing already marks a "v2 payload". Versioning is what makes the next change possible, which is what crypto agility means in practice.
- **6. Make an inventory.** List every place sgit and SG/Send use a public key, including the server's TLS and the agent keys at pki.sgit.ai.

## What this does not claim

- **No one has broken RSA-2048 with a quantum computer.** Every number above for breaking it is an estimate.
- **The timings are ours.** They were measured on one container, with Python's library, not published benchmarks.
- **The vault analysis covers sgit-ai 0.27.0.** It covers the cryptography in the source, not the server, the browser code or how keys are stored on devices.
- **Some sources could not be read.** The NSA's CNSA 2.0 pages returned an error, so nothing here relies on them.
- **The sgit changes are proposals.** Nothing has been changed.

## Sources

- NIST: [IR 8105, 2016](https://nvlpubs.nist.gov/nistpubs/ir/2016/NIST.IR.8105.pdf), [PQC FAQ](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs), [IR 8547, 2026](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf)
- NCSC: [next steps](https://www.ncsc.gov.uk/whitepaper/next-steps-preparing-for-post-quantum-cryptography), [preparing](https://www.ncsc.gov.uk/whitepaper/preparing-for-quantum-safe-cryptography), [migration timelines](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines)
- BSI: [TR-02102-1](https://www.bsi.bund.de/SharedDocs/Downloads/EN/BSI/Publications/TechGuidelines/TG02102/BSI-TR-02102-1.pdf?__blob=publicationFile)
- EU: [roadmap announcement, June 2025](https://digital-strategy.ec.europa.eu/en/news/eu-reinforces-its-cybersecurity-post-quantum-cryptography)
- Estimates: [Gidney and Ekerå 2019](https://arxiv.org/abs/1905.09749), [Gidney 2025](https://arxiv.org/abs/2505.15917), [Pinnacle 2026](https://arxiv.org/abs/2602.11457), [Google ECC 2026](https://arxiv.org/abs/2603.28846)
- Hardware: [Google Willow](https://blog.google/technology/research/google-willow-quantum-chip/), [IBM Starling](https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center), [field review, December 2026](https://arxiv.org/abs/2612.16533)
- Timelines: [Global Risk Institute 2025](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/), [Google 2029](https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/)
- Replacements: [NIST FIPS 203, 204, 205](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards), [NIST HQC](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption)
- Hybrids: [Cloudflare 2026 review](https://blog.cloudflare.com/radar-2026-year-in-review/), [Cloudflare 2024](https://blog.cloudflare.com/pq-2024/), [Cloudflare 2025](https://blog.cloudflare.com/pq-2025/), [Signal PQXDH](https://signal.org/blog/pqxdh/), [Apple PQ3](https://security.apple.com/blog/imessage-pq3/), [SIKE attack](https://eprint.iacr.org/2022/975)
- Cascades and big keys: [Handbook of Applied Cryptography, ch. 7](https://cacr.uwaterloo.ca/hac/about/chap7.pdf), [post-quantum RSA](https://cr.yp.to/papers/pqrsa-20170419.pdf)
- Passwords: [Grover and passwords, 2026](https://arxiv.org/abs/2612.06234)
- Our earlier articles: [nobody needs to break the maths](nobody-needs-to-break-the-maths.md), [PKI everywhere](pki-everywhere.md), [RFC 0001](rfc-0001-public-key-cryptography-for-sgit.md), [how a vault works](how-a-vault-works.md), [sealed on send](sealed-on-send.md), [sending three gigabytes](sending-three-gigabytes.md), [agents have an identity now](agents-have-an-identity-now.md)
- The sgit-ai 0.27.0 source: Vault__Crypto.py and PKI__Crypto.py, read on 19 December 2026.

## Threads

Vaults & methodAgents & policy[This article as a graph →](graphs.md#post-quantum-in-practice)

### Builds on

- [Opus and Sonnet 5.6, debriefed: what changed on 21 December, where the older models still lead, why one paragraph of rules cut sandbox escapes from 16% to 0.6%, and ten things we could do with them, starting with our own keys](opus-and-sonnet-5-6-debriefed.md) Two new Claude models at the same price: what improved, what slipped, why written rules matter, and ten things to try.
- [Sending three gigabytes: how a video I could not send from Black Hat became a large file lab in the SGit Vaults iOS app, twelve proofs of concept in under sixteen hours, and a 634 MB copy made on the phone, encrypted there and opened by an agent](sending-three-gigabytes.md) I could not send a 3 GB video from my phone. In under sixteen hours our agent built twelve POCs, and a 480p copy went encrypted over 5G to an agent.
- [Nobody needs to break the maths: Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper, because cryptography is one small layer of security](nobody-needs-to-break-the-maths.md) Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper: cryptography is one small layer of security.
- [PKI everywhere: from now on every message, secret and handover starts with a signature, and how an agent gets its first key](pki-everywhere.md) From now on every message, secret and handover is signed. The hard part is an agent's first key: two patterns, one built and one proposed.
- [RFC 0001: two ways to add public-key cryptography to sgit, and the questions we want you to answer](rfc-0001-public-key-cryptography-for-sgit.md) A Request for Comments: two key pairs so a reader cannot write, sealed files only named people can open, and fourteen questions for reviewers.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.
- [Sealed, on send.sgit.ai: a brief for sharing secrets between people and agents with public keys, in the browser, from static files and no server at all, with the controls we can add, a workflow to build it, and pay-per-use billing that only asks after the value](sealed-on-send.md) Secrets sealed to a public key in the browser, from static files and no server, priced by what people choose to pay after using it.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.

### Continued by

- [Opus and Sonnet 5.6, debriefed: what changed on 21 December, where the older models still lead, why one paragraph of rules cut sandbox escapes from 16% to 0.6%, and ten things we could do with them, starting with our own keys](opus-and-sonnet-5-6-debriefed.md) Two new Claude models at the same price: what improved, what slipped, why written rules matter, and ten things to try.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 708 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=708)

**Posting this article on LinkedIn?** The cover is [post-quantum-in-practice.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/post-quantum-in-practice.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (121 of 150 characters): Post-quantum in practice: vault files hold up, RSA sealing does not, stacking is already standard, and RSA's replacements

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/post-quantum-in-practice.html)*
