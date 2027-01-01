# The economics of a zero-day: why we see so few, the six tests a vulnerability must pass before it pays an attacker, why every exploit you send is a blueprint, and why researchers are the ones for whom the maths works, sgit.ai

> After the GitHub talk at Black Hat I promised a follow-up on the economics of a vulnerability. Why don't we see more zero-days? Because, apart from a few places, finding them is not cost effective. Every attacker has a business model, from nation states to commercial vendors to activists, and a zero-day only pays if it passes six tests: it must be reachable in your target, it must exist, you must be the first to find it, it must work reliably, it must be silent, and it must keep its value over time. Even then it is not an invisibility cloak. It is a stepping stone in a chain: it gets you into the bank, not out with the money. Then the real question is how many times you can use it: before you are detected, after detection, before the patch, and after the patch while it has not reached everyone. And every time you send an exploit, you send its blueprint. That is what changes the economics of software exploits completely. The people for whom the maths always works are the researchers: they only have to find it, and they are paid in money, credibility and jobs. So we should make their lives as easy as possible. And for mission-critical systems, closed software has to go: obscurity is not security.

*Source: <https://newsroom.sgit.ai/articles/the-economics-of-a-zero-day.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The economics of a zero-day: why we see so few, the six tests a vulnerability must pass before it pays an attacker, why every exploit you send is a blueprint, and why researchers are the ones for whom the maths works

# The economics of a zero-day: why we see so few, the six tests a vulnerability must pass before it pays an attacker, why every exploit you send is a blueprint, and why researchers are the ones for whom the maths works

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.0.0](versions/the-economics-of-a-zero-day.md) · [newsroom v0.14.278](https://newsroom.sgit.ai/admin/versions.html) · securityzero-dayvulnerabilitieseconomicsbug-bountyresearchersopen-sourceobscurityarticle

***Abstract:** After the GitHub talk at Black Hat I promised a follow-up on the economics of a vulnerability. Why don't we see more zero-days? Because, apart from a few places, finding them is not cost effective. Every attacker has a business model, from nation states to commercial vendors to activists, and a zero-day only pays if it passes six tests: it must be reachable in your target, it must exist, you must be the first to find it, it must work reliably, it must be silent, and it must keep its value over time. Even then it is not an invisibility cloak. It is a stepping stone in a chain: it gets you into the bank, not out with the money. Then the real question is how many times you can use it: before you are detected, after detection, before the patch, and after the patch while it has not reached everyone. And every time you send an exploit, you send its blueprint. That is what changes the economics of software exploits completely. The people for whom the maths always works are the researchers: they only have to find it, and they are paid in money, credibility and jobs. So we should make their lives as easy as possible. And for mission-critical systems, closed software has to go: obscurity is not security.*

Six tests before a zero-day pays an attacker, and the short path that pays a researcher.

## In short

- **We see few zero-days because few pay.** It is cost and return on investment.
- **Every attacker has a business model.** Nation state, commercial vendor, criminal, activist.
- **Six tests:** reachable, exists, first, reliable, silent, and valuable over time.
- **A zero-day is not an invisibility cloak.** It is one step in a chain.
- **How many times can you use it?** Before detection, after detection, after the patch.
- **Every exploit you send is a blueprint.** Once seen, it can be copied, reversed and turned back on you.
- **Researchers are where the maths works.** Find it, report it, get paid. Make their lives easy.
- **Closed software has to go** from mission-critical systems. Obscurity is not security.

## Why we don't see more of them

In [the identity lost at the gate](the-identity-lost-at-the-gate.md) I said I wanted to write about the economics of a vulnerability like CVE-2026-3854, whose value falls to zero once it is known. This is that article.

The question I keep asking is why we do not see more zero-days, and why we do not see the reality of them. Google's Threat Intelligence Group tracked 90 zero-days exploited in the wild in 2025, 78 in 2024 and 100 in 2023. That is what was detected, so the real number is higher. But it is still tens a year, not thousands, against a world of software full of bugs.

My answer is that, apart from a few places, zero-day research is not cost effective. It is all about cost and return on investment. And every attacker has a business model. It does not matter if it is a nation state, a script kiddie, a commercial entity or an activist: they always have an objective. In 2025, for the first time, Google "attributed more exploitation to CSVs than to traditional state-sponsored cyber espionage groups": commercial surveillance vendors, companies whose product is access. Brokers publish prices. Crowdfense offers "from 5 to 7 M USD" for an iPhone zero-click full chain. Prices like that tell you how hard the full package is to get.

## Six tests before it pays

For a vulnerability nobody knows about to be worth anything to an attacker, it has to pass six tests.

1. **It is reachable.** It has to be within your target. There is no point having a zero-day in software you cannot get to. So the first question is: will finding this help me reach what I want?
2. **It exists.** You can spend a long time looking and find nothing.
3. **You are the first to find it.** RAND's 2017 study found that after a year "approximately 5.7 percent have been publicly discovered and disclosed by another entity", and gave zero-days "a rather long average life expectancy (6.9 years)". Being first tends to last; the hard part is getting there.
4. **It works reliably.** You have to be able to make it work, every time. RAND's median to turn a vulnerability into a fully working exploit was 22 days.
5. **It is silent.** It must not leave much noise, and it must run somewhere it can go undetected.
6. **It keeps its value over time.** Occasionally one hit is enough, and it does not matter if it is detected afterwards. That is rare. Usually you have to test it, practise and do dry runs, and each of those is a use.

## Not an invisibility cloak

A zero-day is not an invisibility cloak. It usually gets you to a place; it is rarely the whole chain. You have to chain it with other steps, and connect the dots.

Think of a bank. One step gets you into the building, another into the vault, but you still have to get the money out, and not be seen while you are there. Getting in is the easy part of the story.

The public cases show it. Stuxnet was "the first to exploit four 0-day vulnerabilities". The iPhone chain behind Kaspersky's Operation Triangulation "used four zero-days". And the brokers price full chains, not single bugs: Crowdfense lists a Chrome chain as "RCE + v8 SBX + SBX + LPE", four steps for one price.

## How many times can you use it?

So the real question is how many times you can use it. Before you are detected. After you have been detected but before the patch. And after the patch, while it has not propagated everywhere.

- **Until detected.** Operation Triangulation was found because Kaspersky was "monitoring the network traffic of our own corporate Wi-Fi network dedicated for mobile devices" and noticed something odd. Four zero-days, given away by network traffic.
- **After the patch.** Microsoft patched the flaw behind EternalBlue on 14 March 2017. Two months later WannaCry used it, and then NotPetya. When Wiz published CVE-2026-3854, "88% of instances" of GitHub Enterprise Server were still vulnerable.
- **Faster every year.** Mandiant's mean time to exploit was five days in 2023, and its 2026 report estimates "-7 days": on average, vulnerabilities are now exploited before a patch is available. For one 2026 bug, Google saw attackers exploiting it "within four days of public disclosure".

## Every exploit is a blueprint

This is where the economics of software exploits are very different from other weapons. By nature, every time you send an exploit, you send the instructions for the payload, and in many cases the blueprint of the exploit itself. Once someone can see it, it is comparatively easy to work out what happened, and to use it.

Microsoft's Brad Smith said it in 2017, after the EternalBlue exploits were stolen from the NSA and used in WannaCry: "An equivalent scenario with conventional weapons would be the U.S. military having some of its Tomahawk missiles stolen". Except that with software, you do not need to steal it. You only need to see it fired once.

That is why the value of a zero-day falls to zero once it is known. It is a weapon whose use publishes it.

## AI changes the cost side

The cost of finding is now falling fast. In 2024 Google's Big Sleep was the "first public example of an AI agent finding a previously unknown exploitable memory-safety issue". At DARPA's AI Cyber Challenge in 2025, the systems found 54 synthetic vulnerabilities and 18 real ones, at an "average cost per competition task of about $152". This year Anthropic reported Claude finding more than 500 high-severity vulnerabilities in open-source code, and then thousands. And Wiz called CVE-2026-3854 "one of the first critical vulnerabilities discovered in closed-source binaries using AI".

Cheaper finding helps attackers and defenders alike. But only one side can use a finding straight away without passing the other five tests.

## Researchers: where the maths works

That is why we should be investing in researchers and promoting them. Researchers and bug bounty programmes are among the few places where this model is positive. A researcher only has to pass two of the six tests: it exists, and they found it first. They do not need it to be reachable in a target, silent, or reusable. They report it, and they get paid: in money, in kudos, in credibility, in attention, in jobs.

And they are being paid. Google's programme paid "over $17 million" in 2025 to 747 researchers. HackerOne's programmes paid $89 million between July 2025 and June 2026. GitHub paid Wiz $100,000 for CVE-2026-3854, more than it had ever paid before. Apple's top award is $2 million, and more than $5 million with bonuses.

So we should make their lives as easy as possible, not as hard as possible: clear scope, safe harbour, fast answers and fast payment. Every vulnerability a researcher sells to the vendor is one that cannot be sold to a broker.

## Closed software has to go

Which brings me to proprietary and closed software. From a security point of view, it has to go from mission-critical systems. We cannot be doing security by obscurity there.

This is old advice. Kerckhoffs wrote it for military ciphers in 1883: the system must not require secrecy, and must be able to fall into the enemy's hands without harm. NIST says the same for servers: "System security should not depend on the secrecy of the implementation or its components." And the GitHub case shows that obscurity no longer even buys time: the binaries were reverse engineered with AI ([obscurity no longer buys time](the-identity-lost-at-the-gate.md#obscurity)). Closed code keeps out the researchers who would report the bug, not the attacker who would use it.

## What this does not claim

- **"Not cost effective" is my view,** for many attackers; for some, with a target worth millions, it clearly is.
- **Detected zero-days are a floor.** Google counts what was found, not what was used.
- **RAND's data is from 2002 to 2016.** AI may be changing collision rates and the time to exploit.
- **Broker prices are asking prices,** published by the brokers themselves.
- **Mandiant's five days and -7 days** come from different reports and methods; read them as a direction, not a series.
- **Open source is not secure by default.** It lets more people look; someone still has to look.

## Where this comes from

- My memos of 9 and 10 December 2026 (`admin/notes/2026-12-08__licences-v2/memo-11.md` and `memo-14.md`).
- Google Threat Intelligence Group, [2025 zero-day review](https://cloud.google.com/blog/topics/threat-intelligence/2025-zero-day-review/) (5 March 2026) and [AI-era trends](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era) (30 September 2026); Mandiant, [time-to-exploit trends 2023](https://cloud.google.com/blog/topics/threat-intelligence/time-to-exploit-trends-2023) and [M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026).
- Ablon and Bogart, [Zero Days, Thousands of Nights](https://www.rand.org/pubs/research_reports/RR1751.html), RAND, 2017.
- Crowdfense, [exploit acquisition programme](https://www.crowdfense.com/exploit-acquisition-program/).
- Kaspersky, [Operation Triangulation](https://securelist.com/operation-triangulation/109842/) and [the last hardware mystery](https://securelist.com/operation-triangulation-the-last-hardware-mystery/111669/); Symantec, [W32.Stuxnet Dossier](https://www.cs.umd.edu/class/fall2023/cmsc614/papers/stuxnet-dossier.pdf); Microsoft, [Brad Smith, 14 May 2017](https://blogs.microsoft.com/on-the-issues/2017/05/14/need-urgent-collective-action-keep-people-safe-online-lessons-last-weeks-cyberattack/); CISA, [Petya alert](https://www.cisa.gov/news-events/alerts/2017/07/01/petya-ransomware).
- Wiz, [CVE-2026-3854](https://www.wiz.io/blog/github-rce-vulnerability-cve-2026-3854); GitHub, [12 years of the bug bounty programme](https://blog.github.com/security/2026-12-10-12-years-of-the-github-security-bug-bounty-program/).
- Google, [Big Sleep](https://projectzero.google/2024/10/from-naptime-to-big-sleep.html) and [VRP 2025](https://blog.google/security/vrp-2025-year-in-review/); DARPA, [AIxCC results](https://www.darpa.mil/news/2025/aixcc-results); Anthropic, [zero-days](https://www.anthropic.com/research/zero-days) and [Glasswing](https://www.anthropic.com/glasswing); [HackerOne, 7 October 2026](https://www.hackerone.com/press-release/hackerone-report-reveals-growing-exposure-debt-vulnerability-backlogs-grew-131-even); [Apple Security Bounty](https://security.apple.com/blog/apple-security-bounty-evolved/).
- Kerckhoffs, *Journal des sciences militaires*, January 1883 ([publication details](https://www.petitcolas.net/kerckhoffs/)); NIST, [SP 800-123](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-123.pdf), 2008.
- All read on 10 December 2026 by research sub-agents and the writer. The diagram is mine.

## Threads

Agents & policyNews & evidence[This article as a graph →](graphs.md#the-economics-of-a-zero-day)

### Builds on

- [The identity lost at the gate: a single git push gave code execution on GitHub's storage servers, what GitHub did well in response, and the questions an incident like this should answer, from architecture and detection to what could have happened and who was told](the-identity-lost-at-the-gate.md) One git push gave code execution on GitHub's storage servers. GitHub responded well; the harder questions are about identity, detection and who was told.

### Continued by

- [Glucose in the air: four glucose monitors tested at Black Hat, two that could be read from nearby and one whose readings could be changed, vendors slow to answer, and why good-faith researchers should get the code instead of having to reverse engineer it](glucose-in-the-air.md) Two of four glucose monitors at Black Hat could be read from nearby, one altered, and the vendors were slow to answer. Give researchers the code.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 607 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=607)

**Posting this article on LinkedIn?** The cover is [the-economics-of-a-zero-day.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-economics-of-a-zero-day.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (132 of 150 characters): The economics of a zero-day: why we see so few, six tests before one pays an attacker, and why researchers are where the maths works

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-economics-of-a-zero-day.html)*
