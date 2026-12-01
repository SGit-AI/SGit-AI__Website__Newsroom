---
title: Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents
date: 2026-12-01
author: Dinis Cruz
author_url: about/index.html
summary: The Prime Minister, Andy Burnham, has called for global safeguards on AI, with a line I agree with: "Humans must always remain in control of AI." He wants Britain to embrace AI, and he is clear that "technological progress cannot mean surrendering human control." His post names four things: understanding when AI is going wrong and stepping in; developers being transparent about the risks; independent experts testing the most powerful models; and technology developed for the benefit of the public. Our message is closely aligned with his, and positive. I run a small team of people and AI agents building open source tools and websites, up to about 250 named agents at our busiest, and we have kept people in control of them in practice. Two things sit at the heart of how: open source, so that anyone can read, test and reuse every piece of it, and sovereignty, so that people and organisations own and can move their own data, sites and keys. This is a walking tour of that work for readers who are new here, including what it does not do. Control: a person says yes to every release, one file is the brake for every agent, and every agent works inside a written behaviour policy. Transparency: a key per agent, signed commits that the checks enforce, every instruction recorded, films published with their sources. Checking our own work: other models, synthetic readers and a story editor, which is not the independent testing of frontier models he means. Benefit: films drawn by code, teams for people rather than replacements, and open source. And none of this needs an offer to share: all our code is open source, so the AI Security Institute and anyone writing standards can already read it and use it.
version: v0.14.230
license: https://creativecommons.org/licenses/by/4.0/
tags: ai-policy, human-control, safeguards, uk, agents, behaviour-policies, transparency, verification, open-source, article
status: published
---

!shot hic-principles.webp | images/ | The Prime Minister's four principles, and how one small team practises each one, in the open. | diagram

*Also published as a LinkedIn newsletter: [Humans in control of AI](https://www.linkedin.com/pulse/humans-control-ai-reply-pms-call-global-safeguards-open-dinis-cruz-94oje/).*

## In short {#in-short}

- **We agree.** "Humans must always remain in control of AI," and progress "cannot mean surrendering human control."
- **One small team has done it.** Up to about 250 agents at our busiest, across many people and accounts, with people in control.
- **Open source and sovereignty are at the heart of it.** Anyone can read and reuse every piece; people own and can move their data, sites and keys.
- **Control:** one person says yes, one file stops every agent, and every agent has a policy that denies by default.
- **Transparency:** a key per agent, every commit signed, every instruction recorded, films published with their sources.
- **Checking our own work:** other models, synthetic readers and a story editor; not the same as independent model testing.
- **For the public good:** AI writes the code once and a tablet draws the film; built to give people teams, not replace them.
- **On attacks in general:** AI-enabled attack tools are the next generation of a long line, and engineering is the defence.
- **Already shared:** all our code is open source, so the AI Security Institute and anyone writing standards can use it today.

## What the Prime Minister said {#said}

!shot hic-post.webp | images/ | The Prime Minister's post on LinkedIn, 30 November 2026: "Humans must always remain in control of AI." | medium | aside

In a post on LinkedIn, the Prime Minister set out where he stands. "AI has enormous potential to change our country for the better," he wrote, and "alongside the opportunities, we have to confront the risks honestly." His concern is a tipping point "where increasingly powerful AI systems are able to improve themselves with little or no human direction", and his answer is direct: "Humans must always remain in control of AI."

He spelt out what that means: "being able to understand when AI is going wrong and step in", "developers being transparent about the risks they are seeing", "independent experts being able to test the most powerful models", and "ensuring this technology is developed for the benefit of the public, while keeping its most dangerous capabilities out of the hands of bad actors". He will put AI at the top of the agenda when Britain takes on the G20 presidency next year, with the summit in Manchester in November 2027 and the aim of a "Manchester Compact" on AI safety ([gov.uk](https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai)), has asked the AI Security Institute "to work with industry to develop new international standards", and is setting up a Cabinet Committee on AI that he will chair. And he ends on a line I would underline: "This is not an argument for turning our backs on AI. In fact, the opposite is true."

## Where we agree {#aligned}

I agree with it, and I think our message is closely aligned with his, and positive. I want Britain, and Europe, to embrace AI, and I want people to stay in control of it. Those are not in tension.

For readers who are new here: I run a small team of people and AI agents that builds open source tools and websites, and this newsroom is one of them. An agent here is an AI session with a role, a set of tools and a written policy; at our busiest, around Web Summit, we had about 250 named agents across six people's accounts. The whole design rests on keeping people in control. Here is how it works, principle by principle, with the articles and films that show it, and with what is enforced by code and what relies on the agents following their rules.

## Open source and sovereignty, at the heart {#heart}

Two choices run under everything that follows, and I think they matter as much for the Prime Minister's goals as any single control.

**Open source.** All our code is open source. That is the strongest form of transparency there is: not a developer describing its risks, but the code itself, open for anyone to read, test, fork and reuse. Independent experts do not have to ask us for access; they already have it. It also means nobody has to build the same thing twice, and that what we have learnt about keeping agents under control is already available to the AI Security Institute, to other governments and to anyone writing standards ([open source what you build](/articles/open-source-so-you-keep-it.html), [the fork next door](/articles/the-fork-next-door.html)).

**Sovereignty.** Human control is not only about stopping an agent. It is about who owns the data, the keys and the systems the agents work on. Our sites are sovereign websites: owned by the person or organisation they belong to, and movable, with no lock-in ([what is a sovereign website](/articles/what-is-a-sovereign-website.html)). Sovereignty is not where the data is hosted; it is being able to move the site, the data and the keys ([sovereignty you can move](/articles/sovereignty-you-can-move.html)). The model is a choice the owner makes too, including European and local ones ([a European brain for a sovereign website](/articles/a-european-brain.html)). For a country, that is the difference between using AI and depending on whoever runs it.

!shot hic-heart.webp | images/ | Open source and sovereignty at the heart: anyone can read every piece, and owners keep their data, sites and keys. | concept

## Human control, at every level {#control}

- **One person says yes.** Nothing is released without a person's word, recorded word for word. Agents that start other agents do so only on that word, never on another agent's say-so ([one person, many accounts](/articles/one-person-many-accounts.html)).
- **One brake.** A single file, `HOLD.md`, stops every agent on every account at its next step. We tested stopping a hundred agents across six people's accounts at Web Summit ([stopping a hundred agents](/articles/stopping-a-hundred-agents.html)), and I keep my hand on that brake every day ([start, stop, slow down](/articles/start-stop-slow-down.html)).
- **A policy for every agent.** Each agent works inside an Agent Behaviour Policy whose last line is "Anything not listed here is not allowed": deny by default, and only the owner can widen it ([a policy beside the prompt](/articles/a-policy-beside-the-prompt.html), [commander's intent is a behaviour policy](/articles/commanders-intent-is-a-behaviour-policy.html)).
- **Workflows locked in code.** Where a process matters, the agent should find no path around it ([lock the workflow in code](/articles/workflows-locked-in-code.html)).

To be honest about what is enforced: the release checks are code, and they refuse an unsigned or unregistered change. The brake and the policies are rules written into every agent's instructions, which the agents follow and the reviews check; they are not yet a hard barrier. When we first tested the brake, pausing took seconds, but stopping everything took from 5 minutes on one account to over two and a half hours on another, and a few things got through ([stopping a hundred agents](/articles/stopping-a-hundred-agents.html)). That is exactly why the Prime Minister's "being able to understand when AI is going wrong and step in" is the hard part, and why it needs engineering, not only rules.

!shot hic-control.webp | images/ | Human control at every level: one yes, one brake, a deny-by-default policy per agent, workflows in code. | diagram

## Transparency, from the people who build it {#transparency}

- **Every agent has an identity.** Each session makes its own key pair and publishes it with its role ([agents have an identity now](/articles/agents-have-an-identity-now.html)).
- **Every change is signed.** This newsroom's writer signs every commit, and the checks refuse one that is not ([one writer, one key](/articles/one-writer-one-key.html)).
- **Every instruction is on the record.** My words to the agents are kept word for word, and the articles say where each fact comes from.
- **The films are made in the open.** Every film from our studio is published with its script, its sources, its versions and who signed which ([the studio's productions](https://studio.agents.sovereignweb.site/productions/)).

## Checking our own work {#verify}

The Prime Minister is talking about independent experts testing the most powerful models, which is work for institutions like the AI Security Institute, and these checks are not that: they are ours, and not independent of us. But the same idea, that the maker should not be the only one who checks, applies to everything an agent produces here:

- **Other models review the work,** on the record ([reviews on the record](/articles/reviews-on-the-record.html)).
- **Synthetic users read it first:** invented visitors, each with a role, who tell us where they would stop and what they did not believe ([synthetic users for your website](/articles/synthetic-users-for-your-website.html)). This article was read by such a panel before you saw it.
- **A story editor checks every claim against its source,** and critics score a film's frames without rewriting them.

!shot hic-verify.webp | images/ | Checking our own work before anyone sees it: other models, synthetic readers, a story editor and a person. | process

## For the benefit of the public {#good}

- **AI writes the code; the film is drawn like a game.** Our films are drawn by code on the device that plays them, so no model runs when you watch ([we use AI to write the film, not to be the film](/articles/we-use-ai-to-write-the-film.html)). By our estimate, drawing one of them takes about 5,000 times less energy than generating it with a large video model ([we use LLMs to write software, not to be software](/articles/llms-write-software-not-be-software.html)). That is also why I think data centres are the wrong conversation ([data centres are the wrong conversation](/articles/data-centres-are-the-wrong-conversation.html)).
- **Built for people, not to replace them.** Each person gets a team of agents, and the more people are involved, the better it works ([one person, many accounts](/articles/one-person-many-accounts.html)).
- **Open source.** What we build is shared, so nobody has to pay twice for the same wheel, and anyone can inspect it ([open source what you build](/articles/open-source-so-you-keep-it.html)).

## The attack, and the engineering behind it {#attack}

The statement came on 30 November, the day the Prime Minister told MPs on the Liaison Committee about the attack on the Department for Work and Pensions' systems. In the Commons the same afternoon, the Work and Pensions Secretary, Pat McFadden, said the department had identified suspicious activity on Thursday 26 November, that online services had been taken offline, and that "we believe that this was a deliberate and malicious attack enabled by AI tools. Work is continuing to establish how the attacker gained access and what route they took" ([Hansard](https://hansard.parliament.uk/Commons/2026-11-30/debates/4D6FC562-14F0-41C9-AB72-C30012F1A274)). He added that there was "no evidence that personal information has been compromised" and that the investigation is not complete. Who did it, and how, is not yet known.

Separately, and with no claim about this incident: AI-enabled attack tools are real, and they are the next generation of a long line, from the worms of 2001 to the AI penetration tools Portugal's security service warned about in November ([SIS](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/), [the next generation of tools](/articles/the-next-generation-of-tools.html)). In general they find what nobody paid to fix, which is why I argue that the debt in our software has come due ([the debt has come due](/articles/the-debt-has-come-due.html)), and why the maths is rarely where systems break ([nobody needs to break the maths](/articles/nobody-needs-to-break-the-maths.html)). Keeping dangerous capabilities out of the hands of bad actors matters; so does making our own systems hard to break.

## Our latest films {#films}

If you are new here, these are a good place to start. Each is drawn by code in your browser, with a voice made by AI, and published with its sources:

- **How we refresh a session:** how a long agent session hands over to a fresh one, with 86% less to re-read ([the article](/articles/a-film-about-refreshing-a-session.html)).
- **We use AI to write the film, not to be the film:** the film that explains how our films are made ([the article](/articles/we-use-ai-to-write-the-film.html)).
- **Agile Cells,** **The story of Agile** and **One page, one door, two worlds:** how small teams of people and agents do one job each, and where that idea comes from ([the studio](https://studio.agents.sovereignweb.site/productions/)).

## Already shared {#offer}

The Prime Minister has asked the AI Security Institute to work with industry on international standards. We do not need to offer to share what we have learnt, because it is already shared: all our code is open source, along with the behaviour policies, the checks and the records of how we use them. I would add one thing to the standards list: standards for how agents are allowed to behave, as well as for how models are tested. A behaviour policy beside every agent, a key per agent, a record of every instruction, and a brake that works. Ours are there for anyone to read, use and improve.

## What this does not claim {#limits}

- We do not test frontier models; our verification is of what agents produce, not of the models themselves.
- The numbers about our own agents come from the earlier articles linked above, which cite our records.
- Our checks are not independent of us, and our brake and policies rely on agents following written rules; the release checks are code.
- What is known about the attack on the Department for Work and Pensions is limited to what has been said publicly; we make no claim about how it was done.
- The Prime Minister's words are quoted from his LinkedIn post as published; commenters on the posts are not named.

## Where this comes from {#sources}

- Also published as a LinkedIn newsletter, 1 December 2026: [linkedin.com](https://www.linkedin.com/pulse/humans-control-ai-reply-pms-call-global-safeguards-open-dinis-cruz-94oje/).
- Andy Burnham, Prime Minister, post on LinkedIn, 30 November 2026, quoted from the post as shown, which the LinkedIn News story links; the LinkedIn News story "Burnham pushes for global AI safeguards": [linkedin.com](https://www.linkedin.com/news/story/burnham-pushes-for-global-ai-safeguards-7832148/).
- Prime Minister's Office, "We need to draw a line in the sand: humans must remain in control of AI", 30 November 2026: [gov.uk](https://www.gov.uk/government/news/prime-minister-andy-burnham-we-need-to-draw-a-line-in-the-sand-humans-must-remain-in-control-of-ai) ; the Prime Minister's letter to the Liaison Committee, 30 November 2026: [assets.publishing.service.gov.uk](https://assets.publishing.service.gov.uk/media/6b0dd181dd1c746a6c9dc182/AI_Letter_-_Liaison_Committee.pdf)
- BBC News, 30 November 2026: [bbc.co.uk](https://www.bbc.co.uk/news/articles/cmx28pdqp3r3o)
- Hansard, "Cyber-incident: Department for Work and Pensions", House of Commons, 30 November 2026: [hansard.parliament.uk](https://hansard.parliament.uk/Commons/2026-11-30/debates/4D6FC562-14F0-41C9-AB72-C30012F1A274)
- G20 summit in Manchester, 27 and 28 November 2027: [gov.uk](https://www.gov.uk/government/news/manchester-to-host-world-leaders-at-the-2027-g20-summit) ; the AI Security Institute: [aisi.gov.uk](https://www.aisi.gov.uk/)
- Our own articles and films, linked above; the studio's productions at [studio.agents.sovereignweb.site](https://studio.agents.sovereignweb.site/productions/).
- Written at my request of 1 December 2026; drafted by this site's agent, read by a panel of synthetic readers, and the argument and responsibility are mine.
