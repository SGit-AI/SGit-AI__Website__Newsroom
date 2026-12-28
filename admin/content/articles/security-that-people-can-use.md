---
title: "Security that people can use: a secret looks just like the lunch menu, and that is a design problem"
date: 2026-12-28
author: Dinis Cruz
author_url: /about/index.html
summary: As a CISO I always invested in how we communicate security, and in how people use it. What counts is what happens, and not what we wish would happen. There are more than twenty-five years of research about this, and it says that the way something is shown changes what people do. We give people secrets that look like any other file. The pictures that we have been making with SGit Send are an experiment on that problem. This is what the studies say for them and against them, the rules that come out of it, and the test that is missing.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: usability, security, design, ciso, pictures, send, research, article
status: published
---

!shot us-workflow.webp | images/ | The same person, with a design that helps and without it, and the loop to get there. Made with Nano Banana Pro. | figure

## In short {#in-short}

- **What happens is what counts,** and not what the policy says, or what we wish.
- **Design is how something works.** Security often stops at the rule, and leaves the design to nobody.
- **We give people a secret that looks like any other file.** Then we ask them to be careful with it.
- **The research is clear that it can be better.** In one study, 72% of the attacks passed with one way of showing a key, and 6% with another.
- **The research is also a warning about pictures.** An icon next to something is often not seen, or is understood in the wrong way.
- **Good design needs a short loop** between the person with the idea, the person who can change it, and the person who uses it.

## What happens, and not what you wish {#happens}

As a CISO, I always invested quite a bit in communication, and in the usability of our security measures. The reason is practical. You can write a very good policy, and then you look at what people do.

They have work to finish. If the safe way takes ten steps and the other way takes one, you know what you will find. You can call it a problem of the users. I think that it is a problem of the design.

This was written down a long time ago. In 1999, Anne Adams and Angela Sasse studied how people used passwords at work, in a paper called [Users Are Not the Enemy](https://discovery.ucl.ac.uk/id/eprint/20247/2/CACM%20FINAL.pdf). The rules for a good password existed, and they "were rarely communicated to users". People got around what didn't fit their work. The authors asked to have users "treated as partners in the endeavor to secure an organization's systems, not as the enemy within".

## Design is how it works {#design}

In technology we often see UX as the part that makes things look nice. It comes at the end, if there is time. A few companies understand it in another way, and Apple is the one that everybody knows. Steve Jobs [said it in 2003](https://daringfireball.net/linked/2007/01/23/how-it-works): "It's not just what it looks like and feels like. Design is how it works."

You design for the action. What does the person have to do now? What do they need to know to do it well?

Security has this problem more than others. When nobody designs the action, what is left is a form, a training and a check once a year. **That is how security becomes compliance and overhead.** The person can't see what it is for.

## You need a short loop {#loop}

I am being a bit unfair here, because good design is not only a question of wanting it. **You can't have good design without a good CI pipeline.** You need a short way from the person who has an idea, to the person who can make the change, to the person who uses it, and back again.

If a change takes three months, you get one try. So you argue about it in meetings. If a change takes an afternoon, you try it, you watch somebody use it, and you try again. Companies that own the whole chain, from the idea to the product, can do that.

It is what we have now with agents. On 28 December, this newsroom released three versions in one day with articles and prototypes about these pictures, and each one started with something that I had said or seen that day.

## A secret looks like any other file {#same}

!shot us-files.webp | images/ | On the left, you have to know what each name means. On the right, it says what to do. | 1600 | figure

This is the problem that I care about here. We give a secret to a person, and **the secret looks just like another file**. A private key and a public key have the same icon and nearly the same name. One can go to anybody, and the other one to nobody.

It is the same with documents. An investor gets the terms, the budget and a brochure in the same email. Which one can they forward? Which version is this? Who sent it, and is it really from them? The answers may exist, in a policy or in the metadata. The person who has to decide can't see them.

So we ask for a good decision, and we hide what is needed to make it.

## What the studies say {#studies}

There is a whole field about this, called usable security, and it has watched real people. Here are five studies:

!shot us-studies.webp | images/ | Green: the way it is shown made a difference. Orange: people didn't see it, or couldn't use it. | 1600 | figure

- **Encrypted email, 1999.** [Whitten and Tygar](https://people.eecs.berkeley.edu/~tygar/papers/Why_Johnny_Cant_Encrypt/USENIX.pdf) gave 12 people 90 minutes. A third could sign and encrypt a message. A quarter sent the secret with no encryption, and thought that it was encrypted. The program had nice windows and good encryption.
- **App permissions, 2012.** Before you installed an app, Android showed you what it could do. [Adrienne Porter Felt and others](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2012/EECS-2012-26.pdf) found that 17% looked at it. Only 3% could answer three questions about what it meant.
- **Browser warnings, 2013.** [Akhawe and Felt](https://research.google.com/pubs/archive/41323.pdf) counted more than 25 million real warnings. People went past 70% of one kind of warning in Chrome. In Firefox, with another design, it was a third. They conclude that the experience of a warning "can have a significant impact on user behavior".
- **Comparing keys, 2017.** [Tan and others](https://dl.acm.org/doi/10.1145/3025453.3025733) asked 661 people to compare the fingerprints of keys, with an attack in the middle. With one way of showing them, 6% of the attacks passed. With another, 72%.
- **The name of a company, 2019.** Browsers used to show the checked name of a company next to the address. [A team at Google](https://www.usenix.org/conference/usenixsecurity19/presentation/thompson) took it away for some users, and people did much the same as before.

The green ones are good news. The risk was the same, and people did much better with one design than with another.

## It can be rational to ignore us {#rational}

One more paper helps here. In 2009, [Cormac Herley](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/SoLongAndNoThanks.pdf) at Microsoft asked why people reject security advice. His answer is in the title of the paper, "The Rational Rejection of Security Advice by Users".

He counts the time that the advice takes from everybody, and compares it with the harm that it stops. For a lot of advice, the time costs more. **So a person who ignores it may be doing the sums right.**

That changes the question. The question is no longer how to make people follow the rule. It is how to make the safe way take less time than the other one.

## What this means for the pictures {#pictures}

We have been [sending keys, files and labels as pictures](/articles/the-picture-is-the-label.html), and I think that they are a good experiment on this. But the research is hard on icons, so it is good to say it openly.

**A picture can teach the wrong thing.** The encrypted email program of 1999 had pictures of locks, keys and a quill pen. The researchers thought that the quill could mislead people, because it "has nothing key-like about it". A person could think that signing needs a pen, and not their key.

**A sign next to the thing is often not seen.** That is the lesson of 2019.

**People are not good at comparing patterns.** The study of 2017 also found that pictures of keys are fast and easy to understand, and that some work well and others don't.

This gives five rules, and we can check our own work with them:

!shot us-rules.webp | images/ | What we do, and the study or the reason behind it. | 1600 | figure

The first one is where I think that this is different. The padlock of a browser is a sign next to a page. **Here the picture is the thing itself.** You hold it, you send it, and you can't send the file and leave the label at home.

The third one is a rule for us. We draw a small pattern for each key, and it is nice to look at. It should never be the only check. The page has to compare, and then say in words what it found.

## We already use it {#lane}

This is not only an idea. In the [SGit Send](https://send.sgit.ai/) project I wanted a place where I could write to an agent, which we call an append lane. Normally that is a page of instructions, with a long key to copy and an address to paste.

!shot us-lane.webp | images/ | Two pictures went through the chat, and that was the whole setup. | 1600 | figure

I gave the agent my public key from my browser, as an image, with copy and paste. The agent gave me back an image with the append lane, and the public key to write to the vault. That worked really well.

I already find it much more useful than text. I could see what I was sending. I could see what I got back, and what it was for. A public key in a chat is a block of letters, and you can't tell it from a private one. Here the picture says it.

That is one person, who also built the thing. So it is a good sign, and it is not a study.

## The test that is missing {#test}

If what happens is what counts, then we have to go and look. This is a test that a small team can do in a day:

- **Twelve people** who don't work in security.
- **Two folders** with the same eight files. In one they are normal files with normal names. In the other they are pictures with labels.
- **Five questions.** Which ones can you send to anybody? Which one is the current budget? Who can read the terms? Which one has ended? Which one was changed?
- **Three things to measure.** How many answers are right, how long it takes, and what people say while they do it.
- **And a trap.** One picture says public on the front, and the signed label says restricted. Does the person ask the page to check it?

If the pictures don't help, we change them and try again the next day. That is the loop.

Anybody can take this test and change it. If it shows that the pictures don't help, that is useful too.

## For a security team {#team}

You don't need our pictures to start. Take one rule that people don't follow, and do this:

- **Watch three people do the task.** Don't help them.
- **Write down what they see** at the moment when they have to decide.
- **Ask what the screen should have said.**
- **Change that, this week,** and watch three more.

## What this does not claim {#limits}

- **We have not tested these pictures with users.** The studies are about other things, and we use them to choose what to try.
- **The studies are from 1999 to 2019.** Browsers and phones changed a lot since then, and in part because of this work.
- **For the study of 2017 we read the summary,** and not the full paper. For the others we read the papers in part.
- **The memory for pictures has limits.** Pictures are often [remembered better than words](https://en.wikipedia.org/wiki/Picture_superiority_effect), and the effect goes away when they look too much alike.
- **A clear label is not a lock.** It helps a person who wants to do the right thing. It also tells others where the secret is, so [the front has to be chosen with care](/articles/the-picture-is-the-label.html#public).
- **A picture doesn't work for everybody.** A person who doesn't see it needs the same information as text, and that has to be part of the design.
- **The examples in the figures are made up,** and the drawing of the append lane is not the real picture.

## Sources {#sources}

- My voice memo of 28 December 2026.
- A. Adams and M. A. Sasse, [Users Are Not the Enemy](https://discovery.ucl.ac.uk/id/eprint/20247/2/CACM%20FINAL.pdf), 1999. A. Whitten and J. D. Tygar, [Why Johnny Can't Encrypt](https://people.eecs.berkeley.edu/~tygar/papers/Why_Johnny_Cant_Encrypt/USENIX.pdf), 1999.
- C. Herley, [So Long, And No Thanks for the Externalities](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/SoLongAndNoThanks.pdf), 2009. A. P. Felt and others, [Android Permissions](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2012/EECS-2012-26.pdf), 2012.
- D. Akhawe and A. P. Felt, [Alice in Warningland](https://research.google.com/pubs/archive/41323.pdf), 2013. J. Tan and others, [Can Unicorns Help Users Compare Crypto Key Fingerprints?](https://dl.acm.org/doi/10.1145/3025453.3025733), 2017. C. Thompson and others, [The Web's Identity Crisis](https://www.usenix.org/conference/usenixsecurity19/presentation/thompson), 2019.
- D. Caputo, S. L. Pfleeger, M. A. Sasse and others, [Barriers to Usable Security?](https://discovery.ucl.ac.uk/id/eprint/1530502/1/Caputo_Barriers%20to%20Usable%20Security_Three%20Organizational%20Case%20Studies.pdf), 2016. A. P. Felt and others, [Rethinking Connection Security Indicators](https://research.google.com/pubs/archive/45366.pdf), 2016.
- Steve Jobs, in the New York Times in 2003, as quoted by [Daring Fireball](https://daringfireball.net/linked/2007/01/23/how-it-works).
- The first illustration was made with an image model.
