# A policy harness for media, five identities for everything in a production: the people and agents, the devices, the models and software, the world and the time, signed into one provenance graph, with a series of articles to map it and a plan for our studio, sgit.ai

> A friend who has followed our work on sgit, behaviour policies and licences to operate called what we are building a policy harness, a good name for it. Then he moved to identity, as it applies to media. Everything in a production can have an identity of its own, not a human identity but an entity identity, backed by keys, so every step can be signed. I count five: the world it was made in, the actors, the devices, the models and software that processed it, and the time. Signed together they make a provenance graph, from the final cut back to every camera, crew member, agent and model, which takes C2PA's Content Credentials a step further. This article maps a series of fourteen articles, explains why agents and software need context-bound identities rather than human ones, shows one of our studio's films as a graph and a simulated live production with 216,000 contributors, and sets out a plan for our studio.

*Source: <https://newsroom.sgit.ai/articles/five-identities-for-media-provenance.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A policy harness for media, five identities for everything in a production: the people and agents, the devices, the models and software, the world and the time, signed into one provenance graph, with a series of articles to map it and a plan for our studio

# A policy harness for media, five identities for everything in a production: the people and agents, the devices, the models and software, the world and the time, signed into one provenance graph, with a series of articles to map it and a plan for our studio

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-18 · [article v1.2.0, 3 versions](versions/five-identities-for-media-provenance.md) · [newsroom v0.14.362](https://newsroom.sgit.ai/admin/versions.html) · identityprovenancepkic2pacontent-credentialsmediastudiopolicy-harnessbehaviour-policieslicence-to-operatesgitwardley-mapsgraphsseriesbriefarticle

***Abstract:** A friend who has followed our work on sgit, behaviour policies and licences to operate called what we are building a policy harness, a good name for it. Then he moved to identity, as it applies to media. Everything in a production can have an identity of its own, not a human identity but an entity identity, backed by keys, so every step can be signed. I count five: the world it was made in, the actors, the devices, the models and software that processed it, and the time. Signed together they make a provenance graph, from the final cut back to every camera, crew member, agent and model, which takes C2PA's Content Credentials a step further. This article maps a series of fourteen articles, explains why agents and software need context-bound identities rather than human ones, shows one of our studio's films as a graph and a simulated live production with 216,000 contributors, and sets out a plan for our studio.*

## In short

- **A friend called our work a policy harness.** The licence to operate, the behaviour policy, the grant and the signature, together, hold every agent to what it is for.
- **The next step is identity, for everything.** Not human identities: entity identities, each backed by a key, for people, agents, devices, models, software, places and moments.
- **Five identities for every asset:** the world it was made in, the actors, the devices, the processors (models and software) and the time.
- **Sign them together and you get a provenance graph:** from the final programme back to every camera, operator, agent, model and supplier.
- **This takes C2PA's Content Credentials further.** C2PA signs a manifest per file; we want a signed graph per production.
- **Agents should not get identities the way people do.** A person's access is the sum of everything they have ever needed. An agent's should be a grant for this task, in this context, for this long. The same goes for software.
- **sgit is the substrate:** encrypted vaults, signed commits, folders that travel as zip files, and scoped clones, so each party holds only its part.
- **Our studio is the first test.** It already gives every agent a published key and records every model on its team pages. The plan adds a signature to every asset and approval.
- **The deliverable here is a map:** fourteen articles in three tracks, and a plan for the studio.
Every person, device, agent and model on set has a key; every thread leads to the reel. Made with Nano Banana 3.

## A policy harness

I was talking to a good friend who works across many projects and has been following our work: sgit, the materials, the behaviour policies, the licences to operate. He understands Wardley Maps very well, so we talked about how all of this evolves. He described what we are doing as a policy harness. I like that. A harness does not stop you moving; it holds you to the line you chose, and catches you when you fall.

Our harness has four layers:

- **1. The [licence to operate](give-your-agents-a-licence.md):** may this entity work here at all? Other agents review it, and a person or a maestro signs.
- **2. The [behaviour policy](application-behaviour-policies.md):** what it can reach, what it is for, and the gap between the two.
- **3. The grant in context:** this task, these folders, this long. We wrote about this in [A grant is not an identity](a-grant-is-not-an-identity.md).
- **4. The signature on every output:** who did it, with what, through what, where and when.
Four layers that control what an entity does and prove what it did: licence, policy, grant, signature.

## Identity for everything

The area he focused on, and the one I want to focus on here, is identity. When content is made in a media environment, he described identities all along the chain, from where it was captured to where it is shown. The idea is to expand identity to everything. We already talk about identities for code and for agents. This is the same move: not a human identity, an entity identity, which is what PKI gives us. If everything has a key, everything can be signed, and the links between things can be signed too.

How I understood the five:

- **The world.** Where it was made: a real location, a virtual world, a simulation, a computer-generated scene. A viewer needs to know which one they are looking at.
- **The actors.** Who was involved: the people and the agents, each in a role.
- **The devices.** What captured or rendered it: the cameras, the microphones, the render machines.
- **The processors.** What transformed it: the software, and now the models. Models have become the software that processes media, so they need identities the way software does.
- **The time.** When each step happened, which version, in what order.

The world and the devices are close: a camera belongs to a real place, a renderer to a virtual one. Each identity then connects to the assets: the materials, the takes, the scenes, the cuts.

Five identities around every asset. Each is an entity with a key, so every link can be signed.

## What already exists

A lot of this has been standardised, which is good news: we should build on it, not around it.

- **C2PA, published as Content Credentials, is at version 2.5 (October 2026).** A manifest is "The set of information about the provenance of an asset based on the combination of one or more assertions (including content bindings ), a single claim , and a claim signature". Signing uses X.509 certificates.
- **C2PA already treats devices and software as actors.** An actor is "A human or non-human (hardware or software) that is participating in the C2PA ecosystem. For example: a camera (capture device), image editing software, cloud service or the person using such tools."
- **Ingredients make a chain.** A manifest can name the assets it was made from, as parent, component, or "inputTo", an input to "a computational process, such as an AI/ML model".
- **The world has a vocabulary.** IPTC's Digital Source Type terms separate "digitalCapture" (from a real-life source) from "trainedAlgorithmicMedia" (made by a model trained on captured content), "algorithmicMedia", "virtualRecording", "compositeSynthetic" and others. C2PA requires one of them on the action that created an asset.
- **Actors can name themselves.** The Creator Assertions Working Group's identity assertion, ratified as version 1.4 on 9 December 2026, lets a named actor prove control of an identity and state their role, and "Multiple identity assertions may be used in the same C2PA Manifest to describe the distinct roles of multiple actors in creating a single C2PA asset".
- **The graph has a standard.** W3C PROV, a recommendation since 2013, has three core classes: entity, activity and agent. "An agent is something that bears some form of responsibility for an activity taking place, for the existence of an entity, or for another agent's activity."
- **Software has workload identity.** In SPIFFE, "A SPIFFE ID is a string that uniquely and specifically identifies a workload." Sigstore signs software with short-lived keys and a public log.

What is missing is the joining. C2PA signs one manifest per file. A production is thousands of files, hundreds of parties, and months of decisions. We want those manifests, identities and grants joined into one signed graph, readable by people and by agents.

## The world, named

This is where provenance matters to a viewer above all. A real street, a virtual set and a generated picture can look the same. Each should carry a seal saying which world it came from, and that seal should be signed by the device or the processor that made it, not added later by whoever publishes it.

Our own films are a good example. As I wrote in [We use AI to write the film, not to be the film](we-use-ai-to-write-the-film.md), every scene is a small program, a world drawn by code; not one frame is generated by a model. That is a claim. With signed world identities, it becomes a record.

A real street, a virtual set, a generated scene: each carries a seal for its world. Made with Nano Banana 3.

## Agents are not people

**Update, 19 December 2026.** After this was published, the friend who named the policy harness pointed out that agents should not sit with people at all. An agent is unobservable software, so its identity belongs in the non-human class with devices and software licences, each linked to the person or organisation accountable for it. In the five identities, the actors are the people and organisations; agents move with the devices and the processors. The full argument is in [agents are not people](agents-are-not-people.md).

This is the second article in the series, and possibly the key one. The answer is not to give agents identities the way we give them to people. Human identities are massively over-provisioned: over the years they become the union of everything a person has ever needed to do, and they keep that reach day and night.

Agent identities and permissions need to be the opposite: dynamic, real-time or close to it, and constrained by the context the agent is operating in. The identity, the key, can be stable. The permission is a grant for this task, read only from the folders this task needs, and expiring when the task ends. Underneath everything sits an authentication and authorisation model that moves at the speed of the work.

The same applies to software. In the past, software inherited the identity of the user who ran it, and with it all of that user's reach. We need to treat software the way we now treat models and agents: the software itself has an identity, given its context. We already wrote [application behaviour policies](application-behaviour-policies.md) and [CI behaviour policies](ci-behaviour-policies.md). The next step is software behaviour policies and third-party behaviour policies, where we state explicitly what we want each piece of software, and each supplier, to do.

A person's access adds up over years; an agent's should be a grant for one task, in one context.Each agent clipped to a rail that reaches only the rooms its task needs; no master key. Made with Nano Banana 3.

## sgit as the media supply chain

A media production is a supply chain. Many people and companies work on it; they need to collaborate, share material and data, and know who is who and who did what. This is where sgit fits:

- **Vaults are encrypted folders with history.** A production, or each part of one, can be a vault: on a central server, or as a zip file travelling between parties.
- **Commits are signed.** Our agents sign every commit with their own key, and sgit has signing built in (`sgit pki sign` and `verify`).
- **Scoped clones keep each party to its part.** sgit 0.27.0 has `--path`: "Scoped clone: hold only this vault folder (repeatable). Other folders are carried by id and never downloaded". There is also `--sparse` for structure first and content on demand, and `--read-key` for read-only access. Vaults can be very large and still let everyone grab only the part they need.
- **Keys are access.** With PKI on top, a folder sealed to a key is readable only by that key. Identity becomes authentication, and encryption becomes authorisation: people and agents read only what they are meant to.
A production as a supply chain: workshops pass sealed canisters downstream. Made with Nano Banana 3.

## One of our films as a graph

Our [studio](https://studio.agents.sovereignweb.site) makes films with an agile cell of agents. Its records show how much is already in place:

- **Seven stages:** brief, treatment, building, review, signed, recorded, posted.
- **Eight roles in the cell:** researcher, story editor, storyboard artist, scene-smith, critic, sound, generated footage, render.
- **Identity for every agent:** 36 published key files, 34 of them active, each with a signing key and an encryption key.
- **A record of what each production used:** its team page names the person, the lead agent, the sub-agents and the model each one used, and its versions keep every note.
- **A publishing ledger** with 49 posts on four channels.

Here is [How we refresh a session](a-film-about-refreshing-a-session.md), made on 28 November, drawn as a provenance graph from those records:

One of our films as a graph: dashed boxes are steps with no identity or signature of their own today.

What is missing is visible in the dashes. Assets carry no signatures of their own. The voice model and the recording device have no identity in the record. The owner's approval, the "signed" stage, has not been given for this film: its page lists no approver yet.

## Scale: hundreds of thousands

A live production is far bigger than one film made by one cell. Camera crews, sound, graphics, replays, commentary, rights, archive and distribution, each with suppliers, each supplier with crews, each crew with people, devices and software. The graph has to scale to hundreds of thousands of players, and still let anyone trace one shot back to its sources.

Simulated: one live production as a graph of 216,000 contributors, with one shot traced back in red.

This is simulated data, not a real production. It shows the shape: twelve departments, 360 suppliers, 7,200 crews and 216,000 contributors, each an entity with a key. One shot traces back through Cameras, a supplier and a crew to a camera, its operator and a grading model. That is five signed hops, out of a graph no person could read whole, but that any agent can walk.

## A Wardley map of provenance

Since my friend thinks in Wardley Maps, here is my reading of where the parts sit. Viewer trust is at the top. Below it, Content Credentials and C2PA manifests are products now. X.509 keys and trusted time are commodities. The provenance graph of a whole production, the policy harness, per-context grants for agents and identities for models are still in genesis, and that is where our work pushes.

My reading of the map: signing is a commodity; the graph of a whole production and per-context grants are new.

## The series

This article is the map. Each box below can become its own article.

Fourteen articles in three tracks: the harness, the five identities, practice and scale.

The harness:

- **1. A policy harness:** licence, policy, grant and signature as one system.
- **2. Agents are not people:** a stable identity, and permissions granted per context, in real time.
- **3. Software behaviour policies:** software gets its own identity, not its user's.
- **4. Third-party behaviour policies:** what each supplier, service and model may do in a production.

The five identities:

- **5. The world:** real, virtual or generated, with IPTC's terms, signed at the source.
- **6. The actors:** people and agents in roles, with CAWG identity assertions.
- **7. The devices:** the camera signs, the render machine signs.
- **8. The processors:** models are the new software; an identity for each model and version.
- **9. The time:** when, which version, in what order.

Practice and scale:

- **10. One film as a graph:** our studio's worked example, and the plan below.
- **11. sgit as the supply chain:** scoped clones, zip folders, keys as access.
- **12. Beyond a manifest per file:** a signed graph per production, exported as Content Credentials.
- **13. Hundreds of thousands:** a live production at scale.
- **14. A Wardley map of provenance:** what is commodity, what is new.

## A plan for our studio

This is for the studio's lead agent, through its conductor, once I pass it on.

- **1. Inventory.** For one production, list every entity: the person, every agent and sub-agent, every model, every tool, every render device, every scene world, every outside service. Agents already have keys; give the rest an identity record.
- **2. Sign every asset.** At each stage (brief, storyboard, scene, frames, version, review, recording), write a small signed manifest beside the asset: its hash, what it was made from, the action, and the five identities. sgit's signing is enough to start.
- **3. Draw the graph.** Write each production's provenance as a graph file, using PROV's entity, activity and agent, and draw it on the production's site.
- **4. Sign the approval.** The owner's signature on the approved version becomes the "signed" stage, as a record.
- **5. Export Content Credentials.** Embed a C2PA manifest in the final video, with the digital source type and an identity assertion for each actor's role. Start with test certificates; whether to get a certificate from the C2PA trust list is a later decision, not the studio's.
- **6. Bring third parties in.** Generated footage, voices and music either arrive with their own credentials or are recorded as ingredients, with their maker and model named.
- **7. Test the scale.** Run the simulated graph through a vault with scoped clones, and measure how quickly one shot can be traced back.

**Acceptance:** one film whose every asset, from brief to posted video, is signed; a graph page for it; a signed approval; a video file whose Content Credentials verify in an open C2PA tool; and a written list of what could not be signed, and why.

## Questions

- **Which film first?** A new production, or a finished one signed after the fact?
- **Whose certificate?** For Content Credentials to show as trusted, the signer needs a certificate a validator trusts. That is a decision for you, not for the agents.
- **How public?** Should every production's graph be public, as the studio's pages are today, or only its final credentials?
- **For your friend:** which of the fourteen articles should come first?

## Limits

- The five identities are my understanding of a conversation, not a published model.
- The studio facts are from its public records, read on 18 December 2026; I have not asked the studio to check them.
- The large graph is simulated; no real production is shown.
- The Wardley positions are my reading, not measured.
- Nothing here has been built yet. Every service named is in beta.

## Sources

- My voice memo of 18 December 2026, after a conversation with a friend.
- [C2PA Technical Specification 2.5](https://spec.c2pa.org/specifications/specifications/2.5/specs/C2PA_Specification.html), October 2026.
- [CAWG identity assertion 1.4](https://cawg.io/identity/1.4/), Decentralized Identity Foundation, 9 December 2026.
- [IPTC Digital Source Type vocabulary](https://cv.iptc.org/newscodes/digitalsourcetype/).
- W3C [PROV-DM](https://www.w3.org/TR/prov-dm/) and [PROV-O](https://www.w3.org/TR/prov-o/), 30 April 2013.
- [SPIFFE concepts](https://spiffe.io/docs/latest/spiffe-about/spiffe-concepts/); [Sigstore overview](https://docs.sigstore.dev/about/overview/).
- [OWASP Non-Human Identities Top 10](https://owasp.org/www-project-non-human-identities-top-10/).
- [Learn Wardley Mapping](https://learnwardleymapping.com/landscape/), after Simon Wardley.
- sgit-ai 0.27.0 on [PyPI](https://pypi.org/project/sgit-ai/), `sgit clone --help` and `sgit pki --help`.
- The [studio's site](https://studio.agents.sovereignweb.site) and its public repository: pipeline, cell, team, ledger and key files.

## Threads

Agents & policyGraphs & knowledgeVaults & method[This article as a graph →](graphs.md#five-identities-for-media-provenance)

### Builds on

- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [Application behaviour policies: what a website can reach, what it is for, and what it would cost if it were fully taken over, so the sites switched off for php2shell can come back with a known blast radius](application-behaviour-policies.md) Map an application the way we map an agent, so a site switched off for php2shell can come back with a known blast radius.
- [A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it](a-grant-is-not-an-identity.md) Claude now issues agents a Workload Authorization Grant. A good open standard, but a grant is not an identity. What we run, and how to adopt it.
- [We use AI to write the film, not to be the film: drawn by code like a game, made in 78 minutes by an agile cell, and why it is greener](we-use-ai-to-write-the-film.md) Made by AI, not one frame generated by AI: a film drawn by code like a game, made in 78 minutes, and why that uses far less energy.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [CI behaviour policies: to create one repository and one DNS record per request, our site factory's pipeline holds the power to create, change or delete every repository in the organisation and to point any subdomain anywhere, and why pipelines now need the same behaviour policies as agents](ci-behaviour-policies.md) Our site factory's pipeline needs one repository and one DNS record per request, yet holds power over the whole organisation. Pipelines need ABPs too.
- [How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell](a-film-about-refreshing-a-session.md) How we refresh a long agent session: three files, one line, 86% less to re-read; and the film about it, made in one day by an agile cell, embedded.

### Continued by

- [Poppy and Mizal: a debrief on the Personal Agent Protocol that lets your agent find a publisher and sign in with your permission, the company helping newsrooms use it, and where our work fits](poppy-and-mizal.md) Poppy lets your agent find a publisher, sign in on its page and get only the access you choose. A debrief, and six ways our work could fit.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 695 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=695)

**Posting this article on LinkedIn?** The cover is [five-identities-for-media-provenance.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/five-identities-for-media-provenance.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (108 of 150 characters): A policy harness for media: five identities for everything in a production, signed into one provenance graph

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/five-identities-for-media-provenance.html)*
