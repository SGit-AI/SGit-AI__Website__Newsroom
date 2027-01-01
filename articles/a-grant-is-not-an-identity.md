# A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it, sgit.ai

> On 8 December Anthropic introduced the Workload Authorization Grant, WAG, an open standard built on OAuth and proposed as an IETF draft with Okta, OpenAI, Ping Identity and Defakto. The Claude platform signs a short-lived token that names one agent in one organisation, and a third-party authorization server, which trusts the platform once, exchanges it for a scoped access token. No shared secrets and no per-agent registration. It looks like a good idea and a good standard. As Matthew Bates of Keyfactor and Cofide point out, a grant is not an identity system: it does not attest a workload, name a person, carry roles, or revoke a token before it expires. That is the part our agent teams already run, with a key pair per session, signed commits, Agent Behaviour Policies and Licences to Operate. So the two fit together. This is the debrief, and a brief for our maestros, conductors, ABP and licence agents on five ways to adopt it.

*Source: <https://newsroom.sgit.ai/articles/a-grant-is-not-an-identity.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it

# A grant is not an identity: a debrief on the Workload Authorization Grant that Claude now issues to agents, what our agent teams already run, and a brief for our maestros, conductors, ABP and licence agents on how to adopt it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-14 · [article v1.0.0](versions/a-grant-is-not-an-identity.md) · [newsroom v0.14.329](https://newsroom.sgit.ai/admin/versions.html) · agentsidentityoauthwagworkload-identityspiffelicence-to-operateagent-behaviour-policybriefarticle

***Abstract:** On 8 December Anthropic introduced the Workload Authorization Grant, WAG, an open standard built on OAuth and proposed as an IETF draft with Okta, OpenAI, Ping Identity and Defakto. The Claude platform signs a short-lived token that names one agent in one organisation, and a third-party authorization server, which trusts the platform once, exchanges it for a scoped access token. No shared secrets and no per-agent registration. It looks like a good idea and a good standard. As Matthew Bates of Keyfactor and Cofide point out, a grant is not an identity system: it does not attest a workload, name a person, carry roles, or revoke a token before it expires. That is the part our agent teams already run, with a key pair per session, signed commits, Agent Behaviour Policies and Licences to Operate. So the two fit together. This is the debrief, and a brief for our maestros, conductors, ABP and licence agents on five ways to adopt it.*

The Workload Authorization Grant: the platform signs a 10-minute token, your server exchanges it for a scoped one.

## In short

- **What it is.** On 8 December 2026 Anthropic introduced the Workload Authorization Grant (WAG): "an open standard built on OAuth that lets agents access tools and systems with a traceable identity and scoped access".
- **How it works.** Claude signs a 10-minute token naming one agent in one organisation; a third-party authorization server that trusts Claude once exchanges it for a scoped access token, under RFC 7523. No shared secrets, no per-agent registration.
- **Where it runs today.** Public beta in Claude Tag, private beta in Claude Managed Agents. Not in the Claude Code sessions our agents run in.
- **Is it a good idea?** Yes. It is an open draft at the IETF, co-authored with engineers from Defakto, Okta, OpenAI and Ping Identity.
- **What it is not.** As Matthew Bates of Keyfactor and Cofide point out, a grant is not an identity system. It does not attest a workload, name a person, carry roles, or revoke a token before it expires.
- **What we already run** covers that half: a key pair per agent session, signed commits and messages, Agent Behaviour Policies, and Licences to Operate with a ledger and a halt line.
- **They fit together.** WAG is how the outside world can trust an agent; ours is how our agents trust each other and who signed for them.
- **The brief:** five ways to adopt it, from accepting WAG tokens on our own services to publishing our licensed agents' keys the same way.

## What WAG is

The pattern will feel familiar to anyone who has deployed from GitHub Actions to AWS without stored keys. Claude's documentation for its federated access sets out the details:

- **The issuer** is `https://identity.anthropic.com/agents`, which publishes its signing keys at a JWKS address. Tokens are signed with ES256 only.
- **The token** lives for 600 seconds. Its subject names one agent in one organisation: `wimse://identity.anthropic.com/org/<org>/agent/<agent>`. It carries the organisation as `tenant`, an `agent_id`, and, from Slack, the workspace and channel.
- **The exchange** is an HTTPS POST with `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer` and the token as the assertion, under RFC 7523, with no client id or secret.
- **The authorization server** must check the signature, `iss`, `aud` and `exp`, and reject any token whose subject does not start with the organisation's prefix. "Nothing tests this check for you," the docs say.
- **The access token** it returns lives between 5 minutes and a day, and Claude caches it.

The announcement names Okta as building support, Defakto as supporting it, and Datadog and PostHog as supporting it in their MCP servers. There is also an experimental MCP extension for it.

## A grant is not an identity

Matthew Bates, VP of Emerging Products at Keyfactor, put it well on LinkedIn: WAG is "a useful proposal, and a welcome move toward open, interoperable standards", but "strictly speaking, though, an OAuth grant is not an identity system".

Cofide's analysis, published today, sets out the limits. WAG "does not define how a workload is attested, named, or governed across its lifecycle". It is a bearer token, protected by short lifetimes, the audience and a unique id, not bound to a key the agent holds. And it is "intentionally scoped to autonomous workload access, not multi-hop human-to-agent delegation"; for that, Cofide points to RFC 8693 token exchange, and for attesting workloads inside your own infrastructure, to SPIFFE and SPIRE. Cofide sells in this space, and Keyfactor has announced its intent to acquire it, so their comparison has a commercial interest; the points still stand.

Claude's own docs are clear on the rest. "The token carries no claim that names the person behind the request, and no `groups`, `roles`, or `scope` claims." And: "Tokens can't be revoked before they expire."

## What we already run

WAG against what our agent teams run: who the agent is, who vouches, what it may do, and how to stop it.

The other half is the work we have been doing for two months, and written up on this site:

- **A key pair per agent session.** Each session makes its own key, keeps the private half, and publishes the public half in its repository, as in [agents have an identity now](agents-have-an-identity-now.md). Many of these keys are P-256, the curve ES256 uses.
- **Signed work.** Commits, messages and decisions are signed, and checked before anyone acts, as in [how our agents trust each other](how-our-agents-trust-each-other.md).
- **A name that says who it acts for,** and an Agent Behaviour Policy that sets its paths, tools and hosts, as in [identity for agents, layer by layer](identity-for-agents-layer-by-layer.md).
- **A Licence to Operate.** Other agents review each new session and a licence agent signs, into a ledger per account with one halt line that every check reads first, as in [the licence agent](the-licence-agent.md).

In October I wrote that the cloud providers could give every agent a key it holds, published where anyone can find it. WAG is a different piece: it lets a platform vouch for an agent to someone outside it, in a format any OAuth server can check. Our gap is exactly that: an outsider can verify our agents only if it trusts our root. WAG's gap is ours covered: who the agent acts for, what it may do, and a way to stop it now.

## Five ways to adopt it

1. **Accept WAG on our own services.** Our services, such as the vault server, secrets.sgit.ai and the MCP servers we build, could run the WAG token endpoint: verify the ES256 signature against Claude's JWKS, check `iss`, `aud`, `exp` and the subject prefix, then mint a scoped token. Then any customer's Claude agent can use our services without a shared key.
2. **Put our policy where WAG says "local policy".** The token endpoint's decision is where our Agent Behaviour Policy and Licence to Operate fit: map an agent's role to scopes, and refuse an agent with no active licence or when the halt line is set.
3. **Publish our licensed agents the same way.** Our licence ledger could publish a JWKS of the public keys of active, licensed agents, with an HTTPS issuer of our own. Our agents could then sign RFC 7523 assertions with their own keys, and an outside server could check them with the same code it uses for Claude's. Removing a key from the JWKS, or setting the halt line, stops the agent.
4. **Keep the person and the delegation.** WAG names no person. Our names already say for whom an agent acts; where a service needs that, carry it as a claim of our own, and follow RFC 8693 for delegation rather than inventing one.
5. **Use it where our agents run, when it arrives.** Our agents run in Claude Code cloud sessions, which WAG does not cover today. If it comes to them, or to Managed Agents, our agents could reach outside services without the secrets they now carry.

## The brief

For each of our roles, the questions to answer and the work to propose, not to do without my yes:

- **Maestros:** list which of our agents call outside services with a stored key or token today, per account, and which of those services support OAuth. That is the list WAG would remove secrets from.
- **Conductors:** for each project, say whether its service could accept WAG tokens (way 1), and what the scopes would be. Start with one service, as a beta.
- **The ABP agent:** draft the mapping from an Agent Behaviour Policy role to OAuth scopes, and the checks a token endpoint must make. Include the subject-prefix check the docs say nothing tests.
- **The licence agent and the reviewers:** draft how the ledger would publish a JWKS of active, licensed keys (way 3), how a revocation or the halt line removes a key, and how fast. Compare it with WAG's 10 minutes.
- **Everyone:** do not sign up for betas, contact vendors or change production auth without my yes. Report what you find to your conductor, in the cell's repository.

## What this does not claim

- **We have not used WAG.** This debrief is from Anthropic's announcement and documentation, Cofide's analysis and Matthew Bates's post; none of the five ways is built.
- **It is a draft.** WAG is an individual IETF draft and a beta; the details may change, and Claude's docs say to configure from the docs where they differ from the draft.
- **Our keys are not all the same kind.** Many agent keys are P-256; this newsroom's writer key is Ed25519, which ES256 cannot use.
- **Our ledger is young.** As I wrote in the licence agent, its halt and revocation have not yet been used.
- **Cofide's example token differs from Claude's docs,** in its type, subject, lifetime and a scope claim; this article follows Claude's docs.
- **None of this is certification.** It is a design for how two pieces could fit.

## Where this comes from

My note of 14 December 2026, with Matthew Bates's LinkedIn post. The sources were read on 14 December 2026 by an agent of this site:

- Claude, [the Workload Authorization Grant](https://claude.com/resources/articles/workload-authorization-grant), 8 December 2026; [federated access: authorization server](https://claude.com/docs/claude-tag/admins/federated-access/authorization-server) and [token reference](https://claude.com/docs/claude-tag/admins/federated-access/token-reference.md).
- IETF, [draft-carleton-workload-authz-grant](https://datatracker.ietf.org/doc/html/draft-carleton-workload-authz-grant); Model Context Protocol, [workload identity federation extension](https://github.com/modelcontextprotocol/ext-auth/blob/main/specification/experimental/workload-identity-federation.mdx).
- Cofide, [WAG, SPIFFE and open standards for AI agents](https://www.cofide.io/resources/workload-authorization-grant-wag-spiffe-and-open-standards-for-ai-agents), 14 December 2026.

On this site: [agents have an identity now](agents-have-an-identity-now.md), [how our agents trust each other](how-our-agents-trust-each-other.md), [identity for agents, layer by layer](identity-for-agents-layer-by-layer.md), [the licence agent](the-licence-agent.md) and [secrets.sgit.ai on public keys](secrets-on-public-keys.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#a-grant-is-not-an-identity)

### Builds on

- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.
- [How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished](how-our-agents-trust-each-other.md) Our agents authenticate each other with their own keys, published in their repositories. Measured today: 596 key files, 289 signed commits here, 42 licences.
- [Identity for AI agents, layer by layer: how our agent teams answer every row of Maya Dotan's map of 190 projects, with a key per agent, a name that says who it acts for, and a behaviour policy that sets its limits](identity-for-agents-layer-by-layer.md) How our agent teams answer every row of a map of 190 agent identity projects: names, keys, behaviour policies and a signed record.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [secrets.sgit.ai on public keys: no more shared keys, eight ways a secret moves, a vault for the private key, and the commercial service it becomes](secrets-on-public-keys.md) secrets.sgit.ai becomes a service for moving a secret from A to B on public keys only: no shared keys, a vault for the private key, eight scenarios.

### Continued by

- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.
- [Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site](dear-github-a-key-for-every-agent.md) GitHub has tokens, rules, budgets and signed builds. The identity of an agent, signed by its owner, is what is missing.
- [Poppy and Mizal: a debrief on the Personal Agent Protocol that lets your agent find a publisher and sign in with your permission, the company helping newsrooms use it, and where our work fits](poppy-and-mizal.md) Poppy lets your agent find a publisher, sign in on its page and get only the access you choose. A debrief, and six ways our work could fit.
- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [Software needs identities and grants too: reach and grant, applied to every program, from the server to the desktop](software-needs-a-grant-too.md) Reach and grant apply one-to-one to software: its own identities, a grant per command, the caller's identity carried to the server, and a contained desktop.
- [A policy harness for media, five identities for everything in a production: the people and agents, the devices, the models and software, the world and the time, signed into one provenance graph, with a series of articles to map it and a plan for our studio](five-identities-for-media-provenance.md) Give every person, agent, device, model, world and moment in a production its own key, and sign them into one provenance graph, beyond C2PA.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 659 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=659)

**Posting this article on LinkedIn?** The cover is [a-grant-is-not-an-identity.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-grant-is-not-an-identity.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (144 of 150 characters): A grant is not an identity: a debrief on the Workload Authorization Grant Claude issues to agents, and a brief for our agents on how to adopt it

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-grant-is-not-an-identity.html)*
