---
title: Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems
date: 2026-12-19
author: Dinis Cruz
author_url: /about/index.html
summary: After I published five identities for media provenance, the friend who called our work a policy harness sent feedback on WhatsApp. Major on the harness, he said. Talk about the black box, and about controlling context and action. Keep human oversight apart from agent activity. Guardrails can be stripped from a model's weights, so do not rely on them. And an agent is a piece of unobservable software, not something sentient, so its identity class belongs with devices and software licences, not with people. This is the second article in the series, built on his points and on the sources. Dario Amodei, who leads Anthropic, the company that makes Claude, writes that "we do not understand how our own AI creations work". Arditi and colleagues found one direction that carries refusal across 13 open models, and removing it removes the refusals. Qi and colleagues undid GPT-3.5 Turbo's guardrails with 10 examples for less than $0.20. OWASP, the NIST NCCoE, the OpenID Foundation and an IETF draft all treat agents as workloads or non-human identities, linked to the person or organisation that authorised them. W3C PROV already has the word for that link: actedOnBehalfOf. Every agent identity is non-human, and every one points to someone accountable.
version: v0.14.366
license: https://creativecommons.org/licenses/by/4.0/
tags: agents, identity, non-human-identities, policy-harness, guardrails, abliteration, interpretability, prov, accountability, security, article
status: published
---

## In short {#in-short}

- **A friend sent five points** after the provenance article. This article is built on them, and he stays anonymous.
- **An agent is a black box.** The company that makes Claude says it does not understand how its own models work.
- **Guardrails in the weights can be removed.** One direction carries refusal across 13 open models; 10 fine-tuning examples undid GPT-3.5 Turbo's.
- **So the controls sit outside the model:** what goes in (context) and what comes out (action), with roles and permissions.
- **Agent identities are non-human.** They belong in the class with devices and software licences, not with people.
- **Every agent identity points to someone accountable:** a person or an organisation, recorded as "acted on behalf of".
- **Keep the logs apart.** A person's approval and an agent's action are different events, and should be recorded as such.
- **Calling agents "digital employees" blurs both lines.** The standards bodies are moving the other way.

!shot ap-n-drawer.webp | images/ | The agent goes in the drawer with the cameras and laptops, not the one with the people. Made with Nano Banana 3. | figure

## The feedback {#feedback}

After I published [five identities for media provenance](/articles/five-identities-for-media-provenance.html), the same friend who had called our work a policy harness sent me his thoughts on WhatsApp. In my own words, his points were:

- **Major on the policy harness.** It is the part that holds everything else together.
- **Talk about the black box,** and Dario Amodei's line on it, and about controlling context and action.
- **Distinguish human oversight from agent activity.** They are different things and should be recorded as different things.
- **Guardrails can be abliterated.** The weights can be tuned to remove them, so the controls that matter are the limits on context and on action: roles and permissions.
- **An agent is unobservable software, not sentient.** Its identity class should be grouped with devices (think of a MAC address) and with software licences, not with people. A lot of people are confused and treat agents as semi-human.

I agree with all five, with one adjustment on guardrails, below. This is the second article in the series that the provenance piece mapped out.

## A black box {#black-box}

Start with the people who build the models. Dario Amodei leads Anthropic, the company that makes Claude, the model I use to research and write these articles. In April 2025 he wrote: "People outside the field are often surprised and alarmed to learn that we do not understand how our own AI creations work." He explains why this is different from other software: "generative AI systems are grown more than they are built", and when you look inside, "what we see are vast matrices of billions of numbers" ([Amodei, The Urgency of Interpretability](https://www.darioamodei.com/post/the-urgency-of-interpretability)).

That is the point my friend was making. A program written by a person does what it was written to do, and you can read it. A model does what its training produced, and nobody can yet read that. Interpretability research is working on it; until it succeeds, an agent built on a model is software whose reasons you cannot observe. You can observe what it is given and what it does.

!shot ap-n-box.webp | images/ | A sealed box: you cannot see inside, but you choose what goes in and what comes out. Made with Nano Banana 3. | figure

## Guardrails are a layer you cannot rely on {#guardrails}

The guardrails trained into a model are real, and they help. But they live in the weights, and the weights can be changed.

- **One direction.** Arditi and colleagues found that "refusal is mediated by a one-dimensional subspace, across 13 popular open-source chat models up to 72B parameters in size". Erasing that direction "prevents it from refusing harmful instructions". Their conclusion: "Our findings underscore the brittleness of current safety fine-tuning methods" ([arXiv 2406.11717](https://arxiv.org/abs/2406.11717), NeurIPS 2024).
- **A name and a recipe.** In June 2024 a Hugging Face blog called the technique "abliteration" and published an implementation ([Labonne](https://huggingface.co/blog/mlabonne/abliteration)). A search for "abliterated" on Hugging Face returned 10,621 models on 19 December 2026.
- **Ten examples.** Qi and colleagues undid GPT-3.5 Turbo's safety guardrails "by fine-tuning it on only 10 such examples at a cost of less than $0.20 via OpenAI's APIs" ([arXiv 2310.03693](https://arxiv.org/abs/2310.03693)). Benign datasets can do some of the same damage by accident.
- **A few steps.** The authors of a defence paper put it plainly: "refusal and unlearning safeguards can be trivially removed with a few steps of fine-tuning" ([arXiv 2408.00761](https://arxiv.org/abs/2408.00761)).
- **An evil twin.** A 2025 study concludes that "companies and policymakers should view the release of any fine-tunable model as simultaneously releasing its evil twin" ([arXiv 2507.11630](https://arxiv.org/abs/2507.11630)).

My friend called guardrails an illusion. I would put it this way: they are a layer you cannot rely on. On a model you host from a provider that does not let you change the weights, they do real work. On any model whose weights someone else can tune, you have to assume they are gone. Either way, a security design that depends on the model refusing is a design that depends on a black box.

!shot ap-layers.webp | images/ | Inside the model the guardrails can be removed; outside it, context in and action out are yours to control. | 1600 | figure

## The controls moved to the edge {#controls}

So the controls have not gone away. They have moved to where the agent meets your systems, and they are the ones security has always used:

- **Context: what goes in.** Which files, which records, which conversation the agent can read. An agent cannot leak what it was never given. This is [what can your agent reach](/articles/what-can-your-agent-reach.html).
- **Action: what comes out.** Which tools it can call, which folders it can write to, which messages it can send, and what needs a person's approval first.
- **Roles and permissions** for each: a grant for this task, in this context, for this long, not a standing account.
- **A record** of every input and every action, signed by the agent's own key.

This is the policy harness: a [licence to operate](/articles/give-your-agents-a-licence.html), a behaviour policy, a grant and a signature, together. None of it requires seeing inside the model. It treats the model the way we have learnt to treat any component we cannot inspect: [assume it can be wrong or turned](/articles/assume-they-get-in.html), and limit what it can touch.

## The identity class {#class}

This is the part of the series I care about. Identity systems sort identities into classes, and each class carries assumptions. The human class assumes a person who can be trained, held to a contract, interviewed, and who builds up access over years. None of that fits an agent.

The class an agent belongs to is the one that already holds devices, workloads and software licences: things that are issued, scoped, rotated and revoked. The standards bodies are arriving at the same place:

- **OWASP** defines non-human identities as those that "identify, authenticate, and authorize different software entities", and notes: "Unlike human identities, NHIs are not controlled and often not intrinsically tied to a human" ([OWASP NHI Top 10](https://owasp.org/www-project-non-human-identities-top-10/2025/)).
- **An IETF draft** on AI agent identity has a section titled "Agents are workloads": "An Agent is a workload that iteratively interacts with a Large Language Model (LLM) and a set of Tools, Services and Resources" ([draft-ietf-wimse-aims](https://datatracker.ietf.org/doc/draft-ietf-wimse-aims/)). It is a draft, not a standard.
- **The NIST NCCoE** concept paper on agent identity sets out to identify agents "such that access management systems can distinguish between agent and human identities" ([NIST NCCoE](https://www.nccoe.nist.gov/sites/default/files/2026-02/accelerating-the-adoption-of-software-and-ai-agent-identity-and-authorization-concept-paper.pdf)).
- **Microsoft** describes its Entra Agent ID as identity for "nonhuman identities" ([Microsoft Learn](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)).

The numbers make the case for treating them as a class of their own. CyberArk's 2025 survey of 2,600 security decision makers counted "82 machine identities for every human"; its 2026 report puts it at 109 to 1, and now counts AI agents among them ([CyberArk](https://www.cyberark.com/threat-landscape/)). A class that large cannot be managed the way we manage people.

!shot ap-class.webp | images/ | Two classes: people, and everything else with a key. Every non-human identity links to someone accountable. | 1600 | figure

## Every agent points to someone accountable {#accountable}

Putting agents in the non-human class does not cut them loose. Every agent identity has to point to the person or organisation that is accountable for it. The standards say this too:

- **W3C PROV** has said it since 2013. An agent "bears some form of responsibility" for an activity; "A software agent is running software"; and when one agent acts for another, the one it "acts on behalf of retains some responsibility for the outcome of the delegated work" ([W3C PROV-O](https://www.w3.org/TR/prov-o/)). The relation is called actedOnBehalfOf.
- **The NIST NCCoE** paper's scope includes: "Link specific user identities to AI agents or software systems to support effective delegation controls and maintain accountability for the actions of automated systems." It received over 600 responses; NIST's summary reports wide agreement that agents need "distinct, verifiable non-human identities".
- **Microsoft** requires every agent identity to have a sponsor: a business representative accountable for its purpose and its lifecycle ([Microsoft Learn](https://learn.microsoft.com/en-us/entra/agent-id/agent-owners-sponsors-managers)).
- **Anthropic's Workload Authorization Grant** names one agent in one organisation in every token ([a grant is not an identity](/articles/a-grant-is-not-an-identity.html)).

## Oversight and activity are different events {#oversight}

The third of my friend's points follows from that link. If an agent acts on my behalf, the record should say so: the agent did it, I authorised it. Two events, two identities.

Today they are often merged. The OpenID Foundation's paper on agent identity puts it this way: "an API call made by an agent on a user's behalf is often logged indistinguishably from an action taken directly by the user, creating a black hole for accountability and forensics" ([OpenID Foundation](https://arxiv.org/abs/2510.25819)). OWASP lists the same risk the other way round, a person using a machine identity, as NHI10, with "Indistinguishable activity between humans and automation".

In our own work the two are already separate. Every commit our agents make is signed with the agent's own key and carries an "Agent:" line naming it; my approval is a separate step, in a separate place. The provenance graph from the first article needs exactly this: an agent that did the work, and a person who approved it, as two nodes joined by one signed edge.

!shot ap-log.webp | images/ | The same change, logged two ways: merged into the person, or as the agent acting on the person's behalf. | 1600 | figure

!shot ap-n-thread.webp | images/ | The agent goes where its task needs; the thread back to the person never breaks. Made with Nano Banana 3. | figure

## Not semi-human {#semi-human}

My friend's last point was about how people talk. In July 2024, Lattice announced it would give "digital workers" employee records and place them in organisation charts; it dropped the plan three days later. One critic quoted by Fortune said: "Treating AI agents as employees disrespects the humanity of your real employees" ([Fortune](https://fortune.com/2024/07/12/lattice-ai-workers-sam-altman-brother-jack-sarah-franklin/)). Vendors still use the language: "digital teammates", "digital workforce", "non-human employee".

The language matters because it carries the wrong assumptions into the identity system. An employee is trusted after hiring, held to a contract and given access that grows with time. An agent should get none of that. It gets a key, a licence, a grant for the task and an owner. The friendlier metaphor is a tool with a serial number and a name on the label: whose it is, what it may do, and until when.

## What this means for the series {#series}

For [the provenance work](/articles/five-identities-for-media-provenance.html), this moves agents. In the first article I grouped the actors as "the people and the agents". After this feedback, agents sit with the devices and the processors: non-human entities with keys, each linked to an accountable person or organisation. The actors are the people and the organisations; the agents act on their behalf.

The same applies to [software](/articles/software-needs-a-grant-too.html), which has run under borrowed human identities for decades. Agents, devices, models and software are one class. People are another. The link between them is the edge that carries accountability.

## What this does not claim {#limits}

- **Guardrails are not useless.** They reduce harm on hosted models whose weights you cannot change. The claim is that a design should not depend on them.
- **The standards are young.** The IETF document is a draft and the NIST paper a concept paper; Microsoft's and Anthropic's are vendor products.
- **The abliterated model count** is a search result on one day; it counts repositories, not distinct models.
- **The machine identity ratios** come from vendor surveys, not from an audit.
- **Nothing here says agents are harmless** because they are not sentient. Unobservable software with wide reach is the risk; that is why the controls go at the edge.

## Sources {#sources}

- Dario Amodei, The Urgency of Interpretability, April 2025: [darioamodei.com](https://www.darioamodei.com/post/the-urgency-of-interpretability)
- Arditi et al., Refusal in Language Models Is Mediated by a Single Direction, NeurIPS 2024: [arxiv.org](https://arxiv.org/abs/2406.11717)
- Maxime Labonne, Uncensor any LLM with abliteration, 13 June 2024: [huggingface.co](https://huggingface.co/blog/mlabonne/abliteration)
- Hugging Face model search for "abliterated", 19 December 2026: [huggingface.co](https://huggingface.co/models?search=abliterated)
- Qi et al., Fine-tuning Aligned Language Models Compromises Safety, 2023: [arxiv.org](https://arxiv.org/abs/2310.03693)
- Tamirisa et al., Tamper-Resistant Safeguards for Open-Weight LLMs: [arxiv.org](https://arxiv.org/abs/2408.00761)
- Murphy et al., Jailbreak-Tuning, 2025: [arxiv.org](https://arxiv.org/abs/2507.11630)
- OWASP Non-Human Identities Top 10, 2025: [owasp.org](https://owasp.org/www-project-non-human-identities-top-10/2025/)
- IETF draft-ietf-wimse-aims-01, 2 November 2026: [datatracker.ietf.org](https://datatracker.ietf.org/doc/draft-ietf-wimse-aims/)
- NIST NCCoE, Software and AI Agent Identity and Authorization, February 2026, and summary of comments: [nccoe.nist.gov](https://www.nccoe.nist.gov/sites/default/files/2026-02/accelerating-the-adoption-of-software-and-ai-agent-identity-and-authorization-concept-paper.pdf), [pages.nist.gov](https://pages.nist.gov/nccoe-ai-identity/summary-of-comments.html)
- OpenID Foundation, Identity Management for Agentic AI, October 2025: [openid.net](https://openid.net/new-whitepaper-tackles-ai-agent-identity-challenges/), [arxiv.org](https://arxiv.org/abs/2510.25819)
- Microsoft Entra Agent ID, overview and owners and sponsors: [learn.microsoft.com](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id), [learn.microsoft.com](https://learn.microsoft.com/en-us/entra/agent-id/agent-owners-sponsors-managers)
- CyberArk Identity Security Landscape, 2025 release and 2026 report: [cyberark.com](https://www.cyberark.com/threat-landscape/)
- W3C PROV-O, 30 April 2013: [w3.org](https://www.w3.org/TR/prov-o/)
- Fortune on Lattice, 12 July 2024: [fortune.com](https://fortune.com/2024/07/12/lattice-ai-workers-sam-altman-brother-jack-sarah-franklin/)
- Earlier articles: [five identities for media provenance](/articles/five-identities-for-media-provenance.html), [a grant is not an identity](/articles/a-grant-is-not-an-identity.html), [software needs a grant too](/articles/software-needs-a-grant-too.html)
