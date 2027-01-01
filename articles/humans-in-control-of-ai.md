# Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents, sgit.ai

> The Prime Minister, Andy Burnham, has called for global safeguards on AI, with a line I agree with: "Humans must always remain in control of AI." He wants Britain to embrace AI, and he is clear that "technological progress cannot mean surrendering human control." His post names four things: understanding when AI is going wrong and stepping in; developers being transparent about the risks; independent experts testing the most powerful models; and technology developed for the benefit of the public. Our message is closely aligned with his, and positive. I run a small team of people and AI agents building open source tools and websites, up to about 250 named agents at our busiest, and we have kept people in control of them in practice. Two things sit at the heart of how: open source, so that anyone can read, test and reuse every piece of it, and sovereignty, so that people and organisations own and can move their own data, sites and keys. This is a walking tour of that work for readers who are new here, including what it does not do. Control: a person says yes to every release, one file is the brake for every agent, and every agent works inside a written behaviour policy. Transparency: a key per agent, signed commits that the checks enforce, every instruction recorded, films published with their sources. Checking our own work: other models, synthetic readers and a story editor, which is not the independent testing of frontier models he means. Benefit: films drawn by code, teams for people rather than replacements, and open source. And none of this needs an offer to share: all our code is open source, so the AI Security Institute and anyone writing standards can already read it and use it.

*Source: <https://newsroom.sgit.ai/articles/humans-in-control-of-ai.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents

# Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-01 · [article v1.2.0, 3 versions](versions/humans-in-control-of-ai.md) · [newsroom v0.14.230](https://newsroom.sgit.ai/admin/versions.html) · ai-policyhuman-controlsafeguardsukagentsbehaviour-policiestransparencyverificationopen-sourcearticle

***Abstract:** The Prime Minister, Andy Burnham, has called for global safeguards on AI, with a line I agree with: "Humans must always remain in control of AI." He wants Britain to embrace AI, and he is clear that "technological progress cannot mean surrendering human control." His post names four things: understanding when AI is going wrong and stepping in; developers being transparent about the risks; independent experts testing the most powerful models; and technology developed for the benefit of the public. Our message is closely aligned with his, and positive. I run a small team of people and AI agents building open source tools and websites, up to about 250 named agents at our busiest, and we have kept people in control of them in practice. Two things sit at the heart of how: open source, so that anyone can read, test and reuse every piece of it, and sovereignty, so that people and organisations own and can move their own data, sites and keys. This is a walking tour of that work for readers who are new here, including what it does not do. Control: a person says yes to every release, one file is the brake for every agent, and every agent works inside a written behaviour policy. Transparency: a key per agent, signed commits that the checks enforce, every instruction recorded, films published with their sources. Checking our own work: other models, synthetic readers and a story editor, which is not the independent testing of frontier models he means. Benefit: films drawn by code, teams for people rather than replacements, and open source. And none of this needs an offer to share: all our code is open source, so the AI Security Institute and anyone writing standards can already read it and use it.*

The Prime Minister's four principles, and how one small team practises each one, in the open.

*Also published as a LinkedIn newsletter: [Humans in control of AI](https://www.linkedin.com/pulse/humans-control-ai-reply-pms-call-global-safeguards-open-dinis-cruz-94oje/).*

## In short

- **We agree.** "Humans must always remain in control of AI," and progress "cannot mean surrendering human control."
- **One small team has done it.** Up to about 250 agents at our busiest, across many people and accounts, with people in control.
- **Open source and sovereignty are at the heart of it.** Anyone can read and reuse every piece; people own and can move their data, sites and keys.
- **Control:** one person says yes, one file stops every agent, and every agent has a policy that denies by default.
- **Transparency:** a key per agent, every commit signed, every instruction recorded, films published with their sources.
- **Checking our own work:** other models, synthetic readers and a story editor; not the same as independent model testing.
- **For the public good:** AI writes the code once and a tablet draws the film; built to give people teams, not replace them.
- **On attacks in general:** AI-enabled attack tools are the next generation of a long line, and engineering is the defence.
- **Already shared:** all our code is open source, so the AI Security Institute and anyone writing standards can use it today.

## What the Prime Minister said

The Prime Minister's post on LinkedIn, 30 November 2026: "Humans must always remain in control of AI."

In a post on LinkedIn, the Prime Minister set out where he stands. "AI has enormous potential to change our country for the better," he wrote, and "alongside the opportunities, we have to confront the risks honestly." His concern is a tipping point "where increasingly powerful AI systems are able to improve themselves with little or no human direction", and his answer is direct: "Humans must always remain in control of AI."

He spelt out what that means: "being able to understand when AI is going wrong and step in", "developers being transparent about the risks they are seeing", "independent experts being able to test the most powerful models", and "ensuring this technology is developed for the benefit of the public, while keeping its most dangerous capabilities out of the hands of bad actors". He will put AI at the top of the agenda when Britain takes on the G20 presidency next year, with the summit in Manchester in November 2027 and the aim of a "Manchester Compact" on AI safety ([gov.uk](https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai)), has asked the AI Security Institute "to work with industry to develop new international standards", and is setting up a Cabinet Committee on AI that he will chair. And he ends on a line I would underline: "This is not an argument for turning our backs on AI. In fact, the opposite is true."

## Where we agree

I agree with it, and I think our message is closely aligned with his, and positive. I want Britain, and Europe, to embrace AI, and I want people to stay in control of it. Those are not in tension.

For readers who are new here: I run a small team of people and AI agents that builds open source tools and websites, and this newsroom is one of them. An agent here is an AI session with a role, a set of tools and a written policy; at our busiest, around Web Summit, we had about 250 named agents across six people's accounts. The whole design rests on keeping people in control. Here is how it works, principle by principle, with the articles and films that show it, and with what is enforced by code and what relies on the agents following their rules.

## Open source and sovereignty, at the heart

Two choices run under everything that follows, and I think they matter as much for the Prime Minister's goals as any single control.

**Open source.** All our code is open source. That is the strongest form of transparency there is: not a developer describing its risks, but the code itself, open for anyone to read, test, fork and reuse. Independent experts do not have to ask us for access; they already have it. It also means nobody has to build the same thing twice, and that what we have learnt about keeping agents under control is already available to the AI Security Institute, to other governments and to anyone writing standards ([open source what you build](open-source-so-you-keep-it.md), [the fork next door](the-fork-next-door.md)).

**Sovereignty.** Human control is not only about stopping an agent. It is about who owns the data, the keys and the systems the agents work on. Our sites are sovereign websites: owned by the person or organisation they belong to, and movable, with no lock-in ([what is a sovereign website](what-is-a-sovereign-website.md)). Sovereignty is not where the data is hosted; it is being able to move the site, the data and the keys ([sovereignty you can move](sovereignty-you-can-move.md)). The model is a choice the owner makes too, including European and local ones ([a European brain for a sovereign website](a-european-brain.md)). For a country, that is the difference between using AI and depending on whoever runs it.

Open source and sovereignty at the heart: anyone can read every piece, and owners keep their data, sites and keys.

## Human control, at every level

- **One person says yes.** Nothing is released without a person's word, recorded word for word. Agents that start other agents do so only on that word, never on another agent's say-so ([one person, many accounts](one-person-many-accounts.md)).
- **One brake.** A single file, `HOLD.md`, stops every agent on every account at its next step. We tested stopping a hundred agents across six people's accounts at Web Summit ([stopping a hundred agents](stopping-a-hundred-agents.md)), and I keep my hand on that brake every day ([start, stop, slow down](start-stop-slow-down.md)).
- **A policy for every agent.** Each agent works inside an Agent Behaviour Policy whose last line is "Anything not listed here is not allowed": deny by default, and only the owner can widen it ([a policy beside the prompt](a-policy-beside-the-prompt.md), [commander's intent is a behaviour policy](commanders-intent-is-a-behaviour-policy.md)).
- **Workflows locked in code.** Where a process matters, the agent should find no path around it ([lock the workflow in code](workflows-locked-in-code.md)).

To be honest about what is enforced: the release checks are code, and they refuse an unsigned or unregistered change. The brake and the policies are rules written into every agent's instructions, which the agents follow and the reviews check; they are not yet a hard barrier. When we first tested the brake, pausing took seconds, but stopping everything took from 5 minutes on one account to over two and a half hours on another, and a few things got through ([stopping a hundred agents](stopping-a-hundred-agents.md)). That is exactly why the Prime Minister's "being able to understand when AI is going wrong and step in" is the hard part, and why it needs engineering, not only rules.

Human control at every level: one yes, one brake, a deny-by-default policy per agent, workflows in code.

## Transparency, from the people who build it

- **Every agent has an identity.** Each session makes its own key pair and publishes it with its role ([agents have an identity now](agents-have-an-identity-now.md)).
- **Every change is signed.** This newsroom's writer signs every commit, and the checks refuse one that is not ([one writer, one key](one-writer-one-key.md)).
- **Every instruction is on the record.** My words to the agents are kept word for word, and the articles say where each fact comes from.
- **The films are made in the open.** Every film from our studio is published with its script, its sources, its versions and who signed which ([the studio's productions](https://studio.agents.sovereignweb.site/productions/)).

## Checking our own work

The Prime Minister is talking about independent experts testing the most powerful models, which is work for institutions like the AI Security Institute, and these checks are not that: they are ours, and not independent of us. But the same idea, that the maker should not be the only one who checks, applies to everything an agent produces here:

- **Other models review the work,** on the record ([reviews on the record](reviews-on-the-record.md)).
- **Synthetic users read it first:** invented visitors, each with a role, who tell us where they would stop and what they did not believe ([synthetic users for your website](synthetic-users-for-your-website.md)). This article was read by such a panel before you saw it.
- **A story editor checks every claim against its source,** and critics score a film's frames without rewriting them.
Checking our own work before anyone sees it: other models, synthetic readers, a story editor and a person.

## For the benefit of the public

- **AI writes the code; the film is drawn like a game.** Our films are drawn by code on the device that plays them, so no model runs when you watch ([we use AI to write the film, not to be the film](we-use-ai-to-write-the-film.md)). By our estimate, drawing one of them takes about 5,000 times less energy than generating it with a large video model ([we use LLMs to write software, not to be software](llms-write-software-not-be-software.md)). That is also why I think data centres are the wrong conversation ([data centres are the wrong conversation](data-centres-are-the-wrong-conversation.md)).
- **Built for people, not to replace them.** Each person gets a team of agents, and the more people are involved, the better it works ([one person, many accounts](one-person-many-accounts.md)).
- **Open source.** What we build is shared, so nobody has to pay twice for the same wheel, and anyone can inspect it ([open source what you build](open-source-so-you-keep-it.md)).

## The attack, and the engineering behind it

The statement came on 30 November, the day the Prime Minister told MPs on the Liaison Committee about the attack on the Department for Work and Pensions' systems. In the Commons the same afternoon, the Work and Pensions Secretary, Pat McFadden, said the department had identified suspicious activity on Thursday 26 November, that online services had been taken offline, and that "we believe that this was a deliberate and malicious attack enabled by AI tools. Work is continuing to establish how the attacker gained access and what route they took" ([Hansard](https://hansard.parliament.uk/Commons/2026-11-30/debates/4D6FC562-14F0-41C9-AB72-C30012F1A274)). He added that there was "no evidence that personal information has been compromised" and that the investigation is not complete. Who did it, and how, is not yet known.

Separately, and with no claim about this incident: AI-enabled attack tools are real, and they are the next generation of a long line, from the worms of 2001 to the AI penetration tools Portugal's security service warned about in November ([SIS](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/), [the next generation of tools](the-next-generation-of-tools.md)). In general they find what nobody paid to fix, which is why I argue that the debt in our software has come due ([the debt has come due](the-debt-has-come-due.md)), and why the maths is rarely where systems break ([nobody needs to break the maths](nobody-needs-to-break-the-maths.md)). Keeping dangerous capabilities out of the hands of bad actors matters; so does making our own systems hard to break.

## Our latest films

If you are new here, these are a good place to start. Each is drawn by code in your browser, with a voice made by AI, and published with its sources:

- **How we refresh a session:** how a long agent session hands over to a fresh one, with 86% less to re-read ([the article](a-film-about-refreshing-a-session.md)).
- **We use AI to write the film, not to be the film:** the film that explains how our films are made ([the article](we-use-ai-to-write-the-film.md)).
- **Agile Cells,** **The story of Agile** and **One page, one door, two worlds:** how small teams of people and agents do one job each, and where that idea comes from ([the studio](https://studio.agents.sovereignweb.site/productions/)).

## Already shared

The Prime Minister has asked the AI Security Institute to work with industry on international standards. We do not need to offer to share what we have learnt, because it is already shared: all our code is open source, along with the behaviour policies, the checks and the records of how we use them. I would add one thing to the standards list: standards for how agents are allowed to behave, as well as for how models are tested. A behaviour policy beside every agent, a key per agent, a record of every instruction, and a brake that works. Ours are there for anyone to read, use and improve.

## What this does not claim

- We do not test frontier models; our verification is of what agents produce, not of the models themselves.
- The numbers about our own agents come from the earlier articles linked above, which cite our records.
- Our checks are not independent of us, and our brake and policies rely on agents following written rules; the release checks are code.
- What is known about the attack on the Department for Work and Pensions is limited to what has been said publicly; we make no claim about how it was done.
- The Prime Minister's words are quoted from his LinkedIn post as published; commenters on the posts are not named.

## Where this comes from

- Also published as a LinkedIn newsletter, 1 December 2026: [linkedin.com](https://www.linkedin.com/pulse/humans-control-ai-reply-pms-call-global-safeguards-open-dinis-cruz-94oje/).
- Andy Burnham, Prime Minister, post on LinkedIn, 30 November 2026, quoted from the post as shown, which the LinkedIn News story links; the LinkedIn News story "Burnham pushes for global AI safeguards": [linkedin.com](https://www.linkedin.com/news/story/burnham-pushes-for-global-ai-safeguards-7832148/).
- Prime Minister's Office, "We need to draw a line in the sand: humans must remain in control of AI", 30 November 2026: [gov.uk](https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai) ; the Prime Minister's letter to the Liaison Committee, 30 November 2026: [assets.publishing.service.gov.uk](https://assets.publishing.service.gov.uk/media/6b0dd181dd1c746a6c9dc182/AI_Letter_-_Liaison_Committee.pdf)
- BBC News, 30 November 2026: [bbc.co.uk](https://www.bbc.co.uk/news/articles/cmx28pdqp3r3o)
- Hansard, "Cyber-incident: Department for Work and Pensions", House of Commons, 30 November 2026: [hansard.parliament.uk](https://hansard.parliament.uk/Commons/2026-11-30/debates/4D6FC562-14F0-41C9-AB72-C30012F1A274)
- G20 summit in Manchester, 27 and 28 November 2027: [gov.uk](https://www.gov.uk/government/news/manchester-to-host-world-leaders-at-the-2027-g20-summit) ; the AI Security Institute: [aisi.gov.uk](https://www.aisi.gov.uk/)
- Our own articles and films, linked above; the studio's productions at [studio.agents.sovereignweb.site](https://studio.agents.sovereignweb.site/productions/).
- Written at my request of 1 December 2026; drafted by this site's agent, read by a panel of synthetic readers, and the argument and responsibility are mine.

## Threads

Agents & policyNews & evidence[This article as a graph →](graphs.md#humans-in-control-of-ai)

### Builds on

- [Open source what you build, even while you are employed: nobody copies it, and it is the only way you get to keep using it](open-source-so-you-keep-it.md) Nobody copies your open source ideas; the real advantage is that you keep using your own work from job to job, and a rough public history protects you.
- [The fork next door: why open source protects founders, customers and investors from each other, why forks only take hold when someone stops executing, and why a maturing company should give its explorers a way out](the-fork-next-door.md) Founders, customers and investors are each protected from the others because anyone can fork; forks take hold only after a breakdown.
- [What is a sovereign website: defining the category the way serverless was defined, a website you own and can move, built only on commodity technology because one proprietary part anywhere in the middle is enough to lock you in, seven principles, a sovereignty maturity model from rented to proven, and the proof that the same site runs on every host, in Europe and on your own computer](what-is-a-sovereign-website.md) What a sovereign website is: owned and movable, commodity only, seven principles, a maturity model from rented to proven, and every host.
- [Sovereignty you can move: why where your data is hosted is not sovereignty, why being able to move the site, the data and the schema is, why that makes the website cell a direct competitor to Wix, Squarespace and Fliplet with a proper sovereign offer, European-aligned, multilingual and privacy-first, and the business that other companies can build on it](sovereignty-you-can-move.md) Sovereignty is being able to move your site, data and schema, not where it is hosted; the website cell as a sovereign competitor.
- [A European brain for a sovereign website: why the model is a choice the owner makes, like the host, how Mistral fits at every level, from Ministral 3 running on a Pi Pro to Mistral Small 4 on an EU endpoint for the team inside the site, what its terms say about where data goes, the one licence to watch, what we have already run on Mistral, and how we could work with it](a-european-brain.md) Why a sovereign website's model is the owner's choice, and how Mistral fits: Ministral 3 on the device, Mistral Small 4 on an EU endpoint.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [Start, stop, slow down: how I run a large team of agents and keep my hand on the brake, 8,027 commits in eighteen days, a big stop, a hand brake, 560 wakes a day cut to 76 with one sentence, 39 schedules changed in 30 seconds, three warnings from the seven-day limit handled, and 34 agents moved to a completely separate account in four hours, which is what sovereignty and resilience look like in practice](start-stop-slow-down.md) How a large agent team is started, stopped, slowed and moved to an isolated account: eighteen days, 8,027 commits, one hand brake.
- [A policy beside the prompt: a proposal that every agent takes a behaviour policy as an input, with enforcement and liability attached, and why aviation and payments say the vendors should want it](a-policy-beside-the-prompt.md) A proposal: every agent takes a behaviour policy beside its prompt, which the vendor accepts and answers for, as aviation and payments learned to.
- [Commander's intent is a behaviour policy: Sondera's argument in our words, the business layer above it, and five of our rules compiled to Cedar and tested](commanders-intent-is-a-behaviour-policy.md) Sondera's commander's intent and our behaviour policies are one idea: twelve terms joined, the business layer above, and five rules tested in Cedar.
- [Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow](workflows-locked-in-code.md) A CRM for every cell on the file system, CRMs of CRMs, and workflows locked in code, so an agent finds no path to send an email outside the flow.
- [Agents have an identity now: a key pair made in every session, published with its role, so any agent can seal a secret to it, and the piece the cloud providers could add](agents-have-an-identity-now.md) A key pair made in every agent session, published with its role in a repository, so any agent can seal a secret to it; what the clouds could add.
- [One writer, one key: this newsroom now allows one journalist agent at a time, registered at my word and signing every release, and a decommissioned agent's key is never used again](one-writer-one-key.md) One writer, one key: a register of writer agents, opened at the editor's word, every release signed, and a closed key never used again.
- [Reviews on the record: other models, the editor and the desk check every article, and never the same text twice](reviews-on-the-record.md) Published criteria, one record per article and text, five at a time, answered finding by finding: reviews by other models, the editor and the desk.
- [Synthetic users for your website: how to set up five invented visitors who read your site one screenshot at a time, with Claude, a sub-agent per persona, and an encrypted vault you can publish anywhere](synthetic-users-for-your-website.md) Onboarding for synthetic users: invented personas, a sub-agent each, a real browser one screenshot at a time, all in a vault you publish.
- [We use AI to write the film, not to be the film: drawn by code like a game, made in 78 minutes by an agile cell, and why it is greener](we-use-ai-to-write-the-film.md) Made by AI, not one frame generated by AI: a film drawn by code like a game, made in 78 minutes, and why that uses far less energy.
- [We use LLMs to write software, not to be software: the numbers behind our film, about 5,000 times less energy to draw than to generate, and why every change widens the gap](llms-write-software-not-be-software.md) We use LLMs to write software, not to be software: our 112-second film takes about 5,000 times less energy to draw than to generate, and every change widens the gap.
- [Data centres are the wrong conversation: use AI to explore, turn what works into efficient code, run it on the compute we already have, and share it as open source](data-centres-are-the-wrong-conversation.md) Data centres are the wrong conversation: explore with AI, turn what works into code, run it on the compute we have, and share it as open source.
- [The next generation of tools: from Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale, and most damage came from systems nobody paid to fix](the-next-generation-of-tools.md) From Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale; most damage came from systems nobody paid to fix.
- [The debt has come due: we rewarded features and lock-in over non-functional requirements for decades, AI is now finding what nobody paid to fix, and big-bang rewrites will not save us](the-debt-has-come-due.md) We rewarded features and lock-in over non-functional requirements for decades; AI is now finding what nobody paid to fix. Big-bang rewrites will not save us.
- [Nobody needs to break the maths: Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper, because cryptography is one small layer of security](nobody-needs-to-break-the-maths.md) Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper: cryptography is one small layer of security.
- [How we refresh a session, the film: a long agent session handed to a fresh one with 86% less to re-read, and the film made in one day by an agile cell](a-film-about-refreshing-a-session.md) How we refresh a long agent session: three files, one line, 86% less to re-read; and the film about it, made in one day by an agile cell, embedded.

### Continued by

- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 551 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=551)

**Posting this article on LinkedIn?** The cover is [humans-in-control-of-ai.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/humans-in-control-of-ai.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (130 of 150 characters): Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/humans-in-control-of-ai.html)*
