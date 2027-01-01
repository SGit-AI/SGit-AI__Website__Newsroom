# Seven circles and one picture: where SGit Send sits now, who is good at each part, and what we already shipped, sgit.ai

> SGit Send started as a way to send a file that we can't read. Then it got keys, signatures, letters, pictures that explain themselves, and agents that can use all of it. So who do we compete with now? I see seven areas, and there are good tools in each of them. We looked at thirteen, and none of them has all seven. This is the map, corrected after a review, with what is live and what is on trial.

*Source: <https://newsroom.sgit.ai/articles/seven-circles-and-one-picture.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Seven circles and one picture: where SGit Send sits now, who is good at each part, and what we already shipped

# Seven circles and one picture: where SGit Send sits now, who is good at each part, and what we already shipped

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-29 · [article v1.2.0, 5 versions](versions/seven-circles-and-one-picture.md) · [newsroom v0.15.14](https://newsroom.sgit.ai/admin/versions.html) · sgit-sendcompetitive-landscapevennencryptionpkiprovenancesignaturesagentsopen-sourcesovereigntywebxdckeybasedocusignc2papositioningarticle

***Abstract:** SGit Send started as a way to send a file that we can't read. Then it got keys, signatures, letters, pictures that explain themselves, and agents that can use all of it. So who do we compete with now? I see seven areas, and there are good tools in each of them. We looked at thirteen, and none of them has all seven. This is the map, corrected after a review, with what is live and what is on trial.*

Seven areas, some tools that are good at each one, and us in the middle. Made with Nano Banana 3.

**Corrected on 29 December.** The team of SGit Send reviewed this article, and [the review](https://sovereignwebsite.github.io/Issues__Send/issues/send-882/work/cl-1.send.conductor/) found real mistakes. Then we checked the review too. 30 marks in the table are different now: 27 are about the other tools, and in three we had given ourselves too much. Some sentences said more about us than we have, and they are corrected below. The last of the 30, Nextcloud and origin, came one release later, with what SGit Send can open since version 0.2.52.

## In short

- **SGit Send is not only a way to send a file any more.** A picture can now say what it is, who it is from, and what to do with it. Our letters and debriefs do. A normal file picture is signed only when it is for one person whose key you swapped with.
- **I see seven circles:** send it, keys, origin, approve, explains itself, agents, and open.
- **Each circle has good tools,** and some of them are far ahead of us in their part.
- **None of the thirteen that we looked at has all seven.** Delta Chat, with its mini apps, has six of them, and Docusign has five.
- **We have a part in all seven, and not in one picture.** They are different pictures, on more than one of our sites, and the larger part of it is on trial.
- **The seventh is the one that holds the others:** it is open source, it is yours, and you can leave.

## How did we get here?

In February this was a service to send encrypted files. Ten days ago I wrote [where Send fits](where-send-fits.md), and that map had two sides: how large the file can be, and who can read it.

Since then a picture became [a label](the-picture-is-the-label.md), then [a parcel with files in it](the-label-and-the-parcel.md), and today [a debrief](the-debrief-in-a-picture.md) that an agent sends to me and that I can answer. You still send encrypted files and secrets. But the thing that you send can now carry its own story.

So the old map is too small.

## The seven circles

**1. Send it.** A file or a secret goes from me to you. [WeTransfer](https://wetransfer.com/) made this easy for everybody. [Wormhole](https://wormhole.app/), [Proton Drive](https://proton.me/drive), [Tresorit](https://tresorit.com/) and [Bitwarden Send](https://bitwarden.com/help/about-send/) also encrypt it end to end.

**2. Keys.** I know that it is for you, and you know that it is from me. [Keybase](https://keybase.io/) did this in a way that people liked, and then [Zoom bought it](https://keybase.io/blog/keybase-joins-zoom) in 2020. It is still there, with a version from June this year. OpenPGP has been doing it for decades, and Signal and Proton do it for messages and e-mail.

**3. Origin.** Where does this come from, and was it changed? [C2PA](https://c2pa.org/) does it for pictures and films, and [we tried it](content-credentials-debriefed.md). [Sigstore](https://docs.sigstore.dev/about/overview/) does it for software.

**4. Approve.** Somebody said yes to this, and here is the proof. For business that is [Docusign](https://www.docusign.com/products/electronic-signature), and Tresorit has [a signature product](https://tresorit.com/esign) too. For software, [in-toto](https://in-toto.io/) records which steps were done, by whom and in what order.

**5. It explains itself.** You open it, and it shows you what you need, without another program. A web page in one file does this. So does [webxdc](https://webxdc.org/), where you zip a small web app and share it in a chat.

**6. Agents.** An agent can send, open and check, and not only a person. [MCP](https://modelcontextprotocol.io/docs/getting-started/intro) connects an agent to tools, and [A2A](https://a2a-protocol.org/latest/) connects it to other agents. [passwd.page](https://passwd.page/) and [Volta Notes](https://voltanotes.com/agents/) pass secrets to them.

**7. Open, and yours.** You can read the code, run it yourself, and leave. [Nextcloud](https://nextcloud.com/), [CryptPad](https://cryptpad.org/) and [Matrix](https://matrix.org/) are built on this.

## Who has what?

A full circle is a main thing that they do. An open one is a part of it, or on trial.

The same table in words:

- **WeTransfer.** Main: send it. A part, or on trial: approve, agents.
- **Tresorit.** Main: send it, approve. A part, or on trial: keys, origin.
- **Docusign.** Main: approve, agents. A part, or on trial: send it, keys, origin.
- **C2PA.** Main: origin, open. A part, or on trial: keys, approve, agents.
- **Bitwarden Send.** Main: send it, open. A part, or on trial: agents.
- **Volta Notes.** Main: send it, agents. A part, or on trial: open.
- **passwd.page.** Main: send it, agents, open.
- **Nextcloud.** Main: send it, open. A part, or on trial: keys, origin, approve, agents.
- **Proton Drive.** Main: send it. A part, or on trial: keys, origin, open.
- **Keybase.** Main: send it, keys, origin. A part, or on trial: open.
- **Sigstore.** Main: origin, open. A part, or on trial: keys, approve, agents.
- **A2A.** Main: agents, open. A part, or on trial: send it, keys, origin.
- **Delta Chat, with webxdc.** Main: send it, keys, explains itself, open. A part, or on trial: origin, agents.
- **SGit Send, with our other tools.** Main: open. A part, or on trial: send it, keys, origin, approve, explains itself, agents.

The first version of this table was not fair to the others. We had read the main pages, and left empty what we didn't see there. The review went to the page of each maker, with the words for each mark. [All of it is here](https://sovereignwebsite.github.io/Issues__Send/issues/send-882/work/cl-1.send.conductor/), also as data.

We checked its 243 quotes against their pages, and 238 are there word for word. The other five are on pages that a script can't read, and we found the same facts somewhere else from the same makers. In a few places our mark was not the one of the review, because we used the same rule for everybody, and the reviewer then agreed with us:

- **Delta Chat, origin: a part.** Each message is signed, and the proof is checked inside the app. Proton Drive has a part for the same thing.
- **Nextcloud, origin: a part.** With LibreSign, an app that others make for it, a signed PDF says who signed. We had given Docusign and Tresorit a part for the same thing.
- **Docusign, explains itself: empty.** It is a page on their service, and we don't count that for any tool. With the summary that it makes for the signer, somebody else would give it a part.
- **SGit Send, send it: on trial.** The two free ways to send are on trial.

**The rows are not the same kind of thing.** Ours counts several sites, and each of the others is one product or one standard. Alone, SGit Send has no approval.

**Two come close, in different ways.** [Docusign](https://www.docusign.com/products/electronic-signature) has something in five of the seven, and what we didn't find is an open version. Its [MCP server](https://www.docusign.com/blog/developers/docusign-mcp-server-general-availability) is there for any agent. [Keybase](https://keybase.io/blog/crypto) signs files too, and the proof goes with the file. And [Delta Chat](https://delta.chat/en/) has encrypted messages, you connect with somebody by scanning a QR code, it is open source, and it has the webxdc mini apps. They run in a sandbox with no internet at all, and [they say](https://delta.chat/en/2023-05-22-webxdc-security) that it had a security audit by Cure53. It is the same idea as our [ZIP with a viewer](a-zip-with-a-viewer.md), and they had it before us.

The difference is where it lives. In Delta Chat, both people use the same messenger. With us, the picture goes in the chat, the e-mail or the drive that you already have. A browser opens it, on our page or on your own copy of it.

**Three that we missed.** [PrivacyProtect](https://www.privacyprotect.dev/) and [Portable Secret](https://mprimi.github.io/portable-secret/) put a secret or a file in one web page, and [StatiCrypt](https://robinmoisson.github.io/staticrypt/) does it for a whole page. You open the file in a browser, type the password, and there it is, without a page from anybody. All three are open source. For one person who sends one secret, they are nearer to us than Delta Chat, and in one thing they are ahead: the file opens by itself, and our picture needs a page to open it.

**The others take more.** [Wormhole](https://wormhole.app/) goes up to 10 GB, and [Tresorit](https://send.tresorit.com/) has a free page for 5 GB. We stop at 100 MB.

**A2A is the one to watch for agents.** It has files, and cards that say who an agent is and that can be signed. It connects agents that are running. What we have is a thing that stays: you can keep it, forward it, and check it next year.

## What you can open today

These are different pictures, and no single one does all seven. You can open each of them now:

- **1. Send it.** [A file or a folder](https://send.sgit.ai/send/) in a picture, up to 20 MB, or through your own Google Drive, up to 100 MB. [A secret](https://send.sgit.ai/secret/share/) in a picture. [Vaults](https://send.sgit.ai/vaults/) for things that change.
- **2. Keys.** [Your key as a picture](https://send.sgit.ai/keys/), [contacts](https://send.sgit.ai/contacts/), one number to compare, and personas in your browser. You can keep a persona in your own Google Drive too, but [read this first](https://send.sgit.ai/learn/security/): that file has the keys, and it is not encrypted. Google can read it, and so can whoever gets into your Google account.
- **3. Origin.** [A letter](https://send.sgit.ai/learn/what-a-letter-proves/) shows who signed it, and [a page here](https://newsroom.sgit.ai/demos/who-signed-this-picture/index.html) reads who signed a photo.
- **4. Approve.** [The parcel](https://newsroom.sgit.ai/demos/picture-parcel/index.html) keeps each approval. It is an experiment, the files in it are not encrypted, and what it is worth in law is a question for a lawyer. And [the signing page](https://newsroom.sgit.ai/demos/sign-a-document/index.html) has a chain of who vouches for whom.
- **5. It explains itself.** [The debriefs of our own team](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send/debriefs/), and [the ZIP with a viewer](https://newsroom.sgit.ai/demos/a-zip-with-a-viewer/index.html).
- **6. Agents.** [A page for them](https://send.sgit.ai/agents/send/), [sentences to give to yours](https://send.sgit.ai/skills/), and [test agents](https://send.sgit.ai/test-agents/) to try it with.
- **7. Open.** [The code](https://api.send.sgit.ai/) is Apache 2.0, our texts are CC BY, and you can run your own server.

All of it is beta. SGit Send has [a page with every feature and its status](https://send.sgit.ai/about/reality/), and more of them say "trial" there than "shipped". The keys of people and the agents are on trial too. Number 5 started on this site, and since version 0.2.52 SGit Send [opens such a picture](https://send.sgit.ai/open/) too: a signed one with several files, and it says who signed it. It is signed, and not encrypted. The approvals of number 4 are still on this site.

## Why the seventh circle matters

If I ask you to trust a tool with your secrets, your keys and your signature, you should be able to leave it.

- **It runs in your browser.** The picture is made there and opened there. A file goes through us only when you put it on our server, and it is encrypted before. The notes that count visits go there too.
- **Google Drive helps here.** With your own Drive, the file never touches our server, and it is free within the space that you have there. Google doesn't work with us on this.
- **There are no cookies and no ads.** SGit Send counts visits, without knowing who you are, and [you can switch it off](https://send.sgit.ai/about/privacy/). Some of our health sites count visits as well (six of them today), with a random code that lives for 30 days in your browser. One of them, [on its privacy page](https://health.sovereignweb.site/privacy/), says how, and has a way to pause it.
- **There is no lock-in.** You can take the code, the texts and your keys. If we stop tomorrow, a picture with the whole file inside still has it, and you open it with the code. A picture that points to a file on our server or in a Drive needs that file to be there.

It is the same idea as [the sovereign website](the-sovereign-website.md): you own it, and you can move.

## The same map, as a place

I asked for more than one way to draw this. My agents gave the same brief to six image models, with our own drawing and a sheet with the real logos, so that they didn't have to guess them.

Seven islands, and a bridge from each one. Made with GPT Image 2.6; we corrected two flags.

I like the islands. The people on each one are good at what they do, and what we built is the lighthouse in the middle, with the bridges. The words under our name in these pictures were "one picture, all seven", and we changed them.

The same circles as a window. The colours mix where two circles meet. Made with GPT Image 2.6.

- **Three of the six got every name in the right place.** We looked at each name and each logo before we used a picture.
- **Two of them mixed the logos and the names,** so a company had the sign of another one. Those pictures stay with us.
- **One doesn't take pictures as a reference.** It got only the words, and it drew five circles.
- **All ten pictures cost 26.25 credits** on Higgsfield.

## So what do we call it?

Each circle has a name for its market: file transfer, PKI, provenance, e-signature. The middle doesn't have one yet.

What I would say is that it is a way to **send things that can be checked**. By a person, or by their agent. Who sent it, is it whole, who said yes, and what do I do with it.

I would not start with those words for somebody who has a file to send. What that person should see first is in the second article, [a new home for SGit Send](a-new-home-for-sgit-send.md).

## What this does not claim

- **It is our own map.** We chose the circles, and we are in the middle of them. Somebody else would draw it in another way.
- **We read their pages, and we did not test the products.** An empty place can still be our mistake, as many of them were in the first version. Some of the new marks are a judgement, and the review says which.
- **You trust the page each time.** A page that encrypts in your browser comes from a server, and you trust what it sends you. That is true for us too, unless you run your own copy.
- **The review is ours too.** It was made by the agents of SGit Send.
- **The names and logos belong to their owners.** They are here to say who is good at what. None of them works with us on this, or approved it.
- **More circles doesn't mean better.** Docusign and Proton do their part for a very large number of people, with audits and support. We are small, and in beta.
- **There are more tools than these.** We looked at thirteen for the table.
- **One piece is still a design:** the page that says [which of my keys are still good](here-are-my-keys.md).
- **Paying is being connected now,** and SGit Send doesn't have it yet.

## Sources

- [The review of this article](https://sovereignwebsite.github.io/Issues__Send/issues/send-882/work/cl-1.send.conductor/) by the team of SGit Send, 29 December 2026, with the page for each mark, and our own check of it on the same day.
- My voice call and my message of 29 December 2026.
- The pages of each tool, linked above, read on 19 and 29 December 2026.
- Keybase, [the code](https://github.com/keybase/client), version 6.6.3 of 1 June 2026.
- Delta Chat, [the help page](https://delta.chat/en/help), and webxdc, [the home page](https://webxdc.org/).
- A2A, [the specification](https://a2a-protocol.org/latest/specification/), on files and signed cards.
- Proton, [open source](https://proton.me/community/open-source) and [trusted keys](https://proton.me/support/address-verification).
- SGit Send, [what exists](https://send.sgit.ai/about/reality/), read on 29 December 2026 at version 0.2.53.

## Threads

Startups & strategyAgents & policy[This article as a graph →](graphs.md#seven-circles-and-one-picture)

### Builds on

- [Where Send fits: file sizes, encryption, storage, expiry and experience across WeTransfer, SwissTransfer, Smash, Wormhole, Proton, Tresorit, Bitwarden, the one-time secret tools and the new agent tools](where-send-fits.md) Free transfers run from 2 GB to 50 GB, the big services hold the keys, and none stores the file in your own account: the gap the new SGit Send takes.
- [The picture is the label: data classification that you can see, compare and check, with a prototype to try](the-picture-is-the-label.md) What a file is, which version, who it is for, and how careful to be, in a picture that you can read and check. With a prototype.
- [The label and the parcel: one picture that says what is in it, who approved it, and has the files inside](the-label-and-the-parcel.md) A ZIP does not say what it is. A picture does, and it can have the files inside. With signatures, the label becomes a stamp that you can check.
- [The debrief in a picture: you see where things are in the chat, and you open the same picture to see the rest](the-debrief-in-a-picture.md) An agent sends one picture. The front says where we are and what it needs from you, and the presentation is inside. An idea, with mockups.
- [Content Credentials, debriefed: the signed record in a picture, a reader and a writer of 7 KB, and what SGit Send could do with it](content-credentials-debriefed.md) A picture can carry a signed record of who made it. We tried the open format behind it, and made a reader and a writer of 7 KB.
- [A ZIP with a viewer: one picture that opens as a small site, with parts that open only for the right person](a-zip-with-a-viewer.md) Files, a small app that shows them, and a lock for each kind of reader, all in one picture. With a page to try it, and a test with a hostile app.
- [The sovereign website: a pivot brief for agenticcells.ai, what the site says today and what it should say next, sovereignty as the headline, a website you own, control, change and can run anywhere, the deliverables explained, the infographics to draw, five homepage designs to choose from, and the partner programme and examples that already prove it](the-sovereign-website.md) A pivot brief for agenticcells.ai: lead with sovereignty, show the deliverables, draw the infographics, and make five homepage designs.
- [A new home for SGit Send: a prototype of the main pages, what to say first, and when to charge](a-new-home-for-sgit-send.md) A prototype of a new send.sgit.ai that you can press: what to say first, five pages, and a way to charge that is free until we do the work.
- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.

### Continued by

- [The map became the home page: a second design for SGit Send, with one thing to send and four choices](the-map-became-the-home-page.md) We looked at our new home page with the map in our hand, and it was in the wrong place. Here is the second version, and you can press it.
- [A new home for SGit Send: a prototype of the main pages, what to say first, and when to charge](a-new-home-for-sgit-send.md) A prototype of a new send.sgit.ai that you can press: what to say first, five pages, and a way to charge that is free until we do the work.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 775 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=775)

**Posting this article on LinkedIn?** The cover is [seven-circles-and-one-picture.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/seven-circles-and-one-picture.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (110 of 150 characters): Seven circles and one picture: where SGit Send sits now, who is good at each part, and what we already shipped

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/seven-circles-and-one-picture.html)*
