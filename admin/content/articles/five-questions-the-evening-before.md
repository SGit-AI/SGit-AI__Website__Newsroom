---
title: Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem
date: 2026-12-07
author: Dinis Cruz
author_url: about/index.html
summary: Tomorrow, 8 December, I share a session at Black Hat Europe with Cristian Tracci of the European Cyber Security Organisation, Governing Autonomous Agents. Tonight he sent me his notes from our conversation last week, in five themes, and pointed out that the thread with Aoon Syed had drifted from how to govern AI to how AI helps governance. My answer is that they are the same conversation from two ends, and they meet at the evidence. On where the human sits: delegation is moving from a person approving every action to agents approving each other's routine work, and that only works if six boundaries stay outside the model, from credentials to the rules themselves. On compliance as code: OSCAL describes controls and evidence as data, OpenSCAP checks whether a machine is configured as a profile says, and neither says what an agent was allowed to do, which is the layer agents add. FedRAMP processed more than 100 authorisations in 2025 without one OSCAL submission; the translation work that held it back is what agents are good at. To a policymaker I would say: publish the rule as a tool, accept evidence the work produces, name the one-way doors, and pay for the non-functional requirements. On liability: an agent cannot be liable, so what must change is that the reach someone grants is written down before the agent runs. And on the right problem: agent risk and AI-enabled attacks are mostly one problem, too much reach and fundamentals we never paid to fix.
version: v0.14.265
license: https://creativecommons.org/licenses/by/4.0/
tags: governance, compliance, oscal, openscap, abp, agents, regulation, liability, black-hat, ecso, article
status: published
---

## In short {#in-short}

- **Where the human sits.** Delegation is moving from a person approving every action, to agents approving each other's routine work. That only works if the boundaries do not move with it: credentials, push rights, publishing, money, deletion and the rules themselves are held outside the model, by something the agent cannot change.
- **Compliance as code.** OSCAL describes controls and evidence as data; OpenSCAP checks whether a machine is configured the way a policy says. Both are needed, and neither tells you what an agent was allowed to do. That is the missing layer, and it is where an Agent Behaviour Policy sits.
- **Europe.** Policy can only keep up with AI by using it. My ask to a policymaker: publish the rule as a tool, not only as a PDF, and pay for the non-functional requirements that nobody else pays for.
- **Liability.** An agent cannot be liable; a person or a company always is. What has to change is that the reach someone grants is written down before the agent runs, so that liability can follow it.
- **The right problem.** Mostly, no. Agent risk and AI-enabled attacks are one problem: too much reach, and fundamentals we never paid to fix.

## Five questions, one evening before {#notes}

Cristian Tracci, Strategy Officer at the European Cyber Security Organisation (ECSO), and I share a session tomorrow, 8 December, at Black Hat Europe in London: Governing Autonomous Agents, in the AI Security Summit. Tonight he sent me his notes from our conversation last week, grouped into five themes, and the questions I have sparked in him. He also pointed at the LinkedIn thread under [regulation is Europe's superpower](/articles/regulation-is-europes-superpower.html), where Aoon Syed asked how our agents tell a documented control from a working one ([documented or working?](/articles/documented-or-working.html)), and made a fair point: that conversation goes into how AI helps governance and compliance, whereas our session started from how to govern AI and AI agents.

My answer is that they are the same conversation, approached from two ends, and they meet at the evidence. The record that lets you govern an agent is the same record that lets an agent help you prove compliance. So here are his five themes, with my answers as they stand tonight. They are a starting point for tomorrow, not the last word.

## 1. Where the human sits {#human}

!shot cq-spectrum.webp | images/ | Delegation moves from a person approving everything to agents approving agents; the boundaries underneath must not move. | figure

Cristian describes a spectrum, and we have walked along it in the last two months:

- **A person approves every action.** Where most teams start. It does not scale: with more than 60 agents at once, the person becomes the bottleneck, and most of what reaches them is routine. On 24 November I said it plainly: "I should be approving less, right?"
- **A person approves every release.** The agents write, check and build; nothing is published or sent without a person's yes. This is still how this newsroom works: an agent writes and checks, and I am the person accountable for what goes out.
- **Agents approve agents, inside written limits.** On one of our accounts since 2 December, a panel of five agents, each with its own key, decides routine asks, such as reading a named source, starting an agent in a role that already exists, or narrowing access. Each signs its opinion; the decision is a signed record with a scope and an expiry. New roles, trust in keys, cloud and GitHub privileges, money, legal commitments, deleting things and the rules themselves stay with a person ([the conductors are conducting](/articles/the-conductors-are-conducting.html)).

He asks which boundaries have to be enforced outside the model. My answer: every one whose failure cannot be undone, and every one that protects the other controls. In practice that is six:

1. **Credentials.** Our agents do not hold their tokens; a proxy the session cannot read adds them on the way out ([assume they get in](/articles/assume-they-get-in.html)).
2. **Where an agent can write.** Branch protection and a session scoped to one repository, not a sentence in the prompt.
3. **Anything that leaves.** Sending, posting and publishing under a name are drafts for a person.
4. **Money and legal commitments.** Always a person.
5. **Deletion.** Always a person.
6. **The rules and the checks themselves.** A check that the agent can edit is a setting, not a control ([documented or working?](/articles/documented-or-working.html)).

How to enforce them: by where the rule is kept, not by how firmly it is worded. A rule can be kept by nothing, by an expectation the agent chooses to honour, by a setting the agent's account could switch off, or by a boundary outside its reach. Only the last one is a control. An [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html) writes down, for every action, which of the four holds it ([governs, enforces, attests](/articles/governs-enforces-attests.html)).

Agents checking agents is part of the answer, not all of it. It works best for judgement, where a second view catches what the first missed. Today gave a good example. A fact-check agent in the cell that made the clips for tomorrow's session checked their script against our own articles, and found that my article on [governing autonomous agents](/articles/governing-autonomous-agents.html) overstated how we stopped a hundred agents on 9 November: that stop was a message, not a file. I corrected the article today, with a note ([a talk made overnight](/articles/a-talk-made-overnight.html)). That is an agent checking an agent, and a person deciding. But an agent checking an agent is still an expectation if both can be persuaded the same way. For the six boundaries above, the checker must be something that cannot be argued with: a permission, a signature that fails to verify, a third party that refuses.

## 2. Compliance as code {#compliance}

!shot cq-layers.webp | images/ | Four layers of compliance as code: the rule, OSCAL, OpenSCAP, and what an agent was allowed to do. | figure

This is Cristian's twofold perspective: how to govern AI, and how AI can support governance. His question is how agents can help scale regulation and compliance, and what the differences are between compliance as code, OSCAL, OpenSCAP and automation. They are not competitors. They answer different questions, at different layers.

- **OSCAL** describes. NIST's Open Security Controls Assessment Language puts controls, implementations and assessments into machine-readable data, in XML, JSON and YAML, in three layers: control (catalogs, profiles and, since version 1.2.0 of December 2025, control mappings between frameworks), implementation (system security plans and component definitions) and assessment (assessment plans and results, and plans of action and milestones). The latest release is 1.2.3, and it is in the public domain ([NIST](https://pages.nist.gov/OSCAL/learn/concepts/layer/), [GitHub](https://github.com/usnistgov/OSCAL/releases)). NIST publishes SP 800-53 in it.
- **OpenSCAP** checks. It is an open source implementation of NIST's SCAP: its `oscap` tool scans a system against XCCDF and OVAL content and reports whether it is configured as a profile says ([OpenSCAP](https://github.com/OpenSCAP/openscap), 1.4.6, 22 October 2026, LGPL-2.1). The content comes from the ComplianceAsCode project, which writes each rule once and builds it into SCAP checks, Ansible playbooks, Bash scripts and Kubernetes checks, for profiles such as CIS, STIG, PCI-DSS and HIPAA ([ComplianceAsCode](https://github.com/ComplianceAsCode/content), 0.1.83, 27 November 2026).
- **Compliance as code** is the practice that joins them: the control is a test that runs in the pipeline, and its result is the evidence. Tools already bridge the two: complyctl runs scans with OpenSCAP and other engines and can write its reports in OSCAL ([complyctl](https://github.com/complytime/complyctl)).

The pros and cons, as I see them:

- **OSCAL's strength is that it is a shared language.** A control written once can be mapped to every framework it serves, which is exactly the overlap problem ECSO keeps pointing at. Its weakness is adoption, and that it describes rather than checks. FedRAMP, the programme that has done most to push it, wrote that in 2025 it "processed 100+ Rev5 authorizations without a single submission that used OSCAL" ([FedRAMP RFC-0024](https://www.fedramp.gov/rfcs/0024)). A format nobody fills in is a PDF with more structure.
- **OpenSCAP's strength is that it checks the real thing.** It does not ask whether a server is hardened; it looks. Its weakness is scope: it checks the state of a machine, not the behaviour of whoever changed it.
- **Neither covers the agent.** Neither says what an agent was allowed to do, what it could actually reach, or what held the difference. That is the layer agents add, and it is where an [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html) sits: mandate, reach and barriers, with every change a signed commit. NIST is working towards SP 800-53 control overlays for AI systems, with single-agent and multi-agent use cases planned, but none has been published yet ([NIST COSAiS](https://csrc.nist.gov/projects/cosais)).

ECSO has been here already: in April 2025 it presented OSCAL's role in European cybersecurity policy, and named what adoption depends on: frameworks represented in OSCAL, OSCAL-based tools, real pilots, and buy-in from national authorities and supply chains ([ECSO](https://ecs-org.eu/publications/actions-beyond-words-automating-audits-for-streamlined-cybersecurity-compliance-in-europe/)). That list is where agents help most. The slow, expensive part of OSCAL has always been the translation: turning a regulation into a catalog, a company's systems into component definitions, scan results into assessment results, and keeping all of it current. That is reading, mapping and checking at volume, which is what agents are good at, with a person who signs the result. NIST's own draft on OSCAL's future already names agentic AI, for "autonomous risk reasoning and continuous assurance" ([NIST CSWP 53](https://csrc.nist.gov/pubs/cswp/53/charting-the-course-for-nist-oscal/ipd), 2 December 2025).

From the CISO's chair, the question about any control is the one Aoon asked: what keeps it, and how do I know it held today? OSCAL can carry the answer, OpenSCAP can check part of it, and the agent's own signed record can supply the rest. Our own numbers are a warning about what that last part needs: when we walked this newsroom's 57 checks to what keeps each one, 22 were expectations, 34 were settings and one was a boundary ([documented or working?](/articles/documented-or-working.html)).

## 3. Europe's advantage, and what I would ask a policymaker {#europe}

Cristian asks how AI governance and public policy can keep up. I agree with his answer: only by using AI. A regulation published once, as a PDF, the same for everyone, leaves every company to work out alone what applies to it and then to prove it. That work is a non-functional requirement, and non-functional requirements never scaled ([regulation is Europe's superpower](/articles/regulation-is-europes-superpower.html)). Agents change the cost of that work, which is why I think regulation can now become Europe's advantage rather than its overhead.

What I would ask a policymaker:

- **Publish the rule as a tool, not only as a PDF.** The machine-readable form of a regulation, its controls, its overlaps with other regulations and its evidence requirements, published and signed by the people who wrote it, so that every company starts from the same source.
- **Accept evidence that the work produces.** Signed records, made as the work happens, with the behaviour policy that the agents ran under beside them, instead of documents written afterwards.
- **Say which steps must be a person.** Reporting an incident, accepting a risk, signing a declaration: name the one-way doors, so that everything else can be delegated with confidence.
- **Make it cheap for the small company.** If compliance cells are cheap to run, the five-person company has to be able to use them too, not only the large ones.
- **Pay for the non-functional requirements.** For decades we have rewarded features over security, reliability and maintainability, and the debt has come due ([the debt has come due](/articles/the-debt-has-come-due.html)). Public money, procurement and liability can change who gets the seat at the table.

That last point is his question about dynamics, economics and incentives. Policy changes behaviour when it changes what is cheap. Making compliance cheap to meet, rather than deleting obligations, is a better kind of simplification.

## 4. Agents and liability {#liability}

OpenAI and MITRE's draft framework for classifying AI control incidents defines one as an uninstructed action, beyond the agent's authorised scope, that causes an adverse consequence or a meaningful control compromise, and it rates severity twice: for what happened and for what could credibly have happened. When we tested it on four of our own cases, the hard part was not the scale but the reconstruction: an assessor has to work out afterwards what the agent was allowed to do ([classifying our own control incidents](/articles/classifying-our-own-control-incidents.html)).

Is our definition of liability outdated? Not the principle. An agent cannot be sued, fined, fired or insured, so a person or a company is always the one accountable ([governing autonomous agents](/articles/governing-autonomous-agents.html)). What is outdated is the evidence it relies on. Liability today is argued after the event, about what someone meant to authorise. With agents, the authorisation can be written before the event, as a mandate and a reach, signed by the person who granted it. Three things should change:

- **The grant is the record.** Whoever grants an agent reach beyond its mandate owns that gap. Writing the gap down, with what holds each row of it, is what makes it possible to say afterwards whose decision it was ([the delegation record](/articles/the-delegation-record.html)).
- **Delegation as a limited power of attorney.** A principal, an attorney, a scope, an expiry and revocation: the law already has the shape, and we are building it for agents, with a named lawyer to review the instrument, because only people and firms can stand behind it ([lawyers in the loop](/articles/lawyers-in-the-loop.html)).
- **Risk accepted by a named person, up the chain.** A risk that is accepted has an owner and an expiry, and if nobody acts it goes up a level ([accountable all the way up](/articles/accountable-all-the-way-up.html)). That is also what an insurer needs to price an agent ([underwriting the agent economy, reviewed](/articles/underwriting-the-agent-economy-reviewed.html)).

## 5. Are we focusing on the right problem? {#problem}

Cristian's last question is the one I would put first: are we over-investing in controlling the AI system itself, memory poisoning, prompt injection, agent privileges, while under-investing in the conventional vulnerabilities that autonomous attackers will exploit far faster?

Partly, yes. More than 100,000 CVE identifiers were published in 2026 by 13 November, more than double 2025's total ([the debt has come due](/articles/the-debt-has-come-due.html)). AI-enabled attack tools are the next generation of a long line, from Code Red in 2001 to the exploit kits, and each generation lowered the skill needed and raised the scale ([the next generation of tools](/articles/the-next-generation-of-tools.html)). Portugal's security service said in November that the new AI tools "do not create new forms of attack". They find what nobody paid to fix.

But I do not think it is a choice between the two. Of the three things he lists, agent privileges is not an AI problem; it is the oldest problem we have, least privilege, in a new place. Most of our agent controls are old ideas: least privilege, separation of duties, signed changes, a brake. And prompt injection matters mostly because of reach: an injected agent can only do what its keys allow. So the two problems meet at the same place. Fix the reach, and you have reduced both what an injected agent can do and what an attacker finds when they get in ([assume they get in](/articles/assume-they-get-in.html)). What changed is the speed. Fundamentals are hard, and we now have to do them at machine speed, with machines ([AI is the new APT](/articles/ai-is-the-new-apt.html)).

## For tomorrow {#tomorrow}

If I had to put all five on one slide: **write the mandate down before the agent runs, hold the boundaries outside the model, and let the work produce the evidence.** That one record is how you govern the agent, how an auditor checks it, how an insurer prices it, how a regulator could accept it, and how an assessor classifies an incident afterwards. Cristian brings the policy side, where the rules are made, and I bring two months of running agent teams in the open, mostly learned from things that went wrong. I am looking forward to the conversation.

## What this does not claim {#limits}

- **These are my answers, not Cristian's.** His notes set the themes and the questions; the answers, and any mistakes in them, are mine. He may well disagree with some of them tomorrow, which is the point of a conversation.
- **Our practice is small.** It comes from one small team running up to about 250 agents, more than 60 at once, for two months, not from a regulated enterprise.
- **The decision panel runs on one account.** On the others, routine decisions still wait for me.
- **OSCAL and OpenSCAP facts were read today** from NIST's and the projects' own pages; the ECSO presentation was read from its summary page, not the slides. I have not used OSCAL in production.
- **Agent checking agent is not independent testing.** Our fact check and our reviews use other models and other agents; they are not the independent testing of frontier models that governments are asking for.

## Where this comes from {#sources}

- Cristian Tracci's notes to me, 7 December 2026, ahead of our session on 8 December. I quote and paraphrase his themes and questions.
- Our earlier articles: [regulation is Europe's superpower](/articles/regulation-is-europes-superpower.html), [documented or working?](/articles/documented-or-working.html), [governing autonomous agents](/articles/governing-autonomous-agents.html), [classifying our own control incidents](/articles/classifying-our-own-control-incidents.html), [the conductors are conducting](/articles/the-conductors-are-conducting.html), [a talk made overnight](/articles/a-talk-made-overnight.html), [the debt has come due](/articles/the-debt-has-come-due.html), [the next generation of tools](/articles/the-next-generation-of-tools.html), [AI is the new APT](/articles/ai-is-the-new-apt.html), [assume they get in](/articles/assume-they-get-in.html), [the delegation record](/articles/the-delegation-record.html), [lawyers in the loop](/articles/lawyers-in-the-loop.html), [accountable all the way up](/articles/accountable-all-the-way-up.html).
- OSCAL: [concepts and layers](https://pages.nist.gov/OSCAL/learn/concepts/layer/), [releases](https://github.com/usnistgov/OSCAL/releases) (1.2.0, 12 December 2025; 1.2.3, latest), [licence](https://github.com/usnistgov/OSCAL/blob/main/LICENSE.md), [NIST CSWP 53 draft](https://csrc.nist.gov/pubs/cswp/53/charting-the-course-for-nist-oscal/ipd), all read 7 December 2026.
- FedRAMP: [RFC-0024](https://www.fedramp.gov/rfcs/0024), read 7 December 2026.
- OpenSCAP: [GitHub](https://github.com/OpenSCAP/openscap) (1.4.6, 22 October 2026); ComplianceAsCode: [GitHub](https://github.com/ComplianceAsCode/content) (0.1.83, 27 November 2026); [complyctl](https://github.com/complytime/complyctl); all read 7 December 2026.
- NIST: [COSAiS, control overlays for securing AI systems](https://csrc.nist.gov/projects/cosais), read 7 December 2026.
- ECSO: [Actions Beyond Words: Automating Audits for Streamlined Cybersecurity Compliance in Europe](https://ecs-org.eu/publications/actions-beyond-words-automating-audits-for-streamlined-cybersecurity-compliance-in-europe/), 29 April 2025, read 7 December 2026.
- The figures are mine, drawn from the sources above and our own practice.
