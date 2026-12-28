---
title: The strategy for PrompTugal.news, from its editor: revenue that pays journalists, contributors who keep earning from what they made, a newsroom that breaks news and is a source of data, Portuguese public data turned into feeds and APIs that people and LLMs can use, everything we make under Creative Commons, a London correspondent office, two languages, and Nieman Lab's 2027 predictions as the first example
date: 2026-12-11
author: Dinis Cruz
author_url: about/index.html
summary: PrompTugal.news has one core principle: earn the revenue that pays its journalists, and release what it makes under Creative Commons for others to use. I am now acting as its editor, and the time has come to run it as a proper news organisation: break news, be the source of material in the areas we know, and let other newsrooms collect data from us. The model has two halves. One is being a source: data and feeds, taken from public sources we have a legal right to reuse, Portugal's open data portal, the Diário da República, IPMA's weather, public contracts and more, loaded, extracted, transformed and saved, with their history and the graph of how they connect, and put behind APIs described in OpenAPI, credited, in a form that people and LLMs can use. The other is the articles and content we create on top: specialist coverage, starting with cybersecurity from our London correspondent office, and our own reporting, profiles and analysis. We charge for what is used: reads, usage, customisations, logic and signed verification, as earlier articles describe. The money goes to people: freelancers on good contracts, working from anywhere, and a royalty scheme, a proposal for now, where whoever added value to a piece keeps earning from it, like a song. We publish in Portuguese and English, with agents and people checking what we say. We measure success by usage, traffic and being quoted. And the first example is already done: Nieman Lab's 103 predictions for 2027, mapped in an evening.
version: v0.14.302
license: https://creativecommons.org/licenses/by/4.0/
tags: promptugal, strategy, journalism, business-model, open-data, creative-commons, royalties, correspondents, cybersecurity, data-feeds, article
status: published
---

!shot pts-model.webp | images/ | The model: sources in, a newsroom of agents and people, feeds and articles out, and the money back to people. | diagram

## In short {#in-short}

- **The principle:** PrompTugal.news exists to earn the revenue that pays its journalists and the people who run the newsroom.
- **The people:** freelancers on good contracts, working from anywhere, with revenue connected back to them. A royalty scheme, so whoever added value to a piece keeps earning from it, is a proposal.
- **I am the editor now.** The time has come to break news, be a source of material, and release what we make under Creative Commons.
- **Be a source of data:** Portuguese public data we have a legal right to reuse, with its history and its graph, behind credited APIs that people and LLMs can use.
- **Create content on top:** specialist coverage, cybersecurity first, from a London correspondent office, and our own reporting.
- **We choose what we monetise, page by page:** if a source says its material cannot be monetised, we do not charge for it.
- **Two languages, Portuguese and English,** with agents and people verifying what we publish.
- **The human is at the centre,** and our agile cells are an open lesson for journalists in what comes next.
- **The first example is done:** Nieman Lab's 2027 predictions, mapped in an evening, with its vault.
- **Success is usage:** traffic, people using the site and app, and people quoting us.

## The principle: pay journalists {#principle}

At the heart of PrompTugal.news is one principle: it has to generate revenue, and that revenue pays journalists, the journalist staff, and the wider staff a newsroom needs. Everything else in this strategy, the data, the agents, the licences, the languages, is there to serve that.

I have been clear about this from the start. This is not about replacing journalists; it is about hiring more of them and putting them at the front, with the tools they always wanted ([where are the Gen ZX journalists?](/articles/where-are-the-gen-zx-journalists.html)). I also said, in the same piece, that I cannot pay them yet. This strategy is how that changes.

The economics are not kind to news. Only about 10% of people in the UK and 8% in Portugal pay for online news, and in Portugal 171 of 308 municipalities are news deserts, semi-deserts or at risk ([paid by the read](/articles/paid-by-the-read.html)). Subscriptions are not going to fix that. What our agents change is the cost side: the work that used to need a room of people, capturing, sorting, checking and formatting, can now run on agents, which our measurements show are cheap when they are run well ([pennies against dollars](/articles/pennies-against-dollars.html)). That frees the money for people.

## Contributors, contracts and royalties {#contributors}

The model for people is the same one I described when I said I was ready for investment ([hire people to lead the agents](/articles/hire-people-to-lead-the-agents.html)): a worldwide, distributed team, closer to the network of freelancers I built through Upwork than to an office. Freelancers, but on really good contracts, with perks, working from anywhere, paid well for where they are and what they bring. How to give them some of what employees have, country by country and within each country's law, is still to be mapped, and that is work for lawyers and HR.

The part I want to add here is how the revenue connects back to the journalist. Every story on PrompTugal.news already carries its provenance: who captured it, who wrote it, who checked it, which sources it rests on ([PrompTugal.news, the next phase](/articles/promptugal-news-the-next-phase.html)). Because we know who added value to a piece, we can pay them for it.

So my proposal is a royalty scheme. If you contributed to an article and added value to it, you keep earning from it afterwards, the way a songwriter earns from a song or an album long after it was recorded. A reporter who found the story, a translator who made it readable in a second language, a person who verified it and signed it, a source who gave us the data: each has a share for as long as the piece is read or used.

This is a proposal, not something in place. The pieces it needs exist in simulation: a page that shows how a reader's money would flow back to the sources they read, weighted by how each one was used, with no money moving yet ([paying the sources](/articles/paying-the-sources.html)). Extending that from sources to contributors is the next step, and the contracts behind it need a lawyer before anyone signs one.

## What we charge for {#charges}

We charge for what is used, never for a subscription. The pieces are in earlier articles, and I am not adding any new prices here:

- **Reading.** Every reader starts with credit, every page costs a few pence, the reader pays for the share they actually read, and nothing is ever blocked ([paid by the read](/articles/paid-by-the-read.html)). Our ratings can set a page's price from nothing to double ([sellable units](/articles/sellable-units.html)). Some pages are never charged, when a source's terms require it ([a page we never charge](/articles/a-page-we-never-charge.html)).
- **Usage.** People and agents that use our data, feeds and APIs pay per use, at the source, with the price and the evidence on the page ([free to copy, paid at the source](/articles/free-to-copy-paid-at-the-source.html)).
- **Customisations and logic.** The article is the least of what we can sell: the graph of its argument, the vocabulary behind it, the evidence it rests on, a briefing for a board, a check that a quote was used correctly ([I just want to buy the article](/articles/i-just-want-to-buy-the-article.html)). A site built on our data for one town, one industry or one business is a capability, not content ([selling capabilities, not content](/articles/selling-capabilities-not-content.html), [sites on the data](/articles/sites-on-the-data.html)).
- **Signing.** Something free to copy is still worth paying for at the official source when it has been reviewed, audited and signed ([free to copy, paid at the source](/articles/free-to-copy-paid-at-the-source.html)). Our verification levels, from sourced and model-checked to signed by a person and confirmed by the source, are what a signature means.
- **Revenue shares.** When PrompTugal.news carries another newsroom's story with its source tracked, that newsroom earns a share of what readers pay; that is a proposal too ([paid by the read](/articles/paid-by-the-read.html)).
- **Connections.** Connecting one dataset with another, two, five, fifty, is a product of its own ([any data with any data](/articles/any-data-with-any-data.html)).

Our revenue is small today, because our traffic is small, and I said so in [paid by the read](/articles/paid-by-the-read.html). Every service named here is beta.

## The editor, and Creative Commons {#editor}

I now act as the editor of the PrompTugal.news newsroom. The time has come to run it as a proper news organisation: break news, be the source of material in the areas where we know more than others, and stand behind what we publish.

On 4 December I asked the team to focus on raw material and native content we can create ourselves: our own data feeds from primary sources, as fresh as each source allows, with articles written on top. Government sources first, then companies.

What we make is released under Creative Commons, so others can collect data from us, quote us and build on us. The data the sites serve already carries a link to its licence on every value, ours in green, CC BY 4.0, and others' on their own terms ([paying the sources](/articles/paying-the-sources.html)). The rule I gave the team is that we do not relicense anything: a value keeps the licence its source gave it. Creative Commons and charging are not in conflict: the copy is free, and what people pay for is the use, the signature and the service at the source ([free to copy, paid at the source](/articles/free-to-copy-paid-at-the-source.html)).

## What is unique about how we work {#unique}

Two things, I think.

**Newsrooms staffed by agents, designed for people to join.** PrompTugal.news ran at Web Summit as desks of agents that captured, mapped, wrote and reviewed 73 signed articles in ten days, with a reviewer giving every draft one verdict and an outreach desk whose drafts no agent was allowed to send ([the newsroom we ran](/articles/promptugal-news-the-newsroom-we-ran.html)). It now has an agent for every place, from the country to each Algarve town ([PrompTugal.news by place](/articles/promptugal-news-by-place.html)). None of this was designed to run without people. It was designed so that when a person joins, there is a desk ready for them, with agents already doing the capture, the sorting and the first checks.

**The data and the graph of the data, together.** We do not only collect values; we keep the evidence, the materials and the connections between them, mapped together. The Storm Charles site put 34 public datasets in a catalogue, each with its hash, every line labelled fact, evidence or hypothesis ([newsrooms on open data](/articles/newsrooms-on-open-data.html)). The place agents hold stories, organisations, events and the connections between places, each with its source ([every story has an address](/articles/every-story-has-an-address.html)). Journalism's advantage is moving to how it observes the world, and a graph of observations with their evidence is what that looks like in practice ([journalism becomes intelligence](/articles/journalism-becomes-intelligence.html)).

## The data map {#data-map}

The data falls into four groups: what we already hold with its history, what we collect now, the vaults we have, and the places where we have a legal right to collect data, save it and expose it, credited, in a form that is easier to use.

For every source the method is the same, and the editor agent calls it LETS: load what a source offers, extract the items, transform them, save every stage, and run it again. On top of that we put an API with an OpenAPI description, as the data site already does for its feeds ([from a feed to meaning](/articles/from-a-feed-to-meaning.html)), and pages written for LLMs as well as people. My aim is for PrompTugal.news to be a good place for an LLM to come for Portuguese data: what is the weather in Portugal, what is in the latest Diário da República, what has this agency just published.

Today the data desk collects and releases twice a day, at 07:03 and 18:03 UTC, reading 28 sources in the morning release and 22 in the evening, every release signed and reviewed by the security agent. A register lists 92 sources, the ones we read and the ones we do not, with the reason for each ([gaining speed](/articles/gaining-speed.html)). One honest gap: on 10 December the homepage's data cards still showed an older release; the desk runs, the site does not yet show it.

- **IPMA, Portugal's weather institute.** *Holds:* Warnings, observations, forecasts, fire risk, sea and UV. *Licence or legal basis:* Free use with the source credited, "desde que dessa utilização não decorram finalidades lucrativas" (not for profit); a rights ruling on our weather data waits on me. *What we add:* History since November, provenance per value, API, the sites built on it. *Status:* Collecting now, with history.
- **Storm Charles, 11 and 12 November.** *Holds:* 34 public datasets behind one weather page, plus transport and flights. *Licence or legal basis:* Read only where each source's terms allowed; some refused, some held. *What we add:* Catalogue with hashes, each line labelled fact, evidence or hypothesis. *Status:* Have history.
- **Portal BASE, public contracts.** *Holds:* 1,531 contracts in the current window from 11 September, buyer, supplier, amount, date, procedure. *Licence or legal basis:* Our rights agent's ruling: facts only, with the link and the read date, no bulk copying; sole traders counted, never named. *What we add:* Contracts by council and over time, linked to places. *Status:* Collecting now; one check open.
- **Eurostat tourism.** *Holds:* Tourist nights by guests' country, for Portugal, the Algarve and Lisbon. *Licence or legal basis:* CC BY 4.0, per our rights agent's record, with credit and what we changed. *What we add:* Monthly trends by place. *Status:* Collecting now.
- **Council and venue event listings.** *Holds:* Dates, places, kinds and organisers. *Licence or legal basis:* Facts only, in our own words, with a link. *What we add:* Events by town, on the place pages. *Status:* Collecting now.
- **Cyber-threat feeds.** *Holds:* CISA's known exploited vulnerabilities and the CVE list. *Licence or legal basis:* Cleared to run by our security agent; sources that allow only non-commercial use wait for my decision. *What we add:* A feed for the cybersecurity desk. *Status:* Cleared to run.
- **Official sources by town.** *Holds:* Councils, universities, agencies: every source tried, every request, items per week. *Licence or legal basis:* Only sources we can access legally, with robots.txt and terms recorded per source. *What we add:* A home per town, the graph of what each publishes. *Status:* Have history since 2 December.
- **dados.gov.pt.** *Holds:* 21,069 datasets, counted through its API on 11 December. *Licence or legal basis:* Per dataset: 15,349 are CC BY 4.0, 314 CC0, and 5,162 say "licença não especificada". *What we add:* Extract, transform, history, graph, OpenAPI, LLM-friendly pages. *Status:* Planned; 109 dataset records held.
- **Diário da República.** *Holds:* Laws, regulations and acts, legally binding in electronic form since 1 July 2006. *Licence or legal basis:* Free public access under Decree-Law 83/2016; Portugal's copyright code leaves compilations of official texts unprotected; the site's own reuse terms still to read. *What we add:* Acts linked to the places, bodies and companies they name. *Status:* Planned.
- **INE and Banco de Portugal (BPstat).** *Holds:* National statistics; BPstat serves JSON-stat through an API. *Licence or legal basis:* Terms not yet read. *What we add:* Statistics joined to places and stories. *Status:* Planned.
- **Our vaults.** *Holds:* The Predictions 2027 vault, the Mill Street Bridge vault, the journalism-as-intelligence vault. *Licence or legal basis:* Public read keys; ours under Creative Commons. *What we add:* Records, graphs, evidence, apps. *Status:* Have.
- **Our own reporting.** *Holds:* 73 Web Summit articles; by-place stories, organisations and events. *Licence or legal basis:* Ours, CC BY 4.0. *What we add:* The feed other newsrooms can collect. *Status:* Have history.

Three notes on the law, because this is where we add value only if we have the right to.

**The general right.** The EU Open Data Directive, (EU) 2019/1024, says public documents "shall be re-usable for commercial or non-commercial purposes", and names meteorological data, statistics, companies and mobility among the high-value categories that must be free of charge, machine readable and "provided via APIs". Portugal transposed it through Lei 68/2021, which amended Lei 26/2016, the law on access to administrative documents. That law now says administrative documents "podem ser reutilizados para fins comerciais ou não comerciais" (Article 19), excludes documents whose intellectual property is held by third parties (Article 20), and gives the oversight to the CADA, the independent body on access to administrative documents.

**Licences differ per dataset.** On dados.gov.pt, 5,162 of 21,069 datasets carry no stated licence. Those are not cleared by default: we read the publisher's terms or ask.

**IPMA is the hard one.** Its site and API conditions allow free use with the source credited, but not for profit, and its API asks users to tell it how they use the service. Our model charges for reading and usage, and IPMA's data was at the top of our simulated payout. So until IPMA agrees, or a lawyer confirms how the Directive's rules on meteorological data apply to its terms, pages built on IPMA data stay free, the same way we handled YouTube's rule ([a page we never charge](/articles/a-page-we-never-charge.html)). I would rather ask IPMA, on the record, and make paying it part of the offer.

This is a strength, not a gap. We can choose, page by page, what we charge for and what we do not, which I do not think many newspapers can do. The rule is plain: any source that tells us its material cannot be monetised, we do not monetise. So some parts of the site earn and others never will, and both can sit side by side with their sources credited.

This is my reading of the sources, not legal advice. A lawyer checks it before anything is launched on top of it.

## Content and feeds {#content}

The other half is content: our articles, interviews and materials; our connections to companies; profiles of companies and of industries; data stories that start from our feeds and cite them.

I want PrompTugal.news to be a feed for other news organisations. Today none of them give us feeds, and that is fine: many block crawlers, and we respect that ([where are the Gen ZX journalists?](/articles/where-are-the-gen-zx-journalists.html)). We go the other way. Everything we make is Creative Commons, with its sources and its date, so any newsroom can take it, credit it and build on it. If they find it useful, they come back for the signed version, the customised one, or the data underneath.

## The London office and correspondents {#london}

PrompTugal.news now has a London correspondent office, and the correspondent is me. On 8 December I was at Black Hat Europe in London for my session on [governing autonomous agents](/articles/governing-autonomous-agents.html), and I can publish material from it as a correspondent: reports, analysis, and interviews where the person agreed to be recorded and named. Nobody is quoted or named without that consent.

The editor agent has proposed a desk for this: I hand in a draft, a recording or notes; the editor lists every claim and quote; the rights agent checks consent and licences; the security agent checks the text; and nothing of mine goes live until I have read that exact version and signed it. Next time I am in Portugal I will do the same there, and others in Portugal can get interviews and join as correspondents.

## Two kinds of article {#two-kinds}

We will publish two kinds of article.

**Specialist coverage, cybersecurity first.** It is the field I know, and it is where we already have feeds cleared to run. When there are cybersecurity events in Portugal, an incident, an advisory, a conference, I want PrompTugal.news to be a source of news that collects the information and the data and maps it: what happened, who said what, which systems and which vulnerabilities, with every claim tied to its source. We have done this kind of running story before, day by day ([the running story on php2shell](/articles/php-daily-2026-10-24.html)).

**Content we create.** Data stories from our feeds, profiles, interviews, analysis, and pieces like the Predictions 2027 map below.

So the business model, in short: be a source of news, through data and feeds, and create the articles and content we publish on top of it.

## Two languages and verification {#languages}

PrompTugal.news publishes in at least two languages, Portuguese and English. The agents for translation are part of the pipeline, and so is the check that follows it: a translation is marked as one, and quotes are kept in their original language with the translation beside them.

Verification is what makes the content worth paying for. The layer we set out says who has checked each story: sourced, model-checked, read and signed by a person, confirmed by the source, certified ([PrompTugal.news, the next phase](/articles/promptugal-news-the-next-phase.html)). Every claim in a PrompTugal article is already re-checked by three models; the levels above that need people. In Portugal an online news title must also register with the ERC, the media regulator, and have a director with a journalist's card, and the AI rules that exist ask for human review and labelling, which is what we do ([becoming an official publication](/articles/official-publication-portugal-and-uk.html)).

## The human at the centre {#human}

The human is at the centre of the story: the people in it, and the people who report it. I want more journalists and more people involved. What we provide is the flow, the technology, and the agile cells: small teams of agents with a lead, built for one job, that a contributor can point at a story.

For a journalist, that is a good way to learn. Working on a desk like this is a free lesson on the next phase of journalism: how to lead agents, how to keep evidence with every claim, how to publish in two languages, how to be paid by the read. The door is open, and the team costs them nothing ([where journalists start](/articles/where-journalists-start.html)).

## The first example: Predictions 2027 {#first-example}

The first example of this strategy is already done. Nieman Lab published 103 predictions for journalism in 2027, and on 11 December an agile cell of agents mapped them in one evening into a public vault: a record and a graph for every piece and every author, seven themes, nine contradictions, an evidence rating, sixteen predictions to score in December 2027, and the gap none of the pieces covers: that sources own their data and license it themselves ([Nieman Lab's 2027 predictions, mapped](/articles/predictions-2027-mapped.html), [inside the Predictions 2027 vault](/articles/inside-the-predictions-2027-vault.html)).

That belongs on PrompTugal.news as analysis, with its vault, and as our contribution to that conversation. It says who we are and what we are trying to do: data with its source, licences with the data, and people who pay for what they consume, for reading and for content, with the money going back to whoever made it. The cell wrote its articles as drafts for PrompTugal, and that is where they go.

## How we measure success {#success}

By use. Usage of the data and the APIs; traffic; people using the app and the website; and people quoting us, newsrooms, researchers, LLMs, citing PrompTugal.news as their source. We will publish those numbers as we have them, from the same pipeline that publishes everything else.

## What is open, and what this does not claim {#limits}

- **The royalty scheme and the contracts are proposals,** not in place. No contributor is paid through them yet.
- **The payout to sources is a simulation.** No money moves yet.
- **Our revenue is small,** because our traffic is small. This strategy is how we try to change that, not proof that it works.
- **The legal notes are my reading of the sources,** not legal advice. A lawyer checks them before launch, source by source.
- **IPMA's terms exclude profit uses** as its site states them. Pages built on its data stay free until that is resolved.
- **Several sources are planned, not collected:** dados.gov.pt's datasets, the Diário da República, INE and BPstat.
- **The London desk is proposed,** and waits on my first material and the consent of anyone interviewed.
- **Every service named here is beta.**

## Sources {#sources}

Earlier articles on this site, each linked where it is used: [paid by the read](/articles/paid-by-the-read.html), [paying the sources](/articles/paying-the-sources.html), [selling capabilities, not content](/articles/selling-capabilities-not-content.html), [newsrooms on open data](/articles/newsrooms-on-open-data.html), [becoming an official publication](/articles/official-publication-portugal-and-uk.html), [sites on the data](/articles/sites-on-the-data.html), [gaining speed](/articles/gaining-speed.html), [pennies against dollars](/articles/pennies-against-dollars.html), [PrompTugal.news, the next phase](/articles/promptugal-news-the-next-phase.html), [the newsroom we ran](/articles/promptugal-news-the-newsroom-we-ran.html), [PrompTugal.news by place](/articles/promptugal-news-by-place.html), [hire people to lead the agents](/articles/hire-people-to-lead-the-agents.html), [where are the Gen ZX journalists?](/articles/where-are-the-gen-zx-journalists.html), [where journalists start](/articles/where-journalists-start.html), [journalism becomes intelligence](/articles/journalism-becomes-intelligence.html), [I just want to buy the article](/articles/i-just-want-to-buy-the-article.html), [from a feed to meaning](/articles/from-a-feed-to-meaning.html), [every story has an address](/articles/every-story-has-an-address.html), [any data with any data](/articles/any-data-with-any-data.html), [a page we never charge](/articles/a-page-we-never-charge.html), [sellable units](/articles/sellable-units.html), [free to copy, paid at the source](/articles/free-to-copy-paid-at-the-source.html), [governing autonomous agents](/articles/governing-autonomous-agents.html), [Nieman Lab's 2027 predictions, mapped](/articles/predictions-2027-mapped.html) and [inside the Predictions 2027 vault](/articles/inside-the-predictions-2027-vault.html).

PrompTugal's own files, read on 11 December 2026: the editor agent's data inventory of 3 December, its note on more data sources (Portal BASE, events, Eurostat, with the rights agent's rulings), its LETS strategy of 2 December, and its UK correspondent desk proposal of 10 December; the maestro's plan of 4 December on PrompTugal as a source of data; and the maestro's debrief of 10 December, for the twice-daily releases, the 28 and 22 sources, the 1,531 contracts and the homepage's older data.

The law and the licences: [Directive (EU) 2019/1024](https://eur-lex.europa.eu/eli/dir/2019/1024/oj), Articles 3, 14 and 17 and Annex I; [Lei 26/2016](https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2016-106603618), as amended by [Lei 68/2021](https://diariodarepublica.pt/dr/detalhe/lei/68-2021-170221042), Articles 19, 20 and 28; the [Código do Direito de Autor](https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=484&tabela=leis), Articles 3 and 8; the [dados.gov.pt API](https://dados.gov.pt/api/1/datasets/licenses/), counted by licence on 11 December 2026; IPMA's [API page](https://api.ipma.pt/) and [site conditions](https://www.ipma.pt/en/siteinfo/index.html); the EU Publications Office's [page on the Diário da República](https://op.europa.eu/en/web/forum/portugal-oj); and BPstat's [API documentation](https://bpstat.bportugal.pt/api/media/files/scripts/menu/api.html).
