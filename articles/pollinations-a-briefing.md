# A briefing on Pollinations: models, storage, agents and a sign-in that works from a page with no server, sgit.ai

> Pollinations is an open source service where a person signs in, sets a budget, and a web page can then use models, storage and agents on that person's account. That is very close to how we want SGit Send to work. This is a map of what it has today, what we tested, a proof of concept with the real sign-in and encrypted storage, how our own agents and their behaviour policies fit there, and what to be careful with.

*Source: <https://newsroom.sgit.ai/articles/pollinations-a-briefing.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A briefing on Pollinations: models, storage, agents and a sign-in that works from a page with no server

# A briefing on Pollinations: models, storage, agents and a sign-in that works from a page with no server

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.0.0](versions/pollinations-a-briefing.md) · [newsroom v0.15.32](https://newsroom.sgit.ai/admin/versions.html) · pollinationssgit-sendoauthstorageencryptionagentsagent-behaviour-policyno-serverresearchproof-of-conceptarticle

***Abstract:** Pollinations is an open source service where a person signs in, sets a budget, and a web page can then use models, storage and agents on that person's account. That is very close to how we want SGit Send to work. This is a map of what it has today, what we tested, a proof of concept with the real sign-in and encrypted storage, how our own agents and their behaviour policies fit there, and what to be careful with.*

One page, a key with a limit, and what is behind it. Made with Nano Banana 3.

## In short

- **It has the pieces that we look for.** A sign-in for static pages, with a budget and an end date, and behind it models, storage, agents and sites.
- **Storage works for us, if we encrypt before.** Files stay for 30 days, and every link is public. So they get encrypted bytes, and the key stays in your link.
- **There is [a proof of concept](https://newsroom.sgit.ai/demos/pollinations/index.html).** Sign in, make something, encrypt it, keep it there, and open it as a friend. It also has a pretend account, to try it for free.
- **Our agents can live there.** From a text, or from a GitHub repo, and the person who calls the agent pays. A behaviour policy fits very well around that.
- **Be careful with some things.** No promise on uptime, new terms from this week, and a key that can't switch itself off.

## What is it?

[Pollinations](https://pollinations.ai/) describes itself as open source AI for people who make things. The service is run by Myceli.AI OÜ, a company in Tallinn, and [the code is on GitHub](https://github.com/pollinations/pollinations) with an MIT licence. When I looked, its home page said 11,653 successful requests in the last hour.

We missed it in the first version of [the article about OpenRouter](sign-in-and-bring-your-own-model.md). OpenRouter is one door to many models. Pollinations is that too, and it has more rooms.

Eight parts. In green, the four that matter for us now.

- **1. Models.** Text, pictures, voices, music, video and 3D, with one key. The list had 133 entries for pictures and 335 for text, and many of them need a paid balance. A picture with Z-Image Turbo is $0.004, and 30 seconds of music with Lyria 3 Clip is $0.04.
- **2. Sign-in.** The person approves a page, with a limit. More on this below.
- **3. Storage.** Any kind of file, up to 400 MiB.
- **4. Agents.** Yours, or from other people, called as if they were a model.
- **5. Sites.** Static sites at a name under pollinations.app: five sites, 200 MB, 1,000 files.
- **6. Tools for agents.** 15 MCP servers, from search to ffmpeg. One gives each caller a small private computer, with files that stay.
- **7. Machines.** Linux sandboxes, marked as an early version.
- **8. Money for apps.** An app can add 25% to the price, and keeps that part. It arrives as balance on Pollinations, and not as cash.

## The sign-in and the key

This is the part that I wanted to see working, because all the rest depends on it.

The page has no server and no secret. It sends the person to Pollinations with a budget and an end date, for example $1 and one day. The person can change both there. Then they come back with a code, and the page changes that code for a key. It is [OAuth 2.1 with PKCE](https://github.com/pollinations/pollinations/blob/main/BRING_YOUR_OWN_POLLEN.md), so somebody who sees the code can't use it.

The proof of concept, here with the pretend account. The key panel is on the left.

What the page does with the key:

- **1. It stays in memory.** If you reload, it is gone. You can choose to keep it in that tab, and it is never kept for later.
- **2. The code goes away first.** Before any other script runs, the page takes the code out of the address.
- **3. You see what the key can do.** How much is left, what it spent, when it ends, and what it may make.
- **4. It asks for little.** No access to your profile, your other keys or your machines.
- **5. You see each request.** There is a list of all that left the page, and the key is never in it.

And two limits. A key can't end itself, so "forget" in our page only forgets it here, and to end it everywhere you go to [your keys at Pollinations](https://enter.pollinations.ai/keys). And the documentation says that the last request can go over the budget, because the price is known at the end.

## Can we use it as storage?

Yes, with one rule: all file links are public. Whoever has the link has the file. So for us it is a place for encrypted bytes, and nothing else.

Three places where the same encrypted file can wait for your friend.

In the proof of concept the file is encrypted in the page, with a new key each time. The name and the type of the file go inside too. Pollinations gets a block of bytes with no name. The key goes in the part of the link after the #, which a browser doesn't send to a server. Your friend opens the link, with no account, and the page there decrypts it.

- **It ends by itself.** After 30 days the file is deleted. If somebody opens it in the second half of that time, it stays for longer. For sending something to a friend, I like that.
- **They still see something.** Your account, the size, the time, and the address of who opens it.
- **It isn't an archive.** There is no guarantee on how long, or that it is there tomorrow. The original stays with you.

So the same sign-in gives the model that makes the song, and the place where the encrypted song waits. This closes the loop of [make something, and send it](make-something-and-send-it.md) with one account, and that account is yours.

## Our agents, there

This is the part with more to explore. There are two kinds. A prompt agent is a text of up to 8,000 characters, a model, and a list of tools. A code agent is one file in a public GitHub repo. Both get a name, and then anybody with the right to see it calls it like a model.

Two details are very good for us:

- **The caller pays.** We make the agent, and the person who uses it pays for the use, inside their own budget. We don't need a server, and we don't have a bill that grows with success.
- **The author chooses checks that the caller can't turn off.** For privacy, secrets, and a few more.

Now put [an Agent Behaviour Policy](system-prompts-as-behaviour-policies.md) next to it. A policy says what the agent is for, what it may use, and when it has to ask. On Pollinations, some of those lines are held by the platform, and others are only words:

Seven lines of a behaviour policy, and what holds each of them.

This table is what I would want to see for every agent, on any platform. If a line is held by the platform, you can count on it more than on a sentence in a prompt. If it is only words, you should know that before you give the agent something that matters.

[The licence to operate](give-your-agents-a-licence.md) fits too. Pollinations records the commit that is running, so a licence can be for one commit. When the author syncs a new one, the licence is not for that one, and somebody has to look again.

And the documentation says that the instructions of a public agent may be found out by the people who use it. For our policies that is fine, because they are written to be read. It also means: never put a secret in there.

The first agents that I want there are the small ones that we already have: one that looks at a list of capabilities and writes the first draft of a behaviour policy, one that explains a policy in plain words, and one that turns a debrief into a picture.

## What to be careful with

- **1. It is a third party.** What you write goes to Pollinations and to the maker of the model. The encryption starts after that, when the result is stored or sent.
- **2. The terms are new.** The version that I read is from 25 December, and the privacy page is from the same days. There is no promise that data stays in Europe, and no data processing agreement by default.
- **3. No guarantee on uptime.** So it is one of the doors, next to OpenRouter and Google Drive, and never the only one.
- **4. The name on the sign-in page.** Without registering our app, the page shows our address, and "Unknown app". Registering needs an account, and that is a step for a person.
- **5. The earnings are balance.** 25% sounds good, and it can pay for our own use. It isn't income.

## What was tested, and what wasn't

- **Tested with their real servers:** our page reaches the real sign-in page, the token address refuses a false code, the storage refuses a wrong key, and all of them answer to a page from another site.
- **Tested with a stand-in:** the whole sign-in, a forged answer, an ended key, the encryption, and the friend who opens with the right key and with a wrong one.
- **Not tested:** a real approved sign-in, a real picture and a real stored file. That needs a person with an account, and $1.

## Working together

I see a lot of ways, and these are ideas, because we haven't talked with them:

- **Encrypted files as an example for their users.** Their links are public, and our part is encryption in the browser. The code is there, under Apache 2.0.
- **Behaviour policies for the agents in their list.** It had 90 agents when I looked. A page that says what each one may do, and what holds it, is useful for whoever calls it.
- **SGit Send as one of the apps** that people use with their account.

## Where this comes from

- My two voice memos of 31 December 2026.
- Pollinations: [the site](https://pollinations.ai/), [the API documentation](https://gen.pollinations.ai/docs), its terms, its privacy page and [its code](https://github.com/pollinations/pollinations), read on 31 December 2026. Numbers and prices are from that day.
- [The proof of concept](https://newsroom.sgit.ai/demos/pollinations/index.html), with its code.
- We have no agreement with Pollinations, and they didn't check this.
- Researched, built, written and drawn by Claude, from my memos.

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#pollinations-a-briefing)

### Builds on

- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work
- [You don't have a file to send today: why SGit Send should start with making something](make-something-and-send-it.md) People have no file to send when they find us. So the page should start with making something, and sending it is the last step
- [System prompts as behaviour policies: Claude's published prompt and a leaked ChatGPT one, mapped into rows, a taxonomy of rules, and a JSON file a harness could enforce](system-prompts-as-behaviour-policies.md) Claude's published system prompt as 82 policy rows in eight kinds: 36 could be held by the harness, 21 partly by classifiers, 25 stay with the model.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.

### Continued by

- [Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them](tools-in-a-sealed-frame.md) Agents can build fifty small tools for us. Each one is a sealed file with three words, a behaviour policy and a licence

[All articles](index.md) · [All graphs](graphs.md)

Article No. 794 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=794)

**Posting this article on LinkedIn?** The cover is [pollinations-a-briefing.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/pollinations-a-briefing.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (89 of 150 characters): Pollinations, a briefing: models, encrypted storage and agents from a page with no server

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/pollinations-a-briefing.html)*
