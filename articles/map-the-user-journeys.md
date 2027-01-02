# Where am I, how did I get here, and what comes next? Why we need to map the user journeys, sgit.ai

> When I brief the agents, I describe what somebody does and how it should feel. But we have no good place to keep that, to look at it, and to sign it off, so some journeys fall through the cracks. This is a brief for the SGit Send team. It has what we have done already (more than I thought), why it doesn't connect, the journey of two people who connect drawn as an if-this-then-that tree, and one proposal: each journey is one small file, every page knows which journeys go through it, and a person signs a journey and not a list of changes.

*Source: <https://newsroom.sgit.ai/articles/map-the-user-journeys.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Where am I, how did I get here, and what comes next? Why we need to map the user journeys

# Where am I, how did I get here, and what comes next? Why we need to map the user journeys

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2027-01-02 · [article v1.0.0](versions/map-the-user-journeys.md) · [newsroom v0.15.42](https://newsroom.sgit.ai/admin/versions.html) · user-journeysuser-experienceuser-storiesdesignqasign-offsgit-sendsemantic-graphssynthetic-usersfeedbackbriefarticle

***Abstract:** When I brief the agents, I describe what somebody does and how it should feel. But we have no good place to keep that, to look at it, and to sign it off, so some journeys fall through the cracks. This is a brief for the SGit Send team. It has what we have done already (more than I thought), why it doesn't connect, the journey of two people who connect drawn as an if-this-then-that tree, and one proposal: each journey is one small file, every page knows which journeys go through it, and a person signs a journey and not a list of changes.*

Everybody looks at the same map, and one path is broken. Made with Nano Banana 3.

**This is a brief for the SGit Send team,** and it starts from what they have built. The proposal is not built, and the drawings of it are marked. It goes with [Connect once](connect-once.md), from earlier today.

## In short

- **I think in journeys.** When I brief an agent I say what somebody wants to do, what they see, and how they should feel.
- **We have no good place for that.** So I can't look at a journey, comment on it, and sign it off. Some of them fall through the cracks.
- **We have more pieces than I thought:** stories and flows down to the code, 13 workflows walked by a program, and a page to review three of them.
- **They don't connect.** The same journey has different names in different places.
- **The proposal: one small file for each journey,** and every page shows which journeys go through it.
- **We start with one:** two people who connect.

## How I brief, and where it gets lost

Look at how I explain what I want. I don't say "add a button". I say: somebody arrives here, they want to do this, they feel this, and if they do that, then this should happen.

That is a user journey, and it's a tree: if this, then that. It also changes all the time. For example, we are now putting the focus on creating something, which is very powerful. We are still discovering which journeys work, and that's fine.

But what happens with what I say? It becomes issues, and then it becomes changes. The journey itself isn't kept anywhere that I can look at. So I get a new version, I try it, and I find that something is still too complex.

**Sharing a key is the example.** It's one of the key workflows that we have, because it is how people start to communicate. After that, they don't have to send passwords to each other, and they have a reason to come back. That is our hook. And it is still too hard.

## What we have already

I asked if I was looking in the wrong place. I was: there is a lot already, and it's spread over five places.

- **1. secrets.sgit.ai, from story to code.** In October we mapped that site as graphs: 14 stories, 51 rules, 70 examples and 6 flows at the top, and 645 methods and 104 tests at the bottom. You can [walk through it](https://secrets.sgit.ai/review/ui/).
- **2. Screens that know where they are.** Each [mock-up on that site](https://secrets.sgit.ai/mockups/sign-in.html) has a column that says what the screen is, how you get there, and where you can go.
- **3. An issue called ["Every page has its story"](https://sovereignwebsite.github.io/Issues__Send/issues/send-89/).** On 22 December I said that every page should have a user story, a navigation and the thinking behind it, and that I should be able to walk the site in a designer mode.
- **4. Workflows walked by a program.** On 1 January the team went [through 11 workflows](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/), step by step, with a screen for each step. They all worked, and there were 74 places where a person would stop, doubt, or be told two things. Now there are 13, with 110 steps.
- **5. A [page to review](https://send.sgit.ai/admin/review/) a workflow.** It has three: send a password, send a file, make your persona. Each step has its page and the agent who makes it.
A screen on secrets.sgit.ai, with the paths to it and from it, and a vote between three designs.

So we had it, on the other site, in October.

## Why they fall through the cracks

I see four reasons.

**The idea was closed.** "Every page has its story" and [its task to map the journeys](https://sovereignwebsite.github.io/Issues__Send/issues/send-92/) were closed a few days after they were opened, with the note that the idea is kept and nobody does it now. There was a lot going on. And then, a week later, parts of it were made again from another side.

**The same journey has different names.** Look at somebody who sends a password:

- In the page to review, it is `password`.
- In the use cases and in the walks, it is `send-a-password`.
- In the list of features, it is `secret`.

There is no link between them. So a program can't tell me that the walk found a problem in the journey that I am looking at, and neither can an agent.

**We look at pages, and people walk across them.** In the 13 walks, **the page that opens things is part of 10.** An agent who improves that page is touching ten journeys, and nothing on the page says so.

The 13 walks of 1 January, and the pages that they go through. Data from issue 1324.

**There is no good way for me to sign.** The stories on secrets.sgit.ai still say that they are waiting for me to accept them. A list of 14 stories as data is not something that I can review on my phone.

## One journey, as a tree

This is how I would like to see it. Two people connect, drawn from [the walk of 1 January](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/work/cl-2.send.crm/doubts.html), which has nine steps and was done on v0.2.85.

Two people connect: the path as it was, where it can break, and how short I want it.

When you see it like this, the problem is easy to find. Ana gives her key, and asks for one back. Rui opens it, and the large button says "Write a letter to Ana". So Rui writes a letter. Ana chooses that letter where the page asks for the answer, and **the page says that it's the wrong picture.** Both did what the page told them.

That was v0.2.85. In v0.2.87, which went out this morning, that sentence is gone from the code. We have not walked the whole journey again since, and nothing tells me that somebody should. That is the point of this article.

You don't see a problem like this on any page. Each page is fine. It is in the line between two pages, and in the "if".

And there is what I asked for on 24 December, in [issue 410](https://sovereignwebsite.github.io/Issues__Send/issues/send-410/): here is my key, here is mine, here is something that only you can open. Three messages. **The distance between three messages and nine steps is the work to do.**

## One small file for each journey

The parts of this exist. The stories have who and what, and the walks have the steps and the pages. What is missing is how it should feel, what happens when it goes another way, and who signed it.

```

{
  "id": "connect",
  "as": "somebody who wants to get things from a friend",
  "want": "to connect with them once",
  "feel": "this was quick, and it is really them",
  "why_we_care": "it is how people start, and why they come back",
  "we_think": "three messages are enough",
  "we_will_know": "a new person does it with no help",
  "steps": [
    { "id": "give",   "page": "/",      "who": "you",    "next": "answer" },
    { "id": "answer", "page": "/open/", "who": "friend",
      "if": [
        { "they": "send their key", "next": "connected" },
        { "they": "write a letter", "next": "connected" },
        { "they": "do nothing",     "next": "remind" } ] }
  ],
  "walk": "key-and-contacts",
  "status": "walked",
  "signed": []
}

```

- **The name is the same everywhere:** in the issues, the walks, the use cases, the features and the page to review.
- **We write down what we think,** and how we will know. It's a hypothesis, so it can be wrong.
- **The "if" is part of it.** That's where it breaks.
- **It's small,** so an agent can read it before it changes a page, and I can read it on a phone.

Then the pictures come from the file, and nobody draws them by hand.

## On every page: where am I?

This is what I asked for a few times. I am on a page, or on one panel of a page, and I want to open a column beside it and see:

- **Where am I?** Which journeys go through here, and which step is this.
- **How did I get here,** and what comes next. Also the other ways to arrive.
- **What is the thinking?** What we want somebody to feel, and what we are trying out.
- **What is the status?** Works, has a problem, or is being changed.
- **Who said what?** My comments, the open bugs, what each agent found, and what a visitor told us.
- **Is it signed?** For which version, and by whom.
A drawing, not built: the page on the left, and everything that we know about it on the right.

We have good material for each of these. It's in issues, in walks, in messages and in articles. **What is missing is the links.** That gets more important as we add agents and people, because each one only sees their own part.

And it should be like this for everybody, and not only for me. The journeys can be public, and somebody who uses it may want to tell us that step four makes no sense. Keys, private messages and weaknesses that are not fixed never go in it.

## All the way down to the code

The other direction is the one that I loved on secrets.sgit.ai. You take a journey, and you go down:

- **Journey:** two people connect.
- **Step:** the friend answers with their key.
- **Page and component:** the page that opens things, and the button "Answer with my key".
- **Code:** the function that makes the card.
- **Test:** the one that fails when this doesn't work.
The navigator of secrets.sgit.ai: stories, flows and components, and the code under them.

And you go up. I change a function, and I see which journeys need it. Where a line ends, something is missing: a step with no test, or code that no journey needs.

On secrets.sgit.ai each side was made, and the connection between the two wasn't computed yet. There is [an issue for it on Send](https://sovereignwebsite.github.io/Issues__Send/issues/send-313/), also closed. I would start at the top, with journeys and pages, and add the code after that. The top is where I can help.

## Sign the journey, and not the list of changes

Today a new version has a list of what changed. I can read it, and I still don't know if somebody can share a key.

What I want to sign is: **"I walked this journey on this version, and it's how I want it."**

- **A program finds what was touched.** This version changes the page that opens things, so these ten journeys have to be walked again.
- **The program walks them,** and shows what is different, with the screens before and after.
- **QA says what it found.** They have [a sign-off for each version](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/work/cl-2.send.qa/sign-off.html) already, tied to one exact commit.
- **I look at the ones that matter,** on my phone, and I press yes, or I say what is wrong at that step.
- **My yes is for that version.** When a step changes, it asks me again, for that journey only.

This is also where the keys come back: a sign-off can be a small signed note, by me or by an agent. And it's the same walk that [keeps the documentation true](qa-keeps-the-documentation-true.md): one file, and from it come the map, the test, the docs and the review.

Not everything needs me. I would sign the main ones, and the agents can sign the rest.

## The main journeys

If I had to choose now, these are the ones to get right:

- **1. Create something, and send it.**
- **2. Send a file.**
- **3. Send a password.**
- **4. Connect with somebody,** and after that write to each other.
- **5. Open what I got,** when I have never heard of this.
- **6. Come back the next day,** and find what I sent.
- **7. Ask somebody for something.**
- **8. Do it with my agent.**

Number 5 is part of the others, and it's the first thing that the other person ever sees of us. Number 6 is where [six made-up visitors](https://sovereignwebsite.github.io/Issues__Send/issues/send-1354/) had a problem: a file that went out as a picture isn't in the list the next day. The page says so, and they still have nothing to come back to.

## What I would like from the team

- **1. Open issue 89 again,** and make it smaller. One journey first: connect.
- **2. Write that one file,** and draw it from the data as a tree that I can read on a phone.
- **3. I walk it, I comment at each step, and I sign it,** or I don't. That is the real test of the idea.
- **4. One name for each journey,** in all the lists that we have.
- **5. Show "where am I" on two pages:** the home page and the page that opens things.
- **6. Then the other seven,** and a check at each release that says which ones were touched.

If step 3 takes me more than five minutes, then we have the wrong design, and we change that before we write more files.

## Sources

- My voice message of 2 January 2027.
- secrets.sgit.ai: [the graphs and their counts](https://secrets.sgit.ai/review/README.md), [the navigator](https://secrets.sgit.ai/review/ui/), [the stories](https://secrets.sgit.ai/review/intent/stories.json), [the flows](https://secrets.sgit.ai/review/intent/flows.json) and [the mock-ups](https://secrets.sgit.ai/mockups/).
- SGit Send issues: [89](https://sovereignwebsite.github.io/Issues__Send/issues/send-89/), [92](https://sovereignwebsite.github.io/Issues__Send/issues/send-92/), [313](https://sovereignwebsite.github.io/Issues__Send/issues/send-313/), [410](https://sovereignwebsite.github.io/Issues__Send/issues/send-410/), [1045](https://sovereignwebsite.github.io/Issues__Send/issues/send-1045/), [1324](https://sovereignwebsite.github.io/Issues__Send/issues/send-1324/) and [1354](https://sovereignwebsite.github.io/Issues__Send/issues/send-1354/), read on 2 January 2027.
- The names of the workflows, in the [code of SGit Send](https://github.com/SGit-AI/SGit-AI__Website__Send) v0.2.87: `website/data/review.json`, `use-cases.json` and `features.json`.
- Before this: [Connect once](connect-once.md), [QA keeps the documentation true](qa-keeps-the-documentation-true.md), [A website with levels](a-website-with-levels.md) and [Synthetic users are QA](synthetic-users-are-qa.md).

## Threads

Site & engineeringAgents & policyGraphs & knowledge[This article as a graph →](graphs.md#map-the-user-journeys)

### Builds on

- [Connect once: how to make PKI usable, and what to call it](connect-once.md) One exchange, and then you can send each other anything. What to call it, and how companies can say who works there
- [QA keeps the documentation true: synthetic users walk the site, and an AI says if the change was the one we wanted](qa-keeps-the-documentation-true.md) Synthetic users walk the site, an AI says if a change was wanted, and the same walk makes the documentation. With the brief
- [A website with levels: if nobody plays level 1, nobody will ask for level 2](a-website-with-levels.md) Five levels, and every door is open. What opens the next one is a question that you ask, and the whole page changes with you
- [Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours](synthetic-users-are-qa.md) Synthetic users are QA acting as the user: they catch bugs, replay known ones, check the docs, and each carries a signed key so we know its traffic.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 809 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=809)

**Posting this article on LinkedIn?** The cover is [map-the-user-journeys.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/map-the-user-journeys.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (89 of 150 characters): Where am I, how did I get here, and what comes next? Why we need to map the user journeys

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/map-the-user-journeys.html)*
