# A terms analysis engine: reading licences, NDAs, SLAs and API terms for symmetry, with a worked example of 18 public documents in a public vault, and a service idea priced per use that gets cheaper the more it is used, sgit.ai

> I have no problem with the many laws and terms we all sign up to. My problem is with asymmetry, of understanding and of power: people accepting things they do not understand, from a party that wrote them and knows exactly what they mean. Agents can now change that. This article proposes a terms analysis engine, a standard way of reading service level agreements, NDAs, software licences and API terms, mapping who can do what, and checking whether the terms go both ways. To show what it looks like, we built a worked example: 18 public documents, from MIT and the GPL to the Business Source License, the Llama licence, a mutual NDA, two cloud SLAs and Google's new Workspace AI Tools Addendum, each read against the same nine questions, with every verdict backed by a quote that a script checks against the text. It is in a public vault anyone can clone. The mutual NDA comes out symmetric on every term it has; the SLAs and the Addendum come out one-way on every term they have. The service would run in a CI pipeline, use local or in-browser models, keep dated snapshots of the terms, catch the outliers, and cost less the more it is used.

*Source: <https://newsroom.sgit.ai/articles/a-terms-analysis-engine.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A terms analysis engine: reading licences, NDAs, SLAs and API terms for symmetry, with a worked example of 18 public documents in a public vault, and a service idea priced per use that gets cheaper the more it is used

# A terms analysis engine: reading licences, NDAs, SLAs and API terms for symmetry, with a worked example of 18 public documents in a public vault, and a service idea priced per use that gets cheaper the more it is used

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-17 · [article v1.0.0](versions/a-terms-analysis-engine.md) · [newsroom v0.14.354](https://newsroom.sgit.ai/admin/versions.html) · termslicencesopen-sourceslandacontractssymmetrysemantic-graphsvaultsservice-ideaarticle

***Abstract:** I have no problem with the many laws and terms we all sign up to. My problem is with asymmetry, of understanding and of power: people accepting things they do not understand, from a party that wrote them and knows exactly what they mean. Agents can now change that. This article proposes a terms analysis engine, a standard way of reading service level agreements, NDAs, software licences and API terms, mapping who can do what, and checking whether the terms go both ways. To show what it looks like, we built a worked example: 18 public documents, from MIT and the GPL to the Business Source License, the Llama licence, a mutual NDA, two cloud SLAs and Google's new Workspace AI Tools Addendum, each read against the same nine questions, with every verdict backed by a quote that a script checks against the text. It is in a public vault anyone can clone. The mutual NDA comes out symmetric on every term it has; the SLAs and the Addendum come out one-way on every term they have. The service would run in a CI pipeline, use local or in-browser models, keep dated snapshots of the terms, catch the outliers, and cost less the more it is used.*

## In short

- **The problem is asymmetry,** of understanding and of power, not the number of terms we sign.
- **A terms analysis engine** would read any licence, NDA, SLA or API terms and show who can do what, and whether it goes both ways.
- **A worked example is live:** 18 public documents, 9 questions each, every verdict backed by a checked quote, in a public vault.
- **The results:** a mutual NDA is symmetric on every term it has; two cloud SLAs and Google's AI Addendum are one-way on every term they have.
- **The service:** dated snapshots, local or in-browser models, a CI pipeline, a library of past analyses, priced per use and cheaper with use.
18 documents and 9 questions: mutual and reciprocal terms at the top, one-way terms at the bottom.

## The problem is asymmetry

I don't have a problem with the laws and terms we all live with. I have a problem when there is an asymmetry of understanding, and a balance of power that goes with it: when people accept things they do not understand, from a party that wrote them and knows exactly what they mean.

You see it everywhere. You sign an NDA that turns out to have extra clauses in it. You accept the terms of a service you need, linked from a web page that can change tomorrow. And if there is ever a dispute, how do you know which version of that page was valid on the day you accepted it?

I think stronger consumer laws are coming in this space. But we do not have to wait for them. I wrote in [If you can, I can](if-you-can-i-can.md) that symmetry is a good first test of a fair deal: if you can do A, I can do A too. And in [Google's new rules for AI agents on Gmail](google-rules-for-ai-agents-on-gmail.md) I applied that test to one document. The next step is to apply it to all of them.

## A terms analysis engine

The idea is a standard way of looking at what is in a set of terms: service level agreements, NDAs, software licences, open source and proprietary, and API terms. An engine that reads them, maps the clauses to a fixed set of questions, and turns the result into a semantic knowledge graph that can be compared with every other document it has read.

From a dated snapshot to a checked, compared graph: six steps, run in a CI pipeline.

**The steps:**

- **Snapshot.** Fetch the terms, date them and hash them, so you can always show which text applied on which day.
- **Clauses.** Split the text into clauses and the parties they bind.
- **Map.** Assign each clause to a question, using a local model or one in the browser, so nothing leaves the user's machine unless they want it to.
- **Check.** Every quote behind a verdict is checked, by a script, against the snapshot.
- **Compare.** Set the result against the library of past analyses, and flag the outliers: the clause in this NDA that no other NDA has.
- **Publish.** A graph and a report, in a vault or a GitHub repository, where others can review it and submit corrections.

The engine gets cheaper the more it is used, because the library grows. Licences come from a known catalogue, the SPDX license list, and many clauses in contracts have been seen many times before. The first reading of a clause is the expensive one. So the service would be charged per use, at a price that falls as the library grows, and the library itself, the previous analyses, would be public on GitHub.

## The worked example

To show what this looks like, we built one. It takes 18 public documents and asks the same nine questions of each:

- **grant:** who gets rights, and are they the same for everyone?
- **compete:** may the reader compete with the writer?
- **share back:** must changes be shared, and does that bind everyone alike?
- **threshold:** do the rights change above a size or revenue threshold?
- **liability:** who carries the risk?
- **termination:** who can end it, and is there a way back?
- **change:** can the terms change, and who decides?
- **data:** who may keep or use data, and for how long?
- **burden:** who has to prove what, and by when?

Each answer gets one verdict: **mutual** (the same rule for both sides), **reciprocal** (the same rule for everyone downstream), **one-way** (binds the reader or protects the writer, with no matching term), **formal** (the same words for everyone, but in practice only the writer benefits), or no such term. Where a verdict rests on a clause, the clause is quoted, and a script refuses to build the vault if any quote is not found, word for word, in the text that was read. All 18 passed.

**The documents:** MIT, BSD 3-Clause, Apache 2.0, MPL 2.0, GPL v3, AGPL v3, Creative Commons Attribution 4.0, the Business Source License 1.1, the Server Side Public License, the Elastic License 2.0, the Functional Source License, the Commons Clause, PolyForm Noncommercial, the Llama 3.1 Community License, Common Paper's Mutual NDA 1.1, the Amazon Compute SLA, the Google Workspace SLA and the Google Workspace AI Tools Addendum.

## What it shows

**A mutual NDA can be symmetric.** Common Paper's Mutual NDA comes out mutual on every term it has: either side discloses, either side may terminate "for any or no reason upon written notice to the other party", and changes must be "signed by both parties". It shows that symmetric terms are not a fantasy; they are a template anyone can use.

**Copyleft is reciprocal.** The GPL, AGPL and MPL bind everyone downstream to the same rule: if you distribute, you share. Their one asymmetry, shared by every open source licence here, is the disclaimer of liability, and that comes with a free gift.

**Source-available licences reserve the market.** The Business Source License allows "non-production use"; production use needs a commercial licence. Elastic's licence says "You may not provide the software to third parties as a hosted or managed service". The Commons Clause withholds "the right to Sell the Software". In each, the licensor keeps for itself the thing it forbids others. The Business Source License and the Functional Source License soften that with time: each version becomes an open licence after four years at the latest, or two.

**Formal symmetry is a category of its own.** The SSPL looks reciprocal: anyone who offers the program as a service must publish the source of their whole service stack, "management software, user interfaces, application program interfaces, automation software, monitoring software, backup software, storage software and hosting software". The same words apply to everyone, but the copyright owner does not need a licence to run its own software. The UK regulator's guidance on unfair terms has a phrase for this: "merely mechanical or formal equivalence".

The GPL is reciprocal; the SSPL is formally symmetric; BSL and Elastic keep the market for the licensor.

**Thresholds pick out competitors.** The Llama 3.1 licence is royalty-free, but if a licensee had more than 700 million monthly active users, it "must request a license from Meta, which Meta may grant to you in its sole discretion". Only Meta can terminate, and the licensee indemnifies Meta. I had also wanted the Unreal Engine licence in the set, as a revenue-threshold example, but its page refused an automated fetch, so it is not in the vault rather than quoted from memory.

**SLAs put the burden on the customer.** AWS commits to "commercially reasonable efforts"; to get a credit, "Your credit request must be received by us by the end of the second billing cycle after which the incident occurred", with your own logs, and the SLA is your "sole and exclusive" remedy. Google's Workspace SLA gives the customer "thirty days" to claim and caps credits at 15 days a month. The provider measures; the customer proves.

**Google's Addendum is one-way on every term it has,** as the Gmail article set out: route, competition, data, liability, termination and burden.

## The market is not working

Some of these licences tell you something about the market. The source-available licences exist because there is no financial reward system that connects back to the entity that added the value. A company writes software, opens it, and a larger company offers it as a service and keeps the revenue. The licence change is the only lever the author has.

What is missing is a way to find who actually added value: a tree that traces a product back through the code, the models and the content it was built on, and routes some of the reward back along it. The terms graph is a first step, because it shows who granted what to whom. That is a bigger story for another article.

## The vault

Everything is in a public vault: the README with the method, MATRIX.md with the table above, index.json with every document's URL, fetch date and SHA-256 hash, one analysis file per document with its notes and quotes, a graph.json, the source texts of the licences and the NDA, whose terms allow copying, and the script that checks the quotes. For the AWS and Google pages, which do not allow copying, only the URL, date, hash and quoted lines are kept.

Open it in the [vault browser](https://dev.vault.sgraph.ai/#sgit_public_read_24a156fe9883d0a7dadf083dc1393a0a2b347769695cb294dca509217a0cb907%3Ad7ulm40l), or clone it with `pip install sgit-ai` and `sgit clone sgit_public_read_24a156fe9883d0a7dadf083dc1393a0a2b347769695cb294dca509217a0cb907:d7ulm40l terms-map`. If you think a verdict is wrong, the quote is there to argue with.

## As a service

What I would like to build is a site and a service around this. Anyone can submit a document, or a review of one. Analyses live in GitHub, as data, so they can be diffed, reviewed and reused. The engine runs in a CI pipeline, with flows, local models and semantic knowledge graphs, and keeps dated snapshots so the question "which version applied on that day?" always has an answer. And because the library makes each new reading cheaper, it is priced per use, and the price falls with use.

This could become a delivery for one of our teams. For now it is a proposal, with a worked example to argue with. Like everything here, it is beta.

## What this does not claim

- **This is not legal advice.** The verdicts are one reading, by Claude with a person checking, and are meant to be argued with.
- **The one-way share is a rough signal.** Short licences score higher than long ones because they have fewer terms, and a disclaimer in a free licence is not the same as one in a paid service.
- **The documents were read on 16 December 2026.** The hashes in the vault show whether a page has changed since.
- **The Unreal Engine licence is not included,** because its page could not be fetched.
- **The engine, the site and the pricing are a proposal,** not a product.

## Where this comes from

My voice memo of 16 December 2026. The licence texts from the SPDX license list, the FSL, Commons Clause and PolyForm sites, Meta's llama-models repository, Common Paper's Mutual NDA 1.1, the Amazon Compute SLA, the Google Workspace SLA and the Google Workspace AI Tools Addendum, all fetched on 16 December 2026. The CMA's guidance on unfair contract terms (CMA37).

## Threads

Vaults & methodGraphs & knowledgeAgents & policy[This article as a graph →](graphs.md#a-terms-analysis-engine)

### Builds on

- [If you can, I can: why symmetric terms are a good test of a fair deal, where the law already looks for asymmetry, what a consulting agreement and a record deal show, and why agents now let us check what really happened under a contract](if-you-can-i-can.md) A good sign a contract is fair is that its terms go both ways. The law already looks for asymmetry, and agents can now check what really happened.
- [Google's new rules for AI agents on Gmail: what the Workspace AI Tools Addendum actually says, what it means for a digital twin of my own mailbox, the law around it, Google's own record on data and on publishers, and whether the terms go both ways](google-rules-for-ai-agents-on-gmail.md) Google's Addendum makes AI agents reach Gmail through its MCP servers and keep derived data 30 days. The text, the law, the record, and the symmetry test.

### Continued by

- [Show me the delta: my car asked me to accept 40,000 words of new terms on its dashboard, the change list named three features, and the changes I would not have expected were not on it](show-me-the-delta.md) My car asked me to accept 40,000 words of new terms. The change list named three features; the surprising changes were not on it. Show the delta.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 685 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=685)

**Posting this article on LinkedIn?** The cover is [a-terms-analysis-engine.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-terms-analysis-engine.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (132 of 150 characters): A terms analysis engine: 18 licences, an NDA, SLAs and Google's AI addendum read for symmetry, in a public vault, and a service idea

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-terms-analysis-engine.html)*
