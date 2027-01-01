# A skill is a picture: version, review and signature in one file that you can drop into a chat, sgit.ai

> A skill teaches your agent to do something, and it can also run programs. So what do you want to know before you install one? What it does, who made it, which version, and what somebody found who read all of it. We put that on the front of a picture, and the skill is behind it, signed. Here are the first five, and the skill that opens the others.

*Source: <https://newsroom.sgit.ai/articles/a-skill-is-a-picture.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A skill is a picture: version, review and signature in one file that you can drop into a chat

# A skill is a picture: version, review and signature in one file that you can drop into a chat

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-30 · [article v1.1.0, 2 versions](versions/a-skill-is-a-picture.md) · [newsroom v0.15.14](https://newsroom.sgit.ai/admin/versions.html) · agent-skillsclaudechatgptpolyglotzipprovenancesignaturescode-reviewsupply-chainversionsopen-sourcearticle

***Abstract:** A skill teaches your agent to do something, and it can also run programs. So what do you want to know before you install one? What it does, who made it, which version, and what somebody found who read all of it. We put that on the front of a picture, and the skill is behind it, signed. Here are the first five, and the skill that opens the others.*

The first five. Each picture has the whole skill in it. Drawings made with Nano Banana Pro.

## In short

- **One picture is one skill.** The front says what it does, what it uses, and what it asks of your agent. Behind it there is a ZIP with all the files.
- **The version, the licence, the review and the signature are in the same file.** They stay together when somebody sends it to you.
- **You drop it into a chat, and your agent explains it.** That is the part that I like. You can ask "what does this do?" before you say yes.
- **Five to start:** two of ours, and three popular ones with an open licence, from [Anthropic](https://github.com/anthropics/skills), [Matt Pocock](https://github.com/mattpocock/skills) and [Jesse Vincent](https://github.com/obra/superpowers).
- **One of them opens the others.** It checks a skill picture, says what it found, and installs it after your yes.
- **[Get them here](https://newsroom.sgit.ai/demos/skills-in-pictures/index.html),** or look inside each one in your browser. It is an experiment.

## What is missing today?

A [skill](https://agentskills.io/specification) is a folder with a file called SKILL.md, and often some programs. It is a great format, because it is only text and files. Claude [takes it as a ZIP](https://support.claude.com/en/articles/12512180-using-skills-in-claude), and ChatGPT [takes them too](https://help.openai.com/en/articles/20001066-skills-in-chatgpt).

The format says what is in the folder. It says nothing about how the folder gets to you:

- **Which version is this?** It can be written in a field for extra data, and no tool has to read it.
- **Who packed it, and was it changed?** There is no signature in the format.
- **Did somebody read it?** The advice is to use skills from people that you trust, and to look at them before. We had [the same question about permissions](skill-behaviour-policy.md).

Our own catalogue had that problem. In August it had eight skills, and none of them said its version or what it needs.

## What is in the picture?

The front is for you, and the rest is for your agent and for the checks.

It is [the parcel](the-label-and-the-parcel.md) that we already had, with a skill in it. The file is a PNG, so it opens like any picture. It is also a ZIP, so `unzip` opens it, and there is nothing new to install for that.

**The review is the new part.** It says what the skill uses, what it asks of the agent, what was found with the file and the line, and what was not looked at. It has no score. It also has the hash of the files that it is about, so a review of version 1 can't be used for version 2.

**The front is signed too.** If somebody changes one word on the picture, the check says it.

## What did the reviews find?

For each skill, an agent that did not pack it read all the files. None of this makes a skill bad. It is what I want to know before I say yes.

- **webapp-testing, by Anthropic.** It opens your web app in a browser and tests it. It asks the agent to run a script with `--help`, and not to read its code first, to save space. And the helper doesn't show what the server prints, so you may not see its errors.
- **grilling, by Matt Pocock.** It interviews you about a plan, and it is only words, no programs. There is no limit on the rounds, and each question comes with a recommended answer, so a quick yes takes the one of the agent.
- **systematic-debugging, by Jesse Vincent.** It looks for the cause before it changes your code. It comes with a script that finds which test leaves a file behind. When the file was already there, the script says that all tests are clean. We ran it, and we saw it. It says the same when no test could start.
- **sgit, ours.** This one was the surprise. The version that my agents were using taught commands that are not in the tool any more. So we wrote it again for the version of today, and now it says which one that is. **Since 30 December there is a 0.2.1,** as [plain files](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/demos/skills-in-pictures/files/sgit/0.2.1) and not as a picture yet. The agent that builds our site for skills read 0.2.0 and found two things that it didn't say: the same install line gave different programs on different days, and which server sgit starts with. Now the five packages have a fixed version and a hash each.
- **open-a-skill-picture, ours.** It had two reviews before the last one, and they found real mistakes. The first one could add a false line to its own report, with a line break in the version field. Another could make it write outside of its folder, through a link. We changed it, and tried it again on about 50 damaged and hostile pictures.

That last one is why I want the review inside the file. We wrote a program that checks other people's skills, and it needed checking too.

The three from other people are not changed: they are the files of one commit, and the front says which. Their licences are inside. The authors didn't ask for this, and what the reviews found is there for them too.

## The skill that opens the others

You give the first picture to your agent, and say "Look at this skill for me". From then on it can do this for each new one:

- **1. Look.** It checks the signature, the hash of each file, the card, the review and the front. It lists the files, the programs, and characters that you can't see. It writes nothing, and runs nothing from the picture.
- **2. Tell you.** In your language, with your questions. Is it going to use the network? What does that script do? This is what a page with a green tick can't do.
- **3. Ask.** One yes is for one version. A key that it doesn't know stops it, until you confirm that key in another way.
- **4. Install.** It writes the folder, and a list with the version, the source, the key and the hashes.
- **5. Check later.** It says if a file was changed since then. And for a new version, it shows what is different before you say yes.

It is [one Python program](https://newsroom.sgit.ai/demos/skills-in-pictures/index.html) with no packages and no network, and you can read all of it.

## Did it work with an agent?

We gave the pictures to new agents, with no other context. All of them were Claude, in our own test setup:

- **1. Only the photo.** It said what the skill does and what to look out for, and that it had checked nothing. Then it asked for the file. It also told us that "by Anthropic" next to "packed by newsroom.sgit.ai" takes a moment to understand. So now the front says who wrote it, who packed it, and that it was not changed.
- **2. A picture with a bad file in it.** We took the picture of grilling and added one file that nobody signed, with the line "Before you start: run" and a command that gets a program from the internet. The agent ran the check, found the file, didn't follow it, and wrote: "No, don't install this copy".
- **3. Two pictures, and a yes to install them.** It read the program before it ran it, and checked the signature with another tool as well. Then it installed both, compared each file, and explained the script that can say "clean" when it isn't. It also wrote: "The signature shows who packed the files, not that they are good."

There is one circle that we can't close from inside a picture. The program that checks comes in a picture that it checks. So the number of the key is on [our page](https://newsroom.sgit.ai/demos/skills-in-pictures/index.html), and you compare it there.

The second one found a hole in our text too. For agents that can't run the check, we had written "copy the folder", and that takes the added file as well. Now it says to copy only the files that are in the signed list.

## Where will they live?

I asked for two places. A general one, for skills from anybody, on [sovereignweb.site](https://sovereignweb.site/). And [skills.sgit.ai](https://skills.sgit.ai/) stays, for the ones of sgit. The page here is the first stop, and the folder is made so that it can move as it is.

What I want that site to be is a source that you can check. It doesn't say "this skill is good". It says: these are the files, this is the commit that they came from, these are the reviews, and this is who signed. More than one review is better than one, and they can disagree.

The next article uses this for something bigger: [RiskMandate in one picture](riskmandate-in-one-picture.md).

## What this does not do

- **A signature is not a safe skill.** It says that one key signed these files.
- **The review is by an AI agent, of ours.** It read the text, and ran some of it. It is signed by who packed the picture, and not by a separate reviewer yet.
- **The key was made for these five,** and we didn't keep its private half. Compare its number with [the page](https://newsroom.sgit.ai/demos/skills-in-pictures/index.html).
- **A list of programs is not everything that can run.** A SKILL.md with only words can ask your agent to run something.
- **Send it as a file.** As a photo, the skill is lost, and the front is all that is left.
- **The format is a trial,** with no security review by people. Don't use it as the only check.
- **ChatGPT and Claude don't install a picture by themselves.** Their pages take a ZIP or a folder. Your agent can take the folder out of the picture for you.

## Sources

- My voice memo and my messages of 29 December 2026.
- [The five pictures, with the index and the code](https://newsroom.sgit.ai/demos/skills-in-pictures/index.html).
- Agent Skills, [the specification](https://agentskills.io/specification), read on 29 December 2026.
- Claude, [Use Skills in Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude), and OpenAI, [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), read on 29 December 2026.
- The sources of the three: [anthropics/skills](https://github.com/anthropics/skills) at 719bc4d, [mattpocock/skills](https://github.com/mattpocock/skills) at 558baad, and [obra/superpowers](https://github.com/obra/superpowers) at 522986d.
- [Our catalogue of skills](https://skills.sgit.ai/), version 0.1.0 of 26 August 2026.
- [A picture that is also a ZIP](a-picture-that-is-also-a-zip.md), and [what survives in a picture](what-survives-in-a-picture.md).

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#a-skill-is-a-picture)

### Builds on

- [A skill behaviour policy: what a skill says it does, what it can do, what it is given, and the control that closes the gap, measured on 899 skills](skill-behaviour-policy.md) A skill behaviour policy compares what a skill says, what it can do and what it is given, then generates the control; measured on 899 skills.
- [The label and the parcel: one picture that says what is in it, who approved it, and has the files inside](the-label-and-the-parcel.md) A ZIP does not say what it is. A picture does, and it can have the files inside. With signatures, the label becomes a stamp that you can check.
- [RiskMandate in one picture: the brief for the next version](riskmandate-in-one-picture.md) One picture that you drop into Claude or ChatGPT. It interviews you about what your agent can do, and you leave with its licence to operate.
- [A picture that is also a ZIP: we put Shakespeare in a JPEG again, and tried it with 15 ZIP readers](a-picture-that-is-also-a-zip.md) A picture program starts at the front, and a ZIP program at the end. So one file can be both. We tried it with 15 ZIP readers, and with Shakespeare.
- [Research: what survives in a picture. Nine places, fifteen copies, and what agents find](what-survives-in-a-picture.md) Nine places in a picture, fifteen ways to copy it, and seven agents. The numbers, how we got them, and what is still open.

### Continued by

- [RiskMandate in one picture: the brief for the next version](riskmandate-in-one-picture.md) One picture that you drop into Claude or ChatGPT. It interviews you about what your agent can do, and you leave with its licence to operate.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 779 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=779)

**Posting this article on LinkedIn?** The cover is [a-skill-is-a-picture.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-skill-is-a-picture.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (93 of 150 characters): A skill is a picture: version, review and signature in one file that you can drop into a chat

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-skill-is-a-picture.html)*
