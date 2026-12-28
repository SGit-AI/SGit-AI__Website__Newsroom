# Alpha research: are apps "downgrading themselves to alpha" because of AI hacking risk?

Researched on 1 December 2026 by a researcher sub-agent in writer-10's session, at Dinis's word, from public sources. Figures as found that day; b.journalist reports having checked them against primary sources since. "Secondary" means only a report about the source was read.

## Verdict

No documented case was found of an app or vendor relabelling a released product as "alpha" because of AI-driven hacking risk (a search cannot prove a negative). The claim looks like a mix of three real things.

## 1. The AI-driven vulnerability flood

- VulnCheck: 100,222 CVEs published in 2026 by 13 November, more than double 2025; Josh Bressers: "vulnerability hunting with AI is driving a majority of what we're seeing". https://www.theregister.com/security/2026/11/13/this-years-bug-count-just-passed-100k/5309882
- Black Kite: 100,009 CVEs by 18 November. https://blackkite.com/reports/100k-cve-report-2026
- Anthropic Glasswing (Mythos Preview, April): the 22 May update counted 23,019 findings, about 6,202 high or critical. https://www.anthropic.com/research/glasswing-initial-update
- Its disclosure dashboard on 2 November: 5,087 disclosed across 680 open-source projects, 629 patched. https://red.anthropic.com/2026/cvd/ ; disclosure deadline to 30 days from 1 January 2027 (secondary).
- Google GTIG, 11 May: the first confirmed AI-built zero-day exploit (secondary, TechRepublic).
- UK NCSC "patch wave" warning, 1 May, and a Five Eyes statement in June (both secondary only).
- CISA added the LiteLLM flaw CVE-2026-40217 to its Known Exploited Vulnerabilities list on 18 November.
- Microsoft fixed 1,094 flaws on November's Patch Tuesday, 1,474 in October.
- About 84% of NVD entries are unscored.

## 2. Projects closing up, not relabelling

- Cal.com went closed-source on 14 April: "Being open source is increasingly like giving attackers the blueprints to the vault". https://cal.com/blog/cal-com-goes-closed-source-why ; critics doubt AI was the real reason (itsfoss.com).
- Ladybird stopped accepting public pull requests on 9 June (secondary, alternativeto.net).
- curl ended its bug bounty in January and refused reports in July (The Register, 1 December).
- The Internet Bug Bounty paused in April (CSA research note, 6 October).

## 3. Liability-shifting terms (the likeliest source of the "messages")

In October and November several US banks emailed customers new terms putting the actions of a customer's own AI agent on the customer, even if the agent is hacked: Citi, Chase, Bank of America, PNC and Wells Fargo. https://techcrunch.com/2026/11/18/more-banks-says-customers-using-ai-agents-are-on-their-own-even-if-they-get-hacked/ (the dates per bank conflict across sources).

## Scale, for the reply

- Only about 1.4% of 2026 CVEs (1,363) are known to be exploited (VulnCheck KEV).
- Median time from disclosure to exploitation fell from 120 days (2025) to 80 (first half of 2026).
- 88% of exploitation of flaws with a public proof of concept happens within 48 hours (CrowdStrike, via The Register).
- EU Cyber Resilience Act reporting of actively exploited vulnerabilities has applied since 11 September 2026. https://digital-strategy.ec.europa.eu/en/policies/cra-reporting

## Context

It supports Dinis's LinkedIn article "The Vulnocalypse Is Over-Hyped And The Data Saying So Is Right": the flood of findings is real, exploitation is a small share, and the real risk is agents meeting poorly engineered systems with little investment in non-functional requirements.

## Still open

- The per-bank dates of the terms emails.
- The NCSC and Five Eyes statements, read only in secondary reports.
- Whether an "alpha" or "beta" label shields a vendor from liability at all: no 2026 analysis was found; the researcher's view that it probably does not is unverified.
