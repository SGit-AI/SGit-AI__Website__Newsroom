# A threat model for Send: when there is no server and no data of ours, the thing to protect is the code the browser runs, plus the token, the key in the link, the abuse problem and a few encrypted statistics, sgit.ai

> The new send.sgit.ai has no backend and stores nothing: the browser encrypts, the user's Google Drive stores, and the key travels after the # in the link. I wanted a proper security review of that, from a privacy point of view as well, before we ship it. Having no server removes the usual targets, a database to breach and files to subpoena, and moves the risk to four places. First, the code: whoever can change the JavaScript the browser loads can read every file, which is the old chicken-and-egg problem of crypto in the browser. Second, the Google token in the page, which any injected script could use. Third, the link, which carries the key and can leak through chat previews, history and screenshots. Fourth, abuse, which closed Firefox Send. The controls are known and cheap: no third-party scripts, Subresource Integrity, a strict Content Security Policy and Trusted Types, signed and reproducible releases with a published hash, keys made non-extractable, tokens kept in memory, PKCE where the provider offers it, narrow Drive scopes, sign-in to send, and the option to run the same pages from your own container or AWS account. On privacy, there are no cookies and no tracking; the one statistic, a country and a page, is collected under the UK's statistical exception, encrypted to us, with a way to object. Google's browser sign-in still uses the implicit flow that the IETF now advises against, which we name as a known gap.

*Source: <https://newsroom.sgit.ai/articles/a-threat-model-for-send.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A threat model for Send: when there is no server and no data of ours, the thing to protect is the code the browser runs, plus the token, the key in the link, the abuse problem and a few encrypted statistics

# A threat model for Send: when there is no server and no data of ours, the thing to protect is the code the browser runs, plus the token, the key in the link, the abuse problem and a few encrypted statistics

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-19 · [article v1.1.0, 2 versions](versions/a-threat-model-for-send.md) · [newsroom v0.14.370](https://newsroom.sgit.ai/admin/versions.html) · sendthreat-modelsecurity-reviewprivacyjavascript-cryptosubresource-integritycspoauthpkcesupply-chainweb-cryptoarticle

***Abstract:** The new send.sgit.ai has no backend and stores nothing: the browser encrypts, the user's Google Drive stores, and the key travels after the # in the link. I wanted a proper security review of that, from a privacy point of view as well, before we ship it. Having no server removes the usual targets, a database to breach and files to subpoena, and moves the risk to four places. First, the code: whoever can change the JavaScript the browser loads can read every file, which is the old chicken-and-egg problem of crypto in the browser. Second, the Google token in the page, which any injected script could use. Third, the link, which carries the key and can leak through chat previews, history and screenshots. Fourth, abuse, which closed Firefox Send. The controls are known and cheap: no third-party scripts, Subresource Integrity, a strict Content Security Policy and Trusted Types, signed and reproducible releases with a published hash, keys made non-extractable, tokens kept in memory, PKCE where the provider offers it, narrow Drive scopes, sign-in to send, and the option to run the same pages from your own container or AWS account. On privacy, there are no cookies and no tracking; the one statistic, a country and a page, is collected under the UK's statistical exception, encrypted to us, with a way to object. Google's browser sign-in still uses the implicit flow that the IETF now advises against, which we name as a known gap.*

## In short

- **No server, no data.** Nothing of the user's reaches us, so there is no database to breach.
- **The code is the target.** Change the JavaScript and you can read every file. This is the main risk.
- **The token is next.** A script in the page can use the Google token the page holds.
- **The link carries the key.** It must not leak through previews, logs or screenshots.
- **Abuse closed Firefox Send.** Sign-in to send and a report link are the answer.
- **Known controls.** No third-party scripts, SRI, CSP, signed reproducible releases, tokens in memory, narrow scopes.
- **Privacy.** No cookies, no tracking; one encrypted statistic, with a way to object.
- **A known gap.** Google's browser sign-in uses the implicit flow, which the IETF advises against.
An empty shop with a guarded printing press: with no stock to steal, the press is the asset. Made with Nano Banana 3.

## What changes when there is no server

I wanted this review to cover privacy as well as security. There is no tracking and there are no cookies; we are not selling the user. There is a little bit of stats, and it goes to us encrypted. With no server and no data, what is left to protect is the code. And because the pages can be served from a CDN, a Docker container or someone's own AWS account, the security is quite distributed.

The design is in [Send, with no server of ours](send-with-no-server-of-ours.md). This article asks what can still go wrong.

What each party holds: the browser has the key and the token, Drive has ciphertext, we have the code and one stat.

## The assets

- **The code.** The HTML and JavaScript that every user's browser runs. It decides where keys go.
- **The file key.** Made in the browser, placed after the # in the link.
- **The private keys.** For messages and agent exchanges, kept in the app's own Drive folder, encrypted.
- **The Google token.** Lets the page reach the app's folder and files, for a short time.
- **The ciphertext.** In the user's Drive. Google can see that a file exists and its size, not its contents.
- **The statistic.** A country and a page, encrypted to us.

What is missing from that list is the point: no user files, no user keys, no passwords and no accounts sit with us.

## Threat 1: the code is changed

This is the old objection to cryptography in the browser. Thomas Ptacek put it in 2011: "Secure delivery of Javascript to browsers is a chicken-egg problem", and "There is no reliable way for any piece of Javascript code to verify its execution environment". Meta made the same point when it built Code Verify for WhatsApp Web: a web app "is usually served directly to users, without a third party reviewing and auditing the code".

For send.sgit.ai, whoever can change the files on the static host, or inject into them in transit, can make the page send keys elsewhere. That includes us, a compromised GitHub account, a compromised CDN, and the host of any third-party script the page loads.

The controls, in order of what they cost:

- **1. No third-party scripts.** Every script served from our origin, or pinned with Subresource Integrity. The W3C's reason for SRI is that "Compromise of a third-party service should not automatically mean compromise" of every site that uses it. SRI does not protect the first HTML page itself.
- **2. A strict Content Security Policy.** It limits where scripts load from and where the page may send data, which turns a quiet leak into a blocked request.
- **3. Trusted Types.** They make the browser refuse raw strings in the places where cross-site scripting usually happens.
- **4. Signed, reproducible releases.** A build is reproducible when any party can recreate it "bit-by-bit" from the same source. Each release publishes its hash and is signed.
- **5. A hash held by someone else.** Code Verify works because "Cloudflare holds a hash of the code that WhatsApp users should be running", and a browser extension compares. The same pattern, with the hash in the release notes and in a second place, lets a user or an agent check what they ran.
- **6. Run your own copy.** The pages are static. A company can serve the same signed release from its own container or AWS account, so a change on our host does not reach it.

Chrome's Isolated Web Apps go further, with the whole app shipped as a Signed Web Bundle, but Google limits them to managed enterprise devices today, so they are not an option for the public.

## Threat 2: the token is taken

The page holds a Google access token. The IETF's guidance for browser apps, RFC 10017, states the problem plainly: "malicious JavaScript code has the same privileges as the legitimate application code". It adds that "localStorage does not protect against unauthorized access from malicious JavaScript".

- **Narrow scopes.** `drive.appdata` and `drive.file` limit a stolen token to the app's own folder and the files the app created, not the user's whole Drive.
- **In memory only.** The token is never written to localStorage; a reload asks Google again.
- **PKCE where offered.** RFC 10017 says browser apps "MUST implement the PKCE" extension. Microsoft and Dropbox support it from the browser; see [storage you sign in with](storage-you-sign-in-with.md).
- **The gap.** Google's browser library, the token model, is "based upon the OAuth 2.0 implicit grant flow". RFC 9700, the IETF's current security advice, says "clients SHOULD NOT use the implicit grant" unless token injection is prevented. We use Google's library as Google documents it, and we name this as a known gap rather than hide it. The narrow scopes and the short token life limit what a stolen token can do.

## Threat 3: the link leaks

The key travels after the #. MDN: "The fragment is not sent to the server when the URI is requested", and the Referer header does not carry it either. That keeps the key away from Google and from us. It does not keep it away from everything:

- **Link previews.** Slack's documentation says: "When a link is spotted, Slack crawls it". A crawler sees the page, and the key, if it reads the fragment.
- **History and screenshots.** A link in a browser history, a chat log or a photo of a screen is the key.
- **The control.** For secrets and messages, seal to the recipient's public key, so the link alone opens nothing. For files, offer the link and the key as two separate messages, and expiry from the app.

## Threat 4: the crypto is misused

The Web Crypto API is sound and easy to get wrong. MDN warns: "It's very easy to misuse them". It runs only in secure contexts, over HTTPS. For AES-GCM it says to "never reuse an IV with the same key", and NIST's guide limits random IVs to 2^32 uses per key.

- **A fresh key per file.** No key reuse across files, so the IV limit is far away.
- **Non-extractable keys.** A private key made with `extractable` set to false cannot be exported by script. An attacker's script in the page can still ask the browser to use such a key, so this narrows the damage rather than removing it. RFC 10017 adds that the setting is about browser code only: "a non-exportable key cannot be relied on" against theft from the device's own storage.
- **Tested formats.** The envelope format is the one send.sgit.ai already ships, with its tests.

## Threat 5: abuse

Firefox Send was closed in 2020. Mozilla wrote that "some abusive users were beginning to use Send to ship malware", and Wikipedia's account points to "the absence of any form of authentication and the lack of abuse reporting mechanisms". Encryption makes this harder, because nobody can scan the file.

- **Sign-in to send.** Opening stays free and anonymous; sending needs a Google sign-in.
- **The file is in the sender's Drive.** Google's own policy applies: "Do not transmit malware". A report goes to Google, which can act on the sender's account.
- **A report link on every opened page.** It flags the link to us and to Google without revealing the key.
- **Rate limits on the meter.** Each send costs a little, which makes mass sending costly.

## Supply chain

Recent history shows why "no third-party scripts" comes first. In 2024, Sansec reported that the new owner of the polyfill.io project "injects malware into more than 100 thousand sites". In 2018, event-stream on npm took on a malicious dependency aimed at a bitcoin wallet app. In October 2021, CISA warned of malware in ua-parser-js. In September 2025, debug and chalk were compromised, packages Aikido described as having "more than 2 billion downloads per week".

- **Few dependencies, pinned and vendored.** Built into the release, not fetched live.
- **Reviewable output.** The release is plain files, so the diff between releases is readable.
- **Agents in the review.** We propose that each release diff is reviewed, by a person and an agent, before it is signed.

## Privacy

Each threat and the controls that answer it, with the residual risk we accept and say out loud.

- **No cookies, no tracking, no third-party analytics.** Nothing is sold, because nothing about the user is kept.
- **One statistic.** The country and the page, encrypted in the browser to a key of ours.
- **The legal basis.** The UK's Data (Use and Access) Act 2025 adds an exception to the cookie rule for storage or access used "to collect information for statistical purposes about how the service is used", if the user gets clear and comprehensive information and an easy way to object. Section 112 has been in force since February 2026, and the ICO published final guidance in April 2026. We store nothing on the device for this, and we will offer the objection anyway.
- **IP addresses.** The EU's Court of Justice held in Breyer that "The dynamic internet protocol address of a visitor constitutes personal data" where the site can identify the person with other information. We drop the IP when we derive the country.
- **Google sees use.** Google knows that the account signed in to the app and that files exist. It cannot read them.

## A distributed system to secure

This is the point I find interesting: with static pages, security is spread across whoever serves them. That cuts both ways.

- **Good.** A company running its own copy controls its own host, its own CSP and its own release pin. A breach of one host is not a breach of all.
- **Hard.** Every host is a place the code can be changed. The published hash is how a user tells our release from a changed one, wherever it is served.

## What remains

- **A user who trusts a changed page.** Without an extension or an agent that checks the hash, a user cannot see a change. This is the risk we live with, as every web crypto service does.
- **Google's implicit flow.** Until Google offers PKCE for its browser library, or we add a token exchange, this stays.
- **Metadata.** Google sees that a file exists, its size and when it was shared.
- **The person.** A recipient can forward the decrypted file. Encryption stops at the screen.

## What this does not claim

- **A design review, not a test.** The new send.sgit.ai is beta and in progress; nothing here is a penetration test or an audit.
- **No guarantee.** These controls reduce risk; none removes it.
- **Not legal advice.** The UK statistical exception has conditions; we describe them as we read them.

## Sources

- Browser crypto: [Ptacek 2011, copy](https://gist.github.com/atoponce/e90089cb5a13ef38a7a07f8e64370dab), [Paragon 2019](https://paragonie.com/blog/2019/10/improving-cryptography-javascript-ecosystem), [Meta Code Verify](https://engineering.fb.com/2022/03/10/security/code-verify/), [Cloudflare](https://blog.cloudflare.com/cloudflare-verifies-code-whatsapp-web-serves-users/), [reproducible builds](https://reproducible-builds.org/docs/definition/), [Isolated Web Apps](https://chromeos.dev/en/web/isolated-web-apps)
- Web platform: [SRI, W3C](https://www.w3.org/TR/SRI/), [SRI, MDN](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity), [CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP), [Trusted Types](https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API), [fragment](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment), [Referer](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer), [Slack unfurling](https://api.slack.com/reference/messaging/link-unfurling)
- Web Crypto: [SubtleCrypto](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto), [extractable](https://developer.mozilla.org/en-US/docs/Web/API/CryptoKey/extractable), [AesGcmParams](https://developer.mozilla.org/en-US/docs/Web/API/AesGcmParams), [NIST SP 800-38D](https://csrc.nist.gov/pubs/sp/800/38/d/final)
- OAuth: [RFC 10017](https://www.rfc-editor.org/rfc/rfc10017.html), [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700.html), [Google token model](https://developers.google.com/identity/oauth2/web/guides/use-token-model), [Drive scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)
- Supply chain: [Sansec, polyfill.io](https://sansec.io/research/polyfill-supply-chain-attack), [npm, event-stream](https://blog.npmjs.org/post/180565383195/details-about-the-event-stream-incident), [CISA, ua-parser-js](https://www.cisa.gov/news-events/alerts/2021/10/22/malware-discovered-popular-npm-package-ua-parser-js), [Aikido](https://www.aikido.dev/blog/npm-debug-and-chalk-packages-compromised), [Wiz](https://www.wiz.io/blog/widespread-npm-supply-chain-attack-breaking-down-impact-scope-across-debug-chalk)
- Abuse: [Mozilla, 2020](https://blog.mozilla.org/blog/2020/09/17/update-on-firefox-send-and-firefox-notes/), [Wikipedia](https://en.wikipedia.org/wiki/Firefox_Send), [Google Drive policy](https://support.google.com/docs/answer/148505)
- Privacy: [DUAA Schedule 12](https://www.legislation.gov.uk/ukpga/2025/18/schedule/12), [section 112](https://www.legislation.gov.uk/ukpga/2025/18/section/112), [Osborne Clarke on the ICO guidance](https://marketinglaw.osborneclarke.com/advertising-regulation/new-exceptions-explained-in-ico-final-guidance-on-storage-and-access), [CJEU press release, Breyer](https://curia.europa.eu/jcms/upload/docs/application/pdf/2016-10/cp160112en.pdf)

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#a-threat-model-for-send)

### Builds on

- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.
- [Storage you sign in with: which cloud providers let a browser app log in, store an encrypted file in the user's own account and create a share link, with no server of ours, and what each one allows](storage-you-sign-in-with.md) Google Drive, OneDrive and Dropbox let a web page sign in, store and share with no server of ours; Box, GitHub, pCloud and Nextcloud each have a blocker.

### Continued by

- [Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know](move-the-qr-code-not-the-key.md) Take the key out of the # in SGit Send's links: give people the site and a QR code, sealed to their public key, as pki.sgit.ai already does.
- [Where Send fits: file sizes, encryption, storage, expiry and experience across WeTransfer, SwissTransfer, Smash, Wormhole, Proton, Tresorit, Bitwarden, the one-time secret tools and the new agent tools](where-send-fits.md) Free transfers run from 2 GB to 50 GB, the big services hold the keys, and none stores the file in your own account: the gap the new SGit Send takes.
- [Storage you sign in with: which cloud providers let a browser app log in, store an encrypted file in the user's own account and create a share link, with no server of ours, and what each one allows](storage-you-sign-in-with.md) Google Drive, OneDrive and Dropbox let a web page sign in, store and share with no server of ours; Box, GitHub, pCloud and Nextcloud each have a blocker.
- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 710 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=710)

**Posting this article on LinkedIn?** The cover is [a-threat-model-for-send.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-threat-model-for-send.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (110 of 150 characters): A threat model for Send: with no server and no data of ours, the code the browser runs is the thing to protect

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-threat-model-for-send.html)*
