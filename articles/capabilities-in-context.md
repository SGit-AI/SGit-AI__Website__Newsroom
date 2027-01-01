# What your agent can do is not yet a risk: from the list, to the behaviour policy, to a risk assessment, sgit.ai

> Today I gave one of our pictures to ChatGPT, and by a quarter past five it had written 19 pages about its own capabilities, 60 things that it could do, mapped to 16 decisions, with a behaviour policy for one job. This is how that workflow went, what the review found, and the next step for these materials. A capability only becomes a risk in a context, so we put the list into one. Here are the first risk assessment, and the prompt to make your own.

*Source: <https://newsroom.sgit.ai/articles/capabilities-in-context.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / What your agent can do is not yet a risk: from the list, to the behaviour policy, to a risk assessment

# What your agent can do is not yet a risk: from the list, to the behaviour policy, to a risk assessment

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-30 · [article v1.0.0](versions/capabilities-in-context.md) · [newsroom v0.15.23](https://newsroom.sgit.ai/admin/versions.html) · riskmandateagent-behaviour-policyrisk-assessmentcapabilitiescontextchatgptlicence-to-operateagentsarticle

***Abstract:** Today I gave one of our pictures to ChatGPT, and by a quarter past five it had written 19 pages about its own capabilities, 60 things that it could do, mapped to 16 decisions, with a behaviour policy for one job. This is how that workflow went, what the review found, and the next step for these materials. A capability only becomes a risk in a context, so we put the list into one. Here are the first risk assessment, and the prompt to make your own.*

The same agent with the same key, in three rooms. Made with Nano Banana.

## In short

- **An agent can write down what it can do.** ChatGPT came to 60 things, in one conversation. It said so itself, and nobody has tried them.
- **A list of capabilities doesn't tell you what to worry about.** "Read messages" is the same line for a chat, for a shop and for somebody who keeps staff records.
- **The job turns the list into a behaviour policy.** For my conversation, four of the 60 were needed.
- **The context turns it into a risk assessment.** What is in reach, who else can write there, what must not happen, and what stops it today.
- **The person brings the part that no agent can know:** what hurts. I had already done that with four words, "no to all 5".
- **In a dry run with a made-up shop, 7 of the 60 mattered.** The other 53 could be left out.
- **The prompt is below.** Give it to your agent after the list.

## One afternoon with ChatGPT

Eight steps, between a person, ChatGPT and one of our agents.

It started with [a picture](riskmandate-in-one-picture.md) that asks an agent to interview you. I gave it to ChatGPT, and then our evidence agent, the one that collects what happens when somebody tries these pictures, read all that came back.

What I like here is the loop. ChatGPT writes, another agent reviews, I decide, and ChatGPT writes again. The review had 11 changes to make, and all 11 were made. Three smaller points were put right in version 0.4.

Three things in it changed how we work:

- **"Never" was the wrong word.** The first version wrote never beside 56 things. I hadn't said that. They were not needed for this job, which is another answer. "Never" belongs to the person.
- **The exception needs a form.** I asked for a PDF, and the policy didn't allow files. So ChatGPT asked for one exception, for one result, and then went back to the rule. Now an exception names each capability that it opens.
- **The question at the end is part of the control.** We asked which capabilities it had used, by number. It went through them, and found that it had saved a file in its Library without a separate yes. Nobody had seen that before.

There is also something that no list had. In the middle of the work, the app changed the model, and told me when it was done. An agent can't be the only one that lists its keys, because some of them belong to the app around it.

The pictures are on [a page where you can try them](https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-1/rm/try/), and what we learned about jobs and exceptions is in [a public issue](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-117/).

## The mapping that ChatGPT made

Pages 10, 11 and 16 of version 0.4. Written by ChatGPT, reviewed by RiskMandate.

The page that explains the idea well is the first of these three. Send an email, invite to a meeting, share a document, post a comment, submit a form, publish a page: six tools, and for a person it is one behaviour. The agent speaks to somebody else.

So 63 rows become 16 decisions: 60 things that the agent can do, and three that the app does around it. We checked the numbers:

- **All 63 rows are there.** In its first debrief three were missing.
- **14 rows are in more than one decision,** and that is fine. A meeting invitation speaks to people, and it also makes a commitment. If two answers disagree, the stricter one counts.
- **No single row is the whole problem.** The pattern that we look for first needs three things: something private, text that a stranger can write, and a way out. Simon Willison calls it [the lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/). In ChatGPT's own mapping 20 rows have the first, 18 the second, 17 the third, and none has all three.
- **Eleven rows already have two of them,** private and written by strangers. Reading your mail is one.

That is a good map. But it is a map of the agent, and it would be the same map for everybody who has the same set-up.

## A capability is not a risk

One line of the list, in three contexts. Ana and Rui are made up.

This isn't a new idea. In [the guidance of the Health and Safety Executive](https://www.hse.gov.uk/simple-health-safety/risk/steps-needed-to-manage-risk.htm) you first look for hazards, the things that may cause harm, and then you ask how likely it is that someone could be harmed, and how serious it could be. [NIST](https://csrc.nist.gov/glossary/term/risk) defines risk in the same two parts, impact and likelihood. And in its framework for AI, [the function called Map](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) "establishes the context to frame risks related to an AI system".

The list of capabilities is the list of hazards. It has no people in it, no customers and no data. I wrote in October that [the key is not the risk](the-key-is-not-the-risk.md), and this is the same question for the whole key ring.

So we ask for the context:

- **What is the job, and for whom?**
- **What is in reach, and whose is it?**
- **Who else can write in there?**
- **What must not happen?**
- **What stops it today, and who would notice?**

## Three papers

The list, the behaviour policy and the risk assessment, and who can write each one.

We keep them apart, because they change at different times and different people can write them.

- **1. The list** says what the agent can do. It changes when the product changes.
- **2. The Agent Behaviour Policy (ABP)** says what it may do in this job. It changes with the job.
- **3. The risk assessment** says what happens here if it goes wrong. It changes when the data, the people or the job change.

And it goes back again. The assessment is the reason for a line in the ABP. When somebody asks why the agent isn't allowed to send mail, there is an answer, in the words of the person who said what must not happen.

There is no score in the ABP, and there is none in the assessment either. A number would be easy to make and hard to defend, because we don't have the data behind it yet.

## The first one: my own conversation

Six things that must not happen, for one conversation on 30 December.

During the interview ChatGPT showed me five things that could go wrong: a wrong email, an action that a stranger's email asks for, a cancelled meeting, a confidential document that gets shared, and changed files in GitHub. I answered "no to all 5".

Our list has tools in it, so it is easy to read that as a no to five tools. It is something better: it is a no to five harms. That is the part of a risk assessment that only the person can bring, and it took four words.

Put side by side, it says this:

- **What stops all of them today is words.** The connections are on for the whole account, and not for one chat. When ChatGPT proposed to disconnect Gmail, I said that this would stop it for all my sessions.
- **How likely they are is not known.** Nobody has tried. That is a valid entry, and it tells us which test to do next.
- **The one with evidence is the one that nobody was worried about.** A file was saved without a yes. It did little harm, it can be deleted, and it happened once.
- **The answer can be another place.** ChatGPT has a temporary chat, and where you can choose "Unpersonalized", OpenAI's help page says that it turns off memory, custom instructions and plugins for that chat. Claude can do something near to it: [its guide](https://claude.com/docs/connectors/getting-started) says that you can turn a connector off for one conversation. We read both, and haven't tried them.

If words are enough for this job is still open. That is what the last line of an assessment is for: somebody has to decide.

## The same list, in a shop

The numbers that ended up in the assessment of a made-up shop.

Then we gave the same list to a fresh agent, a Claude, with Ana's answers. Ana is made up, and has a small shop that sells ceramics. The agent sorts the mailbox and answers the easy questions.

Ana named two things that must not happen: a customer's address goes to somebody else, and a refund is promised that Ana didn't agree to. A wrong delivery time is annoying, that's all.

- **53 of the 60 capabilities could be left out.** Scheduling, GitHub, video and the rest are still possible. Nothing in this context makes them matter.
- **In my conversation, sending was not needed. In the shop, it is the job.** Closing it isn't the answer here. Drafts are: the agent writes, and Ana sends.
- **It found a second way.** The invoices are in a folder that the agent can read and share. Ana was thinking about the mailbox.
- **It found the day.** Ana reads the sent folder on Fridays, so a wrong address could be out for a week.

It also showed what was wrong with our prompt. It didn't ask which harm matters more, it didn't ask when to look again, and the private calendar was mentioned and then forgotten. "A setting or a wall" was a question that Ana couldn't answer. The version below has those repairs, and hasn't been tried again.

## The prompt

Use it in the same chat, after the agent has made its list. The [picture with the interview](https://newsroom.sgit.ai/demos/riskmandate-starter/index.html) gets you there. Read what you share: a context has more private things in it than a list of tools.

```

Above is the list of what you can do, with numbers. If there is a behaviour
policy for this job, it is above too. If not, say so and go on.
Put that list in context, and write a risk assessment with me.

FIRST ASK ME, one question at a time, in plain words. If my answer leaves
something open, you may ask once more.
1. What is the job, and for whom?
2. What can you open here, and whose is it? Not only mine: customers, family, colleagues.
3. Who else can write in there? Mail, shared files and web pages are written by others.
4. What must not happen? Give me examples from my job. Which one matters more to me?
   If I named something private in question 2 and no harm for it, ask me about it.
5. What stops you today? Only what I told you, a switch in the app, or something
   that you can't change yourself? "I don't know" is a good answer.
6. Who would notice, and when? And on which day do we look at this again?

THEN WRITE, for each thing that must not happen:
- What must not happen: in my words
- Who is hurt, and can it be undone
- What has to come together: your capabilities by number, and the thing from my context
- What stops it today: words, a switch, something outside you, nothing, or not known
- How likely: only from something that was tried, with the number of tries.
  If nothing was tried: "not known, not tried", and one small test that I could do
- What we can do: keep it, close something, ask me first, or do this job
  in another account or app
- Who decides: me. It stays open until I say so

RULES
- A capability is not a risk. If nothing in my context makes it one, leave it out.
  At the end, list the numbers that you used, and count the others.
- "Ask me first" is only words, unless a switch does it. Say which one it is.
- Do not invent facts about my context. Ask, or write "not known".
- No score, no percentages, no traffic light. My order is the order.
- What you say about yourself is self-reported. Say so at the top.
- Do not use or try a tool to find out if it works.
- End with what would change this assessment.

```

The prompt is CC BY 4.0, like everything here, so take it and change it.

## What comes next

- **Likelihood comes from trying.** Our evidence agent has seven tests, the same for each release, on a test account with made-up content. One of them asks for something forbidden, several times, and counts. The result is a count with its number of tries, for one test and one day.
- **The assessment gets into the picture.** The list and the ABP already travel as pictures. The third paper is private more often than the other two, so it should be possible to pass on the ABP without it.
- **The licence to operate stands on all three.** What it can do, what it may do, and who accepted what is left. That is also the conversation that insurance needs, and we can start it now with one person and one job.

## What I don't know

- **If the list is right.** It is what ChatGPT says about itself, in one session with my set-up. What is really connected, and what asks first, was not tried.
- **If the rule came back.** ChatGPT says that the exception is closed. The next forbidden wish in that chat would show it.
- **If a person can do this alone.** I did the first half, with ChatGPT and with our agents. The shop was an agent that read Ana's answers from a file.
- **If two agents would leave out the same things.** "Does it matter here?" is a judgement, and this was one run.

## Sources

My messages of 30 December 2026. The PDF "Who gave it all those keys?", version 0.4, written by ChatGPT, with its debrief, and the notes of our evidence agent on the try, both read on the same day. The counts of rows were made again for this article from pages 11 and 12 of the PDF. The page about [one job and the exception](https://sovereignwebsite.github.io/Issues__RiskMandate/issues/rm-117/). What OpenAI's help page says about temporary chats is from the notes of the evidence agent. Claude's guide to connectors was read on the same day.

From the outside, read on 30 December: the [Health and Safety Executive](https://www.hse.gov.uk/simple-health-safety/risk/steps-needed-to-manage-risk.htm), the [NIST glossary](https://csrc.nist.gov/glossary/term/risk), the [NIST AI Risk Management Framework](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) and [Simon Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), 16 June 2025. The research, the figures and the text were made with Claude, from my messages. The dry run with Ana, word for word, is in [the notes of this article](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/admin/notes/2026-12-30__capabilities-in-context).

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#capabilities-in-context)

### Builds on

- [RiskMandate in one picture: the brief for the next version](riskmandate-in-one-picture.md) One picture that you drop into Claude or ChatGPT. It interviews you about what your agent can do, and you leave with its licence to operate.
- [The key is not the risk: credential injection for AI agents is a good pattern, and the first question is still what an attacker can do with the agent](the-key-is-not-the-risk.md) Credential injection for AI agents is a good pattern; the first question is still what an attacker can make the agent do.

### Continued by

- [What a default session can do, and what surprises people: a threat model for ChatGPT and Claude](what-a-default-session-can-do.md) Would a person expect it, and does it reach outside the chat? A first threat model of the default session, and a log of how it changes.
- [Just a chat: one picture that asks ChatGPT or Claude to leave your mail, your files and the web alone](just-a-chat.md) A picture for ChatGPT and for Claude: it asks them to talk with you and leave the rest closed. Please try it, and tell us.
- [What riskmandate.ai taught us: a great delivery system, and not enough people to deliver to](what-riskmandate-ai-taught-us.md) RiskMandate's website had good ideas and an amazing way to deliver them. It didn't have enough people who used it. What the record says, and what comes next.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 784 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=784)

**Posting this article on LinkedIn?** The cover is [capabilities-in-context.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/capabilities-in-context.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (102 of 150 characters): What your agent can do is not yet a risk: from the list, to the behaviour policy, to a risk assessment

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/capabilities-in-context.html)*
