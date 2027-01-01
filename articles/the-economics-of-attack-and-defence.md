# The economics of attack and defence: AI cut the cost of attacking, the bill lands on the legacy code nobody paid to fix, and the same AI can read that code and fix it, sgit.ai

> A friend ended his feedback on our provenance article with a request: an article on the economics of attack and defence, and on AI in a legacy codebase, "as we see the Artex meltdown". I looked for a meltdown. I did not find an event by that name, but I found a month that fits the description. Since Portugal's SIS warned about ARTEX on 30 November, the FBI has counted over 1,600 exposed ARTEX consoles, CISA has responded to "numerous incidents", and a flaw in classic ASP.NET patched on 8 December was mass-exploited within hours, with Microsoft observing ARTEX in many of the attacks; Huntress counted 3,374 servers at about 3,051 organisations by that Friday. The UK's NCSC says what is being exploited is not new: it is "unmitigated weaknesses that are often the result of years of technical debt". This is the economics. AI has cut the attacker's cost per attempt, so every weakness left in old code is now worth exploiting. The bill for decades of deferred maintenance is being collected. But the same models can read, map and fix that code: Anthropic's partners found more than ten thousand high or critical vulnerabilities, Google reports 80 percent of migration edits written by AI, and Amazon says it saved 4,500 years of upgrade work. The limit is no longer finding the problems. It is whether anyone pays to fix them.

*Source: <https://newsroom.sgit.ai/articles/the-economics-of-attack-and-defence.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The economics of attack and defence: AI cut the cost of attacking, the bill lands on the legacy code nobody paid to fix, and the same AI can read that code and fix it

# The economics of attack and defence: AI cut the cost of attacking, the bill lands on the legacy code nobody paid to fix, and the same AI can read that code and fix it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-19 · [article v1.0.0](versions/the-economics-of-attack-and-defence.md) · [newsroom v0.14.366](https://newsroom.sgit.ai/admin/versions.html) · securityeconomicsaiartexlegacy-codetechnical-debtvulnerabilitiespatchingmodernisationarticle

***Abstract:** A friend ended his feedback on our provenance article with a request: an article on the economics of attack and defence, and on AI in a legacy codebase, "as we see the Artex meltdown". I looked for a meltdown. I did not find an event by that name, but I found a month that fits the description. Since Portugal's SIS warned about ARTEX on 30 November, the FBI has counted over 1,600 exposed ARTEX consoles, CISA has responded to "numerous incidents", and a flaw in classic ASP.NET patched on 8 December was mass-exploited within hours, with Microsoft observing ARTEX in many of the attacks; Huntress counted 3,374 servers at about 3,051 organisations by that Friday. The UK's NCSC says what is being exploited is not new: it is "unmitigated weaknesses that are often the result of years of technical debt". This is the economics. AI has cut the attacker's cost per attempt, so every weakness left in old code is now worth exploiting. The bill for decades of deferred maintenance is being collected. But the same models can read, map and fix that code: Anthropic's partners found more than ten thousand high or critical vulnerabilities, Google reports 80 percent of migration edits written by AI, and Amazon says it saved 4,500 years of upgrade work. The limit is no longer finding the problems. It is whether anyone pays to fix them.*

## In short

- **A friend asked for this article,** "as we see the Artex meltdown". I found no event by that name; I found a month that fits.
- **ARTEX did not invent new attacks.** The SIS, CISA and Microsoft all say so. It changed the price of running them.
- **Cheap attacks make old weaknesses worth exploiting.** The UK's NCSC: the cause is "years of technical debt".
- **One December flaw shows the pattern.** Patched on a Tuesday, mass-exploited within hours, 3,374 servers by Friday.
- **Legacy code is where the bill lands.** US federal IT spends about 80 percent on operations and maintenance; the technical debt estimate is $1.52 trillion.
- **The same AI can read that code.** It finds vulnerabilities by the thousand, and it rewrites and upgrades old code at scale.
- **The constraint has moved** from finding problems to fixing them. That is a budget decision, not a technical one.
An old fortress patched for decades, and small drones testing every crack at once. Made with Nano Banana 3.

## The request

The same friend whose feedback became [agents are not people](agents-are-not-people.md) ended with a second request: an article on the economics of attack and defence in cyber, and on the use of AI in a legacy base, "as we see the Artex meltdown".

I wrote about ARTEX at the start of the month, in [the next generation of tools](the-next-generation-of-tools.md): Portugal's security intelligence service, the SIS, had warned about an open source AI tool that runs intrusions on its own, and my answer to "are we under attack?" was that we have been for years, and this is the next generation of tools. That article was the history. This one is the economics.

On "meltdown": I searched, and I did not find an event, report or outlet that uses that name for anything ARTEX did. What I found is three weeks in which ARTEX use was reported against governments, financial institutions and a cloud backup provider, and one mass-exploitation wave against old Microsoft servers. If my friend meant something else, I will add it.

## What happened since the alert

- **The SIS alert, 30 November.** It assessed a significant increase in the threat as very likely in the next six months, and said threat actors had already used these tools against Portuguese victims. Its key line: these tools "não criam novas formas de ataque", they do not create new forms of attack; they "alteram a distribuição da capacidade ofensiva", they change who has offensive capability ([RTP](https://www.rtp.pt/noticias/pais/sis-alerta-para-ciberataques-atraves-de-ferramenta-de-ia-artex-em-portugal_n1782617), [ECO](https://eco.sapo.pt/2026/11/30/secretas-alertam-para-vaga-de-ciberataques-com-recurso-a-nova-ferramenta-de-ia/)).
- **The FBI, 13 November.** Researchers had found over 1,600 publicly exposed ARTEX consoles. The original repository came down in October, and the tool lives on in forks, localised versions, archived copies and a commercial edition ([FBI FLASH](https://www.ic3.gov/csa/2026/261113.pdf)).
- **Microsoft, 25 November.** ARTEX "does not introduce new attack techniques" ([Microsoft Security](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/)).
- **CISA, 30 November.** It "has observed and responded to numerous incidents" involving these tools across federal agencies, state and local governments and critical infrastructure. They "do not change the tactics, techniques, and procedures"; they let attackers "operate at a greater speed and scale" ([CISA](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/434989d)).
- **The UK's NCSC, 24 November.** What is being exploited is "not novel memory corruption vulnerabilities (or even known but unpatched vulnerabilities), but unmitigated weaknesses that are often the result of years of technical debt". What has changed "is how quickly and persistently threat actors can conduct attacks" ([NCSC](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks)).

Several large incidents in the same weeks, at a UK government department, the European Commission and US federal agencies, have been linked to ARTEX in press reports. None of those links has been confirmed by the organisations involved, so I leave them out.

## A flaw in old code, exploited within hours

One wave shows the economics in a single week. On Tuesday 8 December Microsoft patched a critical flaw in classic ASP.NET on .NET Framework and IIS: old server technology that still runs Exchange, SharePoint and other on-premises products. Not the modern ASP.NET Core.

- **Within hours** of the disclosure, mass targeting began ([BleepingComputer](https://www.bleepingcomputer.com/news/security/critical-nemesiis-microsoft-flaw-now-widely-exploited-in-attacks/)).
- **By late Friday**, Huntress counted 3,374 servers at about 3,051 organisations, with a peak of about 145 servers an hour.
- **Microsoft** said it had "directly observed the use of ARTEX" in many of the attacks ([The Hacker News](https://thehackernews.com/2026/12/nemesiis-hackers-use-artex-ai-to-hunt.html)).
- **Windows Server 2012 and 2012 R2**, out of support, have no listed update: the fix for those is to retire them.
- **By the following week**, researchers reported a self-spreading worm built on the same flaw.

The pattern is the one from [Code Red and Slammer](the-next-generation-of-tools.md), on a shorter clock. CERT-EU now recommends "patching within a day or less" ([CERT-EU](https://cert.europa.eu/blog/close-the-doors-before-the-break)).

One flaw in classic ASP.NET: patched Tuesday, attacked within hours, 3,374 servers by Friday.

## The attacker's costs fell

Every part of an attack used to cost skilled time: finding the target, finding the weakness, writing the exploit, running the intrusion. AI has cut the price of each step.

- **Running intrusions.** The SIS: "Um único operador conduz dezenas de intrusões em simultâneo": one operator runs dozens of intrusions at once, and privileged access can be had in under three hours by actors with limited skills.
- **Doing the work.** In November 2025 Anthropic, which makes Claude, reported a state-sponsored campaign that used its model to "perform 80-90% of the campaign", with people needed at perhaps four to six decision points ([Anthropic](https://www.anthropic.com/news/disrupting-AI-espionage)).
- **Finding bugs.** In DARPA's AI Cyber Challenge, systems analysed 54 million lines of code at an "average cost per competition task of about $152" ([DARPA](https://www.darpa.mil/news/2025/aixcc-results)). CERT-EU notes that "each new generation of models has reduced the cost of equivalent analysis by roughly an order of magnitude" ([CERT-EU](https://cert.europa.eu/blog/ai-vulnerability-discovery-defenders-must-adapt)).
- **Time to exploit.** Mandiant measured an average of 63 days from disclosure to exploitation in 2018 to 2019, 32 days in 2021 to 2022 and five days in 2023, or 47 if outliers are included ([Google Cloud](https://cloud.google.com/blog/topics/threat-intelligence/time-to-exploit-trends-2023?hl=en)). Its 2026 report estimates the mean at minus seven days: exploitation, on average, before the patch ([M-Trends 2026](https://security.googlecloudcommunity.com/google-threat-intelligence-3/announcing-m-trends-2026-data-insights-and-strategies-from-the-frontlines-7123)).

Compare that with the top of the market. In 2024 Crowdfense offered between $5 million and $7 million for an iPhone zero-click chain ([Security Affairs](https://securityaffairs.com/161584/hacking/crowdfense-30m-exploit-acquisition-program.html)). Those prices buy the hard attacks. The cheap ones, run at scale against old weaknesses, are what ARTEX changes. When an attempt costs little, a target is worth trying even if the chance of success is small, and every server, every forgotten account and every old library becomes worth a look.

Average days from disclosure to exploitation, as measured by Mandiant; the last figure is an estimate.

## Legacy code is where the bill lands

On the other side of the ledger sits code nobody has paid to maintain.

- **Technical debt.** CISQ put the cost of poor software quality in the US at $2.41 trillion in 2022, with accumulated technical debt of "approximately $1.52 trillion" ([CISQ](https://www.it-cisq.org/press-releases/12-06-22)).
- **Government systems.** The US federal government spends over $100 billion a year on IT, "about 80 percent on operations and maintenance". Of the 11 critical legacy systems the GAO reviewed, aged 23 to 60 years and costing about $754 million a year to run, eight use outdated languages and seven operate with known cybersecurity vulnerabilities ([GAO-25-107795](https://files.gao.gov/reports/GAO-25-107795/index.html)).
- **End of life.** VulnCheck found that "42.5 percent of vulnerabilities exploited in 2025 affected devices that are end of life or likely end of life", among network edge devices ([VulnCheck](https://www.vulncheck.com/blog/network-edge-device-report-2026)).
- **Security debt.** Veracode reports that 82 percent of organisations carry flaws unfixed for more than a year, up from 74 percent ([Veracode](https://www.veracode.com/wp-content/uploads/2026-State-of-Software-Security-Report.pdf)).

CERT-EU states the economics in one line: latent vulnerabilities went unfound because finding them was too expensive, and "the cost of unfound vulnerabilities was largely externalised onto users". The flaw was always there. What kept many organisations safe was that nobody could afford to look. AI made looking cheap. The debt that was being carried quietly is now being called in, and this is [who will fix your mess](who-will-fix-your-mess.md), at scale.

One coin against a stack of old files, disks and servers: the scale tips toward the stack. Made with Nano Banana 3.

## The same AI can read the old code

This is the part that gets less attention. The models that make attacking cheap make defending cheaper too, and legacy code is where defence has the room to gain, because that is where nobody could afford to look either.

- **Finding.** Through Anthropic's Project Glasswing, about 50 partners used a Claude model in preview to find "more than ten thousand" high or critical vulnerabilities; of 1,752 assessed, 90.6 percent were true positives. Anthropic's conclusion: progress "used to be limited by how quickly we could find new vulnerabilities. Now it's limited by how quickly we can verify, disclose, and patch" ([Anthropic](https://www.anthropic.com/research/glasswing-initial-update)).
- **Fixing.** DARPA's finalists did not only find bugs; they generated patches, at the same cost per task.
- **Upgrading.** Amazon says it "migrated tens of thousands of production applications" to Java 17 with its coding assistant, saving "over 4,500 years of development work" ([AWS](https://aws.amazon.com/blogs/devops/amazon-q-developer-just-reached-a-260-million-dollar-milestone/)). These are Amazon's own figures.
- **Migrating.** In Google's code migrations, "80% of the code modifications in the landed CLs were fully AI-authored", and total migration time was "reduced by an estimated 50%" ([arXiv 2501.06972](https://arxiv.org/abs/2501.06972)).
- **Mapping.** Before any of this, an agent can read an old codebase and write down what it does: the inventory, the dependencies, the entry points, the tests that are missing. That is the work nobody was paid to do, and it is now cheap.
Both sides got cheaper; the gap that remains is the time and budget to fix what is found.People and small robots reading an old tangled machine and drawing a clean map of it. Made with Nano Banana 3.

## Who pays

Put the two sides together and the economics are clear enough to act on:

- **The attacker's cost per attempt** has fallen, so every weakness is now worth trying.
- **The defender's cost to find and fix** has fallen too, by a similar amount.
- **What has not fallen** is the cost of deciding to fix: owning the old system, testing the change, scheduling the downtime, paying for the work. That is a management and commercial decision.

That is why my answer is the same as at the start of the month. The problem is not the new tools. It is the lack of investment in engineering and non-functional requirements, and commercial models that never paid for them ([patch for breakfast](patch-for-breakfast.md), [maintaining the core platforms](maintaining-the-core-platforms.md)). What is new is that the same budget now buys far more defence than it did a year ago.

## What I would do now

- **1. Inventory with AI.** Point agents at every legacy codebase and system and have them write the map: what runs, what it depends on, what is exposed, what is out of support.
- **2. Retire what cannot be patched.** Windows Server 2012 had no update for this flaw. Out-of-support systems are the first to go, or the first to be isolated.
- **3. Patch in a day.** CERT-EU's target. That needs tests, so have the agents write the missing tests first.
- **4. Fix by exposure, not by age.** Start with what faces the internet: edge devices, web servers, identity systems.
- **5. Protect identities.** The SIS names it: reducing exposure, updating systems and protecting identities "continua a ser a defesa mais eficaz", remains the effective defence. Agents themselves are identities, [and not people](agents-are-not-people.md).
- **6. Run the attacker's tools first.** If ARTEX-class tools are cheap for them, they are cheap for you. Test your own systems before someone else does, [and assume they get in](assume-they-get-in.md).

## What this does not claim

- **"Meltdown" is my friend's word,** and I did not find it used for any ARTEX event. The incidents above are the reported ones.
- **Attribution is unconfirmed** for many reported ARTEX incidents; I left out those that rest on press sources alone.
- **The cost figures** are from different years and methods: DARPA's per-task cost, Amazon's and Google's own estimates, CISQ's model.
- **Mandiant's 2025 figure is an estimate,** and its 2023 average depends on how outliers are treated.
- **Vendor counts** of compromised servers cover each vendor's own customers.
- **AI-written fixes need review.** Faster patches that break production are not a defence.

## Sources

- SIS alert, 30 November 2026, as reported by RTP and ECO: [rtp.pt](https://www.rtp.pt/noticias/pais/sis-alerta-para-ciberataques-atraves-de-ferramenta-de-ia-artex-em-portugal_n1782617), [eco.sapo.pt](https://eco.sapo.pt/2026/11/30/secretas-alertam-para-vaga-de-ciberataques-com-recurso-a-nova-ferramenta-de-ia/)
- FBI FLASH on ARTEX, 13 November 2026: [ic3.gov](https://www.ic3.gov/csa/2026/261113.pdf)
- Microsoft Security on ARTEX, 25 November 2026: [microsoft.com](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/)
- CISA bulletin on AI offensive frameworks, November 2026: [govdelivery.com](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/434989d)
- NCSC, Familiar weaknesses exploited faster, 24 November 2026: [ncsc.gov.uk](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks)
- CERT-EU, Close the doors before the break, and AI vulnerability discovery: [cert.europa.eu](https://cert.europa.eu/blog/close-the-doors-before-the-break), [cert.europa.eu](https://cert.europa.eu/blog/ai-vulnerability-discovery-defenders-must-adapt)
- The December ASP.NET wave: [bleepingcomputer.com](https://www.bleepingcomputer.com/news/security/critical-nemesiis-microsoft-flaw-now-widely-exploited-in-attacks/), [thehackernews.com](https://thehackernews.com/2026/12/nemesiis-hackers-use-artex-ai-to-hunt.html)
- Mandiant, time-to-exploit trends 2023: [cloud.google.com](https://cloud.google.com/blog/topics/threat-intelligence/time-to-exploit-trends-2023?hl=en); M-Trends 2026: [googlecloudcommunity.com](https://security.googlecloudcommunity.com/google-threat-intelligence-3/announcing-m-trends-2026-data-insights-and-strategies-from-the-frontlines-7123)
- Anthropic, Disrupting AI-orchestrated espionage, November 2025: [anthropic.com](https://www.anthropic.com/news/disrupting-AI-espionage); Project Glasswing update: [anthropic.com](https://www.anthropic.com/research/glasswing-initial-update)
- DARPA AIxCC results, August 2025: [darpa.mil](https://www.darpa.mil/news/2025/aixcc-results)
- Crowdfense prices, April 2024: [securityaffairs.com](https://securityaffairs.com/161584/hacking/crowdfense-30m-exploit-acquisition-program.html)
- CISQ, Cost of Poor Software Quality 2022: [it-cisq.org](https://www.it-cisq.org/press-releases/12-06-22)
- GAO-25-107795, July 2025: [gao.gov](https://files.gao.gov/reports/GAO-25-107795/index.html)
- VulnCheck network edge device report 2026: [vulncheck.com](https://www.vulncheck.com/blog/network-edge-device-report-2026)
- Veracode State of Software Security 2026: [veracode.com](https://www.veracode.com/wp-content/uploads/2026-State-of-Software-Security-Report.pdf)
- AWS on its coding assistant, August 2024: [aws.amazon.com](https://aws.amazon.com/blogs/devops/amazon-q-developer-just-reached-a-260-million-dollar-milestone/)
- Google, How is Google using AI for internal code migrations?, January 2025: [arxiv.org](https://arxiv.org/abs/2501.06972)
- Earlier articles: [the next generation of tools](the-next-generation-of-tools.md), [who will fix your mess](who-will-fix-your-mess.md), [agents are not people](agents-are-not-people.md)

## Threads

Agents & policyNews & evidenceStartups & strategy[This article as a graph →](graphs.md#the-economics-of-attack-and-defence)

### Builds on

- [Agents are not people: an agent is unobservable software, so its identity belongs with devices and software licences, tied to the person or organisation accountable for it, with the controls at the point where it meets your systems](agents-are-not-people.md) Agents are black boxes whose guardrails can be stripped, so their identity belongs with devices and software, each tied to someone accountable.
- [The next generation of tools: from Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale, and most damage came from systems nobody paid to fix](the-next-generation-of-tools.md) From Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale; most damage came from systems nobody paid to fix.
- [Who will fix your mess? An answer to HBR's "deployment gap" from what this site has already published: explorers, villagers and town planners, a record of what the agents built, and open source so the answer never depends on one partner](who-will-fix-your-mess.md) HBR's deployment gap, answered from this site's articles: explorers, villagers and town planners, a record the agents keep, and open source.
- [Patch for breakfast: nobody refuses to patch because they want to, a patch is surgery without tests and a pipeline, and why the PHP crisis is the moment to invest in being able to change](patch-for-breakfast.md) Nobody refuses to patch by choice: without tests and a pipeline a patch is surgery. The PHP crisis is the moment to invest, not patch once.
- [Maintaining the core platforms as a cost item in every project: a line sized to the project, delivering something every month, and what four weeks of php2shell data say happens without it](maintaining-the-core-platforms.md) Every project should budget for maintaining the platforms it runs on, sized to it and visible monthly; a month of php2shell data shows the gap.
- [Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little](assume-they-get-in.md) If an AI agent's credentials were exposed, what could they unlock? How we design our agents so the answer is very little.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 705 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=705)

**Posting this article on LinkedIn?** The cover is [the-economics-of-attack-and-defence.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-economics-of-attack-and-defence.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (133 of 150 characters): The economics of attack and defence: AI cut the cost of attacking, the bill lands on legacy code, and the same AI can read and fix it

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-economics-of-attack-and-defence.html)*
