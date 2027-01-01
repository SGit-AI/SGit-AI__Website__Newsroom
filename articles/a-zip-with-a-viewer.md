# A ZIP with a viewer: one picture that opens as a small site, with parts that open only for the right person, sgit.ai

> A ZIP gives you files, and then it is your problem. What if it also had the thing that shows them? We put a small app in a picture, next to the files, and a page runs it in a closed frame. Some files are for everybody, and others open only with the key of the investors or of the lawyer. There is a page to try it, and a test of what a hostile app could still do, with an answer that surprised me.

*Source: <https://newsroom.sgit.ai/articles/a-zip-with-a-viewer.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A ZIP with a viewer: one picture that opens as a small site, with parts that open only for the right person

# A ZIP with a viewer: one picture that opens as a small site, with parts that open only for the right person

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-29 · [article v1.0.0](versions/a-zip-with-a-viewer.md) · [newsroom v0.15.10](https://newsroom.sgit.ai/admin/versions.html) · zippicturesviewerencryptioniframesandboxcspsupply-chainvault-appssgit-sendbusiness-planpen-testtoolsarticle

***Abstract:** A ZIP gives you files, and then it is your problem. What if it also had the thing that shows them? We put a small app in a picture, next to the files, and a page runs it in a closed frame. Some files are for everybody, and others open only with the key of the investors or of the lawyer. There is a page to try it, and a test of what a hostile app could still do, with an answer that surprised me.*

A picture with three compartments behind it. Made with Nano Banana Pro.

## In short

- **A ZIP is a bag of files.** The person who gets it has to open each one, in some program, in some order.
- **We put the viewer in it too.** The picture has the files and a small app that shows them, and a page runs the app.
- **There can be many locks in one picture.** Everybody gets the same file, and each key opens its own parts.
- **The app is a program from somebody else,** so it runs in a closed frame, with no way to call home.
- **A closed frame is not enough.** In our test, seven ways out were still open. We needed three more rules to stop them all.
- **[You can try it](https://newsroom.sgit.ai/demos/a-zip-with-a-viewer/index.html),** with a made-up business plan, or with your own files.

## What is wrong with a ZIP?

I send you a business plan. There is a text, a table, a few pictures and a term sheet. So I send a ZIP.

You see a name and an icon. You save it, you open it, and you get a folder with nine files. Which one is first? What do you need to answer? And the term sheet was for your lawyer, and now everybody who has the ZIP has it.

Earlier today I wrote about [the debrief in a picture](the-debrief-in-a-picture.md). The front says what it is, and a page opens it. When I explained this to another agent, I called it a ZIP with a viewer. This article is about that viewer, and about the locks.

## The viewer comes with the files

The page, with the example open. The menu and the table are drawn by the app in the picture.

There are three things in the picture, behind the front:

- **The files.**
- **An app.** It is one HTML file, with everything that it needs in it. Ours is a reader for text, tables, pictures and films. Yours can be a presentation, a calculator or a game.
- **A list,** that says which file is for whom.

The page checks the signature, and then it gives the app the files that you can open. The app decides how to show them.

If you know [our vaults](how-a-vault-works.md), this will look familiar. A vault can have an app in it, and it opens as a site. So this is a whole vault app that travels as a picture. And it takes me back to the start of SGit Send, when we dropped a folder of pictures on a page, and the page showed them.

## Many locks, one file

The same file for everybody, and a different view for each key.

Each locked file has its own key. That key is then locked again, one time for each group that can open it. So the term sheet is in the picture once, and two different keys open it.

- **Everybody** reads the idea, and sees that there is more.
- **The investors** put in their key, and the numbers open.
- **The lawyer** has another key, and gets only the term sheet.

The names of the locked files are locked too. You see that there is a file for the investors, and its size, and not that it is called "Month by month".

You send the key in another way than the picture. If both are in the same chat, the lock is a decoration.

## A program from somebody else

Now look at it from the side of the supply chain. I ask you to open a picture, and there is JavaScript in it. Would you?

With normal software, a program loads other programs from the internet, and tomorrow they can be different. Here the app is a fixed file. It is signed together with the files, and it can't load anything. What you got is what I made.

But you don't know if I am honest. So the page has to treat the app as hostile. It runs in an iframe with no origin. MDN says that such a frame is seen as [being from a special origin](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) that never matches ours, so it has no cookies, no storage, and no access to the page around it.

I thought that this was the whole answer. We tested it with an app that tries to send your files out:

Ten ways out, and what it takes to stop them.

- **1. The closed frame** protects the page around it. It does not stop the app from talking to the internet.
- **2. Rules inside the frame** (a content security policy) stop all of the normal requests.
- **3. A rule on our own page** is needed too, because the app could send the frame to another address, with your data in the address.
- **4. WebRTC,** the thing for video calls, was not stopped by any of these. In Chromium, we had to take it away before the app starts.

With all four, nothing came out. An inner frame didn't help the app to get WebRTC back.

**So the app sees the files that you opened, and it has nowhere to send them.** That is the part that I find powerful. You can run a program from somebody that you don't trust, on data that is secret, and the damage that it can do is small.

If the content doesn't need a program, there is an easier and safer way: run no program at all. This is the rule for our own debriefs now, also when we know who signed them.

## Where I would use it

- **A business plan.** The idea for everybody, the numbers for the investors.
- **A term sheet.** For both sides, and with a part for each lawyer.
- **A pen test report.** The summary for the board, the details for the team that has to fix it, and the app shows them by risk. The front can say that it is restricted, and what to do with it.
- **A set of medical images,** with the viewer that they need. Today that is often a disc with a program on it.
- **A story or a course,** where a new part opens with the next key.
- **An identity.** A card with my public keys that everybody can read, and a part that only a company can open. That connects to [signing with one of your identities](sign-with-one-of-your-identities.md), which is the other half of this.

In all of these the picture does two jobs. It tells people what they have, and it brings the tool to look at it.

## What we checked

- **We flipped 4,538 bits** in a picture with files and an app. The page refused 3,754 of them. The other 784 were in the bookkeeping of the ZIP, like the date of a file, and the files, the names in the page and the texts were the same.
- **A wrong key opens nothing,** and the page says so.
- **We made a hostile picture** with the page itself, and opened it there. The app tried its ten ways, and nothing came out.
- **It works at the width of a phone,** in Chromium.

## What this does not claim

- **It is an experiment, with no security review.** Don't put real secrets in it.
- **We tested the frame in Chromium only.** Safari and Firefox can be different, and a mistake in a browser can open the frame.
- **An app can still lie.** It can show a wrong number, or ask you for a password. It has nowhere to send it, and you should still not type it.
- **An app can be slow on purpose,** and then you have to close the page.
- **You can't take a key back.** Who opened a file has it, and the picture stays the same.
- **The names of the groups can be read by everybody.** "For the lawyer of the buyer" already says a lot.
- **It has to be sent as a file.** Many chats make pictures smaller, and then only the front arrives.
- **The other person needs our page,** or another one that knows this format. Without it, they can unzip the open files.

## Sources

- My voice memo of 29 December 2026.
- MDN, [the iframe element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe), on sandbox and the origin.
- Our earlier articles: [the debrief in a picture](the-debrief-in-a-picture.md), [the label and the parcel](the-label-and-the-parcel.md), and [a picture that is also a ZIP](a-picture-that-is-also-a-zip.md).
- Our tests: [the notes](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/admin/notes/2026-12-29__a-zip-with-a-viewer).

The code is under Apache 2.0, and the text and pictures are under CC BY 4.0.

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#a-zip-with-a-viewer)

### Builds on

- [The debrief in a picture: you see where things are in the chat, and you open the same picture to see the rest](the-debrief-in-a-picture.md) An agent sends one picture. The front says where we are and what it needs from you, and the presentation is inside. An idea, with mockups.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.
- [Sign with one of your identities: a key for today, that I vouch for, that my company vouches for](sign-with-one-of-your-identities.md) My company vouches for me, I vouch for a key that ends tonight, and that key signs the document. With a page to sign and check, in one picture.
- [The label and the parcel: one picture that says what is in it, who approved it, and has the files inside](the-label-and-the-parcel.md) A ZIP does not say what it is. A picture does, and it can have the files inside. With signatures, the label becomes a stamp that you can check.
- [A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers](a-picture-that-is-also-a-zip.md) A picture program starts at the front, and a ZIP program at the end. So one file can be both. We tried it with 15 ZIP readers, and with Shakespeare.

### Continued by

- [Sixteen policies, sixteen pictures: the RiskMandate templates, each one in a signed picture that you can open and correct](sixteen-policies-sixteen-pictures.md) What can your agent do, what did you ask for, and what is in the way? Sixteen policies, each one in a signed picture that you can open and correct.
- [Each one builds the other: RiskMandate made SGit Send possible, and now a policy can be a picture that you send](each-one-builds-the-other.md) RiskMandate is how we built SGit Send with agents, and now a policy can be a signed picture, with its hook and its licence inside. There is one to try.
- [The debrief in a picture: you see where things are in the chat, and you open the same picture to see the rest](the-debrief-in-a-picture.md) An agent sends one picture. The front says where we are and what it needs from you, and the presentation is inside. An idea, with mockups.
- [Seven circles and one picture: where SGit Send sits now, who is good at each part, and what we already shipped](seven-circles-and-one-picture.md) Send, keys, origin, approve, explains itself, agents, open: a map of seven areas, who is good at each one, and the part that we have in all of them.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 772 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=772)

**Posting this article on LinkedIn?** The cover is [a-zip-with-a-viewer.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-zip-with-a-viewer.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (107 of 150 characters): A ZIP with a viewer: one picture that opens as a small site, with parts that open only for the right person

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-zip-with-a-viewer.html)*
