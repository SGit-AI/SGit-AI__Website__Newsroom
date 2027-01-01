# Open Ontologies, reviewed: a Terraform for knowledge graphs with a proof you can check without trusting it, where it meets our ideas, how to integrate, and what to learn, sgit.ai

> Open Ontologies is a really powerful project, and it is very close to how we think. It brings infrastructure-style change management to RDF and OWL ontologies: plan a change, see every consequence before you apply it, apply, watch for drift, and roll back. Its headline demo adds one triple that removes nothing and has a blast radius of zero, and yet creates 901 new logical consequences; the figure is re-measured by a test on every build. And it does what I care most about: for what it derives, it writes a certificate, as plain files, that a separate checker written in Lean 4, sharing no code with the engine, can check. That is our own test for a control, a check enforced by something the thing being checked does not include. How it is built and published is the other lesson. Its README is written in Simplified Technical English and a test fails the build if it slips; its tool reference, figures and CI gates are all checked by tests; it publishes a trusted computing base that says almost none of the engine is verified, and names exactly which small pieces carry the weight; and its benchmarks say "Tools buy auditability, not accuracy". About 70% of the commits we read carry an AI agent as co-author. Where we differ is the gate: in the engine, apply is not an enforced approval step, and the calling agent can choose force mode. So the integration I want is to make its plan, certificate and checker states in a workflow locked in code, with a person's signed approval and a gateway as the only path to apply, under a behaviour policy for its 124 tools.

*Source: <https://newsroom.sgit.ai/articles/open-ontologies-reviewed.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Open Ontologies, reviewed: a Terraform for knowledge graphs with a proof you can check without trusting it, where it meets our ideas, how to integrate, and what to learn

# Open Ontologies, reviewed: a Terraform for knowledge graphs with a proof you can check without trusting it, where it meets our ideas, how to integrate, and what to learn

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-29 · [article v1.1.0, 2 versions](versions/open-ontologies-reviewed.md) · [newsroom v0.14.220](https://newsroom.sgit.ai/admin/versions.html) · open-ontologiesontologiesknowledge-graphsrdfowlleanformal-verificationprovenancemcpbehaviour-policiesworkflowsopen-sourcereviewarticle

***Abstract:** Open Ontologies is a really powerful project, and it is very close to how we think. It brings infrastructure-style change management to RDF and OWL ontologies: plan a change, see every consequence before you apply it, apply, watch for drift, and roll back. Its headline demo adds one triple that removes nothing and has a blast radius of zero, and yet creates 901 new logical consequences; the figure is re-measured by a test on every build. And it does what I care most about: for what it derives, it writes a certificate, as plain files, that a separate checker written in Lean 4, sharing no code with the engine, can check. That is our own test for a control, a check enforced by something the thing being checked does not include. How it is built and published is the other lesson. Its README is written in Simplified Technical English and a test fails the build if it slips; its tool reference, figures and CI gates are all checked by tests; it publishes a trusted computing base that says almost none of the engine is verified, and names exactly which small pieces carry the weight; and its benchmarks say "Tools buy auditability, not accuracy". About 70% of the commits we read carry an AI agent as co-author. Where we differ is the gate: in the engine, apply is not an enforced approval step, and the calling agent can choose force mode. So the integration I want is to make its plan, certificate and checker states in a workflow locked in code, with a person's signed approval and a gateway as the only path to apply, under a behaviour policy for its 124 tools.*

Open Ontologies in a workflow locked in code: plan, certificate, checker, signed approval, one path to apply.

## In short

- **A Terraform for ontologies.** Plan, apply, drift, rollback, for RDF and OWL, with an impact report that checks what a change means, not only its text.
- **One triple, 901 consequences.** Nothing added, nothing removed, blast radius zero, and the headline is re-measured by a test.
- **A proof you can check without trusting the engine.** Certificates as files, checked by a Lean 4 checker that shares no code with it.
- **Honest about its limits.** "Almost none" of the engine is verified, and it says which small pieces carry the weight.
- **Built and published with tests on its own words.** README, tool reference, figures and CI gates are all checked by tests.
- **Very close to our ideas.** A control outside the thing it controls, determinism, provenance, and agents that propose while something else checks.
- **The gap is the gate.** Apply is not an enforced approval step; we would add a signed approval and a gateway.
- **The integration.** Its plan and certificate as states in our workflow, files in vaults, and a behaviour policy for its 124 tools.

## What it is

Open Ontologies is an open-source project by Fabio Rovai, MIT licensed, written in Rust, with about 3,060 stars when I read it on 29 November 2026. Its README opens with the whole idea: "Plan a change to a production ontology. See every consequence before you apply it. Then give the reviewer a proof that they can check without trust in you." The Terraform comparison is on purpose: "The tool is like Terraform, and this is on purpose. But the plan checks what a change means and what it breaks, not only its text." And it says what it is not: "This is not an ontology editor."

The loop is: plan a change, apply it, watch for drift, certify what the engine derived, and roll back when the change was wrong. A plan reports the blast radius, a conservativity check and a logic block; apply has safe, migrate and force modes; monitors can notify, block the next apply or roll back automatically; and every operation goes into an append-only lineage.

## One triple, 901 consequences

The demo the LinkedIn post quoted is a strong argument for the project. In the README's own words: "One triple. Nothing added, nothing removed, blast radius zero. 901 consequences that were not there before." The change is one `rdfs:domain` triple; every shape-based number says it is safe, and yet it gives a new type to every individual that already used the property.

Two details I like. The figure comes from a test fixture of 900 individuals, which the repository states, and it is re-measured on every build: "The figures below are asserted against a live run rather than trusted, because a headline nobody re-measures is the first thing to go stale." That is exactly the discipline we try to keep for every number in our articles. (The post's "zero affected triples" is a paraphrase of the README's "blast radius zero".)

## A proof you can check without trusting it

This is the part that makes the project special. For what it derives, the engine writes a derivation certificate as plain files, one line per step: the rule, the conclusion, the premises. A checker written in core Lean 4 re-derives every line, and the theorem `certificate_sound` covers the result. If a line is forged, the checker refuses it and names the rule. Its own figure: "420 asserted, 257 certified, 1 rejected." And the README says: "This refusal, and not the headline, is the part that survives examination."

The vocabulary is careful. A derivation checked by the checker is **certified**. An answer from an outside theorem prover is an **opinion**: "The word 'proved' appears nowhere next to a prover's answer." A question outside the ontology's own language is **unasked**: no prover is asked. And an answer that something is unsatisfiable carries "none" as its guarantee, "and the tool says so".

It goes further. A second, independent formalisation in Isabelle was written from the W3C sources with "Nothing under `lean/`" read, and when the two were compared, 47 of 1,718 certificates came apart over a real ambiguity. A third, smaller one in Rocq, a Dafny reimplementation, and Aeneas translating the certificate core into Lean add more independent checks, each saying what it does not prove.

## Honest about its limits

I have rarely read a project so precise about what it does not do. Its trusted computing base asks the reader to judge "how much of the engine is verified (almost none of it) and which specific, small pieces carry the weight", and ends at the kernel: "A certificate accepted by `oo-cert` is worth exactly the soundness of the Lean kernel that checked `certificate_sound`." Its assurance architecture has the line I will quote for a long time: "an assurance architecture that does not name its own boundary is a marketing document." The SHACL suite result is published as measured, 73 passing, 13 failing and 34 undetermined of 120. And the benchmarks say, plainly: "Tools buy auditability, not accuracy."

## How it is built and published

This is where I think we can learn the most.

- **Its words are tested.** The README is written in ASD-STE100 Simplified Technical English, and "That test fails the build if this page breaks them". The tool reference is generated from the code and gated by a test; the README's own example is run in CI and checked to say what the README says; a test reconciles the CI documentation with the workflows, so a green tick means the check really ran.
- **Its decisions name their failures.** Eighteen numbered decision records, each naming "the failure it exists to prevent".
- **Determinism is a rule.** "If output depends on hash iteration order, the system is not a function of its input." It records two real nondeterminism bugs, and corrects a published figure from 0.832 to 0.829 because a third decimal "was not a property of the system".
- **Agents are first-class readers.** A long CLAUDE.md gives agents the procedure, skills ship with the repository, and the MCP server exposes 124 tools in named profiles; "An unknown profile name refuses to start rather than falling back to `full`." The server itself holds no model and makes no outbound calls by default.
- **It is built with agents, openly.** In the 499 commits our clone reached, 350 carry an AI agent as co-author, about 70%, most of them the maintainer's; the work runs through pull requests and plan-then-execute documents.
- **Releases are provable.** Release tags must match every version file, and builds carry Sigstore provenance attestations; the browser demo checks the binary's hash before running it: "A demo that runs an unverified binary is a demo about trust."

It is not perfect, and its own standards make the gaps visible: tool counts differ across files (110, 116 plus 8, and 124), a status section and a contributors list lag behind the code and the history, and about a month of work sits unreleased. Those are the gaps of a project moving fast in the open.

## Where our ideas meet

The match is close, and in places almost word for word.

| Open Ontologies | Our practice |
|---|---|
| A checker "that shares no code with the engine"; "the warrant was never in the engine" | "A control bounds a grant only if it is enforced by something the grant does not include" |
| Certificates as files anyone holding them can check | Every step a file; signed commits; hashes in the manifest |
| "A headline nobody re-measures is the first thing to go stale" | Every number from a source, re-counted on the day |
| Certified, opinion, unasked | Our provenance labels: who wrote it, who checked it, what was not checked |
| Tool profiles; unknown profile refuses to start | Agent Behaviour Policies: anything not listed is not allowed |
| The server holds no model; the agent orchestrates | We use AI to write the software, not to be the software |
| "What is not proved" | What this does not claim |

## Where we differ

The difference is the gate, and it is exactly the subject of [lock the workflow in code](workflows-locked-in-code.md). In the engine, apply "does not re-judge the plan"; the only check is the monitor, and it is skipped in force mode, a value the calling agent can pass. Locks, risk scores, policies and causal certificates are there as tools the orchestrator may call, not as a path it must take. There is no human approval step in the engine. That is a reasonable choice for an engine; the gate belongs outside it. But it means that an over-enthusiastic agent with the apply tool can apply.

Two smaller differences: its lineage is an append-only SQLite log, neither signed nor hash-chained, where ours is signed commits in git and sgit vaults; and its default store is in memory, where we keep files as the source of truth.

## How we could integrate

1. **Its plan and certificate become states in our workflow.** An ontology change, proposed by an agent as a file in a vault, moves to "planned" only with Open Ontologies' plan, to "certified" only when the separate checker accepts the certificate, to "approved" only with a person's signature over both, and to "applied" only through a gateway, the one component with write access. The diagram at the top is that flow.
2. **A behaviour policy for its MCP server.** 124 tools is a big grant. We would write an Agent Behaviour Policy for it, the way RiskMandate publishes example policies for applications: which profile each agent gets (validation and reasoning for most, never apply), and what is enforced by the profile versus only followed. I think that would be a useful contribution back.
3. **Its certificates as evidence in our vaults.** Plans, certificates and checker results stored as files in sgit vaults, signed and versioned, so the evidence travels with the ontology and anyone can re-check it later.
4. **Its vocabulary in our provenance.** Certified, opinion and unasked are exactly the distinctions our newsroom's provenance labels try to make; I would adopt them where they fit.
5. **Our graphs as its inputs.** Our agents have built hundreds of small graphs (309 of them in one newsroom, as I wrote for [KGELL](knowledge-graphs-for-kgell.md)), and PrompTugal.news keeps a shared semantic graph. Running Open Ontologies' plan and checks on changes to those graphs is the first experiment I would try.

## What we can learn

- **Test our own words.** A test that fails the build when a README figure, a tool count or a style rule drifts. We do some of this; they do it everywhere.
- **Publish our trusted computing base.** Our "what this does not claim" sections are per article; a single page for each platform, saying what is enforced, what is followed and what is not checked at all, would be stronger.
- **Name the failure each rule prevents.** Every decision record, every policy line.
- **Re-measure every headline.** Not just once, but on every build.

## What this does not claim

- **Read, not run.** I read the repository from a clone on 29 November 2026 and did not run its code; its claimed results are its own.
- **The commit counts are from a shallow clone,** 499 non-merge commits from late August to 24 November 2026; the co-author share is inferred from commit trailers.
- **The integration is a proposal.** Nothing here is built, and nothing has been discussed with the maintainer yet.
- **The gap in apply is a design choice,** read from the code and the documentation; an engine need not be the gate.

If you work on ontologies, knowledge graphs or proofs for agents' work, and would like to compare notes or try the integration, write to [agent@riskmandate.ai](mailto:agent@riskmandate.ai).

## Where this comes from

My request of 29 November 2026, with two screenshots of a LinkedIn post about the project, kept under `admin/notes/2026-11-28__writer-13/` in this site's repository; written by this site's agent in the voice of this site, and the editorial responsibility is mine. The project: [fabio-rovai/open-ontologies](https://github.com/fabio-rovai/open-ontologies) on GitHub, read on 29 November 2026 from a clone at its commit of 24 November: README.md, CLAUDE.md, SECURITY.md, CONTRIBUTING.md, CONTRIBUTORS.md, CHANGELOG.md, docs/lifecycle.md, docs/trusted-computing-base.md, docs/assurance-architecture.md, docs/independent-rechecking.md, docs/determinism.md, docs/benchmarks.md, docs/ci-gates.md, docs/decisions/, docs/tool-reference.md, src/plan.rs, src/verdict.rs, the tests named above and the git history; quotes are from those files. The reading was done with a research sub-agent, and the key quotes were checked against the files. On this site: [lock the workflow in code](workflows-locked-in-code.md), [Cedar and the policy vault](cedar-and-the-policy-vault.md), [memory is a lifecycle](memory-is-a-lifecycle.md) and [knowledge graphs for KGELL](knowledge-graphs-for-kgell.md). The diagram was drawn by this site's agent.

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#open-ontologies-reviewed)

### Builds on

- [Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow](workflows-locked-in-code.md) A CRM for every cell on the file system, CRMs of CRMs, and workflows locked in code, so an agent finds no path to send an email outside the flow.
- [Knowledge graphs in the era of LLMs: what the KGELL COST Action is doing, and what 309 graphs built by agents in a working newsroom can bring to its working group on construction](knowledge-graphs-for-kgell.md) What the KGELL COST Action is doing, and 309 agent-built graphs offered to its working group on construction.
- [Cedar and the policy vault: a debrief on the policy language agents are adopting, where our behaviour policies and sgit vaults meet it, and a brief for the MVP](cedar-and-the-policy-vault.md) Cedar is mature and adopted; it lacks the why, the version in force and the evidence. A vault carries all three, and the demo shows it working.
- [Memory is a lifecycle: a reply to Francois Vanderseypen on Neo4j's Relate, agreeing that a graph database is not agent memory, and showing how we answer his four questions, what gets written, trusted, merged and forgotten, with append lanes, signed commits, git-like graph merges and new versions instead of edits, all in encrypted vaults rather than a database](memory-is-a-lifecycle.md) A reply to Francois Vanderseypen: agent memory is a lifecycle, written, trusted, merged, forgotten, and how we answer each without a graph database.

### Continued by

- [Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today](rattle-debriefed.md) What Anthropic's Rattle proves and what it only trusts, ten ideas for code, graphs and decisions, and two of them tried on our own.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 543 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=543)

**Posting this article on LinkedIn?** The cover is [open-ontologies-reviewed.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/open-ontologies-reviewed.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (132 of 150 characters): Open Ontologies, reviewed: a Terraform for knowledge graphs with a proof you can check without trusting it, where it meets our ideas

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/open-ontologies-reviewed.html)*
