---
title: Inside the Predictions 2027 vault: what each folder holds, what the app's views show, the graphs as JSON, Turtle and SPARQL, how to clone it and rerun it as Nieman Lab adds pieces, what it cost, and the copyright rules it keeps
date: 2026-12-11
author: Dinis Cruz
author_url: about/index.html
summary: A guide to the public vault that maps Nieman Lab's 103 predictions for 2027: what is in it, how to open it, and the rules it keeps. This is the second of three pages: the first is the article on what the cell found, and the third is the vault. The vault opens as an app with views for the overview and themes, each prediction, each author, and the contradictions and evidence; each prediction's page shows our paraphrase, its figures with their sources, its infographic, its graph and a link to the original. Under the app are plain files: 103 records, 103 graphs per prediction and 103 per author, a corpus graph, the same graphs as RDF/Turtle (14,451 triples) with four SPARQL queries, the analysis as JSON, 103 infographics, four charts, the draft articles and a 102-second video. Anyone can clone it with the public read key. The collection grows until 17 December, and the cell's build chain reruns for new pieces. The images cost about 4.25 US dollars in 107 calls; the video took no paid calls. Nieman Lab's text is theirs: we paraphrase, quote 20 words or fewer, link every summary to its original, and use no Nieman Lab logo or photos.
version: v0.14.300
license: https://creativecommons.org/licenses/by/4.0/
tags: nieman-lab, predictions-2027, vaults, sgit, vault-app, knowledge-graphs, rdf, sparql, copyright, method, article
status: published
---

!shot p27-rinehart.webp | images/ | One of the 103 infographics: the piece's figures, each with its source, and a link to the original. | infographic

## In short {#in-short}

- **Three pages, one delivery:** [the article](/articles/predictions-2027-mapped.html), this guide, and [the vault](https://dev.vault.sgraph.ai/#sgit_public_read_4949ab03345f9a5eaf057b6e34d52bd7147a3e43c21528d0c113bb5b6c67a691%3Awh0vdu7y) itself (beta).
- **It opens as an app:** overview and themes, each prediction, each author, contradictions and evidence.
- **Under the app, plain files:** records, graphs as JSON and RDF/Turtle, SPARQL, analysis, images, articles, video.
- **Clone it** with the public read key; it cannot change the vault.
- **It can be rerun** for pieces Nieman Lab adds until 17 December.
- **The images cost about 4.25 US dollars** in 107 calls; the video took no paid calls.
- **Nieman Lab's text is theirs:** paraphrase, short quotes, a link on every summary, no logo, no photos.

## Three pages, one delivery {#delivery}

The [first page](/articles/predictions-2027-mapped.html) says what an agile cell of agents found when it mapped Nieman Lab's [Predictions for Journalism 2027](https://www.niemanlab.org/collection/predictions-2027/) in one evening. This page explains what it left behind. The third page is the vault: everything the cell made, in one place, readable by anyone with the key published below.

## Open it or clone it {#open}

The vault is a public [sgit vault](https://sgit.ai): encrypted, versioned, and readable with its public read key. Two ways in:

- **In a browser:** the [vault browser (beta)](https://dev.vault.sgraph.ai/#sgit_public_read_4949ab03345f9a5eaf057b6e34d52bd7147a3e43c21528d0c113bb5b6c67a691%3Awh0vdu7y) opens the vault and starts its app.
- **On your machine:** `pip install sgit-ai`, then `sgit clone sgit_public_read_4949ab03345f9a5eaf057b6e34d52bd7147a3e43c21528d0c113bb5b6c67a691:wh0vdu7y predictions-2027`. You get every file as plain JSON, Turtle, Markdown, PNG, SVG and MP4.

The key is a read key. It can read every file and change none of them. No write key is published anywhere. [How a vault works](/articles/how-a-vault-works.html) explains why a server that holds the vault cannot read it.

## What is in each folder {#folders}

- **`index.html` and `app.json`:** the vault app. `app.json` tells the vault to open the app; the page carries its own CSS and code, and a copy of the data, so a saved-out page still works.
- **`README.md`:** the layout and the rules, in short.
- **`data/corpus.json` and `data/records/`:** one record per piece, 103 in all. Each has the author and role as the page states them, our paraphrase of the thesis, every figure with what it measures and its cited source, the organisations named, one short quote, the themes and a verification status.
- **`data/schema/`:** the record schema and the graph vocabulary, as JSON and as RDFS.
- **`data/graphs/prediction/`:** one graph per piece, 103.
- **`data/graphs/author/`:** one graph per author, 103: what they predict, why, their evidence, and who they agree or disagree with.
- **`data/graphs/corpus.json`:** the collection as one graph: themes, organisations named by more than one piece, and the relations between pieces.
- **`data/rdf/`:** the same graphs as RDF/Turtle, one file per prediction and per author, the corpus graph, `all.ttl` with everything, and `sparql/` with the queries.
- **`analysis/`:** themes, relations, contradictions, evidence strength, stakes, checkable predictions and gaps.
- **`visuals/infographics/`:** one infographic per piece, 103.
- **`visuals/charts/`:** four charts drawn in code, as SVG: pieces per theme, evidence strength by theme, organisations named, and the contradictions.
- **`articles/`:** the ten draft articles for PrompTugal, with Our view on top. Drafts, not yet published.
- **`video/`:** the 102-second explainer, its subtitle file and its notes.

## What the app shows {#views}

The app has four tabs and a search box for authors, themes and organisations. Opening a prediction or an author gives a fifth kind of page.

- **Overview.** What the collection is, a row of counts (pieces, authors, figures with sources, organisations named twice or more, contradictions), and the seven themes, each with a bar for its count and its pieces.
- **Predictions, and a page per prediction.** The list of all 103. Each piece's page has the headline and the author as Nieman Lab names them, a link to read the original, the argument in our words, the one short quote, a table of figures with what each measures and its source, the infographic, the piece's graph, and the contradictions it sits in.
- **Authors, and a page per author.** Every author with the role and organisation the page gives. Each author's page has their piece in our words, a link to the original, the contradictions they sit in and on which side, and their graph: what they predict, their organisation, their evidence, and who they agree or disagree with.
- **Contradictions and evidence.** The nine contradictions, each with its two positions, the pieces on each side and why they disagree. Below them, evidence strength by theme: data, mixed, anecdote and opinion.

## The graphs: JSON, Turtle and SPARQL {#graphs}

Every graph has the same JSON shape: an id, a kind (prediction, author or corpus), a title, the source address, and lists of nodes and edges. The node kinds are claim, evidence, organisation, product, person, prediction, recommendation, theme and piece. The edges include supports, cites, contradicts, extends, depends-on, answers and example-of. A person node is only ever the author, from the bio on the page.

The same graphs are in RDF/Turtle, under the namespace `https://promptugal.news/ns/pred#`. `all.ttl` holds them all: 14,451 triples. Four SPARQL queries come with them:

- `contradictions.rq`: every contradicts edge between pieces, with both authors and the reason given;
- `checkable-predictions.rq`: the predictions marked checkable, with author and piece;
- `evidence-per-theme.rq`: figures with a source, per theme;
- `shared-organisations.rq`: organisations named by more than one piece.

They run with any SPARQL engine that reads Turtle, for example Python's rdflib. Each organisation node in a prediction graph points at one shared address, so the same organisation can be followed across pieces.

## The analysis files {#analysis}

- **`themes.json`:** seven themes, a summary of each, and which pieces sit in it (one or two themes per piece).
- **`relations.json`:** 110 edges between pieces (65 supports, 21 extends, 24 contradicts), each with one neutral sentence on why.
- **`contradictions.json`:** nine contradictions, who says the opposite of whom, and why.
- **`evidence.json`:** a rating per piece (7 data, 41 mixed, 23 anecdote, 32 opinion), with a note where the analyst corrected the record (12 times).
- **`stakes.json`:** where the author's stated organisation gains if the prediction comes true, from the stated role only; for 23 pieces, none is evident.
- **`checkable.json` and `checkable.md`:** 16 predictions, each with how to check it and an empty result, to fill in December 2027.
- **`gaps.md`:** what none of the pieces say, including the gap our view is built on.

## Rerunning it as the collection grows {#rerun}

Nieman Lab said more pieces would come until 17 December. The cell's status file sets out the rerun: import the extracts of the new pieces with `tools/import_extracts.py`, then run the build chain again, corpus, analysis, graphs, Turtle, charts and vault. New pieces also need their infographics.

Until the analyst judges a new piece, it takes its themes, stakes and evidence rating from its record, and the analysis build lists it as pending. Every step is a script, and each output is a file in the vault, so a rerun shows up as a new version you can compare with this one. The scripts live in the cell's repository, not in the vault.

## What it cost {#cost}

- **Images:** 107 image calls for 103 infographics, about 4.25 US dollars by the cell's log. Four images were made twice after the check by eye.
- **Video:** made with ffmpeg from the infographics and charts, with no paid calls, no AI voice and no music.
- **Budget:** the brief set a stop at 40 US dollars, to ask before going over it. The spend stayed well under.
- **Not counted:** the agents' own time.

## The copyright rules {#copyright}

Nieman Lab's text is theirs. The cell kept these rules in every record, image, page and frame:

- **Paraphrase.** Every summary is in our words.
- **Short quotes.** No more than one or two per piece, each 20 words or fewer.
- **Always a link.** Every summary, infographic and page links to the original on Nieman Lab.
- **No Nieman Lab logo, design or photos,** and no author photos. Authors appear only as the page names them, with the role and organisation it gives.
- **No invented figures.** Every figure carries its source; where a piece cites a study, it reads "as cited by" the author.
- **Every infographic says where it comes from:** "Summary by PrompTugal from" and the address of the piece.
- **No full article text** anywhere: not in the vault, not in the repository, not in an image.

## What this does not claim {#limits}

- **The records come from extracts of each page,** paraphrased by agents and checked against those extracts, not yet against every page. Quotes are as extracted.
- **The themes, ratings, stakes and contradictions are a reading,** not Nieman Lab's or the authors'.
- **The infographics are AI-generated.** An image model can misdraw a letter; the records are the source of truth for every figure.
- **The cost is the image calls only.**
- **Pieces added after 11 December are not in this version.**
- **The services are beta:** the vault, the vault browser, sgit and SG/Send.

## Where this comes from {#sources}

The cell's files, on 11 December 2026: the layout from the vault's `README.md` and the cell's `tools/build_vault.py`; the views from the app's `index.html`; the vocabulary from `schema/vocabulary.json`; the triple count from `graphs/all.ttl`; the queries from `graphs/sparql/`; the analysis counts from `analysis/README.md` and the files it lists; the rerun steps from `now.md`; the image calls and spend from `cell.json`; the video from `video/README.md`; the image rules from `visuals/infographics/README.md`; the budget and the copyright rules from the cell's brief. Nieman Lab, [Predictions for Journalism 2027](https://www.niemanlab.org/collection/predictions-2027/). The first page: [Nieman Lab's 2027 predictions, mapped](/articles/predictions-2027-mapped.html).
