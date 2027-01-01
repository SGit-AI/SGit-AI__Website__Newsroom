# The refund desk, end to end: a proof of concept joining Summit Cognitive's decision receipts with our licences to operate, run by synthetic agents on made-up chat and voice desks, sgit.ai

> Summit Cognitive builds decision assurance: before an AI agent does something that matters, its request goes through rules that deny by default, and the yes, no or escalation is saved as a signed, hash-chained Decision Receipt that anyone can check offline. Their Refund Desk demo shows it on a customer-service refund, where the payment system pays only against a signed yes for that exact call and amount. We have the other half: who the agent is and what it may do (a licence to operate), agent keys and signatures tied to that licence, and zero-knowledge vaults for the evidence. We agreed on a call today to build a proof of concept together, on made-up data: a refund workflow run end to end by synthetic agents, on two customer-service desks we will make ourselves, one by chat and one by voice. Every decision is captured: our licence says the agent may ask, their rules say yes, no or escalate, our vault holds the evidence, their receipt holds its hash. The open questions are in this article, because working them out is part of the work. The whole thing will be built in one of our deliveries, with its agents, videos, descriptions and infographics, and published as a case study.

*Source: <https://newsroom.sgit.ai/articles/the-refund-desk-proof.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The refund desk, end to end: a proof of concept joining Summit Cognitive's decision receipts with our licences to operate, run by synthetic agents on made-up chat and voice desks

# The refund desk, end to end: a proof of concept joining Summit Cognitive's decision receipts with our licences to operate, run by synthetic agents on made-up chat and voice desks

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.1.0, 2 versions](versions/the-refund-desk-proof.md) · [newsroom v0.14.286](https://newsroom.sgit.ai/admin/versions.html) · decision-assurancelicence-to-operatecustomer-serviceagentsreceiptssignaturesproof-of-conceptarticle

***Abstract:** Summit Cognitive builds decision assurance: before an AI agent does something that matters, its request goes through rules that deny by default, and the yes, no or escalation is saved as a signed, hash-chained Decision Receipt that anyone can check offline. Their Refund Desk demo shows it on a customer-service refund, where the payment system pays only against a signed yes for that exact call and amount. We have the other half: who the agent is and what it may do (a licence to operate), agent keys and signatures tied to that licence, and zero-knowledge vaults for the evidence. We agreed on a call today to build a proof of concept together, on made-up data: a refund workflow run end to end by synthetic agents, on two customer-service desks we will make ourselves, one by chat and one by voice. Every decision is captured: our licence says the agent may ask, their rules say yes, no or escalate, our vault holds the evidence, their receipt holds its hash. The open questions are in this article, because working them out is part of the work. The whole thing will be built in one of our deliveries, with its agents, videos, descriptions and infographics, and published as a case study.*

## In short

- **What Summit Cognitive does.** Rules that deny by default sit in front of an agent's consequential actions; each allow, escalate or block is saved as a signed Decision Receipt in a hash chain that anyone can check offline.
- **The Refund Desk.** A voice agent wants to refund a caller; the payment system pays only against a signed yes, for that exact call and amount, once.
- **What we bring.** Licences to operate, agent keys tied to them, and zero-knowledge vaults for the evidence.
- **The proof of concept.** A refund workflow, end to end, run by synthetic agents on two desks we will make: one by chat, one by voice. All data made up.
- **The questions are public.** Where the two stacks meet is not yet known; the questions are listed here and answering them is part of the work.
- **The output.** One delivery holding the agents, the desks, videos, descriptions and infographics, published as a case study.

## What Summit Cognitive does

Summit Cognitive calls its category "decision assurance infrastructure". The central object is the Decision Receipt: the evidence an agent submitted, the named policy and its verdict (allowed, escalated or blocked), details of the action, hashes of the inputs and outputs, and an Ed25519 signature, linked into a hash chain. The rules deny by default.

What stands out is how carefully they state the limits. In their words, a receipt records "submitted inputs, policy verdicts, and integrity material; they do not independently prove that an agent performed an asserted action". It shows what was asked and what the rules decided, not that the agent did only that.

Their products, as listed on their demo hub: Summit Pass (an OAuth 2.1 gate in front of MCP servers and agent tools, a hosted private beta), Proof Mode (human approval for configured workflows), the Receipt Ledger, a Trust Portal for independent checking, and the Decision Receipt API with its documentation.

## The Refund Desk

The demo closest to our work is the Refund Desk. Summit "sits between your voice agent and your payment system":

1. A caller asks a voice agent for a refund: charged twice for $42.50, a year back for $1,188, a mis-sold plan for $250.
2. The agent's refund tool must pass the rules check first. The yes or no is signed and recorded.
3. The payment system pays only against a signed yes, for that exact call and amount.

A supervisor, "a person, not the agent", approves one exact amount on one order, and the agent can use that approval once. You can try to cheat: skip the rules and present no record, a yes from a different call, or an edited record. The payment system refuses all three.

Then the part that matters for us: you can download the records and an independent checker, one Python file that "uses no network, shares no code with this demo, and trusts only the signing key you tell it to". The demo is honest about what is real (the rules check, the signing, the linked records, the payment-side checks, the checker) and what is made up (the callers, orders, amounts, rules, supervisor and payment system).

## Their keys and their ledger

Their public keys are published at a well-known address on the Receipt Ledger. On 10 December 2026 it listed two Ed25519 keys, each identified by the SHA-256 of its public key, and each scoped to a range of chain positions: a retired key for positions 1 to 1,463 and the active key from 1,464 onwards. Each key carries its provenance. The retired key's entry explains that its private half was recovered from the production host, and separates what is proven (this key made those signatures) from what is inferred (that it was the original signer).

The ledger, measured the same day, held 21,212 receipts: 21,164 accepted, 48 blocked, 0 escalated. 21,018 signatures were verified against the published keys, 187 receipts carry no signature, and 7 records are missing their stored content, each with a published explanation. They publish the audit even though it is not clean, which is the habit we try to keep ourselves.

The receipts in the production ledger are mostly their own software changes: pull requests, many from agent branches, each put through their rules before merging. That is the same idea as our own check that every writer commit carries a signature tied to a registered agent.

## Try it yourself

Summit's public pages are worth an hour of anyone's time who is putting agents in front of money, customers or production systems. Every page says what is real and what is made up.

- **[The demo hub](https://demo.summitcognitive.ai/)**: the products, the field guides, and the current audit, degraded parts included.
- **[The Refund Desk](https://demo.summitcognitive.ai/refund-desk/)**: play the caller, the supervisor and the cheat; then download the records and the checker.
- **[The agentic simulation](https://demo.summitcognitive.ai/agentic-sim.html)**: four agent actions with and without receipts; verify the chain, then tamper with it.
- **[The Receipt Ledger](https://decrec.summitcognitive.ai/)**: real production receipts, the key registry, and offline verify and replay kits that ship with tests designed to fail.
- **[Summit Pass](https://pass.summitcognitive.ai/)**: the gate in front of MCP servers and agent tools, in hosted private beta.
One refund request, end to end: our licence and vault on one side, Summit's rules and receipt on the other.

## Where our stack meets theirs

Their receipt records the decision at the gate. Around it we can supply:

- **Who the agent is and what it may do.** A licence to operate, with the agent's actions signed by a key the licence underpins. In their receipts today, the agent field is a GitHub username; a licensed agent's key id could sit there instead.
- **Published agent keys.** We publish our agents' public keys in the repository they maintain. Their registry format, with key ranges and provenance, is richer than ours, and we should borrow it.
- **The evidence, kept private.** Call transcripts, billing records and order history go into zero-knowledge vaults; only their hashes go into the receipt.
- **The people around the agents.** Agent teams that review the decisions, a CRM that learns from them, and a newsroom that writes them up.

## The proof of concept

We agreed on a call today to build a proof of concept together, on made-up data only.

- **One workflow: refunds.** A customer asks for money back; an agent decides whether to ask for a refund; rules decide; a person approves where the rules say escalate; a payment stand-in pays only against a signed yes.
- **Two desks we make ourselves.** One customer-service desk by chat, one by voice. We will not plug into a real platform; making our own keeps every part visible.
- **Synthetic agents throughout.** Synthetic customers with synthetic orders and complaints; a chat agent and a voice agent on the desks; a supervisor role; the payment stand-in; a reviewer who checks the records afterwards.
- **Every decision captured.** For each request: our licence says the agent may ask for a refund up to its limit; their rules return allowed, escalated or blocked; our vault holds the evidence; their receipt holds its hash; the agent and the supervisor each sign their own step.
- **Checked from both sides.** Each side runs the other's offline checker on the other's records, with no shared code.

## The questions we have to answer

These are open, and we will answer them in the open:

1. **Evidence outside the receipt.** Can a receipt point to evidence held elsewhere (a vault id and a hash) without holding the content?
2. **Who signs.** Can the agent's own key co-sign a receipt, or does only the rules engine sign? Where does the licence's key fit?
3. **Rules and their owners.** Where do the rules live, and who may change them? Is a change to the rules itself receipted?
4. **The supervisor.** Is a person's approval its own signed record, tied to a signed-in identity? In one live receipt we read, the human-approval check passed with the detail "No human approval source found"; what does a pass mean there?
5. **Licence limits as rules.** Can a licence's limits (refunds up to an amount, for some reasons only) be handed to their rules engine as policy, so the two never disagree?
6. **Chat against voice.** What changes in the evidence and the receipt when the request comes by voice rather than by text?
7. **Replay.** Can a reviewer replay a decision from the vault's evidence and get the same receipt hash?

## What the delivery will contain

All of it will be built in one of our deliveries, filed with our Factory as request F-0032, in one repository: the synthetic agents and their licences, the two desks, the made-up data, the records from both sides, the videos of the flows, written descriptions, and infographics. When it works, we publish it as a case study.

## What this does not claim

- **Nothing is built yet.** This is the plan from today's call and our reading of Summit's public pages.
- **All data will be made up.** No real customers, orders or money.
- **Summit's figures are theirs,** read from their public pages on 10 December 2026; we have not yet run their checker ourselves.
- **Every service mentioned is in beta,** ours included.
- **The figure is a plan,** drawn by the writer, not a diagram of a running system.

## Where this comes from

- My call with Summit Cognitive and my voice notes of 10 December 2026.
- Summit Cognitive's demo hub [demo.summitcognitive.ai](https://demo.summitcognitive.ai/), the [agentic simulation](https://demo.summitcognitive.ai/agentic-sim.html) and the [Refund Desk](https://demo.summitcognitive.ai/refund-desk/), read on 10 December 2026.
- The Receipt Ledger [decrec.summitcognitive.ai](https://decrec.summitcognitive.ai/), its [key registry](https://decrec.summitcognitive.ai/.well-known/summit-decrec-keys.json) and [chain audit](https://decrec.summitcognitive.ai/v1/chain/audit), read on 10 December 2026 at about 17:38 UTC.
- Earlier articles: [give your agents a licence](give-your-agents-a-licence.md), [the first licences to operate](the-first-licences-to-operate.md) and [every rule needs a control](every-rule-needs-a-control.md).

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#the-refund-desk-proof)

### Builds on

- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.
- [Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model](every-rule-needs-a-control.md) After a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what holds each one: fewer than half are held outside the model.

### Continued by

- [How I work as an expert: public material only, no NDAs, everything under Creative Commons, an agent team on every brief, and what an expert network like AlphaSights could gain from vaults, data rooms and the experts who will not sign](how-i-work-as-an-expert.md) How I work as an expert: public material only, no NDAs, Creative Commons, agent teams, and why networks like AlphaSights should sell vaults and data rooms
- [We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached](we-already-live-there.md) A reply to Vijoy Pandey's 2027 wishes: our agent teams already coordinate across accounts, people and companies, by contract, not negotiation.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 615 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=615)

**Posting this article on LinkedIn?** The cover is [the-refund-desk-proof.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-refund-desk-proof.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (132 of 150 characters): The refund desk, end to end: a proof of concept with Summit Cognitive, joining signed decision receipts with our licences to operate

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-refund-desk-proof.html)*
