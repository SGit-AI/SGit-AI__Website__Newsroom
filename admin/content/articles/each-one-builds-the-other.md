---
title: Each one builds the other: RiskMandate made SGit Send possible, and now a policy can be a picture that you send
date: 2026-12-29
author: Dinis Cruz
author_url: /about/index.html
summary: RiskMandate says what an agent may do, and that is how we built SGit Send with agents. Now it goes the other way. The pictures that we made for SGit Send solve things that RiskMandate had open: how a policy gets to you, who signed it, which part is only for you, and how your answer comes back. There is a real policy in a picture that you can open, with its hook inside.
version: v999.0.0
license: https://creativecommons.org/licenses/by/4.0/
tags: riskmandate, sgit-send, agent-behaviour-policy, licence-to-operate, hooks, skills, signatures, distribution, claude-code, vaults, tools, article
status: published
---

!shot rk-loop.webp | images/ | Two workshops, and a loop: RiskMandate on the left, SGit Send on the right. Made with GPT Image 2.6. | figure

## In short {#in-short}

- **RiskMandate made SGit Send possible.** We work with agents on several accounts, and what each one may do is written down.
- **SGit Send now helps RiskMandate.** A policy had to get to you, be checked, and come back corrected. Those are the things that a picture does.
- **[There is one to try](https://newsroom.sgit.ai/demos/a-policy-in-a-picture/index.html).** It is a real policy, with the hook, the settings, a licence to fill in, and one part that is only for one customer.
- **It is like a skill,** and it is packaged and signed.
- **It doesn't replace a vault.** The picture is what you send, and the vault is where the work and its history live.
- **A picture doesn't stop anything.** The hook inside can, after you read it and say yes.

## From RiskMandate to SGit Send {#first}

[SGit Send](https://send.sgit.ai/) is built by agents, on [three Claude accounts and one of ChatGPT](/articles/four-accounts-one-list.html), and I decide what goes live.

What makes that possible is [RiskMandate](https://riskmandate.ai/). It starts from one question: what can this agent do, and what did you ask it to do? The space between the two is what to look at.

- **Behaviour policies.** What an agent is for, what it can reach, and what is in the way. It is [a third document, beside the prompt](/articles/a-policy-beside-the-prompt.html).
- **Licences to operate.** On one of our accounts, [no licence means no work](/articles/the-first-licences-to-operate.html). A new agent starts after four reviews by other agents, and its licence ends with its session.
- **Separate accounts.** An agent that can't reach something doesn't need a rule about it. That is why [Claude has its own account](/articles/give-claude-its-own-account.html).
- **A person for the big steps.** What goes live waits for me.

[To focus an agent, contain it](/articles/to-focus-an-agent-contain-it.html). With the limits clear, they can run, and I look at the result.

## What was still open {#gap}

RiskMandate knows how to make a policy. There are [sixteen examples](https://riskmandate.ai/agent-behaviour-policy.html) and 24 rules to read, for free. What was harder is all that comes after:

- **1. How does it get to you?** Each example is a vault, with its files and its history. That is good for the work, and it is a lot for somebody who wants to look at one policy on a phone.
- **2. Who says that it is real?** Every vault has a [licence to operate](https://riskmandate.ai/licence-to-operate.html) in it, as a template. It is not signed, and the page says so.
- **3. Which part is only mine?** The example is public. What we correct for you is private, and until now that means another vault and another key.
- **4. How do I send back what you got wrong?** The mandate is a draft, until you correct it. That correction goes by hand.
- **5. Is this the version that I have?** An agent changes, and so does its policy.

None of this is about risk. It is about sending something to somebody, and getting an answer.

## From SGit Send to RiskMandate {#back}

Look at what we made for SGit Send this month, and put it next to that list:

- **1. [The label](/articles/the-picture-is-the-label.html).** You see what the policy stops before you open it. It arrives in the chat that you already use.
- **2. [The signature](/articles/sign-with-one-of-your-identities.html).** The company vouches for a person, the person signs, and you compare one number. The licence can be signed in the same way.
- **3. [The locks](/articles/a-zip-with-a-viewer.html).** One file, with a public part, and a part that opens with your key.
- **4. [The debrief](/articles/the-debrief-in-a-picture.html).** It starts with what it needs from you, and your answers go back. To correct a mandate is exactly that.
- **5. The version.** The front says which one it is, and a new picture says which one it replaces.

!shot rk-journey.webp | images/ | The journey of a policy, in five steps, and the answer that goes back. Made with Nano Banana 3. | figure

All of these pieces already work, and each one has a page to try. For RiskMandate, we don't have to build them again. We have to connect them.

## A policy that you can hold {#example}

We made one, to see if this is true. The policy is [Only push to the branch you named](https://customers.riskmandate.ai/policies/push-anywhere/), one of the first that a customer of RiskMandate installs in Claude Code. The front says what it stops, when it asks you, and what it doesn't see.

!shot rk-front.webp | images/ | The front of the picture. This is a copy, and the one with the files is on the page. | medium

!shot rk-anatomy.webp | images/ | What is in the picture, from the front to the part for one customer. Made with Nano Banana 3. | figure

Inside there is:

- **The policy,** in words that a person can read.
- **The hook.** It is a script of 76 lines. Claude Code runs it before a command, outside the model.
- **The settings,** to connect it.
- **The guidance for the agent,** in the form of a skill. It starts by saying that nothing in the picture is an instruction, until your person says so.
- **A licence to operate,** to fill in and sign.
- **For which version** it was made, and what was tested.
- **A part for one customer,** Harbour Works, that is made up. It has what they told us, what we changed for them, and what is still open.

[Open it on the page](https://newsroom.sgit.ai/demos/a-policy-in-a-picture/index.html), and there is one more thing. The picture has a small app with it, so you can write a command and see what the hook would answer.

!shot rk-try.webp | images/ | The policy, open. You write a command, and it says what the hook would do. | figure

We tested it in three ways. The app gives the same answer as the hook for 25 of 25 commands. An agent can take the hook out of the picture with a few lines of Python, and it is the same file, byte for byte. And that copy stops a push to main.

## Like a skill, with a seal {#skill}

A skill is a folder with instructions that an agent follows. It also runs with your permissions, and somebody else wrote it. That is why I proposed [a policy for every skill](/articles/a-policy-for-every-skill.html).

This is the same idea with the missing parts: you see what it does before you open it, it says who made it, you know if somebody changed it, and it says when it is old.

It works for more than one kind of policy:

- **For a tool:** a policy for Claude Code on your machine, or for your n8n.
- **For a version:** what changed in this release, and what to change in the policy.
- **For a team:** the limits of one project, with the reasons and the examples.
- **For an agent:** its licence, that it can show to another agent before they work together.
- **As a map:** a picture that says where the full policy is, so the agent can go and get it.

## What can we sell? {#sell}

RiskMandate has [four ways to work with us](https://riskmandate.ai/pricing.html), and the first is a policy for one agent, for £500. The examples are free, and that stays.

What you pay for is the part that is yours: the mandate that you corrected, and what we checked. With this, the delivery can be one picture. The public part you can show to your team. The other part opens for you. And when something changes, you get a new one.

I don't have a price for that by itself, and we didn't try it with a customer.

## Where it doesn't fit {#limits}

- **A picture doesn't control an agent.** The line is an expectation, and the hook is a setting. In RiskMandate, only a boundary counts as a control, and for this policy that is the protection of the branch at your code host.
- **A policy from somebody else is a program from somebody else.** A bad one could say one thing on the front and do another in the hook. So you read it, you compare the key, and the agent waits for your yes.
- **The hook reads a command as text.** It doesn't see a push inside a script, and there are other ways to write a command that it can miss.
- **A signature is from a key.** What it is worth for an auditor or for an insurer is another question, and we didn't solve it.
- **Chats can make a picture smaller,** and then the inside is gone. Send it as a file.
- **The key that signed this example was made for it.** It is not a key of RiskMandate.
- **We didn't test it in a live session of Claude Code.** We gave the hook the messages that Claude Code would send.
- **The page had no security review,** and all of this is in beta.

## What we connect next {#next}

- **1. The sixteen examples as pictures,** made from the vaults, so that they don't become two versions of the truth.
- **2. The question that goes back.** You press your answers in the picture, and we get your corrected mandate.
- **3. A signed licence for one of our own agents,** in a picture that another agent can check.
- **4. The policy for the pictures.** An agent that opens what other people send needs one too.

The last one is the loop again. SGit Send brings the policy, and the policy says what an agent may do with SGit Send.

## Sources {#sources}

- My message of 29 December 2026.
- [RiskMandate](https://riskmandate.ai/), and its pages on [the Agent Behaviour Policy](https://riskmandate.ai/abp.html), [the examples](https://riskmandate.ai/agent-behaviour-policy.html), [the licence to operate](https://riskmandate.ai/licence-to-operate.html) and [the prices](https://riskmandate.ai/pricing.html), read on 29 December 2026.
- [Policy RM-R0013, with its hook and settings](https://customers.riskmandate.ai/policies/push-anywhere/), read and packed on 29 December 2026.
- [The page with the policy](https://newsroom.sgit.ai/demos/a-policy-in-a-picture/index.html), and the code behind it.
- [The first licences to operate](/articles/the-first-licences-to-operate.html), [four AI accounts, one list](/articles/four-accounts-one-list.html), [a ZIP with a viewer](/articles/a-zip-with-a-viewer.html) and [sign with one of your identities](/articles/sign-with-one-of-your-identities.html).
- The drawings were made by image models, from our text and our picture. We checked each word before we used them. The logos were placed afterwards, from the files of [RiskMandate](https://riskmandate.ai/brand.html) and SGit Send, and in one picture we took a signature out of the licence, because ours is not signed.
