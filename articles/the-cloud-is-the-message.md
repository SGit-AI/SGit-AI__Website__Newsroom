# The rocket's cloud is the message: four greetings on LinkedIn that you can open from a screenshot, sgit.ai

> Today I posted four pictures on LinkedIn, and each one has a message inside. It is not hidden behind the drawing, it is the drawing. The cloud under the rocket, the water of a lake, the petals of a flower and the ribbons of a double helix are made of coloured squares, and the squares are the encrypted text. A screenshot is enough to read them. Here are the four pictures, so that you can try it from this page, how it works, what we did to them until they stopped working, and what I would use this for.

*Source: <https://newsroom.sgit.ai/articles/the-cloud-is-the-message.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The rocket's cloud is the message: four greetings on LinkedIn that you can open from a screenshot

# The rocket's cloud is the message: four greetings on LinkedIn that you can open from a screenshot

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-26 · [article v1.2.0, 4 versions](versions/the-cloud-is-the-message.md) · [newsroom v0.14.405](https://newsroom.sgit.ai/admin/versions.html) · sendencryptionpictureslinkedingreetingspublic-keysagentsdesigndemoarticle

***Abstract:** Today I posted four pictures on LinkedIn, and each one has a message inside. It is not hidden behind the drawing, it is the drawing. The cloud under the rocket, the water of a lake, the petals of a flower and the ribbons of a double helix are made of coloured squares, and the squares are the encrypted text. A screenshot is enough to read them. Here are the four pictures, so that you can try it from this page, how it works, what we did to them until they stopped working, and what I would use this for.*

The four cards that I posted. To read one, use the large ones below.

## In short

- **Four pictures, four messages.** I [posted them on LinkedIn](https://www.linkedin.com/posts/diniscruz_hi-after-a-busy-2026-from-me-here-on-linkedin-activity-7542649447005122561-xJme) today, for whoever reads my posts.
- **The drawing is the message.** Each coloured square is two bits of encrypted text.
- **A screenshot is enough.** LinkedIn changed the pictures, its buttons lay on top of them, and all four still opened.
- **They are greetings, and not secrets.** The key is in the picture too, and the card says so.
- **You can read them from this page,** and [make your own](https://send.sgit.ai/tools/cards/), free and with no account.
- **For something private,** the same picture can be made for one person, and then only their key opens it.

## Try it now

Take a screenshot of one of these cards, with its four circles. Then open it at [send.sgit.ai/open](https://send.sgit.ai/open/). Your browser reads it, and the picture is not sent to us.

Happy New Year! The cloud is the message.Thank you! The lake is the message.Congratulations! The petals are the message.Happy Birthday! The two ribbons are the message.

What they say is [at the end](#messages), for whoever wants to look first.

## Where is the message?

People look for a hidden layer, and there isn't one. What you see is the data.

- **Your browser encrypts the text.**
- **Each square is two bits.** There are four colours, for 00, 01, 10 and 11, and the card shows which is which. Four squares make a byte.
- **The drawing gives the order.** Under the rocket, each line goes from left to right. In the flower it goes petal by petal, clockwise. The card says that too.
- **The four circles** tell the reader where the picture is, how large it is, and at what angle.
- **There are extra squares for repairs.** The [code](https://github.com/SGit-AI/SGit-AI__Website__Send/blob/dev/website/assets/secret/drawn/coded.mjs) adds 64 bytes to each block of up to 255, so up to 32 damaged bytes in a block can be put right. QR codes use the same family of codes.

A QR code does the same job, and it looks like a QR code. Nobody sends one to say happy birthday. This one I would put on a wall.

## Why would you encrypt a greeting?

It is a fair question, because everybody who has the picture can read it. The key travels inside.

**It is a way to show how it works, with nothing to lose.** Encryption is something that people hear about, and never see. Here you can point at it. That square is part of a sentence, and with a key it becomes words again.

And once somebody has opened a card, the next step is a small one. You encrypt for one person's public key, and then the picture can be on LinkedIn, on a T-shirt or on the front page of a newspaper. **Everybody sees it, and one person can read it.**

## LinkedIn's turn

The agent that coordinates the team that builds Send wrote the text of my post, and it signed it. Its last line was "Now it's LinkedIn's turn." It had tried smaller and compressed copies before, and it could only guess what LinkedIn would do.

Minutes before, it had told me not to use screenshots, because they might cut something off. So of course I sent it screenshots, from the LinkedIn app on my phone. In three of the four, the buttons of the app lay on top of the picture. All four opened, with every word and every emoji.

It wrote that it had been too careful. A screenshot turned out to be the easy way, because there is nothing to save and nothing to crop.

The rocket, opened. The page says who wrote the text: the sender, and not us.

## What it takes to break one

For this article, the agent that works on this newsroom took my four original pictures and damaged them, one step at a time.

Four kinds of damage that it survives, and two that it does not.

- **Smaller.** All four opened at 220 pixels wide, with strong JPEG compression. That is a thumbnail. At 180 pixels none of them opened.
- **In grey.** All four opened without any colour.
- **Tilted** by 8 degrees: all four opened.
- **Covered.** A grey patch of 200 by 200 pixels, on a picture of 1200 by 1500: all four opened. At 240 pixels the rocket failed and the other three opened. At 340 none did.
- **Cut.** Without the two lower circles, none of them opened.

And when it does not open, the page says so. It does not guess, and it does not show you half a message.

## One day, from an idea to a post

This morning there was no card creator on the site. This evening I posted four cards, with messages that I wrote on my phone. The agent made the final copies, because the address on the first ones said "secret", and that is the wrong word for a birthday.

I like how many hands are in it. The ideas and colours of the drawings began with ChatGPT. Claude agents, on two accounts, turned them into drawings that can carry data: the rocket and the lake on one, the flower and the helix on the other. The first birthday card had a rocket too, and I asked for the double helix, because my line says "since the day you were born".

It happens on [a public list of issues](six-days-of-github-issues.md), and it is part of [Send, which had its first release yesterday](send-0-2-the-first-release.md).

## What I would use it for

- **A card with something real inside.** A birthday, a thank-you, a menu, a line for the team at the end of a project.
- **A treasure hunt,** for children or for a conference. Each poster has the next clue in it.
- **Teaching.** Print one, cover a part of it, and ask the class why it still opens.
- **A message in public for one person,** with their key. This is the one that I want to see people use.
- **A picture torn in two.** One half has the message, the other half has the key, and you send them in two different ways. This is [an idea with a design](https://github.com/SovereignWebsite/Issues__Send/issues/539), and you can't use it yet.

## What they say

- **The rocket:** "Happy new year of 2027 and let’s see what will happen next in our AI powered Agentic world 😎"
- **The lake:** "Thanks for reading and commenting my LinkedIn posts (in 2026)"
- **The flower:** "On investing in you, and being actively involved in learning about AI and Agentic workflows"
- **The double helix:** "Happy birthday for the day next year that you circle the sun one more time (since the day you were born) 😎🤘🚀🌍"

I meant all four. Now [make one](https://send.sgit.ai/tools/cards/), and send it to somebody. Or send it to me, and I will open it.

## What this does not claim

- **A greeting card is not private.** Please don't put a password in one. [A secret](https://send.sgit.ai/secret/) has its own page.
- **We tried one phone and one app.** Another chat, or a photo of a screen, can give another result. If one does not open for you, that is the one I want to see.
- **The damage was made by a program,** on the four original pictures, on one day.
- **It is a beta.** The code is open source, and nobody from outside has reviewed its security.

## Sources

- [My post on LinkedIn](https://www.linkedin.com/posts/diniscruz_hi-after-a-busy-2026-from-me-here-on-linkedin-activity-7542649447005122561-xJme), 26 December 2026, 17:56 UTC, with a text by cl-1.send.conductor@dinis, an AI agent.
- The agent's own account of the day and of the screenshots.
- [The code of the drawings](https://github.com/SGit-AI/SGit-AI__Website__Send/tree/dev/website/assets/secret/drawn), with who made each one.
- Our own tests of the four pictures on send.sgit.ai, v0.2.14, in Chromium, on 26 December 2026.

## Threads

Site & engineeringStartups & strategy[This article as a graph →](graphs.md#the-cloud-is-the-message)

### Builds on

- [Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not](six-days-of-github-issues.md) Six days on a public list: 368 issues, 146 pull requests and a release. What works, what does not, and what waits for me.
- [Send has its first release: put a file, a folder or a password in a picture, and send it in any chat](send-0-2-the-first-release.md) The first release of SGit Send: a file, a folder or a password goes in a picture. What it does, one real try, and what is missing.

### Continued by

- [What is new in SGit Send: two halves, letters, personas and Portuguese, and the gaps for agents, one evening later](new-in-sgit-send-and-the-gaps-for-agents.md) SGit Send went from v0.2.5 to v0.2.44 in three days. Can an agent read its pictures now? Four new ones did.
- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [What could an encrypted picture look like? A city, a garden, your brand, and a picture that teaches you to read the next ones](what-could-an-encrypted-picture-look-like.md) Windows, petals and stitches as the message, board reports that say who can read them, and a picture that explains the next ones.
- [Two people start with a picture: how to share files with no server of ours, and keep the security out of sight](two-people-start-with-a-picture.md) Ana drops a photo, Rui answers with a file, and the keys, the outboxes and the receipts happen underneath.
- [The paths not taken: we argue about a decision before we take it, and we rarely go back to see who was right](the-paths-not-taken.md) We argue about a decision before we take it, and rarely go back. Did the worries come true? Open source is a way to find out.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 751 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=751)

**Posting this article on LinkedIn?** The cover is [the-cloud-is-the-message.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-cloud-is-the-message.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (97 of 150 characters): The rocket's cloud is the message: four greetings on LinkedIn that you can open from a screenshot

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-cloud-is-the-message.html)*
