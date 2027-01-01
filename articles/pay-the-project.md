# Pay the project: why open source projects with millions of users should sell smaller, signed and maintained versions of themselves, why companies pay people to work on open source instead of paying the project, and how the same model reaches skills, standards, books and songs, sgit.ai

> Open source runs the software of nearly every company, and the money that reaches it is small, and largely indirect. The Linux Foundation estimates $7.7bn a year goes into open source, and 86% of it is staff time, people paid by companies to work on projects, while 60% of maintainers say they are unpaid. My proposal is that the projects with large numbers of users and downloads should sell what those users actually need, a customised version that is smaller, safer, signed, hashed and maintained for a particular audience, and find the price point the market sets. Where a company sells those builds instead, part of the revenue should go straight to the project. That is the work of villagers and town planners, and it applies to vibe-coded apps, skills, documents, standards, books and songs too: a direct connection between the creator and the person using their work.

*Source: <https://newsroom.sgit.ai/articles/pay-the-project.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Pay the project: why open source projects with millions of users should sell smaller, signed and maintained versions of themselves, why companies pay people to work on open source instead of paying the project, and how the same model reaches skills, standards, books and songs

# Pay the project: why open source projects with millions of users should sell smaller, signed and maintained versions of themselves, why companies pay people to work on open source instead of paying the project, and how the same model reaches skills, standards, books and songs

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-16 · [article v1.0.0](versions/pay-the-project.md) · [newsroom v0.14.349](https://newsroom.sgit.ai/admin/versions.html) · open-sourcebusiness-modelsmaintainerssovereigntycustomisationtown-plannersvillagerscreative-commonsbooksmusicarticle

***Abstract:** Open source runs the software of nearly every company, and the money that reaches it is small, and largely indirect. The Linux Foundation estimates $7.7bn a year goes into open source, and 86% of it is staff time, people paid by companies to work on projects, while 60% of maintainers say they are unpaid. My proposal is that the projects with large numbers of users and downloads should sell what those users actually need, a customised version that is smaller, safer, signed, hashed and maintained for a particular audience, and find the price point the market sets. Where a company sells those builds instead, part of the revenue should go straight to the project. That is the work of villagers and town planners, and it applies to vibe-coded apps, skills, documents, standards, books and songs too: a direct connection between the creator and the person using their work.*

Open source is worth trillions to its users; the money that reaches it is largely staff time, not the project.

## In short

- **Open source runs the software of nearly every company.** 98% of the codebases Black Duck audited for its 2026 report contained open source.
- **The money reaching it is small and indirect.** About $7.7bn a year, by the Linux Foundation's estimate, and 86% of that is staff time.
- **We have a strange situation:** companies pay people to work on an open source project, instead of paying the project itself. 60% of maintainers in Tidelift's survey say they are unpaid.
- **The missing strategy is to sell what users need.** A customised version of the project: smaller, safer, signed, hashed, maintained, and made for a particular audience.
- **The projects with large numbers of users and downloads should be offering this,** and discovering the price point. The market and the value will set it.
- **Not every project will have a revenue stream,** but compared with how mission-critical open source is, the potential is large.
- **Companies can do it for the projects,** as villagers and town planners, but then part of the revenue should go straight to the project.
- **It also applies to vibe-coded apps,** and beyond code: skills, documents, standards, Creative Commons work, books and songs.
- **The point is a direct connection** between the creator and the person using the work, as we are trying to build between a newsroom and its readers.

## Where open source runs, and where the money goes

Open source is everywhere, and it is mission-critical. Black Duck's 2026 report on the codebases it audited found that "Only 2% of the codebases we audited contained no open source components." The downloads are enormous: Sonatype counted 9.8 trillion downloads across Maven Central, PyPI, npm and NuGet in its 2026 report, up 67% in a year. One JavaScript library, lodash, was downloaded 221 million times in the week to 15 December 2026.

Harvard Business School researchers estimated that "The $8.8 trillion number represents the demand-side value of OSS": what it would cost companies to rebuild what they use. They also found that firms would pay "3.5 times more" without it, and that about 5% of programmers created over 90% of the value.

Now look at the money that reaches it. A Linux Foundation, GitHub and Harvard study estimated that "approximately $7.7 billion is invested across the entire open source ecosystem annually", and that "86% of investment is in the form of contribution labor by employees and contractors". Only 14% is direct money.

That is the ridiculous situation. Companies pay some money to have their own people work on an open source project, on their own priorities, instead of paying the project itself. And the people who maintain the projects are often not paid at all: in Tidelift's 2024 survey of over 400 maintainers, 60% described themselves as unpaid hobbyists.

We have seen what happens when a critical project rests on a few unpaid people. In March 2024 a backdoor was found in xz-utils, a compression library found in a great many Linux systems, maintained for years by one person, after an attacker spent two years becoming a co-maintainer. Log4Shell, in Log4j, is still being downloaded: Sonatype counted 42 million downloads of vulnerable versions in 2025.

## The missing strategy

I think the missing strategy is the one I described in [selling less code](selling-less-code.md), seen from the project's side.

A company that uses a big open source project uses a fraction of it. What it needs is not the whole project, but a version of it that:

- **is smaller,** with only the code needed for the capability it uses, because every feature has a cost in maintenance, cognitive load and attack surface;
- **is safer,** because the code it does not ship cannot be attacked, as I argued in [the code you do not ship](the-code-you-do-not-ship.md);
- **is customised and personalised** for that audience: its configuration, its integrations, its sector;
- **is signed and hashed,** so the customer can prove what it runs and where it came from;
- **is maintained,** with patches backported for as long as the customer runs it.
From the whole project to a build for one audience: smaller, signed, hashed and maintained, paid for.

The projects with large amounts of users and downloads are the ones that should be offering this. They know the code better than anyone, they see the issues first, and they are the right people to certify a smaller build.

And they should be discovering where the price point is. It will be set by market economics and by value: what it is worth to a bank, a hospital or a government to run a smaller, signed version of a library its business depends on, with someone accountable for it. Not every project will have a revenue stream. But if you compare where the open source work and jobs are with how mission-critical the software is, the gap is large.

Pieces of this market already exist, which shows that people pay for it:

- **Chainguard** builds minimal, hardened images of open source; it raised $356m in April 2025 at a $3.5bn valuation, and says its factory hardens "over 13,000 individual packages and git repositories".
- **Docker** made over 1,000 hardened images free under the Apache 2.0 licence in December 2025, and sells "customizations, regulated-industry compliance, or faster patching" as an enterprise tier.
- **HeroDevs** sells continued support for open source that has reached end of life, and raised $125m in July 2025.
- **Red Hat** built a business on subscriptions to open source, and IBM bought it for about $34bn in 2019.
- **Tidelift** paid maintainers and sold assurances on their packages to companies, and was bought by Sonar in December 2024.

What is missing from that list is the project itself as the seller, and a direct line from the revenue to the people who wrote the code.

## Two routes to market

There are two ways to do this, and both are fine.

Two routes: the project sells the builds, or a company sells them and part of the revenue goes to the project.

**The project sells it.** The maintainers, or a company they set up, offer customised, signed, maintained builds to the people who depend on them. The revenue pays for the maintainers, the pipeline and the security work that today depends on goodwill.

**A company sells it for the project.** Many projects will not want to run a sales team. A company can do the customising, the certifying and the maintaining. But I would argue those companies should have a direct revenue stream that goes straight to the open source project: a share of every build sold, published, so the users can see that the project they depend on is being paid.

These are what I call [villager and town planner companies](software-vendors-as-villagers.md). The explorers create something new; the villagers make it usable for a particular audience; the town planners make it reliable, certified and maintained at scale. With so much vibe coding, and so many people creating things, we need more people to put this together. Some of it will be customised versions of open source projects. Some of it will be customised versions of something somebody vibe coded: the [explorer coders](villager-services-for-explorer-coders.md) will need villagers too.

## No sovereignty without open source

This matters beyond business. You cannot have sovereignty if you do not have open source. A country, a company or a person that cannot read, change and rebuild the software it runs depends on whoever can.

Governments are starting to see open source as infrastructure. Germany's Sovereign Tech Agency says it has supported 140 technologies since October 2022 and invested €47.5m in commissioned work. The EU has a pilot for a European Sovereign Tech Fund, and its open source strategy of June 2026 includes, by the Open Source Initiative's account, a maintenance instrument for "essential components".

Public money helps, but it cannot be the whole answer. A smaller, signed, maintained build, bought by the people who use it, is a way to pay for the commons that scales with use.

## Beyond code: skills, standards, books and songs

The same model should apply to everything released in the open: skills, documents, standards, Creative Commons work, and even books.

The same model beyond code: a version for you, made by the creator or someone working with them.

- **Skills.** An agent skill published openly can be sold as a version tuned and maintained for one team, by the people who wrote it.
- **Standards and documents.** A standard released openly can be sold as the subset that applies to one sector, mapped to its controls, and kept up to date.
- **Books.** Why can't I have a customised version of a book, for me: the chapters that apply to my work, in my context, maintained as the field moves?
- **Songs.** Why can't I have a version of a song I love, made for something I want to use it for? It does not need to be the artist. It can be somebody who works with the artist or for the artist, who understands the song.

Music is starting to move this way. In May 2026 Spotify and Universal Music agreed to allow licensed fan-made AI covers and remixes, with artists opting in and plays paying the original rights holders. In June 2026 Deezer launched a remix feature in France that "requires the explicit consent of the original artists and rights holders", and says "artists get paid for every stream of the remixed tracks". It is the same idea I wrote about in [a thousand versions of a song](a-thousand-versions-of-a-song.md).

## A direct line from the creator to the user

The idea underneath all of this is to create a direct connection between the author, the creator, and the user. That is what we are trying to do in the newsroom: the value goes from the reader to the person who did the work, [without a platform in between](i-just-want-to-buy-the-article.md).

For open source, that means paying the project for what you use, in a form that is smaller, safer and maintained for you. For a book or a song, it means a version for you, made by the people who understand it. And in each case, the price is found by the market, and the money goes to the creator.

A direct line from the creator to the user: a build, a book or a song made for one person.

## What this does not claim

- **The $7.7bn is an extrapolation** from 501 organisations' answers, and the $8.8 trillion is a demand-side estimate with a wide range; both are about the scale, not a precise figure.
- **Tidelift's survey is from 2024;** I found no later edition. In the same survey, 47% said they were unpaid for their work, a differently worded question.
- **The EU maintenance instrument** is described as the Open Source Initiative reported it; check the Commission's own text before relying on its amount.
- **Not every open source project can sell builds,** and licences differ; some do not allow relicensing, and an agent never picks a licence.
- **None of this is a product we sell today** for any open source project; it is a model, and our own work on it is beta.

## Where this comes from

My voice memo of 16 December 2026. The facts were checked on 16 December 2026 by a research agent of this site:

- Black Duck, [Open Source Security and Risk Analysis 2026](https://www.blackduck.com/resources/analyst-reports/open-source-security-risk-analysis.html); Sonatype, [State of the Software Supply Chain 2026](https://www.sonatype.com/press-releases/sonatype-research-reveals-open-malware-grows-75-percent), 28 January 2026; npm, [lodash downloads](https://api.npmjs.org/downloads/point/last-week/lodash).
- HBS Working Knowledge, [open source software: the nine trillion resource companies take for granted](https://www.library.hbs.edu/working-knowledge/open-source-software-the-nine-trillion-resource-companies-take-for-granted), 22 March 2024.
- Linux Foundation, [understanding the state of open source funding in 2024](https://linuxfoundation.org/blog/understanding-the-state-of-open-source-funding-in-2024), 18 December 2024; The Register, [open source maintainers underpaid](https://www.theregister.com/2024/09/18/open_source_maintainers_underpaid/), 18 September 2024.
- Akamai, [the xz-utils backdoor](https://www.akamai.com/blog/security-research/critical-linux-backdoor-xz-utils-discovered-what-to-know); Sovereign Tech Agency, [technologies supported](https://sovereign.tech/tech); Digital Commons EDIC, [the EU Sovereign Tech Fund pilot](https://commons.ngi.eu/2026/04/01/digital-commons-edic-takes-shape-with-more-countries-director-and-first-projects/), 1 April 2026; Open Source Initiative, [on the EU tech sovereignty package](https://opensource.org/blog/osi-welcomes-the-european-unions-tech-sovereignty-package), 5 June 2026.
- Chainguard, [Series D](https://www.chainguard.dev/unchained/announcing-chainguards-series-d-building-the-safe-source-for-all-open-source), April 2025; Docker, [hardened images free for everyone](https://www.docker.com/press-release/docker-makes-hardened-images-free-open-and-transparent-for-everyone/), December 2025; SiliconANGLE, [HeroDevs raises $125m](https://siliconangle.com/2025/07/24/herodevs-raises-125m-provide-long-term-support-legacy-open-source-projects/), 24 July 2025; Red Hat, [IBM closes its acquisition](https://www.redhat.com/en/about/press-releases/ibm-closes-landmark-acquisition-red-hat-34-billion-defines-open-hybrid-cloud-future), 9 July 2019; Sonar, [to acquire Tidelift](https://sonarsource.com/company/press-releases/sonar-to-acquire-tidelift), December 2024.
- TechCrunch, [Spotify and Universal Music allow fan-made AI covers and remixes](https://techcrunch.com/2026/05/21/spotify-and-universal-music-strike-deal-allowing-fan-made-ai-covers-and-remixes/), 21 May 2026; The Next Web, [Deezer Remix Lab](https://thenextweb.com/news/deezer-remix-lab-fan-remixes-no-ai-artist-consent), 24 June 2026.

On this site: [selling less code](selling-less-code.md), [the code you do not ship](the-code-you-do-not-ship.md), [software vendors should become villagers and town planners](software-vendors-as-villagers.md), [villager services for explorer coders](villager-services-for-explorer-coders.md), [a thousand versions of a song](a-thousand-versions-of-a-song.md) and [I just want to buy the article](i-just-want-to-buy-the-article.md).

## Threads

Startups & strategyNews & evidence[This article as a graph →](graphs.md#pay-the-project)

### Builds on

- [Selling less code: the economics of customised open source, where the customer pays for the features they use, the maker certifies what it ships, and the pipeline is finally tied to revenue](selling-less-code.md) The economics of customised open source: the customer pays for the features they use, the maker certifies it, and the pipeline is tied to revenue.
- [The code you do not ship: why the future of software is removing functionality, and who gets paid to keep it small](the-code-you-do-not-ship.md) Code is a liability, the worst bugs sit in features nobody needed, and models make removing it safe. The minimal viable code path, and who maintains it.
- [Software vendors should become villagers and town planners: let users explore on top of the product, sell them the maintenance of what they build, and use Firefox as the example of what happens if you don't](software-vendors-as-villagers.md) Users can now rebuild the part of a product they need; what stops them is maintenance. Vendors should sell that, as villagers and town planners.
- [Villager services for explorer coders: the founders with ten years of checklists will build the apps, and the business is everything behind them, sold in finite packs, never as rent](villager-services-for-explorer-coders.md) Villager services for explorer coders: founders with ten years of checklists build the apps; we sell everything behind them in finite packs.
- [A thousand versions of a song: the song you love was always one of many drafts, chosen by people who were often not paid for it, so with AI drafts now cheap, I think the value moves to the version an artist re-records and plays live](a-thousand-versions-of-a-song.md) The song you love was always one of many versions, shaped by people rarely paid. With AI drafts cheap, the value moves to what artists re-record and play.
- [I just want to buy the article: what happened when I tried to pay Harvard Business Review for one piece I wanted to answer, the arithmetic of a subscription, and ten things HBR could sell a reader like me, most of them already running on this newsroom](i-just-want-to-buy-the-article.md) I tried to pay HBR for one article and was offered a subscription. The arithmetic says 24p to 55p; and ten things HBR could sell a reader like me.

### Continued by

- [Start with the use case: ten jobs that Send can do for companies, a drop box that fits on any website, and how we find the people who need it](start-with-the-use-case.md) People ask how to receive something safely from a client. So lead with a drop box that fits on any website, and go first ourselves.
- [Building tools is the rule, not the exception: why professionals need engineering teams and access to development all the time, why technology is a continuous flow of small problems solved and never a one-off, and how a set of interviews recorded at Black Hat became a pipeline of small tools](building-tools-is-the-rule.md) Technology is a flow of small problems solved, never a one-off. Publishing my Black Hat interviews needed a chain of small tools, and the bar keeps rising.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 677 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=677)

**Posting this article on LinkedIn?** The cover is [pay-the-project.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/pay-the-project.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (127 of 150 characters): Pay the project: why open source projects with millions of users should sell smaller, signed, maintained versions of themselves

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/pay-the-project.html)*
