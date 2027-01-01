# The next generation of tools: from Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale, and most damage came from systems nobody paid to fix, sgit.ai

> When Portugal's security intelligence service, the SIS, warned in November about ARTEX, an open source AI tool that finds and exploits vulnerabilities on its own, a friend asked me in a chat whether we are under attack. My answer was yes, "for the last 10+ years, we are just seeing the next generation of tools". This is the history behind that answer. Code Red infected more than 359,000 machines in fourteen hours in 2001, 31 days after its patch was published. SQL Slammer doubled every 8.5 seconds in 2003 and reached more than 90 percent of vulnerable hosts in ten minutes, six months after its patch. Metasploit turned exploits into modules anyone could select and fire. Exploit kits, ransomware as a service and booter services sold attacks by subscription; Angler alone targeted up to 90,000 victims a day. Mirai built a botnet of up to 600,000 devices from default passwords. WannaCry hit at least 81 NHS trusts in 2017, 59 days after its patch. Each generation lowered the skill needed and raised the scale, and the SIS itself says the AI tools "do not create new forms of attack". The pattern is not perfect, and the exceptions are listed. But the lesson holds: the problem is not the new tools. It is the lack of investment in engineering and non-functional requirements, of which security is one, and the commercial models that never paid for them.

*Source: <https://newsroom.sgit.ai/articles/the-next-generation-of-tools.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The next generation of tools: from Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale, and most damage came from systems nobody paid to fix

# The next generation of tools: from Code Red to ARTEX, each wave of attack tools cut the skill needed and raised the scale, and most damage came from systems nobody paid to fix

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-01 · [article v1.1.0, 2 versions](versions/the-next-generation-of-tools.md) · [newsroom v0.14.228](https://newsroom.sgit.ai/admin/versions.html) · securityhistoryaiartexwormsransomwarebotnetsmetasploitnon-functional-requirementsportugalarticle

***Abstract:** When Portugal's security intelligence service, the SIS, warned in November about ARTEX, an open source AI tool that finds and exploits vulnerabilities on its own, a friend asked me in a chat whether we are under attack. My answer was yes, "for the last 10+ years, we are just seeing the next generation of tools". This is the history behind that answer. Code Red infected more than 359,000 machines in fourteen hours in 2001, 31 days after its patch was published. SQL Slammer doubled every 8.5 seconds in 2003 and reached more than 90 percent of vulnerable hosts in ten minutes, six months after its patch. Metasploit turned exploits into modules anyone could select and fire. Exploit kits, ransomware as a service and booter services sold attacks by subscription; Angler alone targeted up to 90,000 victims a day. Mirai built a botnet of up to 600,000 devices from default passwords. WannaCry hit at least 81 NHS trusts in 2017, 59 days after its patch. Each generation lowered the skill needed and raised the scale, and the SIS itself says the AI tools "do not create new forms of attack". The pattern is not perfect, and the exceptions are listed. But the lesson holds: the problem is not the new tools. It is the lack of investment in engineering and non-functional requirements, of which security is one, and the commercial models that never paid for them.*

Twenty-five years of attack tools: each wave cut the skill needed and raised the scale. Most used known flaws.

## In short

- **We have been under attack for years.** ARTEX is the next generation of tools, not a new kind of attack.
- **Worms made exploitation automatic.** Code Red and Slammer used flaws patched a month and six months before.
- **Metasploit made exploits modular.** An exploit became something to select and fire.
- **Kits and services made attacks a subscription.** Exploit kits, ransomware as a service and booters.
- **Botnets made scale cheap.** Mirai grew to about 600,000 devices on default passwords.
- **AI tools are the next step.** The SIS says they "do not create new forms of attack"; they change who can do it.
- **The exceptions are real.** Some attacks used zero-days or stolen credentials on patched machines.
- **The problem is investment, not tools.** Engineering, non-functional requirements and the commercial models that never paid for them.

## The question

On 1 December a friend sent me a Euronews Portugal piece, "Ferramenta de IA Artex gera alerta de cibersegurança em Portugal", and the alert behind it, and asked: are we under attack? My answer, as I wrote it:

yes , for the last 10+ years, we are just seeing the next generation of tools

that said, given the state of software and apps and lack of investment in cyber for the last 10+ years, yeah, there will be a lot of exploitation happening

The alert is worth reading. The SIS, Portugal's Serviço de Informações de Segurança, describes ARTEX as "an autonomous penetration testing tool, released as open source in July 2026" that coordinates AI modules through reconnaissance, exploitation, identity attacks and scale, so that "A single operator runs dozens of intrusions simultaneously" and "Privileged access can be obtained in under three hours by actors with limited technical skills" ([SIS](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/)). The FBI's alert of 13 November counts "over 1,600 publicly exposed ARTEX console instances" ([FBI FLASH, 13 November 2026](https://www.ic3.gov/csa/2026/261113.pdf)).

And then, in its own words: "ARTEX and similar tools do not create new forms of attack." Its effect, the SIS says, is structural: it puts "within reach of small groups capabilities that were previously available mainly to states". That has happened before, several times.

**If you run a business**, the SIS's advice is the checklist: know what you expose to the internet and remove what you do not need; apply critical updates quickly, edge devices first; use two-step verification and unique passwords, including for suppliers; and keep tested backups and a plan.

## Worms: exploitation without a human

On 19 July 2001, "more than 359,000 machines were infected with Code-Red version 2 in just fourteen hours" ([CAIDA](https://www.caida.org/research/security/code-red/)). Microsoft had published the patch, MS01-033, on 18 June, 31 days earlier, and urged administrators to apply it "immediately" ([Microsoft](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2001/ms01-033)).

On 25 January 2003, SQL Slammer "doubled in size every 8.5 seconds" and "infected more than 90 percent of vulnerable hosts within 10 minutes" ([Moore, Paxson, Savage, Shannon, Staniford and Weaver, CAIDA](https://www.caida.org/catalog/papers/2003_sapphire/)). The patch, MS02-039, had been out since 24 July 2002, six months before ([Microsoft](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2002/ms02-039)).

Worms were not new, but these showed what an autonomous attack tool does at internet scale: no operator chose the victims. What they found was systems that had not been patched.

## Metasploit: the exploit as a module

On 6 October 2003, H D Moore announced Metasploit 1.0, an open source framework whose first exploits included the RPC DCOM flaw, MS03-026, already patched ([pen-test mailing list](https://seclists.org/pen-test/2003/Oct/33)). Its change was to make an exploit a reusable module: pick a target, pick a payload, fire. It became, and remains, a standard tool for defenders and testers, which is the same double use the SIS describes for today's AI penetration testing tools.

## Kits and services: attacks by subscription

Then attacks became products. Exploit kits sold drive-by infection as a service. Cisco Talos reported in 2015 that Angler was "targeting up to 90,000 victims a day" and "generating more than $30M annually" ([Cisco Talos](https://blogs.cisco.com/security/talos/angler-exposed)).

Ransomware followed the same path, from around the middle of the 2010s, to ransomware as a service, where developers rent the tooling to affiliates and take a share. LockBit, DarkSide and REvil were all run this way. When Europol disrupted LockBit in February 2024, it took down 34 servers and reported that affiliates kept "on average three-quarters of the ransom" ([Europol](https://www.europol.europa.eu/media-press/newsroom/news/law-enforcement-disrupt-worlds-biggest-ransomware-operation)). A widely reported attack of the era needed no exploit at all: at Colonial Pipeline in 2021, the chief executive told the US Senate that "this particular legacy VPN, it did only have single-factor authentication" ([US Senate HSGAC](https://www.hsgac.senate.gov/media/reps/portman-presses-president-and-ceo-of-colonial-pipeline-on-gaps-in-cybersecurity-practices/)).

Denial of service, flooding a site with traffic until it falls over, was sold the same way, through booter services; Europol's Operation PowerOFF shut down 27 of them in December 2024 ([Europol](https://www.europol.europa.eu/media-press/newsroom/news/law-enforcement-shuts-down-27-ddos-booters-ahead-of-annual-christmas-attacks)).

## Botnets: scale from default passwords

In 2016 Mirai built a botnet, a network of hijacked machines under one controller, from internet-connected devices "protected by factory default or hard-coded usernames and passwords", and its source code was published ([Krebs on Security](https://krebsonsecurity.com/2016/10/source-code-for-iot-botnet-mirai-released/)). At its peak it had about 600,000 infections ([Antonakakis et al., USENIX Security 2017](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis)). No vulnerability needed patching; the devices were shipped that way.

## State tools, leaked

The best-funded attackers were always ahead. The Snowden disclosures from 2013 showed the NSA's catalogue of implants and its plans for automated systems to run "tens of thousands" of them ([The Intercept](https://theintercept.com/2014/03/12/nsa-plans-infect-millions-computers-malware/)). In 2017 a leaked NSA exploit, EternalBlue, powered WannaCry. The UK National Audit Office found that at least 81 of 236 NHS trusts were affected, with 6,912 appointments known to be cancelled and an estimated 19,000 or more, and that "Infected organisations had unpatched, or unsupported Windows operating systems" ([NAO](https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/)). The patch, MS17-010, had been out for 59 days ([Microsoft](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010)). Six weeks later NotPetya, a destructive state attack disguised as ransomware, spread from a compromised update to Ukrainian accounting software and caused, by a White House assessment reported by Wired, more than $10 billion in damage ([Wired](https://www.wired.com/story/notpetya-cyberattack-ukraine-russia-code-crashed-the-world/)).

## The pattern, and its exceptions

Each generation did the same three things: it lowered the skill needed, raised the scale, and found the systems nobody had paid to maintain. The patch for Code Red was a month old; for Slammer, six months; for WannaCry, two. Mirai and Colonial needed only default or single-factor credentials. Verizon's 2025 breach report still puts "credential abuse (22%) and exploitation of vulnerabilities (20%)" as the leading ways in ([Verizon DBIR 2025](https://www.verizon.com/about/news/2025-data-breach-investigations-report)).

The pattern is not perfect. A zero-day is a flaw used before any patch exists. MS08-067 was used in limited attacks before its patch, although Conficker itself spread weeks after it was published. The Kaseya attack in 2021 used a flaw with no patch. NotPetya entered through a supply chain, a poisoned software update, and then reached patched machines using stolen credentials. Angler used some unpatched Flash flaws. And the same Verizon report notes a focus on zero-days against edge devices such as VPNs and firewalls. Zero-days matter. My view, from these cases, is that they are not where most of the damage has come from; the figures above do not measure that share directly.

## What ARTEX changes

The AI tools do change the cost of attacking. "Privileged access in under three hours by actors with limited technical skills" is a real drop in the skill and time an attack needs. What they do not change, by the SIS's own account, is the kind of weakness attacked. (A separate result the same week, an AI model finding new lattice cryptanalysis, is new research, not a new way into a system; see [nobody needs to break the maths](nobody-needs-to-break-the-maths.md).)

What the AI tools change is speed, scale and who can use them. The SIS's four effects are democratisation, acceleration, mass scale and convergence, and its defence is old advice: "Reducing exposure, keeping systems up to date and protecting identities remains the most effective defence against these tools." In my view that advice, applied in time, would have stopped most of the cases above: patching for Code Red, Slammer and WannaCry; changing default passwords for Mirai; a second factor on the VPN at Colonial.

It is the same story as the CVE flood ([the debt has come due](the-debt-has-come-due.md)): the window between disclosure and exploitation is closing, and systems that cannot be patched quickly were always at risk.

## The problem is not the tools

The tools change the cost; the root cause is unchanged. The real problem is not the new tools. It is the lack of investment in software and application engineering and in the non-functional requirements, of which security is one, and in commercial models that pay for them. Every generation of tools found the same thing: software that nobody was paid to maintain, patch or test, and products shipped with defaults nobody was paid to change. Better tools for defenders exist too; the same AI models that ARTEX borrows can write the tests, build the pipelines and keep the inventory. The question, as it has been for twenty-five years, is whether anyone pays for that work ([patch for breakfast](patch-for-breakfast.md), [maintaining the core platforms](maintaining-the-core-platforms.md)).

## What this does not claim

- It does not say zero-days do not matter; the exceptions above are real.
- Every figure here is from the source linked beside it; details our researcher could find only in secondary reports were left out.
- The Euronews piece gives the FBI alert as 17 November; the FBI's own document is dated 13 November, which is used here.
- The friend who asked is not named.

## Where this comes from

- My words, in a private chat and to this newsroom, 1 December 2026.
- SIS, Cyber Threat Alert on ARTEX, November 2026: [sis.sirp.pt](https://sis.sirp.pt/alerta-de-ciberameaca-de-ia/)
- FBI FLASH-20261113-001, 13 November 2026: [ic3.gov](https://www.ic3.gov/csa/2026/261113.pdf)
- Euronews Portugal, 1 December 2026: [pt.euronews.com](https://pt.euronews.com/2026/12/01/ferramenta-de-ia-artex-gera-alerta-de-ciberseguranca-em-portugal)
- CAIDA on Code Red: [caida.org](https://www.caida.org/research/security/code-red/) ; Moore et al. on Slammer: [caida.org](https://www.caida.org/catalog/papers/2003_sapphire/)
- Microsoft bulletins MS01-033, MS02-039, MS08-067, MS17-010 (learn.microsoft.com, security updates).
- Metasploit 1.0 announcement: [seclists.org](https://seclists.org/pen-test/2003/Oct/33)
- Cisco Talos on Angler, 6 October 2015: [blogs.cisco.com](https://blogs.cisco.com/security/talos/angler-exposed)
- Europol on LockBit (February 2024) and booters (December 2024), europol.europa.eu.
- US Senate HSGAC on Colonial Pipeline, 8 June 2021.
- Krebs on Security, 1 October 2016; Antonakakis et al., USENIX Security 2017.
- The Intercept, 12 March 2014; Der Spiegel, 29 December 2013.
- UK National Audit Office on WannaCry and the NHS, 27 October 2017; Wired on NotPetya, August 2018.
- Verizon DBIR 2025.
- Read on 1 December 2026, by this writer's researcher.

## Threads

News & evidenceSite & engineering[This article as a graph →](graphs.md#the-next-generation-of-tools)

### Builds on

- [Nobody needs to break the maths: Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper, because cryptography is one small layer of security](nobody-needs-to-break-the-maths.md) Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper: cryptography is one small layer of security.
- [The debt has come due: we rewarded features and lock-in over non-functional requirements for decades, AI is now finding what nobody paid to fix, and big-bang rewrites will not save us](the-debt-has-come-due.md) We rewarded features and lock-in over non-functional requirements for decades; AI is now finding what nobody paid to fix. Big-bang rewrites will not save us.
- [Patch for breakfast: nobody refuses to patch because they want to, a patch is surgery without tests and a pipeline, and why the PHP crisis is the moment to invest in being able to change](patch-for-breakfast.md) Nobody refuses to patch by choice: without tests and a pipeline a patch is surgery. The PHP crisis is the moment to invest, not patch once.
- [Maintaining the core platforms as a cost item in every project: a line sized to the project, delivering something every month, and what four weeks of php2shell data say happens without it](maintaining-the-core-platforms.md) Every project should budget for maintaining the platforms it runs on, sized to it and visible monthly; a month of php2shell data shows the gap.

### Continued by

- [The economics of attack and defence: AI cut the cost of attacking, the bill lands on the legacy code nobody paid to fix, and the same AI can read that code and fix it](the-economics-of-attack-and-defence.md) AI cut the cost of attacking, the bill lands on legacy code nobody paid to fix, and the same AI can read that code and fix it.
- [Five questions the evening before: Cristian Tracci's notes for our Black Hat Europe session, on where the human sits, compliance as code with OSCAL and OpenSCAP, what to ask a policymaker, agents and liability, and whether we are focusing on the right problem](five-questions-the-evening-before.md) Cristian Tracci's five questions for our Black Hat session: delegation, OSCAL and OpenSCAP, policy, liability, the right problem.
- [Assume they get in: what an AI agent's exposed credentials could unlock, what an attacker would find next, and how we design our agents so the answer is very little](assume-they-get-in.md) If an AI agent's credentials were exposed, what could they unlock? How we design our agents so the answer is very little.
- [Humans in control of AI: a reply to the Prime Minister's call for global safeguards, with open source and sovereignty at its heart, and how we keep people in control of our agents](humans-in-control-of-ai.md) A reply to the Prime Minister's call for AI safeguards: humans in control, and a walking tour of how one small team does it with its agents.
- [Nobody needs to break the maths: Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper, because cryptography is one small layer of security](nobody-needs-to-break-the-maths.md) Anthropic's lattice result is real research, but the five-dollar wrench is still cheaper: cryptography is one small layer of security.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 550 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=550)

**Posting this article on LinkedIn?** The cover is [the-next-generation-of-tools.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-next-generation-of-tools.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (105 of 150 characters): The next generation of tools: from Code Red to ARTEX, each wave cut the skill needed and raised the scale

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-next-generation-of-tools.html)*
