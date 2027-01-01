# A delivery brief for the Agile Cells: turn the Oswestry Disability Index, RAND-36 and the Bournemouth Questionnaire into a semantic knowledge graph, map where they overlap, and publish it as a vault, sgit.ai

> A clinician I am working with pointed me to three standard questionnaires for the back and for general health. Before building anything on them, I want a delivery that does one thing first: a debrief of what already exists for each, and then a semantic knowledge graph of all three, as JSON files in a vault, with a client-side database and the overlap between the three mapped out. Research for this brief shows the work is uneven. The pain scale is well coded, the Oswestry and SF-36 families are partly coded, and the Bournemouth Questionnaire has no machine-readable form at all. The cross-instrument layer, where the three meet, does not exist anywhere we looked. That gap is the value.

*Source: <https://newsroom.sgit.ai/articles/a-knowledge-graph-of-three-back-and-health-standards.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / A delivery brief for the Agile Cells: turn the Oswestry Disability Index, RAND-36 and the Bournemouth Questionnaire into a semantic knowledge graph, map where they overlap, and publish it as a vault

# A delivery brief for the Agile Cells: turn the Oswestry Disability Index, RAND-36 and the Bournemouth Questionnaire into a semantic knowledge graph, map where they overlap, and publish it as a vault

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-17 · [article v1.1.0, 2 versions](versions/a-knowledge-graph-of-three-back-and-health-standards.md) · [newsroom v0.14.361](https://newsroom.sgit.ai/admin/versions.html) · healthknowledge-graphontologyoswestryrand-36sf-36bournemouth-questionnaireicfloincvaultsagile-cellsdeliverybriefarticle

***Abstract:** A clinician I am working with pointed me to three standard questionnaires for the back and for general health. Before building anything on them, I want a delivery that does one thing first: a debrief of what already exists for each, and then a semantic knowledge graph of all three, as JSON files in a vault, with a client-side database and the overlap between the three mapped out. Research for this brief shows the work is uneven. The pain scale is well coded, the Oswestry and SF-36 families are partly coded, and the Bournemouth Questionnaire has no machine-readable form at all. The cross-instrument layer, where the three meet, does not exist anywhere we looked. That gap is the value.*

## In short

- **The ask:** a delivery, run by our Agile Cells, that turns three health standards into a semantic knowledge graph and publishes it as a vault.
- **The three standards:** the Oswestry Disability Index, the RAND 36-Item Health Survey (the free form of the SF-36), and the Bournemouth Questionnaire, with the 0 to 10 pain scale as the thread through them.
- **Phase one is a debrief,** not a build: what codes, forms and ontologies already exist for each.
- **That research has started,** and the answer is uneven: well coded for pain, partly for Oswestry and SF-36, nothing for Bournemouth.
- **The overlap is the prize.** No source we found maps where the three ask about the same thing: pain, sleep, walking, social life, work, mood.
- **The output:** JSON graph files in a vault, a database built from them in the browser, infographics, and a published read-only vault.
- **Licences shape what is published:** structure and codes, yes; copyrighted question wording, only with permission.
From paper forms to a knowledge graph: each question becomes a node, linked across forms. Made with Nano Banana 3.

## Why these three

In the [brief for standard scores on the health sites](a-brief-for-standard-scores-on-the-health-sites.md) I set out how four instruments could join Digital Me, the skeleton and My Knee Score. A clinician I work with pointed me to three of them as the ones that matter to them in practice. That is the right signal to follow: if the people who use these scores every day find our version of them useful, the health sites become something professionals want to be involved in.

So before any of it goes into a website, I want the standards themselves understood, structured and connected, in the same way we already treat everything else: as a graph.

## What already exists

The research for this brief looked at the clinical code systems (LOINC for observations, SNOMED CT for clinical concepts), HL7 FHIR questionnaire forms, the CDISC terms used in clinical trials (held in the NCI Thesaurus), and studies that link questionnaire items to the WHO's International Classification of Functioning, Disability and Health (ICF).

**Pain, 0 to 10: well represented.**

- LOINC 72514-3, "Pain severity 0-10 Scre Reported" in the US National Library of Medicine's copy of LOINC.
- SNOMED CT concepts for the numeric pain rating scale and its score.

**Oswestry Disability Index: partly.**

- LOINC panel 97908-8 "Oswestry Disability Index", with one member, the score; no codes for its ten sections or their answers.
- CDISC codes for every section, in the codelist "CDISC Questionnaire ODI v2.1a Test Code Terminology" (C103479).
- SNOMED CT concepts for the index and its score.
- No full public FHIR form.

**SF-36 and RAND-36: partly, through neighbouring versions.**

- A full LOINC panel and FHIR form exist for the VR-36, a version developed from the RAND SF-36, with 73 member codes.
- CDISC has "CDISC Questionnaire RAND 36-Item Health Survey 1.0 Test Code Terminology" (C113862), with 36 codes.
- No LOINC panel or FHIR form for RAND-36 1.0 itself.

**Bournemouth Questionnaire: none.**

- No LOINC, no SNOMED CT (international edition), no FHIR form, no CDISC codes.
- A few studies link its neck version to ICF categories.
What already exists for each standard: pain is coded, Oswestry and SF-36 partly, Bournemouth not at all.

**Across the three: nothing.** No source we found links the items of these three instruments to each other. Published ICF linkage studies treat them one or two at a time.

The less that exists, the more our work adds. Bournemouth and the cross-instrument layer are where the value is.

## Where the three overlap

An early reading of the items, to be checked against the published ICF linkage studies in the delivery:

- **Pain intensity** is in all three, and is the 0 to 10 scale itself.
- **Social life** is in Oswestry, in the SF-36's social functioning and in Bournemouth.
- **Walking and lifting** are in Oswestry and the SF-36.
- **Personal care** (washing, dressing) is in Oswestry and the SF-36.
- **Work** is in the SF-36's role items and in Bournemouth.
- **Mood and anxiety** are in the SF-36 and Bournemouth, not in Oswestry.
- **Sleep** is in Oswestry.
- **Control over the pain** is in Bournemouth only.
An early map of where the three instruments ask about the same thing; to be verified.Where the three overlap, as a picture; the diagram above holds the exact reading. Made with Nano Banana 3.

That is the conversation a clinician wants: if a person answers all three, which answers agree, which disagree, and what each adds that the others miss.

## The delivery

**Phase 0. Debrief and the art of the possible.**

- Confirm and extend the research above, with every code and claim sourced.
- Read the ICF linkage studies for each instrument and record which item links to which category.
- Write up what exists, what is missing, and what each licence allows.

**Phase 1. The model.**

- A JSON ontology with a small set of node types: instrument, version, item, answer option, domain, scoring rule, score, ICF category, external code, licence and source.
- Edges such as: has item, measures, scored by, coded as, links to ICF, overlaps with, licensed under.
- Every node carries its source.

**Phase 2. The graphs.**

- One graph per instrument, built from the published forms and scoring rules.
- A cross-instrument graph through the shared ICF categories, with each link marked as published (from a study) or proposed (ours, awaiting review).

**Phase 3. The database.**

- The graphs stay plain JSON files in an encrypted, versioned vault, as in our approach to [graphs and their engines](relate-debriefed.md).
- The browser loads them into a database (SQLite in WebAssembly today), answers questions, and throws the engine away.
- Example questions: which items across the three ask about sleep? Which ICF categories does only Bournemouth reach?

**Phase 4. The materials.**

- Programmatic infographics drawn from the graph, and story illustrations, as for this brief.
- A one-page view per instrument and one for the overlap.

**Phase 5. Publish.**

- A read-only vault with a published read key, and pages that render it.
- What is in it depends on the licences (next section).

**Phase 6. Operationalise.**

- The health sites read the graph to render each questionnaire and score it, instead of hand-coding each one.
- Digital Me and the skeleton use the ICF and body-region links to place each score on the body.
The delivery in seven phases, debrief first, from the model to a vault the health sites read.A vault anyone can open: the graph and its database, published for clinicians and developers. Made with Nano Banana 3.

## What the licences allow

- **RAND-36:** RAND does not charge for non-commercial use and asks for credit. Whether a public vault from a company is non-commercial is a question for RAND, asked by a person.
- **Oswestry:** licensed through the Mapi Research Trust; its form definition in LOINC carries "ODI © Jeremy Fairbank, 1980. All Rights Reserved."
- **Bournemouth:** no open licence found; published copies say they are used with the authors' permission.

So the published graph starts with structure, not wording: items described by their topic, codes, scoring rules, ICF links and sources. Full item wording goes in only for instruments whose holders allow it.

## What done looks like

- A debrief document with every code and claim sourced, and the licence position of each instrument.
- Three instrument graphs and one cross-instrument graph, in JSON, in a vault.
- A browser page that loads them into a database and answers five or more overlap questions.
- Every proposed overlap link marked as ours until a clinician or a published study confirms it.
- A published read-only vault, with no copyrighted wording that its holder has not allowed.
- A review by the clinician who pointed us to these three, before anything is called finished.

## Open questions

- Does a free, public vault from a company count as non-commercial for RAND and for Mapi?
- Who grants permission for the Bournemouth Questionnaire today?
- Should the graph also carry the VR-36's LOINC codes, as the nearest coded neighbour of RAND-36?
- Which ICF linkage rules to follow, and who reviews the links we propose?

## What this does not claim

- Nothing in this delivery is built yet.
- The overlap map above is an early reading, not a published result.
- The code counts come from the National Library of Medicine's copy of LOINC and from the NCI Thesaurus, read on 17 December 2026; loinc.org itself refused automated access. The UK edition of SNOMED CT was not checked.
- No licence holder has been contacted.

## Where this comes from

- My voice memo of 17 December 2026.
- US National Library of Medicine, Clinical Table Search Service: LOINC form 97908-8 and item 72514-3, read 17 December 2026.
- NCI Thesaurus (EVS REST API): CDISC codelists C103479 (ODI v2.1a) and C113862 (RAND 36-Item Health Survey 1.0), read 17 December 2026.
- RAND Health Care, 36-Item Short Form Survey, terms of use; Mapi Research Trust, [ODI on ePROVIDE](https://eprovide.mapi-trust.org/odi-oswestry-disability-index).
- Cieza and Stucki, content comparison of health-related quality of life instruments using the ICF, Quality of Life Research, 2005; Lauridsen and colleagues, BMJ Open, 2020.
- Earlier pieces: [a brief for standard scores](a-brief-for-standard-scores-on-the-health-sites.md), [Relate, debriefed](relate-debriefed.md), [memory is a lifecycle](memory-is-a-lifecycle.md).

## Threads

Vaults & methodGraphs & knowledge[This article as a graph →](graphs.md#a-knowledge-graph-of-three-back-and-health-standards)

### Builds on

- [A brief for standard scores on the health sites: joining SF-36, the Oswestry Disability Index, the Bournemouth Questionnaire and a 0 to 10 pain scale to Digital Me](a-brief-for-standard-scores-on-the-health-sites.md) An MVP brief: a 0 to 10 pain scale and the free RAND-36 first, Oswestry and Bournemouth once licensed, every score shown on the body and kept in your Drive.
- [Relate, debriefed: what Neo4j's new agent-native graph database does, where its own documentation says it fits and where it does not, how it compares with the way we keep graphs, as plain JSON files in encrypted, versioned sgit vaults, and why the two could work together, with Relate as the throwaway engine inside our Load, Extract, Transform, Save cycle](relate-debriefed.md) A debrief of Neo4j's Relate, and how it compares with keeping graphs as JSON in encrypted, versioned sgit vaults, and why they fit together.
- [Memory is a lifecycle: a reply to Francois Vanderseypen on Neo4j's Relate, agreeing that a graph database is not agent memory, and showing how we answer his four questions, what gets written, trusted, merged and forgotten, with append lanes, signed commits, git-like graph merges and new versions instead of edits, all in encrypted vaults rather than a database](memory-is-a-lifecycle.md) A reply to Francois Vanderseypen: agent memory is a lifecycle, written, trusted, merged, forgotten, and how we answer each without a graph database.

### Continued by

- [Leaving a shared plot of land in Portugal: an agentic cell that researches the law, reads the papers and prepares a co-owner for the lawyer, the registry and the other owners](an-agentic-cell-for-leaving-a-land-project.md) A co-owner wants out of a shared plot in Portugal. Six agents read the law and the papers first: eight routes out, taxes, prompts. Not legal advice.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 692 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=692)

**Posting this article on LinkedIn?** The cover is [a-knowledge-graph-of-three-back-and-health-standards.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-knowledge-graph-of-three-back-and-health-standards.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (125 of 150 characters): A delivery brief: Oswestry, RAND-36 and the Bournemouth Questionnaire as a knowledge graph in a vault, and where they overlap

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-knowledge-graph-of-three-back-and-health-standards.html)*
