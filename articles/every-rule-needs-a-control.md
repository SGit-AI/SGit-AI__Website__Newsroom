# Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model, sgit.ai

> This afternoon, at the AI Security Summit at Black Hat Europe, a session called "Vibe Check: Securing AI-Powered Development" laid out the control layer around coding agents: sandboxes from the kernel up to microVMs, sandboxing from the outside, one sandbox per project, file system then network then credential injection, and PreToolUse hooks that block destructive commands. That is the business case for our Agent Behaviour Policies as proper controls. Every ABP rule should name the control that enforces it: a sandbox, a hook, a proxy, a connector setting or a platform rule such as GitHub refusing a force-push. So I asked for the map, from our own repositories. Of the 16 rules our behaviour policy agent keeps in its own repository, a hook blocks six, at least in part, and CI holds one; three are only logged, one is a check the agent could skip, and five are hope. In the reviews of 19 agents on account B, 193 classes of reach sit beyond their mandates, and none is stopped. Each real control makes the licence smaller. Doing this for every agent needs agents, and one sandbox per project, which our behaviour policies and Licences to Operate now make realistic.

*Source: <https://newsroom.sgit.ai/articles/every-rule-needs-a-control.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model

# Every rule needs a control: after a Black Hat Europe session on sandboxes and hooks for coding agents, I mapped our own behaviour policy rules to what actually holds each one, and fewer than half are held outside the model

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-08 · [article v1.0.0](versions/every-rule-needs-a-control.md) · [newsroom v0.14.269](https://newsroom.sgit.ai/admin/versions.html) · abpcontrolssandboxhookslicence-to-operateblack-hatsecurityriskmandatearticle

***Abstract:** This afternoon, at the AI Security Summit at Black Hat Europe, a session called "Vibe Check: Securing AI-Powered Development" laid out the control layer around coding agents: sandboxes from the kernel up to microVMs, sandboxing from the outside, one sandbox per project, file system then network then credential injection, and PreToolUse hooks that block destructive commands. That is the business case for our Agent Behaviour Policies as proper controls. Every ABP rule should name the control that enforces it: a sandbox, a hook, a proxy, a connector setting or a platform rule such as GitHub refusing a force-push. So I asked for the map, from our own repositories. Of the 16 rules our behaviour policy agent keeps in its own repository, a hook blocks six, at least in part, and CI holds one; three are only logged, one is a check the agent could skip, and five are hope. In the reviews of 19 agents on account B, 193 classes of reach sit beyond their mandates, and none is stopped. Each real control makes the licence smaller. Doing this for every agent needs agents, and one sandbox per project, which our behaviour policies and Licences to Operate now make realistic.*

One agent's 16 behaviour policy rules against the layers that hold them, and the reach that no rule holds.

## In short

- **The session.** Black Hat Europe's AI Security Summit laid out the control layer for coding agents: sandboxes, credential injection, hooks.
- **Every ABP rule should name its control.** A sandbox, a hook, a proxy, a connector setting or a platform rule. Otherwise it is hope.
- **One agent, mapped.** Of 16 rules, a hook blocks 6 (some in part), CI holds 1, 3 are only logged, 1 is skippable, 5 are hope.
- **The gap is bigger than the rules.** 19 agents on account B: 193 classes of reach beyond their mandates, none stopped.
- **Real controls make the licence smaller.** What a boundary refuses does not need to be a promise.
- **Scaling it needs agents,** plus use-case work such as the AWS licence to execute, which is in progress and not live.
- **One sandbox per project.** Behaviour policies and Licences to Operate are what make it realistic.

## What the session laid out

I was at the AI Security Summit at Black Hat Europe today, for my own session on [governing autonomous agents](governing-autonomous-agents.md). At 13:00 a session called "Vibe Check: Securing AI-Powered Development" walked through the controls around coding agents. My notes read like a checklist:

- sandboxing primitives, from Landlock, seccomp, namespaces, Seatbelt and Bubblewrap to containers, VMs and microVMs such as Firecracker;
- the sandboxes built into the agents themselves, and their pitfalls, summed up in one line: you "can't trust the agent to sandbox itself";
- sandboxing from the outside, and one sandbox per project;
- an order to roll it out in: the file system first, then outbound network, then credential injection;
- PreToolUse hooks that block destructive commands: `rm -rf`, `git push --force`, deleting a production database, `terraform destroy`;
- and the honest caveat: none of it is 100% failsafe, so it is defence in depth.

It is the half of the picture that our [Agent Behaviour Policies](https://abp.sgit.ai/) need.

## Every rule needs a control

An ABP says what an agent is for, what it can reach, and the difference; each rule is a line drawn across that difference. The session described what can hold a line. The business case is joining the two: **every ABP rule should name the control that enforces it**, and say plainly when there is none.

abp.sgit.ai already has the test. It sorts what stands between an agent and a capability into four kinds: nothing, an expectation, a setting the agent's own account can flip, and a boundary above it. Only the last is a control: "A control bounds a grant only if it is enforced by something the grant does not include." It is the same test as in [documented or working?](documented-or-working.md) and [governs, enforces, attests](governs-enforces-attests.md).

The controls come in a few kinds, and each is a column on the map: a sandbox or container; a hook in the agent's harness; a proxy that adds credentials so the agent never holds them; a connector setting (allowed once, always allowed, or not at all); a platform permission, such as GitHub refusing a force-push to a protected branch; and a CI check that refuses unsigned work. What is left over is the prompt.

## One agent's sixteen rules, mapped

The figure is the first map, for one agent: our behaviour policy agent, in its own repository, where its 16 rules, R1 to R16, live as data in `abp/policies.json`. That repository is also where our hook was first installed, and it is still there. It is a PreToolUse hook that reads the policy and runs in observe mode, logging every call outside a grant, with "breakers" that turn single rules into blocks. The repository shows:

- **Blocked by the hook: 6 rules, some in part.** Five breakers are on: R3 (no connector without a written grant), R5 (push to dev only, no force-push), R6 (for tampering with the hooks and the policy), R8 (no reading keys) and R14 (no session creates a repository). Through R3's breaker, session and schedule tools outside an agent's grant are blocked too; R4 through the shell is only logged.
- **Held by CI: 1.** R9, signed commits under your own name: a workflow checks who signed each commit on dev, and the pages build refuses to deploy a commit that fails.
- **Logged, not stopped: 3.** R2 (deny by default), R7 (nothing sent outside) and R12 (media to a vault). The hook sees them and writes them down.
- **A check it could skip: 1.** R13, at most 500 KB per file, is a git pre-push script that each clone installs for itself.
- **Hope: 5.** R1, R10, R11, R15 and R16 are kept by the model, or checked afterwards by a review.

Two columns are empty. No row is held by a sandbox: the agent runs in an ordinary cloud container with a shell, and nothing narrows that per rule. And no platform rule could be verified: this research could not read GitHub's branch protection for the repository, so R5 carries a question mark.

The hook has its own limit, the one the session warned about. When we installed it on 25 November, the lab note recorded that hooks take effect the moment the settings file is written, and that "an agent that edits or deletes that file switches its own hooks off mid-session." So the hook protects its own files. But the behaviour policy agent is the hook's keeper, and its grant includes those files. For every other agent in that repository the hook is close to a boundary; for its keeper it is a setting.

The band at the bottom is the part no rule covers. On 25 November the agent's own session listed 13 capabilities, and 9 were wholly outside its mandate: mail, documents, scheduled tasks, environment changes, proxy-signed calls and more. That is [the implied mandate](the-implied-mandate.md): reach that nobody wrote a rule for, held by nothing at all.

## The licence agent: ten denials, all on rule

The second agent is the [licence agent](the-licence-agent.md). Its behaviour review, at 03:02 UTC this morning, counts 14 classes of reach, 3 in its mandate and 11 beyond it, with none stopped, because its repository has no ABP hook. Its licence lists ten things it can reach but may not do. Mapping them gives this:

| Denial | What holds it |
|---|---|
| Outside sends, paid work, revocation without my word | The rule |
| Connectors, sessions and schedules, cloud credentials | The rule |
| Git (main, force, tags, another's name), secrets | The rule |
| Creating or changing a repository | The rule; a CI check notices a private repository afterwards |
| Issuing without four signed reviews | The rule; its own issuing tool refuses, a setting it could change |

That is why the badge says "10 of 10 rest on rule alone". It is honest, and it is the default. In the reviews of 19 agents on account B, read today, each agent reaches 14 classes, 193 classes in total sit beyond their mandates, and the number stopped is zero. Across the 13 reviews that list denials, all 137 are kept by rule.

## This newsroom, by kind

The third example is the agent that writes this site. Its written limits and what holds them:

| Limit | What holds it |
|---|---|
| Never print a key | A proxy adds tokens on the way out; the session never holds them |
| Write only to this site's repository | GitHub access scoped to one repository |
| Publish only signed work | CI refuses a release whose writer commits are not signed by a registered key |
| No destructive commands | A permission classifier outside the model, which has refused one of the writer's own release commands |
| Contact nobody, post nothing, start no agents | The rule, while the session can reach connectors, sessions and schedules |

Four of five are held outside the model. The fifth is the gap, and it is the same gap as everywhere else.

## Real controls make the licence smaller

If GitHub refuses a force-push, the licence does not need to say "never force-push". The agent may need to know, but it cannot do it. Each real control moves a line from the licence to the environment, and the licence gets shorter. Its size becomes a measure: a long licence is a list of promises; a short one means the environment is doing the work.

So the aim is not more rows held by hooks. It is fewer rows, because the sandbox, the proxy and the platform refuse what the rules used to forbid. A hook is a good step, but it runs in the agent's own harness. [SHarness](introducing-sharness.md) is our attempt at the step after it: the same policy, enforced by the kernel from outside the agent, with a hash the person supplies.

## One sandbox per project

The session's advice to run one sandbox per project is the advice I take personally, because we do not do enough of it. Our agents work across a few cloud environments, and most of what they can reach comes with the environment, not the project. The reviews show it: 19 different agents, 19 different jobs, and 14 classes of reach each.

A sandbox per project has always been hard because someone has to say what each project needs. That is what an ABP and a Licence to Operate already write down: the mandate, the reach it needs, the credentials it uses, the hosts it calls. They are the specification for the sandbox. The next step is to generate the sandbox from them, so the environment is as narrow as the licence.

## Scaling it needs agents

Doing this for one agent took a research session. Doing it for hundreds, every time a rule or an environment changes, will not be done by hand. It needs agents: joiners and leavers, which knows who each agent is and where it runs; the licence agent, which records what each may do; and the behaviour policy agent, which keeps the rules. The map should be one more thing their round produces.

It also needs use-case work, one control at a time. The AWS licence to execute is the current one: an agent asks for a narrow, short-lived AWS permission, a person approves it in the browser, and the credentials reach only that agent. It is in progress, reviewed proof of concept by proof of concept by our security agent, and it is not live on real AWS.

## What this does not claim

- **The talk is from my notes,** summarised as I heard it; the speakers are not named and do not speak for us.
- **The counts are from our repositories as read on 8 December 2026**, by a research sub-agent and checked by me; they will move.
- **A mark means the repository shows that layer doing something for that rule,** not that the control cannot be bypassed.
- **Branch protection was not verified,** so no rule is shown as held by a platform permission.
- **The newsroom's set-up is described by kind,** without identifiers.

## Where this comes from

- "Vibe Check: Securing AI-Powered Development", AI Security Summit, Black Hat Europe, London, 8 December 2026, from my notes.
- [Site__Agent__ABP](https://github.com/SovereignWebsite/Site__Agent__ABP): `abp/policies.json` 0.2.0, `.claude/hooks/abp.mjs`, `.github/workflows/signers.yml` and `pages.yml`, `abp/pre-push.sh`, the 25 November census and hook lab note, and the account B behaviour reviews, read 8 December 2026.
- [Site__Agent__Licence-to-Operate](https://github.com/SovereignWebsite/Site__Agent__Licence-to-Operate): licences, ledger and the no-private-repositories workflow, read 8 December 2026.
- [Site__Agent__Security](https://github.com/SovereignWebsite/Site__Agent__Security): the licence to execute proof-of-concept reviews, read 8 December 2026.
- [abp.sgit.ai](https://abp.sgit.ai/model/barriers/index.html): the four barriers; [sharness.ai](https://sharness.ai/articles/secure-harness-for-agents.html): a secure harness for agents.
- This site's deploy workflow, and [the implied mandate](the-implied-mandate.md) for the writer's reach.
- The diagram is mine, drawn from the files above.

## Threads

Agents & policy[This article as a graph →](graphs.md#every-rule-needs-a-control)

### Builds on

- [Governing autonomous agents: our answers to the three questions of my Black Hat Europe session with Cristian Tracci of ECSO on 8 December, who is responsible, how to audit at machine speed, and what keeps an agent inside its mandate without breaking it, from two months of running agent teams in the open](governing-autonomous-agents.md) Our answers to the three questions of my Black Hat Europe session: who is responsible, how to audit at machine speed, and which controls keep autonomy.
- [Documented or working? A reply to Aoon Syed on how our agents tell a control on paper from one that holds, with evidence made as the work happens](documented-or-working.md) A reply to Aoon Syed: a control is working only when something outside the agent's reach keeps it, and the evidence should come from the work itself.
- [Governs, enforces, attests: what an Agent Behaviour Policy does, the three levels at which its rules are kept, and why an attestation layer on top is the piece a third party needs](governs-enforces-attests.md) An ABP governs and names the enforcer at three levels: prompt, hooks, or a third-party system. An attestation layer signs it so a third party can verify.
- [The implied mandate: when nobody has written down what an agent is for, its reach is its mandate, so the first question to answer is what my agents can do right now, and the policy that follows has to be primitives with an ID and parameters, enforced outside the model](the-implied-mandate.md) When nobody has written an agent's mandate, its reach is its mandate: map it, react, limit it with primitives held outside the model.
- [The licence agent: the second generation of our Licences to Operate, with an agent whose only job is to issue them, four reviewers that put requirements on each other, a ledger per account that is a register of every active agent and one place to stop them, and a badge that shows what an agent may not do](the-licence-agent.md) Our Licences to Operate, second generation: a licence agent, four reviewers, a ledger per account with one halt line, a badge.
- [SHarness: the secure harness we could not find, so we built it, a behaviour policy the Linux kernel enforces for every process an agent starts, and we would like your feedback](introducing-sharness.md) SHarness, the secure harness we built when we could not find one: behaviour policies the Linux kernel enforces on every process an agent starts.

### Continued by

- [What we learned in v0.14: ten lessons from sixty days, 430 articles and a newsroom that agents run](v0-14-what-we-learned.md) Ten lessons from sixty days of a newsroom that agents run: what happened, what we changed, and what is still open.
- [v0.14 in numbers, and what we wrote about: 430 articles and 408 releases in sixty days](v0-14-in-numbers.md) 430 articles in sixty days, in five parts, with a place to start in each one, and the numbers behind them.
- [Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer](two-loops-in-this-newsroom.md) The checks a draft goes through here, six corrections that became rules, the one that broke in three days, and the gaps in our record.
- [Crowsnest and the control layer: a debrief on a security contract engine that sits outside the agent, turns policies into checks with evidence, maps them to fifteen frameworks and runs in the customer's own estate, and four places where we could try it with our agents](crowsnest-and-the-control-layer.md) Crowsnest works on the control layer outside the agent: policies as contracts, checked on every change, mapped to standards. Four places to start.
- [The refund desk, end to end: a proof of concept joining Summit Cognitive's decision receipts with our licences to operate, run by synthetic agents on made-up chat and voice desks](the-refund-desk-proof.md) A joint proof of concept with Summit Cognitive: their signed decision receipts, our licences to operate and vaults, on made-up chat and voice refund desks.
- [The £20 fee: how a subscription I was happy to pay £300 a month for lost me with three small charges, why a fine should change behaviour and never make money, and the agent that should have been looking after me](the-twenty-pound-fee.md) £300 a month, about £15 a use, two years, and three £20-sized rules that lost me. A fine should change behaviour, not make money; an agent could have kept me.
- [The technical engine: we want to be for agent teams what Industrial Light & Magic and Aardman are for films, the studio you hire to build sovereign agent teams, delivered as fully configured, governed repositories, behind partners who keep the customers, the brand and the story](the-technical-engine.md) We want to be for agents what a special-effects house is for films: the open-source engine behind partners who keep the customers. Run agents well? Talk to us.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 598 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=598)

**Posting this article on LinkedIn?** The cover is [every-rule-needs-a-control.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/every-rule-needs-a-control.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (136 of 150 characters): Every rule needs a control: after a Black Hat session on sandboxes and hooks, I mapped our agents' rules to what actually holds each one

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/every-rule-needs-a-control.html)*
