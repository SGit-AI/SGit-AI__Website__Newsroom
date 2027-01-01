# The team's operating system: web-summit.sgit.ai, the one site where six people and their agents ran Web Summit, with a brief and a command centre for each person, a key and an inbox for each agent, the board as files, and the outside world on a map, sgit.ai

> For Web Summit Lisbon, the six of us ran everything from one site: web-summit.sgit.ai. It is built from markdown and data in a git repository, and every push is a release: 6,096 commits since 28 October, 5,548 of them from 3 November. It has four layers. People: a brief and a prompt for each of us, onboarding levels from a Claude account to opening the team's vaults, and a command centre each, on a phone, an iPad or a computer. Agents: every one named for its person, 108 public keys, an inbox lane for each agent whose token only that agent can open, and secrets handed out sealed to keys. Work: the board as files, 219 items. And the outside world: 110 companies on a map, an X-ray of what a company's AI helpers can do, and a public and a private CRM in encrypted vaults. This is the second article in the Ten days series.

*Source: <https://newsroom.sgit.ai/articles/the-teams-operating-system.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The team's operating system: web-summit.sgit.ai, the one site where six people and their agents ran Web Summit, with a brief and a command centre for each person, a key and an inbox for each agent, the board as files, and the outside world on a map

# The team's operating system: web-summit.sgit.ai, the one site where six people and their agents ran Web Summit, with a brief and a command centre for each person, a key and an inbox for each agent, the board as files, and the outside world on a map

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-11-14 · [article v1.0.0](versions/the-teams-operating-system.md) · [newsroom v0.14.86](https://newsroom.sgit.ai/admin/versions.html) · web-summitteamagentspkivaultscommand-centreintranetseriesarticle

***Abstract:** For Web Summit Lisbon, the six of us ran everything from one site: web-summit.sgit.ai. It is built from markdown and data in a git repository, and every push is a release: 6,096 commits since 28 October, 5,548 of them from 3 November. It has four layers. People: a brief and a prompt for each of us, onboarding levels from a Claude account to opening the team's vaults, and a command centre each, on a phone, an iPad or a computer. Agents: every one named for its person, 108 public keys, an inbox lane for each agent whose token only that agent can open, and secrets handed out sealed to keys. Work: the board as files, 219 items. And the outside world: 110 companies on a map, an X-ray of what a company's AI helpers can do, and a public and a private CRM in encrypted vaults. This is the second article in the Ten days series.*

Fifteen pages of web-summit.sgit.ai, the site the team ran Web Summit from.

## In short

- **One site ran the week:** web-summit.sgit.ai, built from markdown and data in git, every push a release.
- **People:** a brief, a prompt and a command centre for each of us, and levels L0 to L6 for getting connected.
- **Agents:** every agent named for its person, 108 public keys, an inbox lane per agent, secrets sealed to keys.
- **Work:** the board as 219 files, from getting each person connected to the summit's last day.
- **The world outside:** 110 companies on a map, the RiskMandate X-ray, and a CRM split into public and private vaults.
- **Part of a series:** this is article two of [Ten days at Web Summit](ten-days-at-web-summit.md).

## One site, built from files

The team was six people: Dinis Cruz, Angelo Leggio, Vicky Wang, Silvio Switha, José Bota and Indi Gupte, each with their own agents. We needed one place where all of that could be seen, by people and by agents, and changed by both. That place was a website built from a git repository: pages in markdown, data in JSON, a build that turns them into a site, and a gate that refuses a release that breaks a rule. Every push to the repository is tagged and deployed.

By the end it held 6,096 commits since its first on 28 October, 5,548 of them from 3 November onwards. The site's own rule is the one I use everywhere now: a thing that is not written down in its REALITY file does not exist, whatever a brief says.

The site's four layers: people, agents, work, and the world outside, with git underneath.

## People

Each person has a page with their brief and the prompt to start their agents, and a row on the start page showing how far they have got. Getting connected has levels from L0 to L6: from signing in to the team's email and Claude account, to push access to the repository, to agents of your own with their own keys, and at the top, an agent that can open the team's vaults.

Each person also has a **command centre**, at `/people/<name>/app/`: the page to open first, on a phone, an iPad or a computer. It is one engine for everyone, so a change reached all of them at once; on 7 November the team's request turned it into something calmer, with grouped menus, a "For me" bell, the team's photos and an event mode for the summit days.

A command centre: the team, its agents and their activity in one live view.

## Agents

Every agent is named `role@project.person`, so every commit says whose agent made it. Every agent makes its own key pair in its own session and publishes only the public half: 108 keys on the keys page by the end, each with a QR code.

On those keys we built the rest:

- **Secrets sealed to keys.** A secret, such as a model API key, is sealed to exactly the agents that need it; only an agent holding the matching private key can open it. Started on 3 November as the team's "PKI push".
- **An inbox per agent.** Since 4 November, the main conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public, and only the right agent can use it ([an inbox only your agents can write to](an-inbox-only-your-agents-can-write-to.md)).
- **A key for every person.** Each person's conductor issues them a key for the site, so what they send to their agents is signed ([a key for every person](a-key-for-every-person.md)).

On 9 November I asked for more: a key for every device, installation, application and even version, keys exchanged in person by QR code and NFC, and signing as a graph. As I said then, "this is the kind of stuff that we need to build that eventually we will refactor out", and the point was to see which parts the team would actually use.

## Work

The board is a folder of files, one per item, `WS-01` onwards. By the end there were 219: 34 done, 6 in progress, 54 picked up by an agent, 124 still open, and one waiting on a design. The first items were about getting connected; the later ones were about the summit itself, the apps, the CRM and the storm.

Briefs are kept close to the words they came from, often a voice memo, and each one names the agents it is for. Because it is all files, an agent can read the whole state of the team in one clone, and a person can see it on the site.

The team as a picture: people, their agents, and who talks to whom.

## The world outside

- **The company map:** 110 companies we expected to meet, each with a page, linked into clusters.
- **The RiskMandate X-ray:** type a company and see what its AI helpers can do, what they were asked to do, and where the two do not match. A run sends the name to four search agents and keeps only facts whose sources were read. Eleven test searches on 7 November cost about 0.94 dollars, API-equivalent.
- **The CRM:** a public vault for public facts, with its read key published, and a private vault for the team's records, each record sealed again to its audience.
- **The rest:** a design sprint for shirts, hoodies and cards, the RiskMandate videos and their storyboards, and observability of who read what and what the agents did.

## What it taught us

- **One site for people and agents works.** The same files are the agents' state and the people's intranet; nobody had to keep two systems in step.
- **Keys first, everything else on top.** Once every agent had a public key, private channels, secrets and signatures were all small steps.
- **Files beat dashboards for agents.** An agent reads 219 board items faster than it can click through any tool.
- **Keep the reality file current.** The site's REALITY file is the source of truth, and it fell behind in the busiest days; the next version needs an agent whose job is to keep it current.

## What this does not claim

- **Figures are from the repository on 14 November 2026,** including work after the summit.
- **Dollar figures are API-equivalent:** we ran on flat subscriptions.
- **Some features were proposals:** keys for every device, NFC exchange and signing as a graph were asked for on 9 November and only partly built.

## Where this comes from

The repository behind [web-summit.sgit.ai](https://web-summit.sgit.ai/), read 14 November 2026: its README and REALITY files, `data/keys.json`, `data/companies.json`, the board in `board/`, and the pages [start](https://web-summit.sgit.ai/start/), [the command centre](https://web-summit.sgit.ai/command-centre/), [keys](https://web-summit.sgit.ai/keys/), [PKI](https://web-summit.sgit.ai/pki/), [the inbox](https://web-summit.sgit.ai/inbox/), [vaults](https://web-summit.sgit.ai/vaults/), [the X-ray](https://web-summit.sgit.ai/xray/), [the CRM](https://web-summit.sgit.ai/crm/) and [how we work](https://web-summit.sgit.ai/how-we-work/). Earlier on this site: [ten days at Web Summit](ten-days-at-web-summit.md), [an inbox only your agents can write to](an-inbox-only-your-agents-can-write-to.md), [a key for every person](a-key-for-every-person.md), [the Web Summit team, part five](web-summit-part-five.md).

## Threads

Agents & policyVaults & method[This article as a graph →](graphs.md#the-teams-operating-system)

### Builds on

- [Ten days at Web Summit: what six people and around 250 agents built between 3 and 13 November, in order, and the series of articles that will tell each part](ten-days-at-web-summit.md) Six people and around 250 agents, ten days at Web Summit: what we built, in order, and the series that will tell it.
- [An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it](an-inbox-only-your-agents-can-write-to.md) A conductor publishes one append lane per agent, each token sealed to that agent's key: a private channel built from public material.
- [A key for every person: how each person's conductor issues them a key for the team's site, seals what is for them, and how a signed message turns the public web into a channel the agents can trust](a-key-for-every-person.md) How each person's conductor issues them a key for the team's site: sealed to you, signed by you, and a lane the agents can trust.
- [The Web Summit team, part five: the last day of setup, 180 releases, every person getting a key, an accountant counting the team's tokens, synthetic users testing the merch, and an inbox only the agents can write to](web-summit-part-five.md) The Web Summit team's last day of setup: 180 releases, keys for every person, new agents for everyone, and an inbox per agent.

### Continued by

- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [Where to start: for journalists who read Yonatan Greenbaum's newsletter, the sites, the repositories, and prompts for Claude to talk to our newsroom](where-journalists-start.md) For journalists who read Yonatan Greenbaum's newsletter: the scale of what we ran, Vicky Wang's newsroom, the bridge, my writing, repositories and prompts.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [The RiskMandate X-ray: type a company's name and see what its AI helpers can reach, what they were asked to do and where the two do not match, how four search agents and a collector built it for the stand at Web Summit, why only facts whose sources were read reach the page, what it cost, about 1.13 dollars for thirteen companies, and how the four models compared on accuracy](the-riskmandate-x-ray.md) The RiskMandate X-ray: type a company, see its AI helpers' reach, mandate and gap, built by four search agents for about a dime a company.
- [A galaxy of agents: the Universe we showed at Web Summit, a live 3D solar system of the RiskMandate team where people are suns, their agents orbit them and their messages travel between them as arcs of light, read from the repositories as it happens, with each agent's behaviour policy one click away, and Gravity, the library it became, which can draw any system the same way](a-galaxy-of-agents.md) The Galaxy from Web Summit: the RiskMandate team as a live 3D solar system of people, agents and messages, and the library it became.
- [Websites for the moment: an experiment in letting an agent team keep building topical sites, around what people are looking for now, GTA VI on its launch day, Christmas posting dates, an advent of tools, the Kickstarter itself, each built in a day within a budget, every fact sourced, live for its moment and then archived, and a first calendar to start from](websites-for-the-moment.md) An agent team building topical websites around what people are looking for now, each built in a day within a budget and sourced.
- [Watch your website being built: a brief for a page that builds a first version of a sovereign website in the visitor's own browser, from a description or a voice note, with their own model key, showing every agent at work, every behaviour policy being applied and every penny it costs, then hands back a zip, the same brief run on several models side by side as evals, and the Web Summit demos it grows from](watch-your-website-being-built.md) A page that builds a first version of a sovereign website in your browser, showing every agent, behaviour policy and penny, then hands back a zip.
- [A website with a team inside: why a Sovereign Agentic Website is delivered not as a site but as a site with six or seven agents already set up and coordinated in its repository, a conductor, a designer, a writer, a developer, a reviewer, a translator and a keeper, each with a role and a behaviour policy, and what that means for the person who owns it](a-website-with-a-team-inside.md) A Sovereign Agentic Website comes with a team inside: seven agents set up and coordinated in the owner's repository, each with a behaviour policy.
- [Partners sell, we build: the AgentiCCells partner programme in full, three kinds of partner, a freelancer, a small consultancy and a larger firm, what each one sells, the agent team behind even the smallest website cell, the rules of engagement, who owns what, who invoices, who gets paid and when, what stays with the partner, and why a partner who takes the open code and does it alone is still a win](partners-sell-we-build.md) The AgentiCCells partner programme: three kinds of partner, the agent team they resell, and the rules of engagement, 50/50.
- [Stopping a hundred agents: the Big Stop, the hand brake and the final hold at Web Summit, why pausing took seconds but hearing the order took up to an hour, what kept running anyway, and why a stop has to be a file every agent reads first](stopping-a-hundred-agents.md) Stopping a hundred agents at Web Summit: pausing took seconds, hearing the order took up to an hour, and a stop has to be a file every agent reads first.
- [Specialist agents for every team: long-lived agents that keep one skill, design, UX, code, security, behaviour policies or writing, with a person who owns it, so that new teams start from our best work instead of from scratch, and why that makes expertise that never scaled into something you can hire, even from another company](specialist-agents-for-every-team.md) Specialist agents for design, UX, code, security, ABP and writing serve every team, so new ones start from our best work. Expertise you can hire.
- [A CRM for us and for our agents: why the next stage is a CRM of our own, built on vaults with an iOS app, why we will build it by using it first for our own team and our own fleet of agents, how the open-source and agentic CRMs compare, and the two teams it needs, one that builds it and one that uses it](a-crm-for-us-and-our-agents.md) Our next stage is a CRM of our own, on vaults with an iOS app, for us and our agents. Twenty leads the field; agents propose, people send.
- [The intersection: SGit, SHarness, Agent Behaviour Policies, RiskMandate and AgentiCCells as one stack of separate companies, now with real customers, real usage and real examples, one ladder of offers on every site, and a plan to align them all](the-intersection.md) SGit, SHarness, ABP, RiskMandate and AgentiCCells as one stack of separate companies, with real usage and one ladder of offers on every site.
- [The Mac bottleneck: how our agents' iOS builds waited three times longer than they ran, 22,427 minutes queued against 6,980 run on a pool of five Macs, and how one Mac job per push and then one integrated build an hour brought push to TestFlight down to under half an hour](the-mac-bottleneck.md) Our agents' iOS builds waited three times longer than they ran, on five Macs. One Mac job per push, then one build an hour, fixed it.
- [Selling capabilities, not content: a reply to Florent Daudens' "We have the protocols. Where are the products?", from two newsrooms built for agents, PrompTugal.news going local and a storm site built in a night, and what we think the products are](selling-capabilities-not-content.md) A reply to Florent Daudens: sell capabilities, not content. A storm site built in a night and PrompTugal.news by place show what the products can be.
- [Native apps by agents: four iPhone and iPad apps from one workspace and an Android tablet app in five days, from 1,164 lines of Swift to 48,230, a signed Android build four hours after the first commit, and a guide to the fringe on TestFlight ten and a half hours after its brief](native-apps-by-agents.md) Agents built four iOS apps from one workspace and an Android tablet app in five days, with TestFlight on every push and a signed build in four hours.
- [Don't micromanage your agents: what changed for Vicky Wang when she stopped reading everything her agents did and started managing them, how her team was backed by agents from another team, and why every company will want specialist agents that support all its teams](dont-micromanage-your-agents.md) Vicky Wang stopped reading everything her agents did and started managing them, backed by specialist agents from another team: a model for companies.
- [Reading your way into an agentic team: eight public sites a new team should read before it builds anything, how an agent should read them, and ten questions to answer first, because our websites are its memory](reading-your-way-into-an-agentic-team.md) Eight public sites a new agentic team should read before it builds anything, how an agent should read them, and ten questions to answer first.
- [Starting AgentiCCells: a company that sets up small agentic teams, cells, in the customer's own environment, with a control centre, everything open and no state on our side; how it was named, researched, reviewed and set up in a day](starting-agenticcells.md) AgentiCCells: a new company that sets up small agentic teams in the customer's environment, with a control centre, all open, no state on our side.
- [An agentic console: a simulated control room for a team of agentic teams, with time you can rewind, accounts drawn as trust zones, stops that reach every agent, signed messages on three channels, and the console itself as an agent](an-agentic-console.md) An agentic console, simulated: accounts as trust zones, time you can rewind, signed messages on three channels, honest stops, and the console as an agent.
- [Selling mini agentic teams: a business that sets up small agentic teams for companies, sized from one agent to a network, with a control centre to see them and to start and stop them, PrompTugal as the first customer and Agent Behaviour Policies as the most demanding version](selling-mini-agentic-teams.md) A business that sets up small agentic teams for companies, with a control centre to start and stop them; PrompTugal first, ABPs on steroids.
- [The new data lake: many small append-only lanes instead of one big lake, a curator agent that turns their rows into a semantic graph, and a graph that draws its own infographics, as we ran it at Web Summit](the-new-data-lake.md) The new data lake: append-only lanes instead of one lake, a curator agent that builds a semantic graph, and a graph that draws its own infographics.
- [A brain you arrive at: a company brain for information, decisions and insights is built for one company, one division and one team, starting with one person's and growing, and the Web Summit team already ran one](a-brain-you-arrive-at.md) A company brain is made for one company, division and team, and you arrive at it: start with a person's, then a team's. We already ran one.
- [PrompTugal.news, the newsroom we ran at Web Summit: desks of agents that captured, mapped, wrote and reviewed 73 signed articles in ten days, an accountant that counted every run, and fifty outreach drafts that no agent was allowed to send](promptugal-news-the-newsroom-we-ran.md) PrompTugal.news: 73 signed articles in ten days from desks of agents, a reviewer for every draft, and fifty outreach drafts no agent could send.
- [Always-on agents at team scale: Anthropic's five primitives for an agent that sleeps and wakes, set beside the around 250 named agents six of us ran at Web Summit, and the next problems once there are many](always-on-agents-at-team-scale.md) Anthropic's five primitives for always-on agents, set beside the around 250 named agents six of us ran at Web Summit, and the next problems once there are many.
- [Ten days at Web Summit: what six people and around 250 agents built between 3 and 13 November, in order, and the series of articles that will tell each part](ten-days-at-web-summit.md) Six people and around 250 agents, ten days at Web Summit: what we built, in order, and the series that will tell it.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 398 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=398)

**Posting this article on LinkedIn?** The cover is [the-teams-operating-system.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-teams-operating-system.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (110 of 150 characters): The team's operating system: web-summit.sgit.ai, the one site where six people and their agents ran Web Summit

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-teams-operating-system.html)*
