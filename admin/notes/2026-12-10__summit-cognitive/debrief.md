# Summit Cognitive: first debrief (10 Dec 2026, during the call with Brian)

Sources: demo.summitcognitive.ai, /agentic-sim.html, /refund-desk/, fetched 10 Dec 2026.
Scope: PoC of both stacks, focused on capturing decisions made by customer-service agents.

## What they do
- Category: "decision assurance infrastructure". The core artefact is a Decision Receipt:
  submitted evidence, the named policy and its verdict (allow, escalate, block), action metadata,
  hashes, Ed25519 signature, in a hash-chained ledger. Deny by default.
- They say plainly what a receipt does not prove: it shows recorded inputs, the verdict and integrity, not that the agent did only that.
- Products listed: Summit Pass (OAuth 2.1 gate in front of MCP servers and agent tools; hosted private beta, 14-day Starter trial),
  Proof Mode (human approval gate), Receipt Ledger (decrec), Trust Portal (independent verification),
  Decision Receipt API and docs, VOX (fixed-price pilots). Also IntelGraph and others.
- Public audit is published even when degraded: chain continuity intact, 0 hash mismatches, 7 missing artefacts, 187 unsigned receipts (snapshot 29 Oct 2026).
- Published key registry at decrec /.well-known/summit-decrec-keys.json, including a retired key; verify kit download.

## Refund Desk demo (closest to the PoC)
- A voice agent takes refund calls. Its refund tool must pass the rules check first; the yes or no is signed and recorded.
- The payment system pays only against a signed yes for that exact call and amount, once.
- Supervisor approval: a person approves one exact amount on one order; the agent can use it once.
- Tamper tests: no record, a record from another call, an edited record: the payment system refuses.
- An independent offline checker (one Python file, cryptography lib) verifies the downloaded records against a key you hold.
- Real: rules check, Ed25519 signing, linked records, payment-side checks, checker. Synthetic: callers, orders, rules, payments.

## Agentic simulation
- Four scripted agent actions on REQ-4821, shown "without assurance" vs "with Summit"; browser SHA-256 chain; tamper with receipt #2.

## Where our stack meets theirs
- They record the decision at the gate. We supply: who the agent is and what it may do (licence to operate),
  agent signatures tied to that licence (as in our writer-signature CI check), published public keys (sgit pki),
  zero-knowledge vaults for the evidence (transcripts, billing records) with only hashes in the receipt,
  append-only lanes, and the agent teams and CRM that review and learn from the decisions.

## Open questions for Brian
- Receipt schema and API: can a receipt carry an external evidence reference (vault id + hash) without the content?
- Key model: can the agent's own key (ours) co-sign, or does only the rules engine sign?
- Where do the rules live, and who may change them? Is a rule change itself receipted?
- Escalations: is the human's approval a separate signed record, tied to a signed-in identity?
- PoC data: synthetic first? Which CS platform, if any?

## Their keys and ledger (decrec.summitcognitive.ai, fetched 10 Dec 2026 17:38Z)
- Key registry /.well-known/summit-decrec-keys.json (schema summit.decrec.signing-public-key-registry.v1):
  two Ed25519 keys, key_id = sha256 of the SPKI DER. Retired key covers chain sequences 1 to 1463
  (private half recovered from the host; they say what is proven and what is inferred). Active key from 1464, open-ended.
  Each key carries provenance entries (endpoint, backup members, release evidence). private_key_material_allowed: false.
- Ledger: 21,212 records, 21,164 accepted, 48 blocked, 0 escalated. 21,018 signatures verified, 187 unsigned, 7 artefacts missing (dispositioned).
- The production records are their own GitHub PRs (decision_type "merge"), many from claude/* branches: they receipt their own agent-written code.
- Receipt fields: subject (repo, commit, PR, branch, agent, action_id), execution (runtime_hash, envelope summit-dr-v1),
  evidence (inputs/outputs/policy/trace hashes, source types), replay (deterministic, replay_hash), policy checks
  (minimum_source_count, source_type_diversity, provenance_required, decision_rights_satisfied, minimum_confidence,
  deterministic_replay, human_approval, risk_scope_bounded), chain_sequence, previous_receipt_hash, signature.
- "agent" is a GitHub username (or [redacted]), not an agent identity. That is where a licence and an agent key fit.
- human_approval shows PASS with "No human approval source found": ask what PASS means there.
- Verify kit and replay kit (~30 to 45 KB each, offline, with adversarial fixtures) at /downloads/.
