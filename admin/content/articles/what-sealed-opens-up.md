---
title: What Sealed opens up: once anyone can seal a secret to a public key from a web page, a company can publish one and be reached safely, for vulnerability reports, whistleblowing and messages to public bodies, as a white-label service on its own domain, or from a repository anyone can clone and host
date: 2026-12-06
author: Dinis Cruz
author_url: about/index.html
summary: Sealed, the brief for send.sgit.ai, lets a person seal a secret to another person's public key in the browser, from static files, with no server and no tracking. As it gets used, the same page can do much more, and this is a map of what. Turn it around and a company publishes its key: anyone can then send it a secret or a message from a web page, and the company's existing email address becomes a secure channel, because what arrives is already sealed. That fits needs that are growing because the law now requires them. From 11 September 2026 the EU's Cyber Resilience Act requires manufacturers to report actively exploited vulnerabilities, and its annex already asks for a coordinated vulnerability disclosure policy and a contact address for reports; EU employers with 50 or more workers must run reporting channels designed and operated in a secure manner; the Netherlands requires security.txt of its public bodies. Yet security.txt is on about one in a hundred of the top million sites, and public keys on contact pages have failed for 25 years because people cannot use them: in the 1999 study, 4 of 12 people managed to sign and encrypt a message in 90 minutes. So the services I see are, in order: Sealed for people; a "send us a secret" page for companies; vulnerability reports, with security.txt pointing at it; reporting channels for staff and the public; Sealed on a company's own domain and brand; and a repository anyone can clone and host, which carries the SGIT brand to wherever it runs. All of it stays static, without tracking, and in beta.
version: v0.14.260
license: https://creativecommons.org/licenses/by/4.0/
tags: pki, secrets, send-sgit-ai, white-label, vulnerability-disclosure, security-txt, cyber-resilience-act, whistleblowing, open-source, brand, services, article
status: published
---

> **Who needs it first.** [Start with the use case](/articles/start-with-the-use-case.html) looks at what people ask for in public, with a drop box for any website.

## In short {#in-short}

- **Turn it around.** A company publishes a public key, and anyone can send it a sealed secret or message from a web page.
- **Email becomes a secure channel.** What arrives at the company's ordinary address is already sealed, so no new server is needed.
- **The need is growing, by law.** The Cyber Resilience Act, the EU whistleblowing directive, and security.txt for Dutch public bodies all ask for a secure way in.
- **The old answer did not work.** Keys on contact pages have been possible for 25 years and hardly anyone uses them.
- **Six services, one page.** Sealed for people, "send us a secret", vulnerability reports, reporting channels, your brand on your domain, and a repository to clone.
- **The brand travels.** Every copy of Sealed, hosted by us or by anyone, carries the SGIT name: no tracking, no account, no server.

!shot wo-hero.webp | images/ | Sealed to anyone with a public key: a person, a company, a security team, a public body or an agent. | figure

## Turn it around: send a secret to a company {#company}

[Sealed](/articles/sealed-on-send.html) starts with two people: I seal a secret to your key. But the more useful direction may be the other one. If I want to send a secret or a message to a company today, I send them an email, and that is quite problematic: I have no easy way to encrypt it, and they have no easy way to receive it encrypted.

Now imagine the company publishes its public key on a page: "send us a secret". I open it, type my message, and my browser seals it to the company's key. I then send the sealed result however I like, to their ordinary email address. The company's mail server, its spam filter, its archive and anyone who forwards it see only ciphertext. Only the person, or the agent, holding the company's private key can open it.

That is the point I like most: **the company does not need a new system to receive secure messages**. Its existing email address becomes a secure channel, because the security travelled with the message. There is still no server of ours in the middle.

## Why now: the law asks for a secure way in {#why}

More and more organisations are required to be reachable safely:

!shot wo-deadlines.webp | images/ | Deadlines that ask organisations for a secure way in, from the EU, the US and the Netherlands. | figure

- **Vulnerability reports.** The EU's Cyber Resilience Act requires manufacturers to "put in place and enforce a policy on coordinated vulnerability disclosure" and to provide "a contact address for the reporting of the vulnerabilities". Its reporting obligations apply from 11 September 2026; the rest applies from 11 December 2027.
- **Reports from staff.** The EU whistleblowing directive requires internal channels for private employers with "50 or more workers", "designed, established and operated in a secure manner" that protects the reporter's identity.
- **Public bodies.** Since 25 May 2023 the Netherlands has required security.txt of its municipalities, provinces, central government and water boards. In the US, federal agencies must publish a vulnerability disclosure policy covering every internet-facing system.

And security.txt, RFC 9116, has a field for exactly this: Encryption, which "indicates an encryption key that security researchers should use for encrypted communication", given as a link to where the key can be fetched. A company's Sealed page is such a link.

## Why the old answer did not work {#old}

Publishing a public key so people can write to you securely is not a new idea. PGP keys on contact pages have been around for decades. Almost nobody uses them, and the research says why:

- In "Why Johnny Can't Encrypt", in 1999, only 4 of 12 people managed to sign and encrypt a message with PGP 5.0 in 90 minutes, and the authors concluded it "is not usable enough to provide effective security for most computer users".
- In 2015, testing Mailvelope, a browser extension that makes it easier, only 1 of 10 pairs completed the task.
- security.txt is on about 0.5% of the top million sites in a 2022 study, and about 1.25% in a 2025 scan.

The tools that do work for inbound reports keep a server: SecureDrop needs two physical servers and a firewall, and sources must use Tor; GlobaLeaks is self-hosted software; the bug bounty platforms include always-on disclosure in their paid plans. Mailvelope's encrypted web forms, funded by Germany's BSI, did the right thing, encrypting to the recipient's key on the sender's device, but they need the extension.

Sealed's bet is that the usability problem is now solvable: a web page, no extension, no key management for the sender, and a QR code or a link at the end.

## Six services from one page {#services}

!shot wo-services.webp | images/ | One page, five steps: for people, for companies, for vulnerability reports, on your brand, and clone it. | figure

1. **Sealed for people.** The service in the brief: I seal a secret to your key, you seal one to mine. Every person gets a "send me a secret" link with their key on it, for an email signature or a business card.
2. **"Send us a secret", for companies.** A page with the company's key. Anyone can send it a password, a document key, a complaint, a question, sealed, to its ordinary email address or its own inbox lane.
3. **Report a vulnerability.** The same page, with the fields a security team needs and the company's disclosure policy, linked from the Encryption field of its security.txt. For a manufacturer under the Cyber Resilience Act, a contact address that is secure by default.
4. **Reporting channels for staff and the public.** For employers under the whistleblowing directive, and for messages to councils, regulators and other public bodies. Sealing protects what is said; it does not hide who sent it, so for anonymity a reporter still needs care with the sending address and network, and the page must say so plainly.
5. **Your brand, your domain.** Sealed, white-labelled: on the company's own domain, with its name, its colours, its languages and its keys, held by its own people or its own agents. Others already sell this for link-based sharing: Password Pusher includes white-label and a custom domain from its $19 a month plan, OneTimeSecret includes one custom domain on its free plan, and Hushmail sells encrypted contact forms, building one for $25.
6. **Clone it and host it.** A repository anyone can clone, run on GitHub Pages or any static host, and use the same afternoon.

And agents run through all six. A company's agent can hold a key and receive sealed tasks, and our agents already receive vault keys sealed to their published keys.

## A repository anyone can clone {#repo}

For maximum adoption, Sealed should be a repository that people can clone and start using, and it should follow the [ten rules for repositories built to be used](/articles/repos-built-to-be-used.html):

- **A README for a person**, with a screenshot, one link to try it and two commands to host it.
- **Static files only**, so it runs on GitHub Pages, a bucket or a company's own web server, with no build step.
- **A key in five minutes.** The repository makes the company's key pair in the browser, publishes the public half beside the page, and prints the line to add to security.txt.
- **An open licence**, which is my decision to make; most of our core uses Apache 2.0.
- **Issue templates and a feedback line**, because every copy that someone runs is a source of feedback.

Every copy carries the SGIT name in its footer, with a link back. That is the brand play: a privacy tool that companies host themselves, with no tracking, is the kind of thing that spreads on its own merit, and our name goes with it.

## How it makes money {#money}

The free, open and voluntary parts drive usage; the paid parts are where a company wants it done for them:

| Service | Who pays | How |
|---|---|---|
| Sealed for people | the sender, if they choose | the newsroom's meter: start with credit, pay after the value |
| Send us a secret, vulnerability reports | the company | a hosted, branded page, priced per month or per message |
| White label on their domain | the company | set-up as a Factory delivery, then hosting |
| Verified company keys | the company | verification on pki.sgit.ai |
| The repository | nobody | free, carrying the brand |

The prices are to discover, as they are for Sealed itself; I will not guess them here.

## What we will do {#next}

1. **Build Sealed first**, as its own release with its own team, as the brief says.
2. **A "send us a secret" page for ourselves**, with our key, linked from security.txt on our own sites. We are the first customer.
3. **The template repository**, with the key-making step and the security.txt line.
4. **One company and one public body to try it**, found through people we already work with.
5. **Check the formats.** The security.txt examples are all OpenPGP keys; the Encryption field does not require that, but researchers' tools may expect it, so we test what they accept. And age, which now runs in the browser, could let a security team open sealed reports with a tool they already use.

## What this does not claim {#limits}

- None of these services exists yet; this is a map of ideas building on a brief.
- Sealing does not make a sender anonymous; for whistleblowing that needs more than a web page.
- The 2025 security.txt figure comes from a scan I read through a summary, not the scan's own page.
- Competitors' prices are from their pages as read on 6 December 2026, and some pages loaded only in part.
- The legal requirements are summarised from the texts; each organisation should check what applies to it.

## Where this comes from {#sources}

- [RFC 9116, security.txt](https://www.rfc-editor.org/rfc/rfc9116.html), April 2022
- [Regulation (EU) 2024/2847, the Cyber Resilience Act](https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng), and the Commission's [reporting page](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)
- [Directive (EU) 2019/1937 on whistleblowing](https://eur-lex.europa.eu/eli/dir/2019/1937/oj/eng)
- [CISA BOD 20-01](https://www.cisa.gov/news-events/directives/bod-20-01-develop-and-publish-vulnerability-disclosure-policy)
- security.txt required of Dutch public bodies, [Binnenlands Bestuur](https://www.binnenlandsbestuur.nl/digitaal/bestuurscultuur/internetstandaard-security-txt-verplicht-voor-overheid)
- security.txt adoption: [Findlay and Abdou, 2022](https://scs.carleton.ca/~abdou/findlay2022_madweb_authors_copy.pdf), and [URIports, 2025](https://uriports.com/blog/security-txt-in-2025)
- [Why Johnny Can't Encrypt](https://www.usenix.org/legacy/events/sec99/full_papers/whitten/whitten_html/index.html), Whitten and Tygar, 1999; [Ruoti et al., 2015](https://arxiv.org/abs/1510.08555)
- [SecureDrop hardware](https://docs.securedrop.org/en/stable/admin/installation/hardware.html), [GlobaLeaks](https://www.globaleaks.org/), [HackerOne pricing](https://www.hackerone.com/h1-pricing)
- [Mailvelope 3.0 encrypted forms](https://mailvelope.com/en/blog/mailvelope-3.0)
- [Password Pusher pricing](https://eu.pwpush.com/pricing), [OneTimeSecret pricing](https://docs.onetimesecret.com/en/pricing/), [Hushmail plans](https://www.hushmail.com/plans/)
- [age in JavaScript](https://jsr.io/@age/age-encryption)

Ours:

- [Sealed, on send.sgit.ai](/articles/sealed-on-send.html)
- [repositories built to be used](/articles/repos-built-to-be-used.html)
- [a secret is a QR code](/articles/a-secret-is-a-qr-code.html)
- [a directory of people and their keys](/articles/a-directory-of-people-and-keys.html)
- [an inbox only your agents can write to](/articles/an-inbox-only-your-agents-can-write-to.html)
- [keys after payment](/articles/keys-after-payment.html)
- [fork it](/articles/fork-it.html)
