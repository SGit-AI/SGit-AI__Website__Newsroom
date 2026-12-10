---
title: The refund desk, end to end: a proof of concept joining Summit Cognitive's decision receipts with our licences to operate, run by synthetic agents on made-up chat and voice desks
date: 2026-12-10
author: Dinis Cruz
author_url: about/index.html
summary: Summit Cognitive builds decision assurance: before an AI agent does something that matters, its request goes through rules that deny by default, and the yes, no or escalation is saved as a signed, hash-chained Decision Receipt that anyone can check offline. Their Refund Desk demo shows it on a customer-service refund, where the payment system pays only against a signed yes for that exact call and amount. We have the other half: who the agent is and what it may do (a licence to operate), agent keys and signatures tied to that licence, and zero-knowledge vaults for the evidence. We agreed on a call today to build a proof of concept together, on made-up data: a refund workflow run end to end by synthetic agents, on two customer-service desks we will make ourselves, one by chat and one by voice. Every decision is captured: our licence says the agent may ask, their rules say yes, no or escalate, our vault holds the evidence, their receipt holds its hash. The open questions are in this article, because working them out is part of the work. The whole thing will be built in one of our deliveries, with its agents, videos, descriptions and infographics, and published as a case study.
version: v0.14.286
license: https://creativecommons.org/licenses/by/4.0/
tags: decision-assurance, licence-to-operate, customer-service, agents, receipts, signatures, proof-of-concept, article
status: published
---

## In short {#in-short}

- **What Summit Cognitive does.** Rules that deny by default sit in front of an agent's consequential actions; each allow, escalate or block is saved as a signed Decision Receipt in a hash chain that anyone can check offline.
- **The Refund Desk.** A voice agent wants to refund a caller; the payment system pays only against a signed yes, for that exact call and amount, once.
- **What we bring.** Licences to operate, agent keys tied to them, and zero-knowledge vaults for the evidence.
- **The proof of concept.** A refund workflow, end to end, run by synthetic agents on two desks we will make: one by chat, one by voice. All data made up.
- **The questions are public.** Where the two stacks meet is not yet known; the questions are listed here and answering them is part of the work.
- **The output.** One delivery holding the agents, the desks, videos, descriptions and infographics, published as a case study.

## What Summit Cognitive does {#summit}

Summit Cognitive calls its category "decision assurance infrastructure". The central object is the Decision Receipt: the evidence an agent submitted, the named policy and its verdict (allowed, escalated or blocked), details of the action, hashes of the inputs and outputs, and an Ed25519 signature, linked into a hash chain. The rules deny by default.

What stands out is how carefully they state the limits. In their words, a receipt records "submitted inputs, policy verdicts, and integrity material; they do not independently prove that an agent performed an asserted action". It shows what was asked and what the rules decided, not that the agent did only that.

Their products, as listed on their demo hub: Summit Pass (an OAuth 2.1 gate in front of MCP servers and agent tools, a hosted private beta), Proof Mode (human approval for configured workflows), the Receipt Ledger, a Trust Portal for independent checking, and the Decision Receipt API with its documentation.

## The Refund Desk {#refund-desk}

The demo closest to our work is the Refund Desk. Summit "sits between your voice agent and your payment system":

1. A caller asks a voice agent for a refund: charged twice for $42.50, a year back for $1,188, a mis-sold plan for $250.
2. The agent's refund tool must pass the rules check first. The yes or no is signed and recorded.
3. The payment system pays only against a signed yes, for that exact call and amount.

A supervisor, "a person, not the agent", approves one exact amount on one order, and the agent can use that approval once. You can try to cheat: skip the rules and present no record, a yes from a different call, or an edited record. The payment system refuses all three.

Then the part that matters for us: you can download the records and an independent checker, one Python file that "uses no network, shares no code with this demo, and trusts only the signing key you tell it to". The demo is honest about what is real (the rules check, the signing, the linked records, the payment-side checks, the checker) and what is made up (the callers, orders, amounts, rules, supervisor and payment system).

## Their keys and their ledger {#keys}

Their public keys are published at a well-known address on the Receipt Ledger. On 10 December 2026 it listed two Ed25519 keys, each identified by the SHA-256 of its public key, and each scoped to a range of chain positions: a retired key for positions 1 to 1,463 and the active key from 1,464 onwards. Each key carries its provenance. The retired key's entry explains that its private half was recovered from the production host, and separates what is proven (this key made those signatures) from what is inferred (that it was the original signer).

The ledger, measured the same day, held 21,212 receipts: 21,164 accepted, 48 blocked, 0 escalated. 21,018 signatures were verified against the published keys, 187 receipts carry no signature, and 7 records are missing their stored content, each with a published explanation. They publish the audit even though it is not clean, which is the habit we try to keep ourselves.

The receipts in the production ledger are mostly their own software changes: pull requests, many from agent branches, each put through their rules before merging. That is the same idea as our own check that every writer commit carries a signature tied to a registered agent.

## Try it yourself {#try}

Summit's public pages are worth an hour of anyone's time who is putting agents in front of money, customers or production systems. Every page says what is real and what is made up.

- **[The demo hub](https://demo.summitcognitive.ai/)**: the products, the field guides, and the current audit, degraded parts included.
- **[The Refund Desk](https://demo.summitcognitive.ai/refund-desk/)**: play the caller, the supervisor and the cheat; then download the records and the checker.
- **[The agentic simulation](https://demo.summitcognitive.ai/agentic-sim.html)**: four agent actions with and without receipts; verify the chain, then tamper with it.
- **[The Receipt Ledger](https://decrec.summitcognitive.ai/)**: real production receipts, the key registry, and offline verify and replay kits that ship with tests designed to fail.
- **[Summit Pass](https://pass.summitcognitive.ai/)**: the gate in front of MCP servers and agent tools, in hosted private beta.

!shot rd-flow.webp | images/ | One refund request, end to end: our licence and vault on one side, Summit's rules and receipt on the other. | figure

## Where our stack meets theirs {#meet}

Their receipt records the decision at the gate. Around it we can supply:

- **Who the agent is and what it may do.** A licence to operate, with the agent's actions signed by a key the licence underpins. In their receipts today, the agent field is a GitHub username; a licensed agent's key id could sit there instead.
- **Published agent keys.** We publish our agents' public keys in the repository they maintain. Their registry format, with key ranges and provenance, is richer than ours, and we should borrow it.
- **The evidence, kept private.** Call transcripts, billing records and order history go into zero-knowledge vaults; only their hashes go into the receipt.
- **The people around the agents.** Agent teams that review the decisions, a CRM that learns from them, and a newsroom that writes them up.

## The proof of concept {#poc}

We agreed on a call today to build a proof of concept together, on made-up data only.

- **One workflow: refunds.** A customer asks for money back; an agent decides whether to ask for a refund; rules decide; a person approves where the rules say escalate; a payment stand-in pays only against a signed yes.
- **Two desks we make ourselves.** One customer-service desk by chat, one by voice. We will not plug into a real platform; making our own keeps every part visible.
- **Synthetic agents throughout.** Synthetic customers with synthetic orders and complaints; a chat agent and a voice agent on the desks; a supervisor role; the payment stand-in; a reviewer who checks the records afterwards.
- **Every decision captured.** For each request: our licence says the agent may ask for a refund up to its limit; their rules return allowed, escalated or blocked; our vault holds the evidence; their receipt holds its hash; the agent and the supervisor each sign their own step.
- **Checked from both sides.** Each side runs the other's offline checker on the other's records, with no shared code.

## The questions we have to answer {#questions}

These are open, and we will answer them in the open:

1. **Evidence outside the receipt.** Can a receipt point to evidence held elsewhere (a vault id and a hash) without holding the content?
2. **Who signs.** Can the agent's own key co-sign a receipt, or does only the rules engine sign? Where does the licence's key fit?
3. **Rules and their owners.** Where do the rules live, and who may change them? Is a change to the rules itself receipted?
4. **The supervisor.** Is a person's approval its own signed record, tied to a signed-in identity? In one live receipt we read, the human-approval check passed with the detail "No human approval source found"; what does a pass mean there?
5. **Licence limits as rules.** Can a licence's limits (refunds up to an amount, for some reasons only) be handed to their rules engine as policy, so the two never disagree?
6. **Chat against voice.** What changes in the evidence and the receipt when the request comes by voice rather than by text?
7. **Replay.** Can a reviewer replay a decision from the vault's evidence and get the same receipt hash?

## What the delivery will contain {#delivery}

All of it will be built in one of our deliveries, filed with our Factory as request F-0032, in one repository: the synthetic agents and their licences, the two desks, the made-up data, the records from both sides, the videos of the flows, written descriptions, and infographics. When it works, we publish it as a case study.

## What this does not claim {#limits}

- **Nothing is built yet.** This is the plan from today's call and our reading of Summit's public pages.
- **All data will be made up.** No real customers, orders or money.
- **Summit's figures are theirs,** read from their public pages on 10 December 2026; we have not yet run their checker ourselves.
- **Every service mentioned is in beta,** ours included.
- **The figure is a plan,** drawn by the writer, not a diagram of a running system.

## Where this comes from {#sources}

- Dinis Cruz's call with Summit Cognitive and his voice notes of 10 December 2026.
- Summit Cognitive's demo hub [demo.summitcognitive.ai](https://demo.summitcognitive.ai/), the [agentic simulation](https://demo.summitcognitive.ai/agentic-sim.html) and the [Refund Desk](https://demo.summitcognitive.ai/refund-desk/), read on 10 December 2026.
- The Receipt Ledger [decrec.summitcognitive.ai](https://decrec.summitcognitive.ai/), its [key registry](https://decrec.summitcognitive.ai/.well-known/summit-decrec-keys.json) and [chain audit](https://decrec.summitcognitive.ai/v1/chain/audit), read on 10 December 2026 at about 17:38 UTC.
- Earlier articles: [give your agents a licence](/articles/give-your-agents-a-licence.html), [the first licences to operate](/articles/the-first-licences-to-operate.html) and [every rule needs a control](/articles/every-rule-needs-a-control.html).
