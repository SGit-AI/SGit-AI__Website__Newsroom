# Google's new rules for AI agents on Gmail: what the Workspace AI Tools Addendum actually says, what it means for a digital twin of my own mailbox, the law around it, Google's own record on data and on publishers, and whether the terms go both ways, sgit.ai

> The story reached me as: Google will only let LLMs reach Gmail data through an API, and only keep it for a month. Google's text, the Workspace AI Tools Addendum of 24 November 2026, enforced from 1 February 2027, is more specific. AI agents, harnesses and models must reach Gmail, Drive and the rest of Workspace through Google's own MCP servers or command line tool, not the REST APIs. Anything they derive, embeddings, memory indexes, profiles, findings, may be kept for 30 days, but that limit "does not include any user data": the emails themselves may be processed only for "active, user-authorized tasks", under Google's existing policies, and must be deleted when the agent is disconnected. Training on any of it is banned. The text has no exception for a person using their own agent on their own mail, which matters for the digital twin I am building. I want to be objective here, so this sets the text beside the law, beside Google's own Gemini terms, and beside Google's record: fines and settlements over people's data, and the times it has used its position with publishers. Is it legal? Probably, as a contract term for using an API, though the data-portability questions are open. Does it go both ways? That is the test I set out in a companion article, and the answer here is no.

*Source: <https://newsroom.sgit.ai/articles/google-rules-for-ai-agents-on-gmail.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Google's new rules for AI agents on Gmail: what the Workspace AI Tools Addendum actually says, what it means for a digital twin of my own mailbox, the law around it, Google's own record on data and on publishers, and whether the terms go both ways

# Google's new rules for AI agents on Gmail: what the Workspace AI Tools Addendum actually says, what it means for a digital twin of my own mailbox, the law around it, Google's own record on data and on publishers, and whether the terms go both ways

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-16 · [article v1.0.0](versions/google-rules-for-ai-agents-on-gmail.md) · [newsroom v0.14.352](https://newsroom.sgit.ai/admin/versions.html) · googlegmailworkspaceai-agentsmcptermsdata-portabilitygdprpublishersdigital-twinarticle

***Abstract:** The story reached me as: Google will only let LLMs reach Gmail data through an API, and only keep it for a month. Google's text, the Workspace AI Tools Addendum of 24 November 2026, enforced from 1 February 2027, is more specific. AI agents, harnesses and models must reach Gmail, Drive and the rest of Workspace through Google's own MCP servers or command line tool, not the REST APIs. Anything they derive, embeddings, memory indexes, profiles, findings, may be kept for 30 days, but that limit "does not include any user data": the emails themselves may be processed only for "active, user-authorized tasks", under Google's existing policies, and must be deleted when the agent is disconnected. Training on any of it is banned. The text has no exception for a person using their own agent on their own mail, which matters for the digital twin I am building. I want to be objective here, so this sets the text beside the law, beside Google's own Gemini terms, and beside Google's record: fines and settlements over people's data, and the times it has used its position with publishers. Is it legal? Probably, as a contract term for using an API, though the data-portability questions are open. Does it go both ways? That is the test I set out in a companion article, and the answer here is no.*

Google's Addendum in four rules: Google MCP, 30 days for derived data, active tasks only, no training.

## In short

- **The text is the Workspace AI Tools Addendum,** last modified 24 November 2026. Google says technical enforcement begins on 1 February 2027.
- **AI agents must use Google's MCP servers** or its Workspace command line tool to reach Gmail, Drive and Calendar, not the REST APIs. Internal agents in a Workspace organisation are exempt.
- **The 30-day limit is on what agents derive:** embeddings, memory indexes, user profiles, organisational graphs and findings. Google's definition says it "does not include any user data".
- **The emails themselves** may be processed only "to fulfill active, user-authorized tasks", and must be deleted when the agent is disconnected.
- **No training, fine-tuning, evaluation sets or distillation** on any of it, and no product "similar to a GWS Service".
- **There is no personal-use exception.** A digital twin of my own mailbox, run by my own agent, appears to be covered.
- **Is it legal?** As terms for using Google's APIs, probably. Data portability under GDPR is a separate right, and Gmail is not a designated service under the EU's Digital Markets Act.
- **Google's own Gemini works under different terms,** which allow longer retention and, for consumers who leave a setting on, training.
- **Google's record** includes large fines and settlements over people's data, and several episodes where it used its position with publishers.
- **The terms do not go both ways,** by the test in [If you can, I can](if-you-can-i-can.md).

## What I heard, and what the text says

The story reached me as: Google is changing its terms so that Gmail data can only be accessed through an API, and only by LLMs, and can only be stored by them for a month. Before passing any judgement, I wanted to read Google's own text.

The story as it reached me, checked against Google's text: partly right, and the 30-day part is not quite.

Much of it holds up. The part that does not is the month. The 30-day limit is real, but it applies to what an agent derives, not to the emails. The emails fall under Google's existing API policies, which already say developers may not create "permanent copies of Google User data", and a new condition that they are processed only for active tasks a user authorised.

## What the Addendum says

The Addendum "supplements the Google APIs Terms of Service" and, where the two conflict, "this Addendum governs". It applies to any "GWS Access Tool": "any AI Agent, AI Harness, software, application, AI model, service employing an AI model, or other tool that can be used to obtain or access user data via a GWS Access Point". An access point is "a GWS API, connector, proxy, command line interface, or third-party service".

**The route.** "The GWS Access Tool must use a Google MCP where the GWS Access Tool is or is driven by an AI Agent, an AI Harness or an AI model". The developer pages add: "Internal agentic use cases aren't required to use MCP." That exemption needs a Workspace super administrator, so a personal Gmail account has no way to use it.

**What is derived.** You may not "Store any Google Technical Information for more than 30 days". That is information "obtained or derived from access to or interaction with the GWS Access Point(s) (including vector embeddings, memory indexes, user profiles, organizational graphs, and findings)". And: "Google Technical Information does not include any user data."

**The data itself.** You may not "otherwise process user data for any purpose other than to fulfill active, user-authorized tasks", nor keep it "after you have disconnected the GWS Access Tool or revoked its access".

**Training and competition.** You may not use any of it "for model training, fine-tuning, evaluation dataset building, or model distillation", nor "to develop a product or service that is similar to a GWS Service".

**Enforcement.** Google "may immediately" restrict or remove a tool's access, or suspend or end yours.

**The dates and the price.** Enforcement starts on 1 February 2027. The free Standard tier allows up to 5,000 requests a day per project and per product, and Google says it "never produces a charge". From 1 April 2027 a paid Scaled tier bills Gmail, Calendar and Drive MCP use from the first request, at $0.10 to $0.50 per 1,000 requests. Google says over 99% of active developers work within the Standard tier.

## My own data, my own agent

I am building a digital twin: an agent that knows my mail, my CRM and my work, and that I can talk to. In November we designed [an email agentic cell](the-email-agentic-cell.md) around a twin of the mailbox in a vault. So the first question for me is: how does this work when it is my data, and my agent?

A personal digital twin against the routes Google describes; IMAP and Takeout are not mentioned.

As far as I can read it:

- **The route.** A personal agent must use Google's MCP servers or command line tool. Google's setup guide has a "Personal use" path, with OAuth clients that work only for your own account and need no app verification.
- **What the twin learns.** Embeddings, a memory index and a profile of me are "Google Technical Information". They may be kept for 30 days, then must be deleted, and deleted at once if I disconnect.
- **The mail itself.** Processed only for active tasks I authorised, and not kept after I disconnect.
- **Learning from it.** Fine-tuning a model on my own mail is banned. Google's earlier policy allowed training on a user's data for "that specific user's personalized model"; the Addendum has no such exception.
- **The routes not mentioned.** IMAP, and exporting my whole mailbox with Google Takeout, are not mentioned in the Addendum. Developers have asked Google about IMAP on its forum, with no answer from Google visible yet.

So the flow I care about, my data, into my vault, used by my agent, depends on routes the text does not address, and on a reading of "user data" that Google has not yet clarified for personal use.

## The law

I do not want to pass judgement, so here is what the law says, as far as I can find it.

- **Contract.** The Addendum is a set of terms for using Google's APIs. Google can set terms for its own APIs, and developers accept them by using them. Whether particular terms are fair is a separate question, which the companion article looks at.
- **GDPR.** Article 15 gives me the right to a copy of my personal data, and Article 20 the right to receive it "in a structured, commonly used and machine-readable format" and "to transmit those data to another controller without hindrance". These are rights against Google as controller. Takeout is how Google meets them for Gmail. The Addendum does not mention them.
- **Digital Markets Act.** In September 2023 the European Commission decided not to designate Gmail as a core platform service. The DMA's portability duties, including "continuous and real-time access", therefore do not apply to Gmail or Drive.
- **Data Act.** Its switching rules, which ban switching charges from 12 January 2027, are about customers moving between cloud providers. I found no source applying them to AI agent access.
- **UK.** The CMA has designated Google with strategic market status in search and in mobile platforms, not in Workspace or Gmail.
- **Regulators and AI companies.** I found no public statement on the Addendum from the European Commission, the CMA, the FTC, OpenAI, Anthropic or Microsoft.

So, is it legal? As a contract term for API access, probably. Whether it can limit what a person does with a copy of their own data, obtained another way, is a different question that the text does not answer.

## Google's own AI, under its own terms

A fair question is how the rules for other people's agents compare with the rules for Google's own. They are not in the same document: the Addendum binds developers who use Google's APIs, and Gemini runs under Google's own privacy terms. Side by side:

The same data under two sets of rules: the Addendum for third-party agents, Gemini's terms for Google.

- **Training.** Third-party agents may not train on Workspace data. For Workspace customers, Google says it "does not use customer data for training models without customer's prior permission or instruction". For consumer Gemini, if the training setting is on, Google uses chats to train its models, including "Data from apps you connect to Gemini".
- **Retention.** Third-party agents may keep what they derive for 30 days. Workspace Gemini prompts and responses are kept for "90 days to indefinite, as determined by admins"; consumer chats reviewed by people are kept for up to three years.
- **Competition.** Third-party agents may not be used to build something "similar to a GWS Service". Google builds Gemini into Gmail, Drive and the other Workspace apps.

## Google's record on people's data

The second question was whether Google itself has used people's data in ways that were challenged. It has, and courts and regulators have ruled on several.

The record beside the new terms: cases on people's data, and on publishers, from 2014 to 2026.

- **Gmail scanning.** Google scanned Gmail content for ads for years; a class action failed at certification in 2014. In June 2017 it said consumer Gmail content would no longer be used to personalise ads.
- **Children's data.** In 2019 YouTube paid $170m to the FTC and New York over children's privacy.
- **Location.** In 2022 Google settled with 40 US states for $391.5m over location tracking, and in 2025 with Texas for $1.375bn over location, Incognito and biometric claims. Google said they were "a raft of old claims" about policies it had long since changed.
- **Web and app activity.** In September 2025 a US jury awarded $425.7m to about 98 million users; Google has appealed.
- **Gmail ads in France.** In September 2025 the French regulator CNIL fined Google €325m over ads shown between emails in Gmail without consent, and cookies.
- **AI training.** In July 2023 Google's privacy policy said it may use "publicly available information" to train AI models. A US class action over Gemini features turned on in Gmail by default is still being argued; the first complaint was dismissed in July 2026 for lack of standing and has been refiled.

## Google and publishers

The third question was whether Google has used its position to get publishers to accept terms. On the public record, it has, more than once.

- **Spain, 2014:** Google closed Google News rather than pay a snippet fee. **Germany, 2014:** Axel Springer withdrew snippets, saw its Google News traffic fall by about 80% by its own figures, and gave Google a free licence again.
- **Australia, 2021:** Google told a Senate committee the draft news code "would give us no real choice but to stop making Google Search available in Australia."
- **France:** fined €500m in 2021 over neighbouring rights orders, and €250m in 2024, when the competition authority found Bard had been trained on press content without telling publishers.
- **Canada, 2023:** Google said it would remove Canadian news from Search, then agreed to pay C$100m a year.
- **California, 2024:** Google removed news links for some users as a test while a state bill was debated; the bill was shelved for a funding deal.
- **AI Overviews:** until June 2026, publishers could not leave AI Overviews without losing their ordinary snippets. A Search Console opt-out now exists, first for some UK sites, after the CMA required it. The European Commission opened a formal investigation in December 2025.

For comparison, Meta blocked news in Australia in 2021 and in Canada from August 2023, and has kept the Canadian block. I wrote about [Meta's terms and the news](meta-terms-and-the-news.md) in October.

## Do the terms go both ways?

This is the test I set out in [If you can, I can](if-you-can-i-can.md): a fair deal tends to have symmetric terms. If you can do A, I can do A too.

By that test, these terms are not symmetric:

- Google's own AI may keep and, for consumers who leave a setting on, train on data from connected apps; a third party's agent may not train at all, and may keep what it derives for 30 days.
- Google may remove a tool's access "immediately"; Google accepts no liability for third-party tools.
- A third party may not build anything "similar to a GWS Service"; Google builds Gemini into Gmail, Drive and other Workspace apps.

There may be good reasons for parts of this, and security is the one Google gives. But the party writing the terms is the one with the lawyers, the market share and the services people need, and the other party's choice is to accept or to stop. That is the kind of asymmetry worth naming, calmly, with the text in front of us.

## What this does not claim

- This is not legal advice, and I have not had a legal opinion on the Addendum.
- My reading of how the terms apply to a personal agent is mine; Google has not published guidance on it.
- Settlements are not admissions of wrongdoing, and several of the cases above are under appeal or still being argued.
- The Gemini and Addendum terms are compared side by side; they are different contracts, for different parties.

## Where this comes from

- My voice memo of 16 December 2026.
- Google: the Workspace AI Tools Addendum (workspace.google.com/terms/ai-tools, last modified 24 November 2026); the Workspace Updates post and the Workspace blog of 24 and 25 November 2026; developer guides on usage tiers, pricing, MCP setup, MCP tools and the quota dashboard; the Workspace user data policy; the Gemini Apps and Workspace Gemini privacy hubs, all read on 16 December 2026.
- GDPR, Articles 15 and 20; European Commission press release IP/23/4328 on DMA designations; Regulation (EU) 2023/2854; CMA designation decisions of October 2025.
- Public reporting and rulings on the cases listed: FTC, CNIL, the Texas Attorney General, the Autorité de la concurrence, the CMA, NPR, CBC, CNBC, Bloomberg Law, Press Gazette and TechCrunch.

## Threads

Agents & policyNews & evidence[This article as a graph →](graphs.md#google-rules-for-ai-agents-on-gmail)

### Builds on

- [If you can, I can: why symmetric terms are a good test of a fair deal, where the law already looks for asymmetry, what a consulting agreement and a record deal show, and why agents now let us check what really happened under a contract](if-you-can-i-can.md) A good sign a contract is fair is that its terms go both ways. The law already looks for asymmetry, and agents can now check what really happened.
- [The email agentic cell: why connecting Gmail to agents the usual way is a security mess, and the architecture we will build instead, with one gateway agent that alone touches Gmail, a digital twin of the mailbox in a vault that people and agents work on together, signed proposals, approvals and even reads on append lanes, and behaviour policies at five altitudes](the-email-agentic-cell.md) Our own email connector: one gateway agent touches Gmail, everyone else works on a signed twin of the mailbox in a vault, with policies at five altitudes.
- [Meta's new terms and the news: what the crawling clause says, what has happened since mid-October, and why publishers should answer with their own machine-readable terms, not only with letters](meta-terms-and-the-news.md) Meta's crawling clause, publisher pushback since mid-October, and why newsrooms should answer with machine-readable terms of their own.

### Continued by

- [A terms analysis engine: reading licences, NDAs, SLAs and API terms for symmetry, with a worked example of 18 public documents in a public vault, and a service idea priced per use that gets cheaper the more it is used](a-terms-analysis-engine.md) A standard way to read licences, NDAs, SLAs and API terms for symmetry, with 18 public documents mapped and checked in a public vault, and a per-use service.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 680 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=680)

**Posting this article on LinkedIn?** The cover is [google-rules-for-ai-agents-on-gmail.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/google-rules-for-ai-agents-on-gmail.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (148 of 150 characters): Google's new rules for AI agents on Gmail: what the Addendum says, my own digital twin, the law, Google's record, and whether the terms go both ways

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/google-rules-for-ai-agents-on-gmail.html)*
