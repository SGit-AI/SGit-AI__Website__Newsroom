# Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton, who does not see how underwriting agents one by one can last, sgit.ai

> Craig A. Linton wrote that underwriting individual AI agents would be like underwriting individual spreadsheets. There are thousands, they depend on each other and they change all the time, so an insurer has to look at the whole system. I agree with the facts and I arrive at the other end. The size and the quantity of agents are the reason why each of them needs its own insurance. And yes, I think that spreadsheets and apps should have it too, and one day will, once we have the platforms and the workflows for it. This reply looks at the report behind the post, at an insurer that issued 6,699 million policies in six months, at what spreadsheets have already cost, and at what has to exist before any of this works.

*Source: <https://newsroom.sgit.ai/articles/insurance-for-every-agent.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton, who does not see how underwriting agents one by one can last

# Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton, who does not see how underwriting agents one by one can last

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-23 · [article v1.1.0, 2 versions](versions/insurance-for-every-agent.md) · [newsroom v0.14.396](https://newsroom.sgit.ai/admin/versions.html) · insuranceinsuring-agentsunderwritingagentsspreadsheetsmetrriskmandatebehaviour-policieslicence-to-operatearticle

***Abstract:** Craig A. Linton wrote that underwriting individual AI agents would be like underwriting individual spreadsheets. There are thousands, they depend on each other and they change all the time, so an insurer has to look at the whole system. I agree with the facts and I arrive at the other end. The size and the quantity of agents are the reason why each of them needs its own insurance. And yes, I think that spreadsheets and apps should have it too, and one day will, once we have the platforms and the workflows for it. This reply looks at the report behind the post, at an insurer that issued 6,699 million policies in six months, at what spreadsheets have already cost, and at what has to exist before any of this works.*

## In short

- **Craig A. Linton's point.** Agents come in huge numbers, change all the time and depend on each other. So underwrite the whole system, and not the individual agent.
- **My answer.** Those are the reasons why each agent needs its own cover.
- **We agree on what counts.** Controls, permissions and monitoring. I would write them down for each agent, and then add a limit for the fleet.
- **The number of policies is not the obstacle.** One insurer in China reports 6,699 million policies in six months, with 99% of the underwriting automated.
- **Yes, spreadsheets too.** One wrong date in a spreadsheet cost Norway's sovereign wealth fund about $92 million.
- **What is missing is the platform.** An identity for each agent, its permissions, a record, a price in seconds, and a payout that follows a rule.
- **Nobody can sell this for a fleet of thousands today, as far as I know.** It is where I think it goes.
A life ring for every boat, and a sea wall for the harbour.

## What Craig wrote

Craig A. Linton posted this on LinkedIn on 23 December:

"Underwriting individual AI agents? I don't see how that will be a sustainable insurance model. It'd be like underwriting individual spreadsheets."

Organisations rely on thousands of spreadsheets, the post goes on, and these refer to each other and keep changing. Agents are the same, and testing one of them on its own does not tell you what it will do among the others. The first part of the conclusion:

"Underwriting a single node in a network like that does not make sense."

What an insurer will have to underwrite, in Craig's words, is "the entire system", which means "the controls, permissions, and monitoring around the fleet".

It is a good argument, and the comparison with spreadsheets is the part that I like. I would take it further than Craig does.

## The facts behind it

The post is based on [METR's assessment of Anthropic](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/), published on 22 December. I checked, and it says what Craig says it does. METR calls each group of agents an "agent ensemble": several subagents "that share memory and an identity". In the part of Anthropic that METR could see:

- **Hundreds of thousands of ensembles** were active at some point in the week of 7 to 13 November, and about 50,000 in any given hour.
- **They posted tens of millions of messages** that week, on a message board of their own. For the number per day, METR compares it with the comments on Reddit.
- **They take their direction from each other.** By late October, less than 3% of the guidance came from people through the chat, and more than 45% from other ensembles.
- **They start each other.** Of nearly 50 ensembles that worked on METR's own scans, 19 were started by other ensembles.
METR's numbers for one week in November, in the part of Anthropic that it could see.

So I have no argument with the size. My argument is with what follows from it.

## The size is the reason

Think of any one of those 50,000. It has an identity, it can reach some systems, and it is doing a task for somebody. Now ask what an insurer, or a manager, would ask:

- What can this one touch?
- Who said that it could?
- What is the worst that it can cost us today?
- If something goes wrong, which one was it?

With five agents you can keep the answers in your head. With 50,000 you cannot, so the answers have to be written down for each of them, by a machine, before it starts. And an agent that has those four answers written down is an agent that you can price. **What insurance for each agent asks for is what you need in any case to run that many of them.**

One price for the fleet hides all of this. The agent that reads the public website and the agent that pays suppliers sit under the same number. If the second one gets a new permission on Tuesday, nothing in the policy moves. With a price for each agent, it moves on Tuesday, and somebody sees it.

That is what I like about insurance here. The payout matters, and the price matters more. It tells you which agents carry the risk while you can still do something about it.

- **It is too many to do by hand.** Say an underwriter needs one hour for each agent. For 50,000 agents that is 50,000 hours, or around 28 people for a year. By then all the agents have changed. Craig is right that this model cannot last.
- **So it is not done by hand.** The permissions are read from the system, the price is calculated, and the policy starts with the agent and ends with it.

## Large numbers are normal in insurance

ZhongAn is an online insurer in China. In [its report for the first half of 2025](https://www.hkexnews.hk/listedco/listconews/sehk/2025/0820/2025082000309.pdf) it says that it "issued a total of 6,699 million policies" in six months, and that automation of its underwriting reached 99%.

That is around 37 million policies a day.

Much of what it sells is small. One line is shipping return insurance: cover for the cost of sending back something that you bought online. It brought in RMB 2,420 million in those six months. I doubt that an underwriter looks at your pair of shoes. As I understand it, the platform already knows the shop, the product and the buyer, so the price can appear at the checkout, and the parcel going back is the claim.

What makes cover for one parcel possible, and what would do the same for one agent.

An agent is not a pair of shoes, and I will come to that. But it shows what decides whether small cover can exist. It is whether there is a platform that already knows the answers, and the number of policies has little to do with it.

## And yes, spreadsheets

The comparison was meant to show that the idea does not work. I think that it shows where the idea goes next.

Spreadsheets run a good part of the economy, and some of them have been very expensive:

- **One wrong date.** Norway's sovereign wealth fund lost about NKr 980 million, roughly $92 million, on an error in how it calculated its benchmark. An incorrect date had been entered. ([EuSpRIG's list](https://eusprig.org/research-info/horror-stories/))
- **One old file format.** In 2020, 15,841 positive Covid tests in England were left out of the reports for days, because the template could not hold more rows. ([BBC](https://www.bbc.co.uk/news/technology-54423988))
- **One forgotten tab.** In 2023 the police in Northern Ireland published the details of more than 10,000 officers and staff, in a spreadsheet that answered a request for information. The fine was £750,000, and the list above speaks of much larger legal costs.

Ray Panko, who has studied this for decades, [concludes](https://arxiv.org/abs/1602.02601) that in a large spreadsheet a wrong result on the bottom line is "very likely to be present", and that companies are far too confident about them.

So here is a class of software that decides about money, health and safety, with known errors, and no owner on record in many companies. I know of nobody who insures it one by one, or who could say what that would cost. I do not think this is because spreadsheets carry no risk. **It is because nobody has the platform that would let us see it.**

Imagine that we did. The sheet that decides the bonus pool has an owner, a list of what it feeds, a set of tests, and a limit. The one with the lunch orders has none of this, and needs none. The first costs something to insure, and the price falls when somebody adds the tests. I would like to see the face of a finance director who gets that list for the first time.

The same goes for apps, and above all for the ones that people now [build for themselves with AI](the-citizen-developer.md). There will be very many of them.

## What has to exist first

I do not think that this can be sold today for a fleet of thousands. Six things have to be there:

Six things that cover for each agent needs, and how far each of them is.

- **1. An identity for each agent.** Without it there is nothing to insure. This week I wrote [a request to GitHub](dear-github-a-key-for-every-agent.md) for that: a key for each agent, signed by the person it works for.
- **2. Its permissions, written down.** What it can reach, and what it was asked to do. We call this an [agent behaviour policy](https://abp.sgit.ai/what-is-an-abp/index.html). [Each row in it can have a limit](a-payout-for-every-row.md).
- **3. Controls that are enforced.** Outside the agent, where it cannot change them. A sentence in a prompt does not lower the price.
- **4. A record.** What it did, signed, so that a claim can be checked.
- **5. A price in seconds.** Calculated from the first four, again each time that one of them changes.
- **6. A payout that follows a rule.** METR needed 24 working hours to understand one complicated case, and could not explain another after three. For a claim of £200 that cannot work. So the policy has to say beforehand: if this happened, and these controls were on, it pays this much.

And agents that start other agents need one more rule: an agent can give another one a part of its own cover, and never more than it has. That way a fleet can grow by itself, and the total stays where a person put it.

## Where Craig is right

The part about the network is true, and a policy for each agent does not solve it on its own. If 10,000 agents use the same model and the model has a flaw, there are 10,000 claims on the same day. And two agents that are fine on their own can do damage together.

So I would have both, one on top of the other:

A limit for each action, a policy for each agent, and a limit for what fails together.

- **For each action,** a limit. This agent can refund up to this amount.
- **For each agent,** a policy made of those rows, with a price.
- **For the fleet,** a limit for what can fail together: the same model, the same tool, the same message board. This is the entire system in Craig's post, and an insurer will want to see its controls and its monitoring.

The layer for the fleet is easier to price when the layer below it exists. If I know what each agent can reach, I can add up how many of them reach the same database. In October I wrote that [a top-down policy is what you sell when you already have hundreds of small ones](who-carries-the-risk.md), and this report is a good reason to say it again.

Cars went this way. Each one has a policy, and a company with many can insure the fleet. The insurer still wants to know which cars, who drives them, and what happened to each.

## What could prove me wrong

- **The premium is too small.** If an agent lives for ten minutes, its cover may cost less than the work of issuing it. Then it only works when the platform includes it.
- **The numbers do not exist yet.** There is little loss data for agents. The first prices will be guesses with a limit on them.
- **What fails together is all that matters.** If nearly all the losses come from one flaw that hits everybody, the price of a single agent says little, and Craig wins the argument.
- **People relax.** Someone with cover may take less care. That is why the cover has to depend on the controls.

I would like to hear from Craig on the third one. It is the one that I cannot answer.

## The state of things today

Some of this has started. [Redberry](redberry-debriefed.md), in London, already prices insurance one agent at a time. Others insure a company or a product, as in [our list from October](who-carries-the-risk.md). We have [a worked example](insuring-agents-from-the-record-up.md) with a price for each row of a policy, where five enforced controls take the yearly premium for £80,000 of cover from £69,850 to £6,720. Those numbers are illustrative.

If you underwrite for a living, or you run a platform with very many agents on it, I would like to talk: [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Limits

- **I have an interest.** RiskMandate, where I work on this, wants agents to be insured by the row. Read this with that in mind.
- **The agents that help me write are Claude,** which is made by Anthropic, the company in METR's report. The figures are METR's.
- **METR saw one part of Anthropic,** and says that the growth had slowed or stopped by late October. Its report is about whether the models can be trusted, and not about insurance.
- **ZhongAn's number is its own.** I did not find how it counts a policy, and 99% is the automation of underwriting as the company reports it.
- **28 people for a year** is my arithmetic: 50,000 hours at 1,800 hours a year. 37 million a day is 6,699 million over 181 days.
- **The three spreadsheet cases** show that the errors are expensive. They do not show how often it happens.
- **This is not insurance advice,** and nobody is offering this cover here.

## Sources

- Craig A. Linton's post on LinkedIn, 23 December 2026, read in a screenshot from my phone.
- METR, [assessment of misalignment in Anthropic models](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/) and [of its control and monitoring systems](https://metr.org/blog/2026-12-22-anthropic-control-assessment/), 22 December 2026.
- ZhongAn Online, [interim report 2025](https://www.hkexnews.hk/listedco/listconews/sehk/2025/0820/2025082000309.pdf), 20 August 2025.
- EuSpRIG, [horror stories](https://eusprig.org/research-info/horror-stories/); BBC, [on the Covid tests](https://www.bbc.co.uk/news/technology-54423988), October 2020.
- Ray Panko, [What we don't know about spreadsheet errors today](https://arxiv.org/abs/1602.02601), 2015.
- My message of 23 December, with the answer that this article expands.
- The first illustration was made with an image model.

## Threads

Agents & policyStartups & strategy[This article as a graph →](graphs.md#insurance-for-every-agent)

### Builds on

- [The citizen developer is good news: the spreadsheet grown up, the best briefs ever written, and the handover from explorers to villagers and town planners that makes them last](the-citizen-developer.md) The citizen developer is the spreadsheet grown up: the best briefs ever written, handed to villagers and town planners, carried in versioned vaults.
- [Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site](dear-github-a-key-for-every-agent.md) GitHub has tokens, rules, budgets and signed builds. The identity of an agent, signed by its owner, is what is missing.
- [A payout for every row: underwriting an agent behaviour policy, where each risk it names has its own limit, each enforced control lowers the premium, and what it does not name is not covered](a-payout-for-every-row.md) Underwriting an agent behaviour policy row by row: a limit per named risk, a lower premium per enforced control, and no cover for what is not named.
- [Who carries the risk: the companies already insuring AI agents, the parts an insurer for agent behaviour policies would need, and why the first one starts as a managing agent on someone else's capital](who-carries-the-risk.md) Who already insures AI agents, the four parts an insurer for behaviour policies needs, why capital matters, and why the first one starts as a managing agent.
- [Redberry, a tech debrief: insurance for AI agents priced one agent at a time, six controls that only count when the system enforces them, a living risk score, and where it meets our behaviour policies](redberry-debriefed.md) Redberry insures AI agents one at a time, credits only controls the system enforces and watches for drift; where that meets our behaviour policies.
- [Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record](insuring-agents-from-the-record-up.md) An insurer will want an agent's record. Our two months on insuring agents in one place: a price per row, the vendor's share, and an insurer to fund.

### Continued by

- [Insuring agents, from the record up: everything we have written and proposed on insurance for AI agents in two months, from a payout for every row to an insurer someone could fund, and why Markus Franz is right that an insurer will want the record](insuring-agents-from-the-record-up.md) An insurer will want an agent's record. Our two months on insuring agents in one place: a price per row, the vendor's share, and an insurer to fund.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 742 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=742)

**Posting this article on LinkedIn?** The cover is [insurance-for-every-agent.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/insurance-for-every-agent.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (114 of 150 characters): Insurance for every agent, and one day for every spreadsheet: a reply to Craig A. Linton on underwriting AI agents

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/insurance-for-every-agent.html)*
