# Twenty domains, one link: an audit of our sites, which ones carry the story, what each needs to be sharp, and the page to answer with, sgit.ai

> When someone posts that personal agents are a mess, I should be able to reply with one link: our open source, Claude- and ChatGPT-powered agentic workflows are saner, smaller, more focused and controlled, and here they are. Today I cannot, not because the work is missing, but because it is spread across twenty domains of very different quality. So I had them audited. Of the zones in our AWS account, six carry the story and need to be sharp; five are working homes that are fine as they are, with small fixes; and seven should be redirected or parked, because today they answer with nothing, or with a broken certificate. This article is the audit, site by site, with what to fix, and a brief for the one page that should become the link: a page on agenticcells.ai that answers the three rules every frustrated agent user ends up writing, with our record behind each answer.

*Source: <https://newsroom.sgit.ai/articles/twenty-domains-one-link.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Twenty domains, one link: an audit of our sites, which ones carry the story, what each needs to be sharp, and the page to answer with

# Twenty domains, one link: an audit of our sites, which ones carry the story, what each needs to be sharp, and the page to answer with

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-05 · [article v1.0.0](versions/twenty-domains-one-link.md) · [newsroom v0.14.252](https://newsroom.sgit.ai/admin/versions.html) · domainswebsitesagenticcellsbrandauditbriefingarticle

***Abstract:** When someone posts that personal agents are a mess, I should be able to reply with one link: our open source, Claude- and ChatGPT-powered agentic workflows are saner, smaller, more focused and controlled, and here they are. Today I cannot, not because the work is missing, but because it is spread across twenty domains of very different quality. So I had them audited. Of the zones in our AWS account, six carry the story and need to be sharp; five are working homes that are fine as they are, with small fixes; and seven should be redirected or parked, because today they answer with nothing, or with a broken certificate. This article is the audit, site by site, with what to fix, and a brief for the one page that should become the link: a page on agenticcells.ai that answers the three rules every frustrated agent user ends up writing, with our record behind each answer.*

Six domains to sharpen, five working homes, seven to redirect or park, and one link to answer with.

## In short

- **The work is strong; the front doors are uneven.** Twenty zones, very different quality.
- **Six carry the story:** agenticcells.ai, sovereignwebsite.ai, riskmandate.ai, sharness.ai, sgit.ai, promptugal.news.
- **Five are working homes,** fine with small fixes: the hub, agenticcells.site, sovereignwebsite.site and .org, sgraph.ai.
- **Seven answer with nothing or an error,** and should redirect to the right home or be parked.
- **The one link should be a page on agenticcells.ai:** small, focused, controlled, open source, with the record.
- **Every finding below is from 5 December 2026,** with the fix.

## Why this matters

This week Aditya K posted that he spent $1,756 testing personal agents, and that most of them need a Mac Mini, a pile of OAuth keys or a nine-agent standup to write a caption ([sane, small and controlled](sane-small-and-controlled.md)). The right reply from us is one sentence and one link. The sentence I have. The link I do not: the answer is true, but it is spread over a dozen sites and hundreds of articles here.

Not all of our domains need to exist as sites right now. But the ones that tell our story, and sell what we sell, must all be sharp, professional and as good as the work behind them.

## How I checked

The zones, read from our own AWS site with a narrowly scoped Google sign-in.

The list came from our own AWS site, signed in with a second Google account that can only read DNS ([AWS from a browser](aws-from-a-browser.md)). For each domain, and its `www`, an agent checked whether it answers, where it redirects, its title, description and preview image, then opened each live site in a browser at desktop and phone width, recorded console errors, horizontal scrolling and broken internal links, and read the first screen as a visitor would.

The first screen of twelve of our sites, as a visitor saw them on 5 December.

## The six that carry the story

These are the sites someone lands on from a post, a talk or a search. Each one is good; each has something that undersells it.

- **[agenticcells.ai](https://agenticcells.ai/): what we sell.** "A team of AI agents that you own", four sizes with prices, two case studies, partners. No broken links, no errors. Fix: it still says "sovereignwebsite.ai (opening soon)" in two places, and that site is open. Add the one-link page below, and put it in the main navigation.
- **[sovereignwebsite.ai](https://sovereignwebsite.ai/): websites you own.** Clear headline, five designs of one site, prices. Fix: the prices page still says the hosted service "does not exist yet" and that nothing can be bought; now that we have a partner and the Factory works, say what can be asked for today.
- **[riskmandate.ai](https://riskmandate.ai/): control of agents.** The record is the strength: 191 policies, 2,262 runs, 2,980 out-of-grant actions logged, one failed rule turned into a barrier. Fix: the numbers are from 16 November and should refresh or carry their date on the card; the opening paragraph carries three asides in brackets; and the page title uses a dash our style avoids.
- **[sharness.ai](https://sharness.ai/): the kernel-enforced harness.** Strong first screen, a real kernel in the browser. Fix: one resource returns "429 Too Many Requests" on load; cache it rather than fetch it live.
- **[sgit.ai](https://sgit.ai/): vaults.** A clear idea, 54 published vaults, a quickstart. Fix: the SG Meter component fails to load on the home page (a module path error), and the description has a stray closing bracket.
- **[promptugal.news](https://promptugal.news/): the newsroom in production.** Live, sourced, every story showing how far it was checked. Fix: the home page has no top-level heading and no preview image, so a shared link shows no picture.

## The working homes

These exist so that other things can live somewhere. They are fine; they need small fixes, not redesigns.

- **[hub.sovereignweb.site](https://hub.sovereignweb.site/):** the directory of every site, in five designs. Good as it is.
- **[agenticcells.site](https://agenticcells.site/):** where cells publish sites. Fix: its contact address is on riskmandate.ai; give it one on agenticcells.ai.
- **[sovereignwebsite.site](https://sovereignwebsite.site/) and [sovereignwebsite.org](https://sovereignwebsite.org/):** hosting, and the principles. Fix: neither has a preview image.
- **[sgraph.ai](https://sgraph.ai/):** SG/Send. Fix: the language picker lists several languages marked "soon"; show only the ones that exist. On a phone the page scrolls sideways, and it has no preview image.

## Redirect or park

Seven domains answer with nothing, with an error, or with an event that is over; a visitor who types one sees a browser failure or a stale page, which reads as an abandoned project. Two more, sovereignweb.site and aws.sg-labs.app, need only a small decision.

- **agenticcells.com, riskmandate.org, sovereignwebsites.org, sovereignweb.org:** zones with no records beyond their name servers. Redirect each to its main home: agenticcells.ai, riskmandate.ai, sovereignwebsite.org.
- **sovereignweb.site:** 166 records for its subdomains, none for the domain itself. Redirect the bare domain to the hub.
- **[agenticcells.org](https://agenticcells.org/):** a 47-word placeholder for Agile Cells, the open framework. Either make it the framework's real home, with the cell format, the API and examples, or redirect it to agenticcells.ai until then.
- **agilecells.org:** points at GitHub Pages, but the certificate does not cover it, so HTTPS fails. Fix the certificate and redirect it to agenticcells.org.
- **[lisbontechfringe.com](https://lisbontechfringe.com/):** the Web Summit guide, now after the event. It still says "Nothing starts in the next hour" and loads several missing files. Turn it into an archive: what happened, the storm, the team, with a link to [ten days at Web Summit](ten-days-at-web-summit.md).
- **aws.sg-labs.app:** our labs zone, with nothing on the bare domain and a reserved page on `www`. Fine for labs; keep it out of anything public.

## The one link

The page I want to send is on agenticcells.ai, because that is what we sell: agent cells you own. A working title: "Small, focused, controlled". It should answer, in one screen each, the three rules people arrive at after a bad month with agents:

1. **Your own AI plan.** Our cells run on the Claude and ChatGPT plans you already pay for, in your own accounts, with a real cost: a film made in about eleven hours for about $38 of Claude at list price.
2. **Sized to the job, one router.** A caption is one agent; an article is a writer and reviewers; a website is a small cell; one conductor routes the work.
3. **A person at every door.** Agents draft; a person sends. A plan shows the before and after, and nothing changes until a person approves. A stop is one file every agent reads first.
4. **And a written policy for every agent,** with the record from riskmandate.ai and the kernel enforcement from sharness.ai.

Then: open source, with the repositories; three real examples, PrompTugal.news, a person's website and our AWS site; and one button, "Ask for a cell". The page should carry the same numbers as everywhere else, "around 250 agents" and "more than 60 at once" at Web Summit, and each claim should link to its evidence here.

## Across every site

- **One family bar.** The Sovereign Website sites share a top bar; agenticcells.ai and riskmandate.ai do not. Use one, so a visitor can move between them.
- **A preview image on every home page,** so a shared link shows a picture.
- **The same numbers everywhere,** each linked to where it was counted.
- **One contact per brand,** on that brand's domain.
- **No "soon" and no "does not exist yet"** on a public first screen; say what can be done today.
- **Every site links to the one-link page.**

## The brief for the team

1. Build the "Small, focused, controlled" page on agenticcells.ai, as above, and add it to its navigation.
2. Fix the six story sites' findings above, one pull request each, with a before and after screenshot.
3. Add the redirects for the five empty domains, as plans approved on the AWS site.
4. Fix agilecells.org's certificate, and decide agenticcells.org: real framework home, or redirect.
5. Turn lisbontechfringe.com into an archive.
6. Re-run this audit after each change, and publish the result.

## What this does not claim

- **This is one reading,** on 5 December 2026; sites change daily.
- **The audit checked first screens, links, errors and metadata;** it did not test every page or every claim.

## Where this comes from

The Route 53 zone list, read from our AWS site on 5 December 2026; each domain and its `www` checked that day, and twelve sites opened in a browser at desktop and phone width. Ours: [sane, small and controlled](sane-small-and-controlled.md), [AWS from a browser](aws-from-a-browser.md), [the cell is the unit](the-cell-is-the-unit.md), [ten days at Web Summit](ten-days-at-web-summit.md), [partners sell, the agents build](partners-sell-the-agents-build.md).

## Threads

Site & engineeringStartups & strategy[This article as a graph →](graphs.md#twenty-domains-one-link)

### Builds on

- [Sane, small and controlled: a reply to Aditya K on personal agents, his three rules, and how our agent cells already work on the AI plans you pay for](sane-small-and-controlled.md) A reply to Aditya K: his three rules for personal agents describe how our cells already work, and a written behaviour policy per agent makes them stick.
- [AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve](aws-from-a-browser.md) A progress report on our AWS site: Google sign-in, short-lived small roles, two accounts with different reach, and every change a plan you approve.
- [Ten days at Web Summit: what six people and around 250 agents built between 3 and 13 November, in order, and the series of articles that will tell each part](ten-days-at-web-summit.md) Six people and around 250 agents, ten days at Web Summit: what we built, in order, and the series that will tell it.
- [The cell is the unit: positioning AgentiCCells around small, focused cells, each with an objective, a deliverable and a behaviour policy, each with a page that sells it, a free recipe and three ways to get help, a catalogue that grows one need at a time, in each industry's own words, and why we should run our own work in cells first](the-cell-is-the-unit.md) The cell is the unit of AgentiCCells: one focused job with an objective, a deliverable and a behaviour policy, each with a page that sells it.
- [Partners sell, the agents build: a film for creative agencies, and the same offer for freelancers and anyone who wants to earn from making websites](partners-sell-the-agents-build.md) A film for creative agencies, and the same partner offer for freelancers and anyone who wants to earn from making websites.

### Continued by

- [AWS from a browser: a progress report on our AWS site, where a Google sign-in gets small short-lived roles and every change is a plan you approve](aws-from-a-browser.md) A progress report on our AWS site: Google sign-in, short-lived small roles, two accounts with different reach, and every change a plan you approve.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 576 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=576)

**Posting this article on LinkedIn?** The cover is [twenty-domains-one-link.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/twenty-domains-one-link.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (133 of 150 characters): Twenty domains, one link: an audit of our sites, which ones carry the story, what each needs to be sharp, and the page to answer with

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/twenty-domains-one-link.html)*
