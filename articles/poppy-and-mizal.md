# Poppy and Mizal: a debrief on the Personal Agent Protocol that lets your agent find a publisher and sign in with your permission, the company helping newsrooms use it, and where our work fits, sgit.ai

> Florent Daudens, co-founder of Mizal, posted that after MCP there is a second protocol to watch, Poppy, the Personal Agent Protocol, and that it could make connecting personal agents to journalism much easier. I asked for a debrief. Poppy is an open standard from Sierra and Meta, version 1.0 published on 14 November 2026 under the Apache License 2.0, with more than 100 partners. A company publishes one file at /.well-known/poppy.json; a person's agent reads it, learns what APIs, web pages and company agent are on offer, and the person signs in on the company's own page and chooses what access to grant. One signed session then covers API calls, web pages and conversations, with a different user ID at each company. Meta's Muse looks for it on every site, according to Sierra. Mizal helps publishers let subscribers connect their content to their own agents, and has benchmarked how personal agents handle sign-in on news sites. This fits our work closely: grants not standing access, agents as non-human identities acting on behalf of a person, three doors to the same data, and signed provenance. This debrief sets out what Poppy and Mizal are, where they meet our work, and six ways we could work together, for me to decide on.

*Source: <https://newsroom.sgit.ai/articles/poppy-and-mizal.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Poppy and Mizal: a debrief on the Personal Agent Protocol that lets your agent find a publisher and sign in with your permission, the company helping newsrooms use it, and where our work fits

# Poppy and Mizal: a debrief on the Personal Agent Protocol that lets your agent find a publisher and sign in with your permission, the company helping newsrooms use it, and where our work fits

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-19 · [article v1.1.0, 2 versions](versions/poppy-and-mizal.md) · [newsroom v0.14.366](https://newsroom.sgit.ai/admin/versions.html) · agentspoppypersonal-agent-protocolmcppublishingjournalismidentitygrantsoauthmizaldebriefarticle

***Abstract:** Florent Daudens, co-founder of Mizal, posted that after MCP there is a second protocol to watch, Poppy, the Personal Agent Protocol, and that it could make connecting personal agents to journalism much easier. I asked for a debrief. Poppy is an open standard from Sierra and Meta, version 1.0 published on 14 November 2026 under the Apache License 2.0, with more than 100 partners. A company publishes one file at /.well-known/poppy.json; a person's agent reads it, learns what APIs, web pages and company agent are on offer, and the person signs in on the company's own page and chooses what access to grant. One signed session then covers API calls, web pages and conversations, with a different user ID at each company. Meta's Muse looks for it on every site, according to Sierra. Mizal helps publishers let subscribers connect their content to their own agents, and has benchmarked how personal agents handle sign-in on news sites. This fits our work closely: grants not standing access, agents as non-human identities acting on behalf of a person, three doors to the same data, and signed provenance. This debrief sets out what Poppy and Mizal are, where they meet our work, and six ways we could work together, for me to decide on.*

## In short

- **Poppy is the Personal Agent Protocol:** an open standard from Sierra and Meta, version 1.0, Apache 2.0, more than 100 partners.
- **One file does the discovery:** /.well-known/poppy.json says what a company offers to agents and where to sign in.
- **The person decides the access.** They sign in on the company's own page and choose the scopes; with standard sign-in the agent never holds their password.
- **One session across three interfaces:** APIs (including MCP), web pages and the company's own agent, signed with a short-lived key.
- **Mizal works with publishers** so subscribers can connect their content to their own agents, and benchmarks how agents handle news sites.
- **It fits our work:** grants for a task, agents acting on behalf of a person, three doors to the same data, signed provenance.
- **Six ways to work together** are listed below. Nothing has been sent to anyone.
- **Update, 19 December: the first one is done.** The newsroom now publishes its own poppy.json, rebuilt and tested with every release.
At a publisher's door, a person hands a small agent a key cut for one room. Made with Nano Banana 3.

## The post

Florent Daudens, co-founder of Mizal and formerly at Hugging Face, posted on LinkedIn: "You've heard of MCP. Great! Now meet Poppy, the other protocol we should be paying attention to." His argument: he would like to plug his news subscriptions into his agent, but hunting down every publisher's MCP server is too much, even for him. With Poppy, a link a friend sends on WhatsApp could be enough for his agent to work out what the paper offers and how to connect; he signs in with the publisher and decides what his agent can access.

His Substack post sets out the idea in one line: "MCP standardises access to tools, and Poppy standardises the relationship between my personal agent and the publisher" ([Substack](https://fdaudens.substack.com/p/meet-poppy-the-other-protocol-publishers)). His worked example, an agent checking a paper's data centre coverage, is labelled in the post as "This fictional example"; the paper in it is not a Poppy adopter.

## What Poppy is

- **Who.** Sierra announced it on 6 October 2026 as "an open standard Meta and Sierra are developing along with industry partners at Genesys, Instinct, Rocket, Shopify, Stripe, and Walmart" ([Sierra](https://sierra.ai/blog/introducing-personal-agent-protocol)). Version 1.0 came out in November with "more than 100" partners ([Sierra](https://sierra.ai/blog/releasing-poppy)).
- **Version and licence.** The changelog says 1.0 was "Published November 14, 2026"; the site says "Licensed under the Apache License 2.0" ([personalagentprotocol.org](https://personalagentprotocol.org/)). A draft 1.1 is in progress.
- **Built on what exists.** "The protocol is built on OAuth, JSON Web Tokens (JWTs), HTTPS, OpenAPI and MCP" ([Sierra](https://sierra.ai/blog/poppy)).

The problem it addresses, in the protocol's own framing: today it is all or nothing. Either the company blocks the agent, or the agent signs in as the person and can do anything they can. Poppy is the range between those two.

## How it works

- **Discovery.** A document at /.well-known/poppy.json names the organisation, lists its APIs, website and company agent, and describes the access agents can ask for. Standard OAuth metadata says where to sign in.
- **Sign-in.** "The user signs in on the company's own page through standard OAuth and chooses what access to grant." With standard sign-in the agent never needs the password; a company that cannot offer that yet can let the agent sign in with the person's credentials, through an extension.
- **One session.** "The personal agent signs a header on each API and conversation request with a short-lived key, naming the session and an ID for the user that is different at each company." The spec says user IDs "MUST NOT contain or be derived from personal information" ([spec 1.0](https://personalagentprotocol.org/docs/1.0/spec)).
- **Web pages too.** "Its browser gets a one-time code from the company that the agent authorizes, and the company sets its own cookie", so the agent can browse the site in the same session.
- **Conversations.** The agent can talk to the company's own agent, and both sides say whether a person or an AI is speaking.
- **Under the hood.** The agent publishes its public keys at a JWKS address; the spec says agents "SHOULD support DPoP" and should also sign requests with HTTP Message Signatures "using Web Bot Auth", the IETF draft for identifying automated traffic ([IETF](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/)).
- **No sign-in is allowed.** A company that offers agents no sign-in can still publish the file; the spec has a setting for it.

A real example shows the scopes. Mercury, a fintech company, publishes a live poppy.json that separates "read" from "transactions:request", and states that each payment request "follows your organization's approval policy before it's sent" ([mercury.com](https://mercury.com/.well-known/poppy.json)). Seeing a balance and asking for a payment are two different permissions.

Poppy in four steps: find the file, sign in on the company's page, choose scopes, one signed session.

## Who uses it

Meta launched Muse, "a personal AI agent", in September ([Meta](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)). Sierra says "Poppy is now on for everyone who uses Muse, Meta's AI agent, which automatically looks for Poppy first on every site it visits." The Muse blog says: "Muse is the first personal agent to support Poppy" ([muse.ai](https://muse.ai/blog/poppy-personal-agent-protocol)). The "every site" claim is Sierra's wording.

Poppy sits next to MCP's own discovery work. The MCP project's Server Cards proposal, marked Final, says "an AI Catalog can be published at" /.well-known/ai-catalog.json, listing a site's MCP servers ([modelcontextprotocol.io](https://modelcontextprotocol.io/seps/2127-mcp-server-cards)). The AI Catalog itself is a release candidate. Poppy's file can point to MCP servers; the catalog lists them. They overlap, and neither replaces the other.

## What Mizal does

Mizal's site says it plainly: "Let your subscribers connect your content to their AI agents." Publishers keep their login and choose which articles, videos or guides each membership tier can use; readers connect in one click from Dots, Muse, Instinct or Town, or bring the content into ChatGPT or Claude ([mizal.ai](https://mizal.ai)). Publishers see which pieces agents keep retrieving.

Mizal has also published a benchmark of how personal agents handle sign-in, search and reading on 11 news sites ([mizal.ai](https://mizal.ai/benchmark/ai-agent-access-news-sites)). These are sites tested, not customers. In his post, Daudens describes the work as helping publishers recognise "when an agent is acting on behalf of a subscriber" and check what the subscription includes and what the reader has authorised: "So yes, Poppy has definitely found its way into our stack."

I did not find a founding date or any publisher partners named publicly.

## Where our work meets it

Reading Poppy after this week's articles is striking, because it lands on the same ideas from the other side:

- **Grants, not standing access.** Poppy's scopes, chosen by the person on the company's page, are what we called a grant for the task in [what can your agent reach](what-can-your-agent-reach.md) and [a grant is not an identity](a-grant-is-not-an-identity.md).
- **Agents act on behalf of a person.** Each request names the session and the user; the agent has its own keys. That is the non-human identity linked to someone accountable from [agents are not people](agents-are-not-people.md).
- **Person or AI, said out loud.** Poppy's conversations declare who is speaking. That is oversight kept apart from activity.
- **Three doors.** Poppy's single session across APIs, web pages and a company agent is the pattern from [three doors to the same data](three-doors-to-the-same-data.md), seen from the company's side.
- **Privacy by design.** A different user ID at each company, never derived from personal data.

Where we go further, and where we could add something:

- **The data does not have to live with the company.** Our sovereign websites keep the person's data in their own Google Drive or vault, and the website is only a door. Poppy assumes the company holds the account.
- **Content can be signed.** Our articles are built from signed commits; [five identities for media provenance](five-identities-for-media-provenance.md) maps how every asset could carry a signed graph. An agent that fetches a story through Poppy could also verify where it came from.
- **Encrypted delivery.** An sgit vault with a read key is a way to hand a subscriber's agent a body of content that only that agent can open.
Where Poppy and our work meet: the same ideas, one from the company's side and one from the person's.

## Six ways we could work together

These are proposals for me to decide on. Nothing has been sent to anyone.

- **1. Publish a poppy.json on newsroom.sgit.ai.** The site is open, with no sign-in, which the spec allows. We would be a small, honest test case of a publisher in the protocol. Done: see below.
- **2. Be a test site for Mizal's benchmark.** A newsroom written with agents, open to agents, with signed provenance, is a useful contrast to sites that block them.
- **3. Provenance in the session.** Propose, through the protocol's extension mechanism, a way for a publisher to hand an agent a signature or provenance graph with each article, so the reader's agent can check it. This links Poppy to our provenance series.
- **4. The person's own data as the company.** Try Poppy the other way round: a sovereign website, such as the health or padel journal, publishes a poppy.json, and the person's own agent signs in to their own data. This is the after-game debrief from three doors, using a standard instead of our own handshake.
- **5. Vault delivery for subscribers.** Explore with Mizal whether a subscriber's content could be delivered as an encrypted vault that only the reader's agent can open, as an option next to MCP.
- **6. Write about it together.** A joint piece on what publishers need from agent identity: Mizal from the publisher side, us from the agent and provenance side.
A newsroom and a reader's agent on two banks, joined by a bridge of signed planks. Made with Nano Banana 3.

## What we did first

**Update, 19 December 2026.** We published it. The newsroom now serves [/.well-known/poppy.json](https://sgit.ai/.well-known/poppy.json). It costs nothing: it is a static file on the same host as every other page. It says three things, because that is all that is true today:

- **Who we are:** protocol version 1.0, and the organisation, with its domain, newsroom.sgit.ai.
- **No sign-in:** there is no auth block, because this site has no accounts and no OAuth issuer. The spec allows exactly this.
- **A website:** an empty web entry, which tells an agent to read the site as any signed-out visitor does.

One correction to the first version of this debrief: I had planned to point agents to our full-text file for language models, the search index and the knowledge graph. Poppy 1.0 defines two kinds of API, OpenAPI and MCP, and those files are neither. Listing them under a made-up type would be noise, so the file leaves them out. An OpenAPI description of the search index, or an MCP server over the graph, would let us list them properly; that is the next step.

The file is maintained, not written once. A build step writes it from the site's own domain on every release, and a test fails the release if the file on disk differs from what the generator writes, has any URL that is not https on this host, or gains an auth block. Then:

- **2.** Test it with an agent that supports the protocol, and write up what happened.
- **3.** Then contact Mizal with that result, and with options 2 to 6. That contact is mine to make.

## What this does not claim

- **Adoption figures** are the publishers' own: "more than 100" partners is Sierra's count, and the claim that Muse checks every site is Sierra's wording.
- **Mizal's partners** are not public; the benchmark sites are sites tested, not customers.
- **The AI Catalog is not final,** and Poppy 1.1 is in draft.
- **Our fit is my reading.** Neither Sierra nor Mizal has said anything about our work.

## Sources

- Florent Daudens, You've heard of MCP. Now meet Poppy., 18 December 2026: [substack.com](https://fdaudens.substack.com/p/meet-poppy-the-other-protocol-publishers)
- Personal Agent Protocol site, spec 1.0 and changelog: [personalagentprotocol.org](https://personalagentprotocol.org/), [spec 1.0](https://personalagentprotocol.org/docs/1.0/spec)
- Sierra, introducing, drafting and releasing Poppy, October and November 2026: [sierra.ai](https://sierra.ai/blog/introducing-personal-agent-protocol), [sierra.ai](https://sierra.ai/blog/poppy), [sierra.ai](https://sierra.ai/blog/releasing-poppy)
- Mercury's poppy.json: [mercury.com](https://mercury.com/.well-known/poppy.json)
- Meta, Introducing Muse, September 2026: [about.fb.com](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/); Muse blog on Poppy: [muse.ai](https://muse.ai/blog/poppy-personal-agent-protocol)
- MCP SEP-2127, Server Cards: [modelcontextprotocol.io](https://modelcontextprotocol.io/seps/2127-mcp-server-cards); AI Catalog: [github.com](https://github.com/Agent-Card/ai-catalog)
- IETF Web Bot Auth draft: [datatracker.ietf.org](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/)
- Mizal, home page and news site benchmark: [mizal.ai](https://mizal.ai), [mizal.ai](https://mizal.ai/benchmark/ai-agent-access-news-sites)
- Earlier articles: [agents are not people](agents-are-not-people.md), [three doors to the same data](three-doors-to-the-same-data.md), [five identities for media provenance](five-identities-for-media-provenance.md)

## Threads

Agents & policyNews & evidenceStartups & strategy[This article as a graph →](graphs.md#poppy-and-mizal)

### Builds on

- [What can your agent reach? RiskMandate and the Agent Behaviour Policy, explained for the person who has to decide](what-can-your-agent-reach.md) RiskMandate and the Agent Behaviour Policy in plain words: what it does, why it is not real time, which agents it covers, and how it gets into the room.
- [A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it](a-grant-is-not-an-identity.md) Claude now issues agents a Workload Authorization Grant. A good open standard, but a grant is not an identity. What we run, and how to adopt it.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [Three doors to the same data: a website, a chat and an app, one record in your own Google Drive, and the QR handshake that lets Claude or ChatGPT in](three-doors-to-the-same-data.md) A website to look, a chat to talk, an app to carry: three doors to one record in your own Google Drive, and the QR handshake that lets an LLM in.
- [A policy harness for media, five identities for everything in a production: the people and agents, the devices, the models and software, the world and the time, signed into one provenance graph, with a series of articles to map it and a plan for our studio](five-identities-for-media-provenance.md) Give every person, agent, device, model, world and moment in a production its own key, and sign them into one provenance graph, beyond C2PA.

### Continued by

- [Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours](synthetic-users-are-qa.md) Synthetic users are QA acting as the user: they catch bugs, replay known ones, check the docs, and each carries a signed key so we know its traffic.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 706 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=706)

**Posting this article on LinkedIn?** The cover is [poppy-and-mizal.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/poppy-and-mizal.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (128 of 150 characters): Poppy and Mizal: a debrief on the Personal Agent Protocol, the company bringing it to newsrooms, and six ways our work could fit

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/poppy-and-mizal.html)*
