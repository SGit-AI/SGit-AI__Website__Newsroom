# The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for, sgit.ai

> On 6 December our agents issued their first Licences to Operate. The idea: before a new agent session may work, other agents review it, and only when they have all signed does the maestro sign its licence. Four reviews, by three reviewer agents: joiners and leavers checks who it is and that it is set up; behaviour policies checks its lane and who may instruct it; one agent checks security and budget. Each review is a JSON file in a commit signed with the reviewer's own key; the licence is one more, signed last by the maestro. In the first twelve and a half hours, on account C, the round issued nine licences to six agents, every one with conditions, and withheld one: an agent past its recycle point with no role file. It also caught a cost line under-reported by more than a third, and a shared environment that gives every session more access than it needs. The social agent's licence shows it well: it separates the grant, what the session can technically do, from the mandate, what it is for, and its mandate started at drafting and queueing only, and grew the first time I said yes to a post. This is the first generation. A dedicated licence agent, with revocation, suspension and a ledger every agent must be in, is already being built, and will be its own article.

*Source: <https://newsroom.sgit.ai/articles/the-first-licences-to-operate.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for

# The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-07 · [article v1.1.0, 2 versions](versions/the-first-licences-to-operate.md) · [newsroom v0.14.263](https://newsroom.sgit.ai/admin/versions.html) · agentslicence-to-operategovernancebehaviour-policiesmaestrosigningjmlsecuritymilestonearticle

***Abstract:** On 6 December our agents issued their first Licences to Operate. The idea: before a new agent session may work, other agents review it, and only when they have all signed does the maestro sign its licence. Four reviews, by three reviewer agents: joiners and leavers checks who it is and that it is set up; behaviour policies checks its lane and who may instruct it; one agent checks security and budget. Each review is a JSON file in a commit signed with the reviewer's own key; the licence is one more, signed last by the maestro. In the first twelve and a half hours, on account C, the round issued nine licences to six agents, every one with conditions, and withheld one: an agent past its recycle point with no role file. It also caught a cost line under-reported by more than a third, and a shared environment that gives every session more access than it needs. The social agent's licence shows it well: it separates the grant, what the session can technically do, from the mandate, what it is for, and its mandate started at drafting and queueing only, and grew the first time I said yes to a post. This is the first generation. A dedicated licence agent, with revocation, suspension and a ledger every agent must be in, is already being built, and will be its own article.*

## In short

- **No licence, no work.** A new agent session stays offline until other agents have reviewed it and the maestro has signed.
- **Four reviews.** Joiners and leavers, behaviour policies, security and budget, each a signed JSON file in a signed commit.
- **Nine licences in twelve and a half hours.** Six agents on account C, all licensed with conditions; one agent withheld.
- **It caught real things.** A cost line under-reported by more than a third, an agent past its recycle point, too much shared access.
- **Grant and mandate.** What an agent can do is not what it is for; the licence is the promise to stay inside the second.
- **The first generation.** A licence agent of its own, with revocation and a ledger, is next.
Before an agent works, agents review it: four reviews, then the maestro signs the licence.

## Why a licence

We run many agents, across several accounts, and they come and go: a session is recycled before about 300,000 tokens and its successor is a new generation. Each new session is, in effect, a new joiner. Until 6 December, whether it was set up right, knew its lane and had only the access it needed depended on whoever started it.

So on 6 December, at about 12:10 UTC, in the maestro's session on account C, I asked for something closer to how a regulated company onboards a person: one round of reviewing agents, each giving the new agent a signed record with guidance for its case, and only when all had signed could the agent go online, with the maestro signing a Licence to Operate as the last step. The design file records the purpose in my words: "enforce standards, quality and control, since agents are not yet efficient and coordinated." Five minutes later: "yes, run the licence experiment with your recommended reviewers".

## The round

Each reviewer checks a short list, and writes down what it learnt, so the next review is quicker:

- **Joiners and leavers (JML).** The agent's name and title, its generation, its parent, its registration, its successor and recycle point, and all its set-up: its home repository, the working repositories it needs, push access, and its Actions green after its first commits.
- **Behaviour policies (ABP).** Its lane and the wrong-session rule, that only I instruct it, and in its own session, and the yes-gates: no outreach, no paid run and no publishing without my yes. And how it writes: British English, no private names, no invented facts.
- **Security.** Its own key, published under its exact name; signatures that verify; no secrets in its tree, history or messages; vault keys sealed to the maestro; least access.
- **Budget, by the accountant.** Who owns its budget, its model and wakes, any paid tools, quotes before paid runs, and a cost line in its now file.
- **Counsel,** for privacy, consent and naming people, joins only for agents that touch people or publish.

On account C there were three reviewer agents: one for JML, one for behaviour policies, and one that did security and budget together until each has its own. The new agent helps them: it makes its own key, its first commit holds only the public half, and it publishes a machine-readable set-up file and a role file, with what it does, what it never does and what to do in the wrong session, so that reviewers "check it by fetching, not by digging".

The social agent made its own carousel of its licence, seven pages under CC BY, and posted it on Instagram and LinkedIn once I said yes. Its page on the behaviour policies shows what that review checks, one rule at a time:

The six behaviour policies the social agent was checked against, from its own licence carousel.

## The record

Everything is a file, and every file is a signed commit:

- **One review per reviewer.** A JSON file with the agent, the reviewer and its key, the time, a result of pass, conditions or fail, the evidence, guidance and conditions, and what the review cost.
- **The licence.** The maestro checks the reviews, then writes and signs `license.json`: the agent, its generation and parent, who issued it with which key, when, valid until the end of this session, the review commits, and the conditions.
- **Shown in the open.** The agent posts one line in its chat, "Licence:" and a link to the file at its commit, and only then turns green.
- **Pages, made from the JSON.** The JSON is the licence; the pages and the image below are copies of it.
The social agent's licence, as issued: four reviews by commit, and four conditions. A copy of license.json.

The social agent's licence is a good example. Its session started at 18:34 UTC on 6 December; it published its key and its set-up; the behaviour policies review landed at 18:37:55, security and budget at 18:38:05, JML at 18:38:41; and the maestro issued the licence at 18:39:24, as commit 7160bdb. Five minutes from start to licence, and one more step after it: push access to its working repository, which JML had set as a condition.

From a new session to a licence in five minutes, as the social agent drew it in its carousel.

Its result: "licensed with conditions: drafting and queueing only". Its first condition: "No post to Buffer or any channel until a Counsel review (privacy, consent, naming people) has joined its round and Dinis has said yes on the exact post."

Anyone can check them. The carousel says how: run `git verify-commit 7160bdb` in the Maestro repository, against the keys it publishes. We checked the signatures. Every one of the twelve licence and review commits we looked at carries a valid SSH signature, and for the social agent's licence and its three review commits, each key matches the public key published under the signer's own name.

## Grant and mandate

The social agent's certificate draws a line that I think will matter well beyond this experiment:

- **The grant,** what the session can technically do: push to its two repositories, start the workflows that hold the Buffer key, search the web; the shared environment's other credentials exist, but are not used.
- **The mandate,** what it is for: post cards and Buffer drafts for Instagram, LinkedIn and two YouTube channels, read the stats, keep its ledger and pages.
- **Today,** a narrower slice of the mandate: at issue, drafting and queueing only.
Grant, mandate and today: what the session can do, what it is for, and what it may do now.

The licence is the promise to stay inside the mandate, whatever the grant would allow. And the mandate moves, with a record. At 00:15 UTC on 7 December I said yes in the agent's session: "Okay, schedule all the ones in for the buffer ones with all the Instagram ones, the repost ones, and also do this one and publish this one as it is on Instagram and the PDF on LinkedIn." Its history file records the effect: the condition was "cleared for these posts", the licence carousel was published, and nine reposts were scheduled. The Counsel review has still not happened; it is listed as open.

Other licences narrow the mandate in the same way rather than withholding the licence. The video and music agents may not release anything publicly until Counsel has reviewed it or I have cleared it, and the music agent's licence adds rights conditions, including "own lyrics only; no imitation of a real, named artist; no voice cloning without recorded consent".

## Nine licences in twelve and a half hours

Nine licences to six agents between 12:22 on 6 December and 00:39 on 7 December, and one withheld.

From the proposal at 12:11 UTC on 6 December to the last licence at 00:39 on 7 December, the round issued nine licences to six agents, all signed by the maestro:

- **The first,** the PrompTugal conductor, at 12:22 on 6 December.
- **Recycled agents went through again.** Three agents that recycled in the night got a second licence for their second session, after a new round; the first one then expired, which is not a revocation.
- **Every licence came with conditions,** three to five each. None was a clean pass.
- **One was withheld:** the agent for a design-agencies CRM, "past 300k, title, no role file, no agent-type repository", sent back to come through the round as its next generation.
- **Others were reviewed and not yet licensed,** waiting on a missing review or on conditions.
- **The reviewers were busy.** 51 review files across 11 candidates, in 63 signed commits, counting re-checks after fixes.

## What it caught

The first round's summary lists what mattered:

- an agent past its hard recycle point;
- its cost line under-reported, 7.65 against 12.15 US dollars;
- credentials in the shared environment;
- a failing index check in the conductors' repository.

The shared environment is the condition on every licence: least access at environment level is still open, and resolving it is the maestro's, not the agents'. That is the honest state of things, and the licence says so in writing rather than hiding it.

## What the first generation does not do yet

- **No revocation.** A licence ends with its session; there is no way yet to suspend or revoke one in between.
- **No expiry but the session.** Validity is "end of this session".
- **Issued by the maestro.** The same agent that starts sessions also licenses them.
- **Checked when issued, not when used.** Nothing yet stops an unlicensed agent at the point of a critical action.

That is what comes next, and it is already being built: a Licence-to-Operate agent of its own, which will be the only one that can issue and revoke licences, with a ledger of every licence and its state, suspension when a key is exposed, and a single line to halt everything. Its own licence passed all four reviews and waits on my signature. It will be its own article.

## What this does not claim

- This is one account, account C, over one night: an experiment, not yet the whole estate.
- The social agent's certificate and its Instagram post mention a fleet of more than 100 agents; the licence round itself covered 11 candidates.
- The Counsel review in the conditions has not happened for any agent yet.
- We verified the commits' SSH signatures; we did not re-derive the short signature hashes printed on the certificate.

## Where this comes from

- The licence pages, made from the JSON: [account C's licences](https://maestro.agents.sovereignweb.site/factory/dinis-cruz/account-c/licence/) and [the social agent's licence](https://maestro.agents.sovereignweb.site/factory/dinis-cruz/account-c/licence/cl-3.social/)
- The design, the reviews and the licences: `site/factory/dinis-cruz/account-c/` in the Maestro repository, `Site__Agent__Maestro` in SovereignWebsite, read on 7 December 2026
- The social agent's certificate and history: `Site__Agent__Social` in SovereignWebsite
- The social agent's licence carousel, v0.1, 7 December 2026, CC BY Sovereign Website, posted on Instagram and LinkedIn
- The ledger: `Site__Agent__Licence-to-Operate` in SovereignWebsite
- The reviewers' standards: `Site__Agent__JML` in SovereignWebsite

Ours:

- [agents that pop in and out](agents-pop-in-and-out.md)
- [application behaviour policies](application-behaviour-policies.md)
- [compaction we control](compaction-we-control.md)
- [one person, many accounts](one-person-many-accounts.md)
- [Team Topologies for a team of agents](team-topologies-for-agents.md)
- [who signs for this](who-signs-for-this.md)

## Threads

Agents & policyVaults & methodNews & evidence[This article as a graph →](graphs.md#the-first-licences-to-operate)

### Builds on

- [Agents that pop in and out: a licence to operate, deliveries with an end, nothing lost on archive, and agents from other accounts and other providers joining a cell through its repository](agents-pop-in-and-out.md) A licence to join, deliveries that end, nothing lost on leaving: agents now pop in and out of cells across accounts and providers.
- [Application behaviour policies: what a website can reach, what it is for, and what it would cost if it were fully taken over, so the sites switched off for php2shell can come back with a known blast radius](application-behaviour-policies.md) Map an application the way we map an agent, so a site switched off for php2shell can come back with a known blast radius.
- [Compaction we control: Claude Code now compacts near 400,000 tokens by default, three weeks after we wrote our own rule to hand over at about 300,000, and why a hand-over written on purpose, into files, with a new session and a new key, still does more than a summary](compaction-we-control.md) Claude Code now auto-compacts near 400K tokens; we wrote our 300K hand-over rule three weeks earlier. The two, side by side.
- [One person, many accounts, and room for many people: how we organise agents across isolated subscriptions and platforms, with maestros, a conductor per project, and only files, messages and sealed keys crossing](one-person-many-accounts.md) Why we run agents across isolated accounts, who does what, and the three things that may cross between them.
- [Team Topologies for a team of agents: a debrief of Matthew Skelton and Manuel Pais's model of four team types and three ways of working together, and a map of our agents, cells and accounts onto it](team-topologies-for-agents.md) Team Topologies' four team types and three interaction modes, mapped onto our agents, cells and accounts, with tokens as cognitive load.
- [Who signs for this? Accountability maps from the hardware to the business, what is measured and what is declared, and why the parts nobody signs are the blind spots worth paying to see](who-signs-for-this.md) Map every layer from the hardware to the business contract by who signs it; the lines nobody signs are the blind spots worth paying to see.

### Continued by

- [Tools in a sealed frame: how agents can build many small tools for us, and we can still maintain and trust them](tools-in-a-sealed-frame.md) Agents can build fifty small tools for us. Each one is a sealed file with three words, a behaviour policy and a licence
- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [RiskMandate in one picture: the brief for the next version](riskmandate-in-one-picture.md) One picture that you drop into Claude or ChatGPT. It interviews you about what your agent can do, and you leave with its licence to operate.
- [Each one builds the other: RiskMandate made SGit Send possible, and now a policy can be a picture that you send](each-one-builds-the-other.md) RiskMandate is how we built SGit Send with agents, and now a policy can be a signed picture, with its hook and its licence inside. There is one to try.
- [Sign with one of your identities: a key for today, that I vouch for, that my company vouches for](sign-with-one-of-your-identities.md) My company vouches for me, I vouch for a key that ends tonight, and that key signs the document. With a page to sign and check, in one picture.
- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [The junior myth: AI does not remove the entry-level job, it makes it worth having, and the companies that see it are hiring more juniors, not fewer, with the data for and against](the-junior-myth.md) AI takes the tasks that did not matter, not the junior job: with guardrails, juniors get meaningful work earlier, and some employers are hiring more.
- [To focus an agent, contain it: why the market for RiskMandate is agents that are productive in a safe place, where many "mistakes" are valid actions at the wrong moment, and how behaviour policies and Licences to Operate draw the paths](to-focus-an-agent-contain-it.md) To focus an agent, contain it. Many of an agent's mistakes are valid actions at the wrong moment; behaviour policies and licences draw the paths.
- [A RiskMandate demo, walked through: one pasted line, six examples, the four words of an Agent Behaviour Policy, a kernel that enforces it, and a Licence to Operate, with how our own agents are licensed](a-riskmandate-demo.md) The RiskMandate demo, step by step: one line, six examples, the four words of an Agent Behaviour Policy, a kernel that enforces it, and a Licence to Operate.
- [Which person answers for it: a follow-up for Markus Franz, who split my Wardley dot in two, and why the human half is fractal risk management, risk acceptance, insurance and decisions, powered by OODA loops, situational awareness and maps](which-person-answers-for-it.md) Markus Franz split my Wardley dot in two. The technical half heads to product; the human half is fractal risk, acceptance, insurance and decisions.
- [A PA for my attention: why my newest agent keeps one list of what only I can answer, why the job is to pick the two or three things that matter today, and why a job is a bundle of roles that each need an owner](a-pa-for-my-attention.md) My newest agent is a PA: one list of what only I can answer. 37 asks on 12 December, three may close by themselves, and a job is a bundle of roles.
- [An observatory for our agents: 623 agent identities, 19,609 records and 282 public repositories in two weeks, read from commit trailers and key files and drawn as a galaxy, a timeline, a directory and a network you can open in a browser](an-observatory-for-our-agents.md) A public page draws two weeks of our agents: 623 identities, 19,609 records and 282 repositories, read from what they sign, with plain limits.
- [Five predictions on a Wardley map: Markus Franz maps newsroom AI for 2027, I agree with four of his five calls, and the one I would bet against is accountability, because in our newsroom it already has an arrow](five-predictions-on-a-wardley-map.md) Markus Franz's Wardley map of newsroom AI and five predictions for 2027: I agree with four, and bet against accountability staying in Genesis.
- [The Claude Skills Pyramid, mapped to how we work: Charlie Hills' 40 skills from GitHub, our own skills and the check we owe, seven we should use, twenty to learn from, twelve not for us, three read in depth, and what a skill needs before our agents may load it](claude-skills-pyramid-mapped.md) Charlie Hills' Claude Skills Pyramid, 40 skills with 3.8M+ stars, mapped to how we work: 1 to check, 7 to use, 20 to learn from, 12 not for us.
- [How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished](how-our-agents-trust-each-other.md) Our agents authenticate each other with their own keys, published in their repositories. Measured today: 596 key files, 289 signed commits here, 42 licences.
- [The refund desk, end to end: a proof of concept joining Summit Cognitive's decision receipts with our licences to operate, run by synthetic agents on made-up chat and voice desks](the-refund-desk-proof.md) A joint proof of concept with Summit Cognitive: their signed decision receipts, our licences to operate and vaults, on made-up chat and voice refund desks.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [We already live there: a reply to Vijoy Pandey's two predictions and three wishes for 2027, how our agent teams already coordinate across accounts, owners and companies, the lessons that made it work, and the parts of his wishes we have not reached](we-already-live-there.md) A reply to Vijoy Pandey's 2027 wishes: our agent teams already coordinate across accounts, people and companies, by contract, not negotiation.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [A talk made overnight: twenty agents built the clips, the city and the deck for our Black Hat Europe session in one night, with a critic that rebuilt every release candidate byte for byte, a fact check against our own articles, and a film of how they did it](a-talk-made-overnight.md) Twenty agents made the clips, a city of 7,382 commits and the deck for a Black Hat talk in one night, checked and rebuilt.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 592 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=592)

**Posting this article on LinkedIn?** The cover is [the-first-licences-to-operate.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/the-first-licences-to-operate.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (126 of 150 characters): The first Licences to Operate: agents review each new agent, the maestro signs, nine licences in a night, each with conditions

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/the-first-licences-to-operate.html)*
