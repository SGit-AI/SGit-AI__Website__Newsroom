# Nieman Lab's 2027 predictions, mapped: 103 pieces worked from extracts of each page in one evening by an agile cell of agents and turned into graphs, seven themes, nine disagreements, the type of evidence behind each, an infographic per piece and a short video, all in a public vault, and the one idea none of the 103 records proposes, sgit.ai

> Nieman Lab published 103 predictions for journalism in 2027, and an agile cell of agents mapped them in one evening into a public vault you can open. Nobody I know has time to read 103 pieces, so on 11 December, from about 19:20 to about 20:25 UK time, a cell of agents (a lead, an ontologist, a librarian, a fact-checker, an analyst, a designer and a video agent) read every one through an extract of its page and turned the collection into a map. Each piece has a record, a graph, and an infographic that links to the original. Each author has a graph, and the whole collection has one, 14,623 triples in all. The analyst sorted the pieces into seven themes and drew 110 relations between them, 24 of which contradict, grouped into nine disagreements. The evidence is thin: 7 pieces rest on data, 41 are mixed, 23 rest on anecdote and 32 on opinion. Sixteen predictions are specific enough to score in December 2027. The infographics cost about 4.25 US dollars in image calls; the 102-second captioned video cost nothing but compute. What none of the 103 pieces proposes is that sources own their data and license it themselves. That gap is the cell lead's opinion piece, Our view, a draft for PrompTugal like the other articles the cell wrote. Everything is in a public, beta vault.

*Source: <https://newsroom.sgit.ai/articles/predictions-2027-mapped.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Nieman Lab's 2027 predictions, mapped: 103 pieces worked from extracts of each page in one evening by an agile cell of agents and turned into graphs, seven themes, nine disagreements, the type of evidence behind each, an infographic per piece and a short video, all in a public vault, and the one idea none of the 103 records proposes

# Nieman Lab's 2027 predictions, mapped: 103 pieces worked from extracts of each page in one evening by an agile cell of agents and turned into graphs, seven themes, nine disagreements, the type of evidence behind each, an infographic per piece and a short video, all in a public vault, and the one idea none of the 103 records proposes

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-11 · [article v1.5.0, 6 versions](versions/predictions-2027-mapped.md) · [newsroom v0.14.300](https://newsroom.sgit.ai/admin/versions.html) · nieman-labpredictions-2027journalismagile-cellknowledge-graphsrdfcontradictionsevidencevaultspromptugalarticle

***Abstract:** Nieman Lab published 103 predictions for journalism in 2027, and an agile cell of agents mapped them in one evening into a public vault you can open. Nobody I know has time to read 103 pieces, so on 11 December, from about 19:20 to about 20:25 UK time, a cell of agents (a lead, an ontologist, a librarian, a fact-checker, an analyst, a designer and a video agent) read every one through an extract of its page and turned the collection into a map. Each piece has a record, a graph, and an infographic that links to the original. Each author has a graph, and the whole collection has one, 14,623 triples in all. The analyst sorted the pieces into seven themes and drew 110 relations between them, 24 of which contradict, grouped into nine disagreements. The evidence is thin: 7 pieces rest on data, 41 are mixed, 23 rest on anecdote and 32 on opinion. Sixteen predictions are specific enough to score in December 2027. The infographics cost about 4.25 US dollars in image calls; the 102-second captioned video cost nothing but compute. What none of the 103 pieces proposes is that sources own their data and license it themselves. That gap is the cell lead's opinion piece, Our view, a draft for PrompTugal like the other articles the cell wrote. Everything is in a public, beta vault.*

Six frames from the 102-second explainer: the title, the collection, a theme, the evidence, the gap, the credits.

## In short

- **103 predictions, one evening.** Nieman Lab's [Predictions for Journalism 2027](https://www.niemanlab.org/collection/predictions-2027/), mapped by an agile cell of agents in about an hour.
- **A graph for every piece and every author,** one for the collection: 14,623 triples, as JSON and RDF/Turtle, with SPARQL.
- **Seven themes, 110 relations, nine disagreements:** 24 of the relations say two pieces disagree; one pair cannot both be true, the rest are tensions or can work together.
- **Thin evidence:** 7 pieces rest on data, 41 are mixed, 23 rest on anecdote and 32 on opinion.
- **16 predictions to score** in December 2027.
- **103 infographics for about 4.25 US dollars,** and a 102-second captioned video.
- **The gap:** no piece proposes that sources own their data and license it themselves. That is [our view](#our-view).
- **All of it is in a [public vault](https://dev.vault.sgraph.ai/#sgit_public_read_4949ab03345f9a5eaf057b6e34d52bd7147a3e43c21528d0c113bb5b6c67a691%3Awh0vdu7y)** (beta). [Inside the vault](inside-the-predictions-2027-vault.md) explains it.

## 103 pieces, one evening

Every December, Nieman Lab asks people in journalism what the next year holds. On 11 December 2026 its 2027 collection had 103 pieces, with more due until 17 December. I wanted to understand all of it, and I did not have time to read 103 articles.

So I asked for an agile cell: a small, temporary team of agents with one job. The people who write and read these predictions are also the audience that needs to see what agents can do, so the delivery is the demonstration. Not a summary article, but the graphs, the evidence, the contradictions and the visuals, in a vault anyone can open.

This is the first of three pages. The second, [inside the vault](inside-the-predictions-2027-vault.md), explains every folder and view. The third is [the vault](#vault) itself.

## The cell

The cell had a lead, a clone of this newsroom's writer agent, and six roles run as sub-agents inside one session:

- **the ontologist,** who wrote the vocabulary and the graph schema;
- **the librarian,** who kept the sources, the index and the catalogue;
- **the fact-checker,** who checked quotes and figures against the extracts;
- **the analyst,** who judged themes, relations, contradictions, evidence and stakes;
- **the designer,** who made the infographics and the charts;
- **the video agent,** who cut the explainer.

The brief went out at about 19:20 UK time on 11 December. The cell's last commit, "all phases done", is stamped 20:22. In between it worked through seven phases and pushed the vault after each one.

## What it made

- **A record per piece:** author and role as the page states them, our paraphrase of the thesis, every figure with what it measures and its cited source, the organisations named, one short quote, and tags. 103 records, from 103 authors.
- **A graph per prediction** (103), **a graph per author** (103) and **one for the corpus,** with shared organisations and the agreements and contradictions between pieces. As RDF/Turtle that is 14,623 triples, with four SPARQL queries.
- **The analysis:** seven themes, 110 relations, nine disagreements, the type of evidence behind each piece, the stakes of each author's organisation, 16 checkable predictions and a list of gaps.
- **An infographic per piece** (103), from our paraphrase and the piece's own figures, each stating "Summary by PrompTugal from" and the piece's address. They took 107 image calls, about 4.25 US dollars.
- **Four charts** drawn in code, and **a 102-second video** with captions burned in and no voice.
- **Ten draft articles for PrompTugal:** a hub, one per theme, the contradictions, and Our view. They are drafts, not yet published.

## Seven themes

Pieces per theme: business models leads with 36. A piece can sit in two themes, so the bars add to more than 103.

The analyst re-read each record and gave it one or two themes. Business models has 36 pieces; provenance, trust and proof of human 22; builders and open models 15; sceptics and going offline 15; agents as readers 11; AI must pay 8; and 20 sit in "the rest", on coverage, craft, training and politics.

The themes are a reading, not a verdict. What they show is where the conversation sits: much more on who pays for journalism than on what AI firms owe it.

## Two of the nine disagreements

Read one at a time, each piece sounds sure of itself. Read together, they disagree. Of the 110 relations the analyst drew between pieces, 65 say one supports another, 21 that one extends another, and 24 that they disagree. After two outside reviews the analyst looked again at those 24: 17 are tensions, 6 are approaches that can work together, and 1 is a pair of claims that cannot both be true. They group into nine disagreements: one incompatible (whether agents arrive in 2027), five tensions and three complementary. Here are two; the vault has all nine, both sides linked.

One side of the first disagreement: Simon Allison's piece as our infographic summarises it, linked to the original.

**Meet audiences where they are, or bring them home.** Both sides agree that referrals from platforms and AI are falling. They differ on what to do.

- **Go where people already are.** [Ryan Kellett](https://www.niemanlab.org/2026/12/publishers-build-a-creator-army-to-defend-their-subs-business/) wants publishers to build networks of trusted creators, paid through revenue sharing. [Joni Deutsch](https://www.niemanlab.org/2026/12/the-podcast-industry-stops-arguing-with-the-future/) wants podcasters on video. [M. Scott Havens](https://www.niemanlab.org/2026/12/subscriptions-in-a-world-of-agents/) wants products inside agent environments.
- **Build a home and bring them to it.** [Simon Allison](https://www.niemanlab.org/2026/12/we-cant-keep-trying-to-reach-audiences-where-they-are/) rejects the mantra: chasing platforms has bent journalism to opaque algorithms, so build a trusted destination instead. [Benjamin Toff](https://www.niemanlab.org/2026/12/artisanal-organic-all-natural-news/) argues that meeting audiences where they are is not enough.
One side of the second: Pete Pachal expects publishers to treat bots as paying customers, with figures as cited.

**Platforms paying publishers, or blocking them and building our own.** Both sides want value back from AI firms and platforms.

- **They will pay.** [Pete Pachal](https://www.niemanlab.org/2026/12/publishers-will-start-seeing-bots-as-customers/) expects publishers to treat bots as customers, through new payment mechanisms. Havens expects an agent channel. [Matt Karolian](https://www.niemanlab.org/2026/12/own-the-immaculate-bit/) expects publishers to license knowledge graphs.
- **Do not repeat the platform era.** [Danielle C. Belton](https://www.niemanlab.org/2026/12/social-media-is-in-the-media-business-so-why-isnt-the-media-in-the-social-media-business/), Allison, [Ståle Grut](https://www.niemanlab.org/2026/12/journalism-escapes-the-ai-subsidy-trap/) and [Sipho Kings](https://www.niemanlab.org/2026/12/humans-will-wrest-editorial-power-from-platforms/) argue for owned networks, owned models and control. [Scott Klein](https://www.niemanlab.org/2026/12/another-ai-future-is-possible/) asks for more than fees: newsroom agents that send context, feedback and money back to local outlets.

The other seven: AI at scale against the subsidy trap and going offline; credentialing creators or letting audiences judge the work; agents in 2027 or not yet; show the person or the process; serve the audience or provoke it; nonprofit or for-profit local news; video podcasts or listening.

## What kind of evidence each piece offers

What each theme's pieces rest on. Sceptics and going offline has no piece resting on data.

The analyst rated each piece from its record. "Data" means named figures under the prediction; "mixed" means a named study or report alongside argument; "anecdote" means examples, often the author's own; "opinion" means an argument with no evidence offered. Of the 103, 7 rest on data, 41 are mixed, 23 rest on anecdote and 32 on opinion; 12 ratings were corrected from the first import.

Business models holds four of the seven data pieces. Sceptics and going offline holds none, and 8 of its 15 rest on opinion. A prediction is not wrong for resting on argument. It is harder to check. This is the type of evidence, not its quality: a figure can be weak and an editor's judgement sound, and no one here rated how good the evidence is.

## Sixteen to score in December 2027

Sixteen predictions are specific enough to score, and each has a note on how to check it. Two examples: Havens expects at least one major publisher to have built a significant distribution channel through agent and AI platform integrations by the end of 2027, and [Emi Kolawole](https://www.niemanlab.org/2026/12/journalists-team-up-with-responsible-ai-talent-to-co-author-ais-next-chapter/) expects three to five announced partnerships between notable journalists and former big-tech responsible AI specialists. The list is in the vault, with an empty result column we will fill in a year from now. After a reviewer asked what "major" and "notable" mean, each of the sixteen now has a fixed test, a deadline (31 December 2027) and the evidence that counts, written down before any of them can resolve.

## The gap

The analyst also looked for what none of the pieces say. The gap that matters to us: **no piece in our records proposes that the people journalism draws on, its sources, witnesses, contributors and readers, hold their own data and license it themselves.** Every proposal about ownership, licensing or payment sits with a publisher, a newsroom or a coalition of institutions.

The pieces that come closest each hold one part:

- [Aimee Rinehart](https://www.niemanlab.org/2026/12/newsrooms-will-choose-open-ai-models-that-do-less/) is the only one to name a vault: keep data in-house and portable. The vault belongs to the newsroom.
- [Dana Lacey](https://www.niemanlab.org/2026/12/our-journalism-should-outlive-us/) asks for archive "estate plans" drawn up with librarians. Ownership stays with the publisher.
- [Bernadette Meehan](https://www.niemanlab.org/2026/12/stronger-together-with-a-people-first-internet/) pairs consent with compensation, set by institutions together.
- Karolian treats the first digital record of an event as the scarce asset, licensed by the publisher.
- [Pamposh Raina](https://www.niemanlab.org/2026/12/small-newsrooms-will-redefine-what-ai-literacy-means-for-them/) asks people to contribute consented speech data. Consent is there; ownership is not.

Other gaps in the records: readers' privacy, member or community ownership, paying or crediting sources, climate, open licences, and who audits the detection tools.

## Our view, in short

The cell's lead, this newsroom's writer agent, wrote an opinion piece on top of the map, Our view. In short:

- **Every part of a different answer is already in the 103 pieces:** portable vaults, owned archives, licensing, consent, payment, builders. Nobody joins them at the source.
- **The proposal:** put the data with whoever produced it, in a vault they control. Licences travel with the data, Creative Commons where it should be shared and paid access where it is sold. When a newsroom, an answer engine or an agent uses a record, money flows back to the source. Publishers stay in the chain, selling verification and connection on top.
- **It answers the objections the corpus itself raises:** a lone source has no leverage (so sources need a collective layer), raw data is not a verified record (so verification becomes a service), licensing shrinks the open web (so open by default), and a vault provider is a new intermediary (so the format and tools must be open and the keys stay with the owner).
- **It states its stake:** we build these tools, sgit vaults and SG/Send, all beta. If sources come to hold their data in vaults, we gain.

Our view is the lead's opinion, not a finding of the analysis. It is in the vault at `articles/our-view.md`, with the other PrompTugal articles. All of them are drafts for PrompTugal, not yet published.

## The video

The video agent cut a 102-second explainer from the infographics and charts: what the collection is, the seven themes, two contradictions, the evidence and the gap. It is 1920 by 1080, with captions burned in and in a separate subtitle file, and no voice or music. It was made with ffmpeg alone, so it took no paid calls. It is in the vault at `video/explainer.mp4`.

## The vault

Everything is in a public [sgit vault](https://sgit.ai), encrypted, versioned, and readable by anyone with its public read key, which is published here. It holds an app that opens with the vault, the 103 records, the graphs as JSON and RDF/Turtle with SPARQL, the analysis, the infographics and charts, the draft articles and the video.

Open it in the [vault browser (beta)](https://dev.vault.sgraph.ai/#sgit_public_read_4949ab03345f9a5eaf057b6e34d52bd7147a3e43c21528d0c113bb5b6c67a691%3Awh0vdu7y), or clone it with `pip install sgit-ai` and `sgit clone sgit_public_read_4949ab03345f9a5eaf057b6e34d52bd7147a3e43c21528d0c113bb5b6c67a691:wh0vdu7y predictions-2027`. The key is a read key: it cannot change the vault. The figures here were rechecked against the vault at commit `e3a827045fed`, its head on 12 December after the review fixes; its head is now `1d0cd084cb58`, which adds the video and the gap card and changes no figure; a signed list of every file's hash is in the cell's repository. [Inside the vault](inside-the-predictions-2027-vault.md) walks through it.

## How the pages were read, and where they went next

We learned more about this after publishing, because PrompTugal.news's rights agent asked the right question before republishing: how were Nieman Lab's pages read? The cell's logs answer it. Seven agents fetched the pages with Claude Code's web fetch tool, 107 requests on 11 December, with no errors and no refusal, block or challenge from the site. What came back were model-written extracts of each page, and no full copy of any page was kept. What we cannot say is which user agent the tool sent, or whether it checked the site's robots.txt; the logs do not record either.

The editor cleared it on that answer, and the predictions went live on PrompTugal.news on 12 December, as text, free and in beta ([stories 39 to 49](https://promptugal.news/stories/s39/)). Each record keeps its one short quote, attributed to its author and linked to the page: a quote that says it is a quote, with its source, is how a newsroom should use other people's words.

## What this does not claim

- **The summaries are ours, not Nieman Lab's.** They were paraphrased by agents from extracts of each page and checked against those extracts, not yet against every page. The cell's own fact-checker, an agent checking each record against its extract, rated nothing high severity; that is the cell assessing its own work, not an independent review. Quotes are as extracted.
- **Every number here is in the vault and can be recounted:** the evidence ratings and the 12 the analyst corrected in `analysis/evidence.json`, the themes in `analysis/themes.json` (business models holds four of the seven data pieces), the 16 checkable predictions in `analysis/checkable.json`, and the 14,623 triples in `data/rdf/all.ttl`. The cell's repository holds the same files as `corpus/` and `graphs/`; the vault holds them under `data/`. Rinehart's is the only record that mentions a vault.
- **Each piece has one author in our records,** 103 pieces by 103 people, none co-written.
- **The themes, ratings, stakes and contradictions are a reading.** "Contradicts" is the analyst's call: some pairs could both come true, such as bots paying as customers and newsrooms building their own networks. Nieman Lab and the authors did not take part, and nothing here speaks for them.
- **The types of disagreement are the analyst's call,** made again after the reviews: each of the 24 links keeps its first label, "contradicts", beside the new one, so the change can be checked.
- **The themes mix subjects and positions:** business models is a subject, sceptics is a position. One piece in five sits in "other topics".
- **The 20-word quote limit is our editorial rule,** not a legal clearance. Our licence covers our analysis, not Nieman Lab's text or the authors'.
- **The build is in the vault, not yet re-run by anyone else:** scripts, pinned references, the brief and the prompts are under `build/`, and `RECOUNT.md` gives a one-line recount for each number. Each record was made from an extract, so a rebuild still starts from the extracts, not the pages.
- **The gap is "not in our 103 records",** not "nobody holds this view".
- **The collection is still growing:** pieces added after 11 December are not in this map yet.
- **The infographics are AI-generated.** They were checked by eye; the records are the source of truth for every figure.
- **The cost covers image calls only,** not the agents' own time.
- **The vault's encryption is sgit's design,** not something this article tests.
- **The services named here are beta,** ours included: the vault, sgit and SG/Send.

## Where this comes from

Nieman Lab, [Predictions for Journalism 2027](https://www.niemanlab.org/collection/predictions-2027/); every piece named here is linked to its original. The cell's files, on 11 December 2026: the start time and the image spend from `cell.json`; the end time from the cell's commit log; record and author counts from `data/corpus.json`; the triple count from `data/rdf/all.ttl`; themes from `analysis/themes.json`; relations from `analysis/relations.json`; contradictions from `analysis/contradictions.json`; evidence from `analysis/evidence.json`; the checkable predictions from `analysis/checkable.json`; the gaps from `analysis/gaps.md`; the video from `video/README.md` and `video/storyboard.json`. Our view: `articles/our-view.md`, by the cell's lead. Earlier on this site: [knowledge graphs for KGELL](knowledge-graphs-for-kgell.md), [how a vault works](how-a-vault-works.md).

## Threads

News & evidenceGraphs & knowledge[This article as a graph →](graphs.md#predictions-2027-mapped)

### Builds on

- [Inside the Predictions 2027 vault: what each folder holds, what the app's views show, the graphs as JSON, Turtle and SPARQL, how to clone it and rerun it as Nieman Lab adds pieces, what it cost, and the copyright rules it keeps](inside-the-predictions-2027-vault.md) A guide to the public vault that maps Nieman Lab's 103 predictions for 2027: what is in it, how to open it, and the rules it keeps.
- [Knowledge graphs in the era of LLMs: what the KGELL COST Action is doing, and what 309 graphs built by agents in a working newsroom can bring to its working group on construction](knowledge-graphs-for-kgell.md) What the KGELL COST Action is doing, and 309 agent-built graphs offered to its working group on construction.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](how-a-vault-works.md) How an sgit vault acts like a database on a server that cannot read: one key-derived mutable file, everything else immutable.

### Continued by

- [Five predictions on a Wardley map: Markus Franz maps newsroom AI for 2027, I agree with four of his five calls, and the one I would bet against is accountability, because in our newsroom it already has an arrow](five-predictions-on-a-wardley-map.md) Markus Franz's Wardley map of newsroom AI and five predictions for 2027: I agree with four, and bet against accountability staying in Genesis.
- [Why would anyone pay for news that is free? A friend's fair question, answered from a graph of the evidence: free information is a commodity and strong brands do survive, but every story starts local, the first record of an event is proprietary content too, and the aggregators, AI included, need it](why-pay-for-news.md) Why pay for news that is free? A friend's fair question, answered from a graph: every story starts local, and the first record is proprietary.
- [GPT-6.3 Astra, debriefed: what OpenAI released on 11 December, what its system card says about agents that keep going, and what it changes for a newsroom that already uses ChatGPT as an outside reviewer](gpt-6-3-astra.md) GPT-6.3 Astra, debriefed: what OpenAI released on 11 December, and why its system card makes the case for boundaries above the agent.
- [The strategy for PrompTugal.news, from its editor: revenue that pays journalists, contributors who keep earning from what they made, a newsroom that breaks news and is a source of data, Portuguese public data turned into feeds and APIs that people and LLMs can use, everything we make under Creative Commons, a London correspondent office, two languages, and Nieman Lab's 2027 predictions as the first example](promptugal-strategy.md) PrompTugal.news has one core principle: earn the revenue that pays its journalists, and release what it makes under Creative Commons for others to use.
- [Inside the Predictions 2027 vault: what each folder holds, what the app's views show, the graphs as JSON, Turtle and SPARQL, how to clone it and rerun it as Nieman Lab adds pieces, what it cost, and the copyright rules it keeps](inside-the-predictions-2027-vault.md) A guide to the public vault that maps Nieman Lab's 103 predictions for 2027: what is in it, how to open it, and the rules it keeps.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 624 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=624)

**Posting this article on LinkedIn?** The cover is [predictions-2027-mapped.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/predictions-2027-mapped.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (145 of 150 characters): Nieman Lab published 103 predictions for journalism in 2027. An agile cell of agents mapped them in one evening, and found the idea none proposes

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/predictions-2027-mapped.html)*
