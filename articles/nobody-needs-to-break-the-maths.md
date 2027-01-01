# Nobody needs to break the maths: Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper, because cryptography is one small layer of security, sgit.ai

> When a friend sent me a story about Anthropic's encryption "breakthrough" and asked for my take, I answered with a cartoon: XKCD's "Security", where the crypto nerd imagines attackers building a million-dollar cluster to crack his laptop, and in reality they hit him with a five-dollar wrench until he gives them the password. The research is real. Anthropic has published four papers and a Lean 4 formalisation of quantum algorithms, found by an internal research Claude model, for the structured lattice problems under the post-quantum standards ML-KEM and ML-DSA. The papers themselves call the algorithms "galactic": asymptotic, and "not practical for the parameter sets of ML-KEM and ML-DSA". A review group's statement says the attack "falls far short of compromising the current NIST standards". The point is that cryptography is one small layer of security, and usually the strongest one. Attackers go around it: through the application, the credentials, the data that should never have been there. So design applications to minimise sensitive data, use tokens instead of real data, and segment systems so that a stolen secret is not worth much. And remember that the best-funded attackers have been going around the maths for more than a decade, as the Snowden disclosures showed in 2013. The lesson is the same as the vulnerability flood: invest in the non-functional requirements, including the ability to change your cryptography quickly.

*Source: <https://newsroom.sgit.ai/articles/nobody-needs-to-break-the-maths.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Nobody needs to break the maths: Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper, because cryptography is one small layer of security

# Nobody needs to break the maths: Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper, because cryptography is one small layer of security

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-01 · [article v1.1.0, 2 versions](versions/nobody-needs-to-break-the-maths.md) · [newsroom v0.14.228](https://newsroom.sgit.ai/admin/versions.html) · securitycryptographypost-quantumainon-functional-requirementsdata-minimisationtokenisationsegmentationarticle

***Abstract:** When a friend sent me a story about Anthropic's encryption "breakthrough" and asked for my take, I answered with a cartoon: XKCD's "Security", where the crypto nerd imagines attackers building a million-dollar cluster to crack his laptop, and in reality they hit him with a five-dollar wrench until he gives them the password. The research is real. Anthropic has published four papers and a Lean 4 formalisation of quantum algorithms, found by an internal research Claude model, for the structured lattice problems under the post-quantum standards ML-KEM and ML-DSA. The papers themselves call the algorithms "galactic": asymptotic, and "not practical for the parameter sets of ML-KEM and ML-DSA". A review group's statement says the attack "falls far short of compromising the current NIST standards". The point is that cryptography is one small layer of security, and usually the strongest one. Attackers go around it: through the application, the credentials, the data that should never have been there. So design applications to minimise sensitive data, use tokens instead of real data, and segment systems so that a stolen secret is not worth much. And remember that the best-funded attackers have been going around the maths for more than a decade, as the Snowden disclosures showed in 2013. The lesson is the same as the vulnerability flood: invest in the non-functional requirements, including the ability to change your cryptography quickly.*

Cryptography is one layer; attackers go around it, to the application, the identities and the data.

## In short

- **I answered with a cartoon.** XKCD's "Security": the attacker skips the cluster and buys a five-dollar wrench.
- **The research is real.** Anthropic published quantum algorithms for the lattice problems under ML-KEM and ML-DSA, found by a Claude model.
- **It is not a practical attack.** It needs a large quantum computer nobody has, and the papers call it "galactic", not practical for the standards.
- **Cryptography is one small layer.** It is usually the strongest part of a system; attackers go around it.
- **Design so the data is not there.** Minimise sensitive data, use tokens instead of real values, segment systems so secrets are not valuable.
- **The best-funded attackers already go around the maths.** The Snowden disclosures showed that in 2013.
- **Crypto agility is a non-functional requirement.** Being able to change algorithms quickly takes tests, pipelines and an inventory.
- **The wrench today can be an agent.** One with too many permissions is simply handed the decrypted data.

## The question, and my answer

A friend sent me a link in a chat on 1 December: a Guardian piece headed "What is Anthropic's encryption breakthrough and how will it affect data security?", with the line "Claude maker appears to have developed algorithm that can break a widely used standard for post-quantum cryptography". The question was simple: what is my take?

My answer was a cartoon, [XKCD 538, "Security"](https://xkcd.com/538/). In the first panel, a crypto nerd imagines his attackers: his laptop is encrypted, so they will build a million-dollar cluster to crack it, and they cannot, because it is 4096-bit RSA. In the second panel, what would actually happen: they drug him and hit him with a five-dollar wrench until he tells them the password.

## What was actually published

The research is real, and it is interesting. Anthropic has published four theoretical papers and a machine-checked formalisation in Lean 4, in a repository whose README says: "The results were discovered by an internal research Claude model. The formalization was written by AI models." ([anthropics/formal-math, lattices](https://github.com/anthropics/formal-math/tree/main/lattices)).

The lead paper's abstract says: "We give quasi-polynomial-time quantum algorithms for several lattice problems", including, for module lattices of small rank, the problems that ML-KEM's and ML-DSA's security rests on. ML-KEM and ML-DSA are the post-quantum standards that NIST published for key exchange and for signatures; Lean 4 is a tool for checking mathematical proofs by machine. These are quantum algorithms: they would need a large quantum computer, which nobody has.

The same paper is plain about the limits: "The algorithms are galactic: the bounds on their running times are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA." It also notes that "The Module-SIS parameters of ML-DSA are not treated." The Cryptography Incident Review Group, a group that publishes reviews of reported cryptographic breaks and does not name its members, in a statement dated 30 November, said "the reported attack falls far short of compromising the current NIST standards", and advised continuing the move to post-quantum cryptography, using hybrids of schemes with different mathematical foundations, and building systems in which schemes can be replaced quickly ([CIRG](https://cirg.org/statements/1/)). Scott Aaronson called it "a major development in cryptanalysis, but not an imminent danger to current encryption" ([Shtetl-Optimized](https://scottaaronson.blog/?p=10405)).

So the headline word "break" is doing a lot of work. This is a genuinely new result, and it was found by an AI model: the research frontier moved. The practical security of the standards did not, and neither did the places where systems are actually attacked.

## Cryptography is one small layer

In my view, cryptography is one small layer of the security of a system, and usually the strongest one. It is designed in public, reviewed for years by people who do nothing else, and standardised. The rest of the system rarely gets that treatment: the application code, the identities and permissions, the way secrets are stored and passed around, the data kept that did not need to be kept.

That is where attackers go. The SIS alert on AI attack tools published in Portugal in November describes exactly this: tools that look for "credentials and configuration files inadvertently published in code repositories", exploit "known flaws and misconfigurations, such as SQL injection or authentication bypass", and run password spraying "at rates that reach thousands of attempts per minute" (SIS, Cyber Threat Alert, November 2026). None of that touches the maths.

## Design so the data is not worth stealing

The defences that matter most are design decisions, and they are non-functional requirements:

- **Minimise sensitive data.** Data that is not collected or not kept cannot be stolen.
- **Use tokens instead of real data.** If a system holds a token that stands for a card number or a person, a breach of that system exposes tokens, not the values behind them. The store that maps tokens back to values then becomes the one place to protect hardest, so keep it small and separate.
- **Segment for real.** Split applications so that each part holds only what it needs, and a secret stolen from one part opens nothing else. When secrets are not valuable, stealing them is not worth the effort.

These are the same investments the vulnerability flood calls for ([the debt has come due](the-debt-has-come-due.md)), and they are the ones the old economic model never paid for.

## The best-funded attackers already go around the maths

Most of what new AI attack tools make cheap, the best-funded attackers could already do. The Snowden disclosures, which began in June 2013, more than thirteen years ago, showed it. Der Spiegel published the 50-page catalogue of the NSA's ANT unit and reported that the agency had "burrowed its way into nearly all the security architecture" of major manufacturers ([Der Spiegel](https://www.spiegel.de/international/world/catalog-reveals-nsa-has-back-doors-for-numerous-devices-a-940994.html)). The Intercept reported plans for automated systems, "using automated systems that reduce the level of human oversight", to take the number of implants from "100 to 150" to "tens of thousands" ([The Intercept](https://theintercept.com/2014/03/12/nsa-plans-infect-millions-computers-malware/)).

Much of that work went around cryptography, into the devices, the implementations and the endpoints. Not all of it: the disclosures also reported efforts to weaken encryption standards and products from within, the BULLRUN programme, including the suspect Dual_EC_DRBG random number generator ([The Guardian](https://www.theguardian.com/world/2013/sep/05/nsa-gchq-encryption-codes-security)). Even then, the target was the standards process and the implementations, not the mathematics itself. The SIS makes the same point about today's tools: they put "within reach of small groups capabilities that were previously available mainly to states". What changes is who can afford the wrench, not what the wrench is. The twenty-five-year history of that pattern, from Code Red to ARTEX, is in [the next generation of tools](the-next-generation-of-tools.md).

## Crypto agility is a non-functional requirement

The practical advice from this result is not to panic, and not to wait. It is to be able to change. The review group's advice, hybrids and systems where schemes can be replaced quickly, is advice about engineering, not mathematics. To change an algorithm you need to know where it is used, have tests that tell you the change worked, and a pipeline that can ship it. That is [patch for breakfast](patch-for-breakfast.md) again: without tests and a pipeline, every change is surgery.

There is one real reason for urgency, and it is about key exchange, not signatures. Traffic recorded today and protected by RSA or elliptic-curve key exchange could be decrypted later by a large quantum computer; that is "harvest now, decrypt later". It is why long-lived secrets should move to post-quantum key exchange now, calmly. Results like this one are the argument for hybrids: combine a classical and a post-quantum scheme, so the data stays safe if either one falls.

## The wrench today is an agent

The modern version of the wrench is not a person in a room. It is a phished password, an exposed key, an unpatched edge device, or an agent with too many permissions. An over-permissioned agent does not need to break the encryption; it is handed the decrypted data, because that is what it was given access to ([the ultimate insider](ultimate-insider-three-collisions.md)).

## What this does not claim

- It does not assess the papers' mathematics; it reports what they and reviewers say about them.
- The Guardian article was not read in full; its headline and standfirst are quoted from the link preview.
- No statement from NIST was found when this was written.
- The cartoon is linked, not reproduced: XKCD is licensed CC BY-NC 2.5.
- The friend who asked is not named.
- The Guardian's BULLRUN report was not opened directly; its site refuses automated reads.

## Where this comes from

- My words and my answer in a private chat, 1 December 2026, quoted as recorded.
- Anthropic, formal-math, lattices: [github.com](https://github.com/anthropics/formal-math/tree/main/lattices) and the lead paper, "Galactic quasi-polynomial quantum algorithms for integral and module lattices".
- Cryptography Incident Review Group, statement 1, 30 November 2026: [cirg.org](https://cirg.org/statements/1/)
- Scott Aaronson, "Now It Can Be Told", 30 November 2026: [scottaaronson.blog](https://scottaaronson.blog/?p=10405)
- XKCD 538, "Security": [xkcd.com](https://xkcd.com/538/) ; licence [xkcd.com](https://xkcd.com/license.html)
- Der Spiegel, on the NSA ANT catalogue, 29 December 2013: [spiegel.de](https://www.spiegel.de/international/world/catalog-reveals-nsa-has-back-doors-for-numerous-devices-a-940994.html)
- The Intercept, on TURBINE, 12 March 2014: [theintercept.com](https://theintercept.com/2014/03/12/nsa-plans-infect-millions-computers-malware/)
- SIS (Serviço de Informações de Segurança), Cyber Threat Alert on ARTEX, November 2026: [sis.sirp.pt](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/)
- The Guardian on BULLRUN, 5 September 2013: [theguardian.com](https://www.theguardian.com/world/2013/sep/05/nsa-gchq-encryption-codes-security)
- Read on 1 December 2026, checked by this writer's researcher.

## Threads

Site & engineeringNews & evidence[This article as a graph →](graphs.md#nobody-needs-to-break-the-maths)

### Builds on

- [The debt has come due: we rewarded features and lock-in over non-functional requirements for decades, AI is now finding what nobody paid to fix, and big-bang rewrites will not save us](the-debt-has-come-due.md) We rewarded features and lock-in over non-functional requirements for decades; AI is now finding what nobody paid to fix. Big-bang rewrites will not save us.
- [The next generation of tools: from Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale, and most damage came from systems nobody paid to fix](the-next-generation-of-tools.md) From Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale; most damage came from systems nobody paid to fix.
- [Patch for breakfast: nobody refuses to patch because they want to, a patch is surgery without tests and a pipeline, and why the PHP crisis is the moment to invest in being able to change](patch-for-breakfast.md) Nobody refuses to patch by choice: without tests and a pipeline a patch is surgery. The PHP crisis is the moment to invest, not patch once.
- [The ultimate insider: agents, the infrastructure that cannot hold them, and risk management that cannot keep up](ultimate-insider-three-collisions.md) Agents, the infrastructure meant to contain them, and risk management run on spreadsheets are arriving at once, and together they are one scenario.

### Continued by

- [Post-quantum in practice: what a quantum computer would break in an SG vault, why stacking algorithms is already how the web does it, and who will actually be able to run the attack](post-quantum-in-practice.md) A quantum computer would not break an SG vault's AES-256 files; it would break the RSA sealing and signatures. What replaces RSA, and who could run it.
- [Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents](humans-in-control-of-ai.md) A reply to the Prime Minister's call for AI safeguards: humans in control, and a walking tour of how one small team does it with its agents.
- [The next generation of tools: from Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale, and most damage came from systems nobody paid to fix](the-next-generation-of-tools.md) From Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale; most damage came from systems nobody paid to fix.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 548 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=548)

**Posting this article on LinkedIn?** The cover is [nobody-needs-to-break-the-maths.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/nobody-needs-to-break-the-maths.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (121 of 150 characters): Nobody needs to break the maths: Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/nobody-needs-to-break-the-maths.html)*
