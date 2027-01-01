# Leaving a shared plot of land in Portugal: an agentic cell that researches the law, reads the papers and prepares a co-owner for the lawyer, the registry and the other owners, sgit.ai

> A friend co-owns a share of a plot in Portugal, bought by a community group for a building project. They no longer share the group's vision and want out. They have two worries. What are they responsible for if they stay but take no part in decisions? And can they get back some of the money they paid in? This article shows how a small team of agents can work on that: a lawyer agent reading the Portuguese Civil Code, a registry and tax agent, a contract reader, a players mapper and an agent that argues the other owners' side. It sets out eight routes out, with the articles that govern each, the taxes and paperwork, and seven prompts the friend can give a fresh ChatGPT or Claude session with the real documents. None of it is legal advice. The aim is to walk into the meetings with a real lawyer, the registry and the other owners already well prepared.

*Source: <https://newsroom.sgit.ai/articles/an-agentic-cell-for-leaving-a-land-project.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Leaving a shared plot of land in Portugal: an agentic cell that researches the law, reads the papers and prepares a co-owner for the lawyer, the registry and the other owners

# Leaving a shared plot of land in Portugal: an agentic cell that researches the law, reads the papers and prepares a co-owner for the lawyer, the registry and the other owners

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-18 · [article v1.1.0, 2 versions](versions/an-agentic-cell-for-leaving-a-land-project.md) · [newsroom v0.14.363](https://newsroom.sgit.ai/admin/versions.html) · agentsagile-cellslawportugalco-ownershiplandlegal-researchpromptsmeeting-packsarticle

***Abstract:** A friend co-owns a share of a plot in Portugal, bought by a community group for a building project. They no longer share the group's vision and want out. They have two worries. What are they responsible for if they stay but take no part in decisions? And can they get back some of the money they paid in? This article shows how a small team of agents can work on that: a lawyer agent reading the Portuguese Civil Code, a registry and tax agent, a contract reader, a players mapper and an agent that argues the other owners' side. It sets out eight routes out, with the articles that govern each, the taxes and paperwork, and seven prompts the friend can give a fresh ChatGPT or Claude session with the real documents. None of it is legal advice. The aim is to walk into the meetings with a real lawyer, the registry and the other owners already well prepared.*

## In short

- **The situation:** a friend owns a share (say one twelfth) of a plot in Portugal, bought with others for a community building project. They want to leave. Their worries: what they answer for if they stay but take no part, and how to recover money they paid in.
- **The point of this article** is not to replace a lawyer. It shows how a small agentic cell can do the reading first, so the friend arrives at the lawyer, the notary or registry and the other owners better prepared than anyone else in the room.
- **Six agents, one person:** a lead journalist, a lawyer agent, a registry and tax agent, a contract reader, a players mapper and an agent that argues the other side.
- **What the law says, in brief:** a co-owner who stays keeps owner-level duties (land clearing, property tax, a presumption of fault if a building fails, joint liability with the others), whatever their role in the group. No one has to stay in co-ownership forever: any co-owner can ask for the plot to be divided, and land that cannot be split ends in a buy-out or a sale.
- **Eight routes out,** from doing nothing to renouncing the share, selling it to the group or to an outsider, asking for division, or giving it back with strings attached. The route that does more to protect the money is a sale to the group with a price paid now, later or on resale, secured by a registered mortgage.
- **Seven prompts** let the friend run the same cell in a private session with their own documents, and come out with three short meeting packs.
- Research done on 18 December 2026 against official consolidated texts. **Not legal advice.**
One plot, twelve shares: leaving it is a legal question with several answers. Made with Nano Banana 3.

## The situation

A friend told me about their situation (they are not named here, and the plot is not located beyond Portugal). A community group bought a plot of land together to build a shared project. Each person holds a share; the example in my memo is one twelfth. The friend is not in the group's leadership and no longer agrees with where the project is going.

They have two concerns:

1. **Responsibility.** If they keep the share but take no part, what are they liable for? What if something goes wrong on the land, or works were done without a licence?
2. **Money.** Can they get back some of what they paid in? The options they were weighing: do nothing and wait; give the share away or back to the group; or give it back on the condition that if the land is ever sold they receive their percentage, rather than lose everything.

My idea was to use this as a demonstration of an agentic team: spin up a lawyer agent that researches Portuguese law, map the people and the documents, and write the prompts the friend can use with the real contracts, which we have not seen. My aim: the person should walk into the conversations with lawyers, the registrar and the other parties better prepared than anyone else there. The agents replace none of those people.

## The cell

Six agents around one person and their papers, producing three meeting packs.

The cell is the pattern described in [a CRM to run agile cells](a-crm-to-run-agile-cells.md) and [agent teams and ours](agent-teams-and-ours.md), pointed at one person's legal question:

- **Lead journalist.** Asks the questions, keeps the timeline, assembles the packs, and makes sure every claim has a source.
- **Lawyer agent.** Reads the Código Civil and the other codes, quotes the articles in Portuguese with an English translation, and lists the routes out.
- **Registry and tax agent.** Knows what the Conservatória, the Finanças and BUPi hold, which documents to request, and what each route costs in tax.
- **Contract reader.** Reads the deed, any agreement among the owners, minutes and messages, and quotes clauses with page numbers.
- **Players mapper.** Lists every party by role (owners, leadership, any company or association, builders, the Câmara, lenders): what each decided, signed, paid and owes.
- **The other side.** Argues as the other owners would, so the friend hears the objections before the meeting.

For this article, two of those agents ran for real: a lawyer agent and a registry and tax agent, each told to fetch official texts, save the pages and mark every quote as checked or not. I then checked their quotes against the saved pages. They had no contracts, so they mapped the law, not the friend's case. That is what the prompts below are for.

The cell at work: each agent with its own pile of papers, one person deciding. Made with Nano Banana 3.

## Staying put: what a passive co-owner answers for

In Portuguese law, plain co-ownership is *compropriedade*. The Civil Code (CC) defines it in article 1403: "Existe propriedade em comum, ou compropriedade, quando duas ou mais pessoas são simultâneamente titulares do direito de propriedade sobre a mesma coisa." (Two or more people hold ownership of the same thing at the same time.) Shares are presumed equal unless the deed says otherwise (CC 1403(2)), so "one twelfth" is only true if the deed is silent or says so.

The lawyer agent's main finding is that **being passive changes less than people expect.** Duties to the state and to third parties attach to owners, as owners:

- **Costs.** Each co-owner pays their share of the necessary costs of keeping the land (CC 1411(1)), and shares "nas vantagens e encargos da coisa, em proporção das suas quotas" (in the benefits and charges, in proportion to their shares, CC 1405(1)).
- **Buildings that fail.** The owner of a building or works that collapses "por vício de construção ou defeito de conservação" (through a construction or upkeep defect) answers for the damage unless they prove they were not at fault (CC 492(1)). If someone else has a legal or contractual duty to maintain it, that person answers instead (CC 492(2)). An internal agreement that puts upkeep on the leadership helps here.
- **Many liable at once.** "Se forem várias as pessoas responsáveis pelos danos, é solidária a sua responsabilidade" (CC 497(1)): when several people are liable, each can be made to pay the whole, and then recover from the others by fault, presumed equal.
- **Works without a licence.** The Câmara must act against unlicensed works: embargo, legalisation, demolition (RJUE, DL 555/99, art. 102). Costs fall on the offender, usually the person who ordered the works. But every holder of real rights in the land is notified (art. 107(2)), and the Câmara's claim "goza de privilégio imobiliário" (art. 108(4)): it has priority over the land itself, so it hits everyone's share.
- **Land clearing.** Near houses and settlements, "os proprietários, arrendatários, usufrutuários ou entidades que, a qualquer título, aí detenham terrenos" must keep vegetation cleared in set strips (DL 82/2021, art. 49). If they do not, the Câmara does it at their cost (art. 58(2)), and failure is a fine-bearing offence (art. 72).
- **Property tax.** "O imposto é devido pelo proprietário do prédio em 31 de Dezembro do ano a que o mesmo respeitar" (CIMI art. 8(1)), and the owner is presumed to be whoever is on the tax register (art. 8(4)).

Where the passive role does matter: in fault-based liability (CC 493, whoever has the land "em seu poder" and a duty to watch it), in deciding who the offender is under the building rules, and in recovering money from the others afterwards. Acts done against the majority's opposition make their author liable for the harm (CC 1407(3)), so a written objection is worth keeping.

The point of the cell: a shorter, better meeting with a real lawyer, papers in order. Made with Nano Banana 3.

## Eight routes out

Eight routes out of a co-owned plot, with the articles that govern each and where the catch is.

- **1. Do nothing.** The friend keeps the share as an asset, and keeps all the owner-level exposure above. Until something is registered, the outside world (the Câmara, the tax office, anyone who sues) still sees them as an owner: under the Land Registry Code, registrable facts "só produzem efeitos contra terceiros depois da data do respetivo registo" (CRP art. 5(1)).
- **2. Renounce the share.** CC 1411(1) lets a co-owner free themselves of the costs "renunciando ao seu direito". The renunciation takes the form of a gift and "aproveita a todos os consortes, na proporção das respectivas quotas" (CC 1411(3)): it goes to all the others pro rata; no one chooses. It is not valid without the others' consent for an expense the person already approved (CC 1411(2)). It needs a deed or authenticated document (CC 947) and registration. No money comes back, and in the lawyer agent's reading it frees the person from future charges, not past ones.
- **3. Sell the share to the group.** A co-owner can sell their abstract share freely (CC 1408(1)), by deed or authenticated document (CC 875). Selling to the other owners avoids their preference right. The price can be fixed now, paid later, or tied to a future sale (see the next section).
- **4. Sell to an outsider.** The other owners have first refusal on a sale to "estranhos" (outsiders, CC 1409(1)), split pro rata if several want it. One who was not told can claim the share within six months of learning the terms, depositing the price within 15 days (CC 1410(1)). In practice: get an offer, then let the owners match it.
- **5. Ask for division.** "Nenhum dos comproprietários é obrigado a permanecer na indivisão" (CC 1412(1)): no co-owner has to stay, unless they agreed to keep the land undivided, and such an agreement lasts no more than five years, renewable (CC 1412(2)), and binds third parties only if registered (CC 1412(3)). Farmland cannot be split below a minimum area set for each zone (CC 1376), and subdivisions against that rule are void (CC 1379). If the land cannot be divided, the court tries to give it to one or some owners who pay the others in cash; "na falta de acordo sobre a adjudicação, é a coisa vendida" (failing agreement, it is sold, CPC 929(2)). This is the lever behind route 3.
- **6. Give it with a burden.** A gift can carry conditions (CC 963), but the receiver never owes more than the value of what was given, and the gift can be undone for non-performance only if the contract says so (CC 966). The burden binds the receivers, not a later buyer.
- **7. A registered preference.** A pact of first refusal (CC 414) or a promise can bind third parties if the parties declare it and register it (CC 413, 421; CRP 2(1)(f)). It gives a right to buy back on a resale; it does not pay a percentage. An add-on, not a payout.
- **8. A reversion clause.** CC 960 returns a gift if the donor outlives the receiver. The trigger is a death, not a sale, and it returns the asset, not a percentage. It does not fit this goal.

If the land is held through a company rather than in plain co-ownership, the exit is different: the person sells or withdraws their stake in the company. For a private limited company, a share transfer needs the company's consent except between partners and close family (Commercial Companies Code, art. 228), and the law lists cases where a partner can withdraw for value (art. 240). For an association or cooperative, the statutes decide; the lawyer agent could not fetch those rules, so they are for the real lawyer.

## Giving it back, but sharing in a later sale

The friend's own idea was to give the share back on the condition that, if the land is sold, they receive their percentage. The research says the idea is sound but the vehicle matters:

- **A renunciation cannot carry it.** Renouncing is a one-sided act that goes to all owners pro rata; there is no buyer to promise anything.
- **A gift with a burden can, weakly.** The promise binds the people who received the share, up to the value they received, and not whoever buys the land later.
- **A sale with a deferred or contingent price does it better.** The friend sells the share to the group now. The price is set as, for example, a percentage of any future sale, with a minimum amount by an end date so that it does not wait forever. Two protections matter:

- Once ownership passes and the land is handed over, "o vendedor não pode, salvo convenção em contrário, resolver o contrato por falta de pagamento do preço" (CC 886): the seller cannot undo the sale for non-payment unless the contract says so. So the contract needs an express cancellation clause. - A mortgage over the share or the plot, securing the unpaid price. Under the Land Registry Code a mortgage has no effect even between the parties until registered (CRP art. 4(2)).

- **A registered preference** can sit alongside, so the friend hears of any sale and can step in.

All of it is written in a deed or authenticated document and registered at the Conservatória. Agreements that are not registered bind only the people who signed them.

## Registry, tax and paperwork

Taxes and paperwork by route: the buyer pays IMT on a sale; the receivers pay stamp duty on a gift.

The registry and tax agent's findings, each checked against the official page:

- **The registry certificate** (*certidão permanente do registo predial*) shows every registration in force on the plot and every pending request: owners, shares and charges. It costs €15 online or €20 at a registry office and stays valid six months. To order it you need the district, municipality, parish and the plot's description number.
- **The tax record** (*caderneta predial*) exists for every property on the tax register (CIMI art. 93). It shows whether the land is rústico or urbano, its taxable value and who pays IMI.
- **BUPi** helps owners of rustic and mixed land map and register it, and says registration of such land "é necessário para todos os processos de compra e venda". Any co-owner can start it. Online is free; from 1 October 2026 a counter with a technician costs €15 per plot for the first nine.
- **Who can write the deed:** registry offices, lawyers, chambers of commerce, notaries and solicitors, by authenticated private document; notaries also by public deed; registry offices through Casa Pronta, which covers sales and gifts of rustic land.
- **On a sale:** the buyer pays IMT, 5% for rustic land (CIMT art. 17(1)(d)), charged on the higher of the price or the seller's share of the taxable value (CIMT art. 12(4)), plus stamp duty of 0.8% (Tabela Geral, item 1.1). The seller pays income tax on half of any gain (CIRS arts. 10 and 43).
- **On a gift:** the receivers pay 0.8% plus 10% stamp duty (items 1.1 and 1.2), with close family exempt from the 10% (CIS art. 6). Whether a renunciation is taxed the same way is the registry agent's inference, not a checked rule: it should be confirmed with a tax adviser.
- **While held:** IMI on rustic land is 0.8% of taxable value a year (CIMI art. 112), billed to whoever owns it on 31 December.

The five documents to ask for first, in order: the registry certificate; the tax record; the deed and any agreement among the owners; the plot's BUPi status; and the Câmara's file of licences and applications.

## The flow

Six steps from a box of papers to a good meeting, much of it done before anyone pays for an hour.

The work runs in six steps: gather the documents, let each agent read its own, map the people and the money, set out the routes, prepare the packs, then meet. Everything goes into one private folder: the documents, the findings with their sources, the packs, and what each meeting decided. The same approach sits behind [lawyers in the loop](lawyers-in-the-loop.md) and [legal on demand for startups](legal-on-demand-for-startups.md): agents prepare, people advise and decide.

## The prompts

These are for a fresh, private session of ChatGPT or Claude, with the real documents attached. Paste the first one, then the others one at a time; each role works on the same folder of documents. Keep the session private: it will hold other people's names and money.

**1. Start the cell**

```

You are a research cell helping me prepare to leave a community land project in Portugal. I co-own a share of a plot bought by a group. I want to understand (1) my legal exposure if I keep my share but take no part in decisions, and (2) my options to leave and recover some of the money I paid in.

Rules for every role:
- This is research to prepare for meetings with a Portuguese lawyer, a notary or registry, and the other co-owners. It is not legal advice. Never tell me what to do; set out options, with their law, cost and risk.
- Cite the exact article (Código Civil or other law) for every legal claim, quote it in Portuguese with an English translation, and link to diariodarepublica.pt or another official source. If you cannot find the source, say so.
- Every fact about my situation must point to a page of one of my documents. If a document is missing, list it as missing; do not assume.
- Mark each finding as: from my documents, from the law, or your inference.
- Keep other people's personal details out of anything I might share.

The roles are: lead journalist, lawyer, registry and tax, contract reader, players mapper, the other side. Start as the lead journalist: list the documents attached, what each one is, its date, and what is missing from this list: the deed (escritura) or authenticated document of purchase; the registry certificate (certidão permanente); the tax record (caderneta predial); any agreement among the co-owners; any company, association or cooperative documents; licences or applications at the Câmara Municipal; records of money paid in; minutes and messages about decisions.

```

**2. The contract reader**

```

Act as the contract reader. From the documents only, write:
- how the land is held: plain co-ownership (compropriedade) with shares, or through a company, association or cooperative;
- my share, as written, and everyone else's, without names (Owner A, B, C...);
- every obligation I signed: payments, works, decisions, exit terms, preference rights, penalties;
- who has the power to decide what, and how decisions are recorded;
- anything that limits selling, giving away or renouncing a share.
Quote each clause with its page. List clauses that are unclear.

```

**3. The players mapper**

```

Act as the players mapper. Build a table of every party (by role, not name): co-owners, any leadership group, the company or association, builders, the Câmara, lenders. For each: share or role, what they decided, what they signed, what money they put in or took out, and what they owe. Then draw the decision chain for the works on the land: who asked for them, who approved them, who pays.

```

**4. The lawyer**

```

Act as the lawyer-researcher. For my situation as mapped, set out under Portuguese law:
- my exposure as a co-owner who takes no part in decisions: civil liability for damage caused by the land or buildings, unlicensed works, land-clearing duties, property tax;
- every route out: keep the share; sell it to the other co-owners; sell it to a third party (and the co-owners' preference right); give it away; give it back with a condition that I receive my percentage if the land is sold later; renounce it; ask for the land to be divided; leave the company or association if there is one.
For each route: the articles, what must be signed and registered, what it would cost me, how it protects my money, and what could go wrong. End with the ten questions I should ask a Portuguese lawyer, in order.

```

**5. Registry and tax**

```

Act as the registry and tax agent. From the registry certificate and tax record, list: the registered owners and shares, any mortgages, liens or other charges, whether the land is rústico or urbano, its taxable value, and whether it is georeferenced in BUPi. Then, for each route the lawyer listed, the taxes and fees that apply (IMT, Imposto do Selo, capital gains, registration and notary or Casa Pronta costs), with rates and sources. List the documents I must request, where, and their cost.

```

**6. The other side**

```

Act as the other co-owners. Read everything the cell produced and argue against my proposals as they would: what they will say about the money, the vision, the timing, the value of the land, and the work already done. Then say which proposal they would find easier to accept, and why.

```

**7. The meeting packs**

```

Act as the lead journalist again. Produce three short packs:
1. For the lawyer: one page on the facts with document references, the options with articles, and my ten questions.
2. For the notary or registry: the documents, the steps and the costs for the route I prefer.
3. For the other co-owners: a calm, fair written proposal, with no legal threats, my reasons, the numbers, and two alternatives they could choose from.
Keep each to two pages. List anything still unverified.

```

## Three meeting packs

The last prompt turns the cell's work into three short packs, each meant for one room:

- **For the lawyer:** one page of facts with document references, the routes with their articles, and ten questions in order. The lawyer agent's list starts with: what the deed says about shares; what the registry certificate shows (charges, a no-division clause, registered preferences); whether the land is rústico or urbano; what any agreement says about exit and upkeep; whether a company or association holds the title; which expenses the friend approved (that decides whether renunciation is open); what works were done and under whose name; the fire-clearing position; the minimum farm unit for the zone; money paid in against the registered share; the tax cost of each route; and any loans or guarantees the friend signed, which survive leaving the land.
- **For the notary or registry:** the documents, steps and costs for the chosen route.
- **For the other owners:** a calm written proposal with no legal threats, the friend's reasons, the numbers, and two alternatives they could choose from. The "other side" agent's job is to say which proposal they would find easier to accept.

## Limits

- **This is research, not legal advice.** The friend needs a Portuguese lawyer, and a tax adviser for the tax points.
- **We have not seen the documents.** Everything about the friend's case depends on the deed, the registry, the tax record and any agreement.
- **Not fetched or not checked:** the notice rules for preference (CC 416 to 418), the rules for associations (CC 181) and cooperatives, the minimum farm units (Portaria 219/2016), fine amounts, separate IMI bills per co-owner, and any court decisions. These are open questions for the lawyer.
- **The renunciation tax point is an inference.** So is the reading that renunciation does not clear past liabilities.
- **Laws change.** Fire-clearing transition rules run to 31 December 2026; IMT brackets changed in the 2026 budget. Re-check before acting.

## Sources

- Código Civil, arts. 413, 414, 421, 492, 493, 497, 875, 886, 947, 960 to 966, 1305 to 1307, 1376, 1379, 1403 to 1413, via the Procuradoria-Geral Distrital de Lisboa: [pgdlisboa.pt](https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=775&amp;tabela=leis)
- Código de Processo Civil, arts. 925 and 929: [pgdlisboa.pt](https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=1959&amp;tabela=leis)
- Código do Registo Predial, arts. 2, 4, 5: [pgdlisboa.pt](https://www.pgdlisboa.pt/leis/lei_print_articulado.php?nid=488&amp;tabela=leis)
- RJUE (DL 555/99), arts. 89, 102, 106 to 108: [pgdlisboa.pt](https://www.pgdlisboa.pt/leis/lei_print_articulado.php?nid=625&amp;tabela=leis)
- DL 82/2021, arts. 49, 58, 72, 79: [pgdlisboa.pt](https://www.pgdlisboa.pt/leis/lei_print_articulado.php?nid=3453&amp;tabela=leis)
- Código das Sociedades Comerciais, arts. 228, 240, 241: [pgdlisboa.pt](https://www.pgdlisboa.pt/leis/lei_print_articulado.php?nid=524&amp;tabela=leis)
- Portal das Finanças, CIMI arts. 3, 8, 93, 112; CIMT arts. 4, 12, 17; CIRS arts. 10, 43; Código do Imposto do Selo arts. 1, 2, 6 and the Tabela Geral: [info.portaldasfinancas.gov.pt](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/)
- Predial Online FAQ (certificates, deeds, registration): [predialonline.pt](https://www.predialonline.pt/PredialOnline/faq_input.action)
- Casa Pronta: [casapronta.pt](https://www.casapronta.pt/)
- BUPi and its FAQ: [bupi.gov.pt](https://bupi.gov.pt/) and [bupi.gov.pt](https://bupi.gov.pt/perguntas-frequentes/)
- Related: [a knowledge graph of three back and health standards](a-knowledge-graph-of-three-back-and-health-standards.md), another brief for an agile cell.

## Threads

Agents & policyStartups & strategyNews & evidence[This article as a graph →](graphs.md#an-agentic-cell-for-leaving-a-land-project)

### Builds on

- [A CRM to run Agile Cells: six pieces, in use or designed, the CRM, email, digital twins, vaults, git and behaviour policies, and the workflows we will write in code above them](a-crm-to-run-agile-cells.md) Six pieces, in use or designed, CRM, email, twins, vaults, git and policies, and the Agile Cell management we can build above them, with workflows in code.
- [Agent teams, and how we run ours: a reply to Heriberto Madrigal at Sanai, with our maestros across accounts, a conductor per project, Agile Cells per job and one person who says yes](agent-teams-and-ours.md) Our reply to Sanai's agent team: maestros across accounts, a conductor per project, Agile Cells per job, and three things we would add.
- [Lawyers in the loop: a decisions agent that acts under a limited power of attorney signed with my key, a counsel agent that drafts and tests it, and a way to buy a named person's signature when it matters](lawyers-in-the-loop.md) A decisions agent under a limited power of attorney signed with my key, a counsel agent, and a paid loop to a named lawyer who answers for it.
- [Legal on demand for startups: agent teams that do the reading, lawyers who sign, and a meter instead of a retainer, with three vaults that show the founder's desk, the investor's desk and the deal room](legal-on-demand-for-startups.md) Legal services that scale: agent teams do the reading, lawyers sign, a meter instead of a retainer, and three vaults with real signatures.
- [A delivery brief for the Agile Cells: turn the Oswestry Disability Index, RAND-36 and the Bournemouth Questionnaire into a semantic knowledge graph, map where they overlap, and publish it as a vault](a-knowledge-graph-of-three-back-and-health-standards.md) Turn three back and health standards into a knowledge graph in a vault. Pain is coded, Oswestry and SF-36 partly, Bournemouth not at all; the overlap is new.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 696 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=696)

**Posting this article on LinkedIn?** The cover is [an-agentic-cell-for-leaving-a-land-project.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/an-agentic-cell-for-leaving-a-land-project.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (119 of 150 characters): Leaving a shared plot of land in Portugal: an agentic cell that reads the law and prepares a co-owner for every meeting

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/an-agentic-cell-for-leaving-a-land-project.html)*
