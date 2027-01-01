# Glucose in the air: four glucose monitors tested at Black Hat, two that could be read from nearby and one whose readings could be changed, vendors slow to answer, and why good-faith researchers should get the code instead of having to reverse engineer it, sgit.ai

> At Black Hat Europe today, two researchers from Doyensec presented a comparison of four continuous glucose monitors. In two of them, an attacker close to the patient could steal live readings, and in one could tamper with calibration values; the same secret lived in both the mobile app and the sensor firmware. The other two vendors anchored trust properly from the start. Two things about this worry me. First, the vendors of the vulnerable devices ignored the researchers; in Dark Reading's words, they "aren't rushing to fix them". That should not be possible for a medical device, and it says something is still broken in how compliance works. Second, the researchers spent two months reverse engineering, which is very inefficient. For the two devices where they found nothing: were they secure, or were the researchers unlucky? Following my article on the economics of a zero-day, I think there is a big opportunity here: a protocol that gives anyone on the good side, motivated to spend the time, access to the code and the documents. These devices are used by our families. Users should not be the testers, and luck, or attackers not looking, cannot be a defence.

*Source: <https://newsroom.sgit.ai/articles/glucose-in-the-air.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Glucose in the air: four glucose monitors tested at Black Hat, two that could be read from nearby and one whose readings could be changed, vendors slow to answer, and why good-faith researchers should get the code instead of having to reverse engineer it

# Glucose in the air: four glucose monitors tested at Black Hat, two that could be read from nearby and one whose readings could be changed, vendors slow to answer, and why good-faith researchers should get the code instead of having to reverse engineer it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-10 · [article v1.0.0](versions/glucose-in-the-air.md) · [newsroom v0.14.279](https://newsroom.sgit.ai/admin/versions.html) · securitymedical-devicesglucose-monitorsblack-hatdisclosureresearchersregulationobscurityarticle

***Abstract:** At Black Hat Europe today, two researchers from Doyensec presented a comparison of four continuous glucose monitors. In two of them, an attacker close to the patient could steal live readings, and in one could tamper with calibration values; the same secret lived in both the mobile app and the sensor firmware. The other two vendors anchored trust properly from the start. Two things about this worry me. First, the vendors of the vulnerable devices ignored the researchers; in Dark Reading's words, they "aren't rushing to fix them". That should not be possible for a medical device, and it says something is still broken in how compliance works. Second, the researchers spent two months reverse engineering, which is very inefficient. For the two devices where they found nothing: were they secure, or were the researchers unlucky? Following my article on the economics of a zero-day, I think there is a big opportunity here: a protocol that gives anyone on the good side, motivated to spend the time, access to the code and the documents. These devices are used by our families. Users should not be the testers, and luck, or attackers not looking, cannot be a defence.*

Two months of reverse engineering, or a protocol that gives good-faith researchers the code.

## In short

- **Four glucose monitors, two vulnerable.** From nearby: stolen readings, and in one case changed calibration.
- **One secret in the app and the firmware.** The same key, everywhere.
- **The vendors were slow to answer.** For a medical device, that should not be possible.
- **The law already asks for disclosure plans.** In the US since 2023; enforcement is the gap.
- **Two months of reverse engineering is inefficient.** And it cannot tell secure from unlucky.
- **Give good-faith researchers the code,** under a protocol. The zero-day economics, applied.
- **Users should not be the testers,** and luck is not a defence.

## The talk

The talk was "Glucose in the Air: Wireless Medical IoT Without a Trust Anchor", by Bartłomiej Górkiewicz and Mohamed Ouad of Doyensec, at Black Hat Europe in London this morning. "Over a two-month period, we conducted a comparative security assessment of four commercial continuous glucose monitoring (CGM) sensors", they wrote. In two of them, attackers "in close proximity can exploit weaknesses in device pairing and trust establishment to impersonate trusted devices".

What that meant in practice: "stolen live readings, tampered calibration values, and cloud APIs that return another patient's glucose history". And the root of it: "the same secret lives in both the mobile app and the sensor firmware". Extract it once, and you have it for everyone.

Changing a glucose reading is not a privacy problem. People decide how much insulin to take on these numbers, and some automatic insulin pumps act on them directly. Dark Reading's headline today was "Glucose Monitor Bugs Could Open Door to Fatal Overdoses".

## The vendors who did not answer

The first thing I find very problematic is the vendors' response. As I heard it from the talk, the vendors of the vulnerable devices ignored the researchers. Dark Reading's standfirst puts it as "certain Chinese IoT vendors aren't rushing to fix them", and press summaries say the reports went in months before the talk.

That should not be possible. It shows that something is still very broken in how compliance works for these devices, if a company feels it can get away with not responding to a report like this.

And it is not for lack of rules. In the United States, since March 2023, section 524B of the Food, Drug, and Cosmetic Act requires makers of "cyber devices" to have "a plan to monitor, identify, and address, as appropriate, in a reasonable time, postmarket cybersecurity vulnerabilities and exploits, including coordinated vulnerability disclosure", to patch "as soon as possible out of cycle, critical vulnerabilities that could cause uncontrolled risks", and to provide a software bill of materials. In the EU, the Medical Device Regulation requires software built with "information security" in its life cycle and "protection against unauthorised access"; the Cyber Resilience Act, whose reporting duties started in September, leaves medical devices to that regulation.

So the duties exist. What seems to be missing is the consequence of ignoring them, especially for a vendor selling across borders.

## Two months, and still a guess

The second thing is how much work it took. These researchers had to reverse engineer heavily: apps, firmware, radio protocols. That is very inefficient.

And it leaves a question nobody can answer. For the two devices where they found nothing, is that because those devices are secure, or because the researchers were unlucky, or ran out of time? The talk suggests real design differences, "what other vendors did differently to anchor trust from the start", and that is good to hear. But a two-month external test cannot prove that a vulnerability is absent. With reverse engineering, a lot of security becomes a matter of time and effort.

## Give them the code

This connects directly to [the economics of a zero-day](the-economics-of-a-zero-day.md). There I argued that researchers are where the maths works: they only need to find the bug first, and they are paid in money, credibility and jobs, so we should make their lives as easy as possible.

So I think there is a big opportunity now, and a business space, for a protocol: anyone on the good side, motivated to find problems and to spend the time, gets access to the materials. The code, the design documents, the protocol specifications, test devices and test keys, under an agreement that covers disclosure. Reverse engineering makes the work exponentially harder and slower, and it buys the vendor nothing against a determined attacker.

Parts of this exist. In the US, the copyright exemption for "good-faith security research" now covers circumventing protection on a lawfully acquired device. At DEF CON in 2024, "10 medical device companies" brought devices for hackers to test, and they found "42 unique vulnerabilities". Abbott joined the FDA's hackers initiative in 2019, saying "none of us can do our job in a bubble." What I could not find is a programme that gives researchers the source code. That is the step I am proposing.

And with AI now able to review code at scale, a vendor that publishes, or shares under such a protocol, gets far more eyes than any two-month engagement.

## Users are not the testers

These devices are used by people: by our families, by individuals who have no idea how secure they are. The International Diabetes Federation counts 589 million adults living with diabetes. Especially given where we are going, we should not depend on security by obscurity.

I am sure there are people inside these companies who want to do the right thing, who understand the problems and the risks. Sometimes they are startups, and startups have to take risks. That is fine. But the users should not be the ones who are impacted, and the users should not be the ones testing it. Luck, or attackers not happening to focus on your product, cannot be one of your defences.

It can be done well. When Rapid7 reported flaws in an insulin pump in 2016, the vendor was "highly responsive". When pacemakers needed a security fix in 2017, 465,000 were recalled and patients had to visit a clinic for the update. Responding is possible, and it is expensive; not responding moves the cost to the patient.

## Map the decisions

At the end of the day, we need companies to make good decisions from a security point of view, and we need to map those decisions. When a vendor does not fix a reported flaw in a medical device, someone accepted that risk on behalf of the patients. That acceptance should be explicit, recorded, and owned by a named person, all the way up, as I described in [accountable all the way up](accountable-all-the-way-up.md). Then a regulator, a hospital or a patient can see who decided, and why.

## What this does not claim

- **I have not seen the talk's slides or data.** This is from the published abstract, takeaways and press coverage.
- **I do not name the vendors.** The device names come from press summaries I could not read in full.
- **"Months" is from those summaries,** not from a timeline I could check myself.
- **Whether these monitors are "cyber devices" under US law is untested here;** the definition turns on internet connection.
- **The access protocol is a proposal.** Vendors would need agreements, test units and time to make it work.

## Where this comes from

- My memo of 10 December 2026 (`admin/notes/2026-12-08__licences-v2/memo-15.md`).
- Górkiewicz and Ouad (Doyensec), "Glucose in the Air: Wireless Medical IoT Without a Trust Anchor", [Black Hat Europe 2026](https://www.blackhat.com/europe/briefings/schedule/#glucose-in-the-air-wireless-medical-iot-without-a-trust-anchor-56647), 10 December 2026; earlier at [Hack.lu 2026](https://pretalx.com/hack-lu-2026/talk/ZG7W3T/).
- Nate Nelson, [Glucose Monitor Bugs Could Open Door to Fatal Overdoses](https://www.darkreading.com/vulnerabilities-threats/glucose-monitor-bugs-fatal-overdoses), Dark Reading, 10 December 2026.
- [21 U.S.C. 360n-2](https://www.law.cornell.edu/uscode/text/21/360n-2) (FD&C Act section 524B); FDA, [Cybersecurity in Medical Devices](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cybersecurity-medical-devices-quality-management-system-considerations-and-content-premarket), February 2026.
- MDCG 2019-16 Rev.1, [Guidance on Cybersecurity for medical devices](https://health.ec.europa.eu/document/download/b23b362f-8a56-434c-922a-5b3ca4d0a7a1_en); Cyber Resilience Act, Regulation (EU) 2024/2847, Articles 2 and 71.
- [37 CFR 201.40](https://www.law.cornell.edu/cfr/text/37/201.40) (DMCA section 1201 exemptions).
- Medtronic, [When health tech meets ethical hacking](https://news.medtronic.com/when-health-tech-meets-ethical-hacking-newsroom), 26 September 2024; Abbott, [device cybersecurity](https://abbott.com/corpnewsroom/strategy-and-strength/device-cybersecurity.html), 21 August 2019.
- Rapid7, [R7-2016-07, Animas OneTouch Ping](https://www.rapid7.com/blog/post/2016/10/04/r7-2016-07-multiple-vulnerabilities-in-animas-onetouch-ping-insulin-pump/); SecurityWeek, [St. Jude Medical recalls 465,000 pacemakers](https://www.securityweek.com/st-jude-medical-recalls-465000-pacemakers-over-security-vulnerabilities/), 31 August 2017.
- International Diabetes Federation, [Diabetes Atlas, 11th edition](https://idf.org/news-and-resources/news/idf-diabetes-atlas-11th-edition/), 2025.
- All read on 10 December 2026 by a research sub-agent and the writer; Black Hat's own page was read through a mirror of its schedule. The diagram is mine.

## Threads

Agents & policyNews & evidence[This article as a graph →](graphs.md#glucose-in-the-air)

### Builds on

- [The economics of a zero-day: why we see so few, the six tests a vulnerability must pass before it pays an attacker, why every exploit you send is a blueprint, and why researchers are the ones for whom the maths works](the-economics-of-a-zero-day.md) Why we see so few zero-days: six tests before one pays an attacker, every exploit sent is a blueprint, and researchers are paid for just two.
- [Accountable all the way up: a reply to Yair Millenbach on naming a human owner, and the fractal workflow that takes each risk from operator to board](accountable-all-the-way-up.md) A reply to Yair Millenbach: every agent needs a named human owner, and every risk a chain of acceptances from the operator to the board.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 609 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=609)

**Posting this article on LinkedIn?** The cover is [glucose-in-the-air.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/glucose-in-the-air.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (145 of 150 characters): Glucose in the air: two of four glucose monitors at Black Hat could be read from nearby, the vendors were slow, and why researchers need the code

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/glucose-in-the-air.html)*
