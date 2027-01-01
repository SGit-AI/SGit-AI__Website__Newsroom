# Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today, sgit.ai

> Rattle is a Rust-like language that Anthropic published on 17 December 2026, as a research preview. A person states what a function must do, an agent writes the code and the proof, and a checker says yes or no, down to the bytes of the program. I would not build on it yet, and its own documents say the same. I would take its ideas now. This debrief goes through its components, what is proved and what is only trusted, and ten ideas for our workflows, for code and also for the graphs and decisions our agents create. We tried two of them today. Twelve contracts over 636 article graphs found five quotes that no longer match their articles, and showed that one of my contracts was itself wrong. Then we planted faults, and three kinds got past every check on structure. And checking every state of the account check-in workflow I designed this morning found two holes in it, before anything was built.

*Source: <https://newsroom.sgit.ai/articles/rattle-debriefed.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today

# Rattle, debriefed: what Anthropic's language for proved code is made of, what a green build rests on, and ten ideas from it for our code, our graphs and our decisions, two of them tried today

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-22 · [article v1.1.0, 2 versions](versions/rattle-debriefed.md) · [newsroom v0.14.392](https://newsroom.sgit.ai/admin/versions.html) · rattleanttformal-verificationtestingproofsknowledge-graphsdecisionsagentscontractsmutation-testingdebriefarticle

***Abstract:** Rattle is a Rust-like language that Anthropic published on 17 December 2026, as a research preview. A person states what a function must do, an agent writes the code and the proof, and a checker says yes or no, down to the bytes of the program. I would not build on it yet, and its own documents say the same. I would take its ideas now. This debrief goes through its components, what is proved and what is only trusted, and ten ideas for our workflows, for code and also for the graphs and decisions our agents create. We tried two of them today. Twelve contracts over 636 article graphs found five quotes that no longer match their articles, and showed that one of my contracts was itself wrong. Then we planted faults, and three kinds got past every check on structure. And checking every state of the account check-in workflow I designed this morning found two holes in it, before anything was built.*

**What came next.** The ten contracts on structure are now in our release check. Eight stop a release, and two warn, because a graph in two pieces can be a choice.

## In short

- **What it is.** A Rust-like language where each function can carry a contract, and the build fails if the code is not proved to meet it.
- **Who does what.** A person reads the contract. Agents write the code and the proof. A checker reads the proof.
- **What it is not.** A research preview, not maintained, with known holes. Anthropic says not to use it in production.
- **Its documents are a lesson too.** They list what is trusted, and count 591 times that the checker wrongly said yes.
- **The idea I like: let it guess, check the result.** Free-form work on one side of a narrow gate, and a small check that is proved.
- **We ran contracts on our 636 article graphs.** Five quotes had drifted. One of my own contracts was wrong.
- **We planted faults in them.** Lost nodes were caught every time. Turned-round edges, never.
- **We checked every state of this morning's workflow design.** Two holes, found before building anything.
- **What a proof cannot do.** It shows that the work matches the contract. Whether the contract says what we meant is still for a person.
From a contract written by a person, through code and proof written by agents, to a checked program.

## Why I looked

I was watching a six-minute video about Rattle, and one slide stopped me: "Human proofs: months, too expensive. Agent plus kernel: loops, until proven."

That is a change in the economics. Proving code correct is an old idea, and the cost kept it to a few places, such as compilers, kernels and cryptography. If an agent can write the proof, and a small program can check it, then the expensive part becomes a loop that runs overnight.

We have the same question everywhere. Our agents write code, graphs, policies, decisions and articles, faster than I can read them. So what can be proved about each of them, and by what?

Rattle comes from Anthropic, which also makes Claude, the model our agents run on and that researched this with me. We read the repository itself, its threat model and its skills, and not only the coverage.

## The components

[The repository](https://github.com/anthropics/rattle) has three parts, plus two skills:

- **Rattle, the language.** Rust's syntax and ownership, with two additions: `requires`, what the caller must make sure of, and `ensures`, what the function promises. The compiler turns each into a list of goals to prove.
- **AnTT, the proof assistant.** The contracts and proofs are written in it, and it checks them. It comes with a translation of nearly all of Mathlib, Lean's library of mathematics: over 230,000 theorems.
- **The x86 model.** A formal description of the processor and of a Linux process, complete enough to boot Linux. The proofs end there.
- **A verified backend.** The part of the compiler that turns intermediate code into a program is itself proved, so the promise reaches the program's bytes.
- **Two skills for agents.** One for Rattle, one for AnTT. They are plain files that teach an agent how to write code and proofs in a language it has not seen.

This is what a contract looks like, from its README. There is no bounds check in the body, because every caller has to prove that the index is in range:

```

#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}

```

The demos show the range. A verified zlib decompresses whole files about 1.5 times as fast as libdeflate, in Anthropic's own preliminary benchmark, with three implementations that meet the same 500-line specification. There is also a verified ray tracer, and a small verified compiler whose theorem is one line.

## What a green build rests on

The part I would show to any security team is [the threat model](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md). It separates what is proved from what is tested and what is trusted.

Six layers under a verified program, and whether each is read, proved, tested or trusted.

Some of what it says about itself:

- **The front end is trusted,** and "silently miscompiles some programs". The proof is then a true statement about a different program.
- **"No person has read the kernel line by line."** AI agents wrote the current one in December.
- **A program that overflows its stack at once meets any contract.** So you still have to run it.
- **It makes no claims about time, memory or side channels.** So it cannot say that cryptography runs in constant time.
- **A call into C is taken at its word.** One false promise there voids every guarantee.

And then there is the count. AnTT's [overview](https://github.com/anthropics/rattle/blob/main/antt/docs/overview.md) defines a "wrong yes" as a text that was accepted and should not have been, or that meant something other than what it reads. It knows of 591 since 31 August, nearly all found by its own attacks. In 31 of them a false statement was checked, and 21 of those 31 came through the cache.

The number may look bad. I read it the other way: this is a team that attacks its own checker, writes down each failure, and publishes the total. I have not seen that from many control vendors.

## What the critics say

- **The specification can be wrong.** On 19 December Modestas Valauskas [reported three suspected bugs](https://dev.to/jimclydegm/developer-reports-three-bugs-in-anthropics-rattle-parser-41e3) in Rattle's verified parser, where it refuses programs it was probably meant to accept. His point is that the proof works, and that the specification it follows is what is off.
- **The researchers were not asked.** [On Hacker News](https://news.ycombinator.com/item?id=50984035), a quoted verification researcher welcomes the interest and objects to a release with no input from the people whose work it builds on. Others there answer that the README credits that work at length.
- **It is a preview with no maintainer.** Anthropic is not accepting contributions. It runs on one kind of processor and one system, and building the compiler takes four to six hours.

All three are fair, and none of them touches the ideas.

## Ten ideas to take

Code, graphs, decisions and articles: what we would like to be sure of, and what to use for each.

- **1. A person reads the contract, a program reads the proof.** Rattle is designed so that you can trust a program without reading its proofs, "even if their author is careless or looking for a shortcut". I would like every piece of agent work to have a short statement that I can read, and a check that I do not need to.
- **2. The author of the work cannot move the target.** In Rattle, specifications cannot depend on the proofs, and a proof cannot add its own assumptions without the build printing them. In our newsroom, an agent [can still change its own checks](two-loops-in-this-newsroom.md). That is the first thing to fix.
- **3. Say what it rests on.** Verifying a program with foreign code writes a file listing every assumption. A decision by one of our agents should carry the same list: what it took on trust, and from whom.
- **4. Let it guess, check the result.** More on this below, because it is the one that fits agents.
- **5. Keep a slow, clear version.** Rattle's zlib has a reference decoder of about 500 lines that is written to be read, and the fast versions are proved equal to it. We can do that with tests today: a plain version and a fast one, run on the same inputs, for our vault format, our site builder and our policy checks.
- **6. Plant a fault and see the check fail.** The Rattle skill asks for it: "break the body on purpose and check that the build refuses it."
- **7. Forbid the shortcut by name.** The skill tells the agent: "Never get a pass by weakening a contract", and if a claim cannot be proved, to say which goal is open and why. That sentence belongs in our behaviour policies.
- **8. Write errors for an agent to act on.** Rattle's output names each open goal, the facts it may use and the text to paste. Our checks say what failed. They could also say what would make it pass.
- **9. Do not trust the cache for the verdict that matters.** 21 of those 31 came through one. A release should check from clean.
- **10. Count the wrong yeses.** For each check we run, how many times it passed something it should have stopped, with the case written down and turned into a test.

### Let it guess, check the result

An agent makes many attempts; one narrow gate checks each; what passes is valid, and the rest goes back.

A compressor is full of guesses about where data repeats. In the verified zlib, the part that plans those guesses promises nothing at all. Every guess then goes through one small function whose contract asks a single question: do these bytes match the input? In the README's words, a poor heuristic can "produce a larger stream, but never a wrong one".

That is how I want to use agents. The model is the heuristic. It can be creative, it can be a cheap one, and it can be wrong. What it produces goes through a narrow gate, with a small and deterministic check, and what is proved is the gate.

We have been [moving in this direction](workflows-locked-in-code.md) for a while. What Rattle adds is a reason to keep the gate very small: small enough to state, to read, and one day to prove.

## Tried today: contracts on our graphs

Every article here has a knowledge graph: nodes, edges between them, links to other articles, and quotes. We wrote twelve contracts and ran them on all 636, with 5,178 nodes, 4,586 edges and 1,527 quotes. It takes about a quarter of a second.

- **Seven held everywhere.** Every edge joins two nodes that exist, no edge is there twice, no chain of dependencies goes in a circle, and every linked article exists.
- **Five quotes, in four graphs, no longer match their articles.** One differs by a capital letter. The others are worded differently from the article, and nothing had noticed. We have corrected them in this release.
- **Two graphs have a node that nothing connects to,** and 82 are in more than one piece. That may be a fault or a choice, and nothing says which.
- **One of my contracts was wrong.** The first version reported 61 graphs with broken links. The links were fine: they went to older articles, imported from sgit.ai, and my contract did not know about those.
- **Two contracts showed that we never agreed on a meaning.** I assumed that an edge called "answers" ends at a question. Of 407 such edges, 76 do. The agents use it for answering a claim, a method or a concept as well.

That last one is the Valauskas lesson, in our own data. The graphs are well formed, and we had not written down what the word means.

### Then we broke them

Plant a fault, run the check, and learn from both results: caught, or missed.

550 graphs met all ten contracts on structure. We planted one fault in a copy of each, eight different ways, and ran the contracts again.

Eight kinds of planted fault: three caught every time, two in part, three never.

A lost node, an edge that points at itself and a link to nowhere were caught every time. A quote that lost a word was caught 417 times in 542: when the lost word is the first or the last, what is left is still in the article.

Three kinds were never caught: an edge turned round, a relation changed for another, and two summaries swapped. The graph still has the right shape, and it now says something false. I would not have known that from a green check, and it tells me where a reader is still needed, or a second agent.

## Tried today: every state of a decision

This morning I drafted [a daily check-in for each account](a-check-in-for-every-account.md): one account asks to touch something, another grants it, and tasks are claimed for a limited time. It reads well. So we wrote its rules as a small program and had it visit every state that two accounts, one task and one grant can reach. There are 1,820.

Four of the six properties held. Two did not, and for each one the program gave a short route to the failure:

Two short routes to a failure in the check-in design, and the repair for each.

- **An account could touch something nobody granted.** It adds a line to its own card, the grant covers less, and it then works from its card.
- **Two accounts could merge the same task.** A claim ends while its owner is still working, the next in line starts, and both finish.

The repairs are small. The gate reads the grant and not the card, an account stops when its claim ends, and the merge checks that the claim is still live. With those in place all six hold, in all 1,092 states that remain.

Then we took each rule away in turn. Six of the eight turned out to be needed for one of the six properties. The other two, reading the claims again before starting and stopping when a claim ends, broke nothing when removed, because the check at the merge catches both cases. They still save wasted work. The merge check is the one I would build first.

This is the part I would use tomorrow. No new language, no proofs: 75 lines of Python, a fifth of a second, and a design that was fixed before it cost anything. Every workflow where agents grant, approve or hand over could have one, starting with our [Licence to Operate](give-your-agents-a-licence.md) and [our decision panel](the-conductors-are-conducting.md).

## What I would do next

- **1. Put the graph contracts in the release check,** where a failure stops the release, with the ten on structure first.
- **2. Agree what each relation means,** in one line each, and then turn on the two contracts on meaning.
- **3. Plant faults in our own gate.** It has [15 checks](two-loops-in-this-newsroom.md). Once a month, break something each one should catch, and count.
- **4. Model a workflow before building it.** The check-in is the first. Licences and approvals come next.
- **5. Add a "what this rests on" list to every decision record.**
- **6. Start the count of wrong yeses,** with the ones we already know about.
- **7. Try Rattle itself in a sandbox, as an experiment.** One small, important function, such as reading a vault's header, with an agent and the two skills. It needs 32 GB of memory and a morning to build, so I would do it once, to learn what the loop feels like, and not to ship.

For production code in the meantime, the same contracts can be written as tests that run on thousands of generated inputs. That proves less, and works in the languages we already use.

## What this does not claim

- We read Rattle's code and documents, and did not build or run it. Its benchmark numbers are Anthropic's, and it calls them preliminary.
- Checking every state of a model proves things about the model. A real workflow can differ from it, and ours covers two accounts, one task and one grant.
- A graph that meets every contract can still be wrong about its article.
- Planted faults measure the faults we thought of.
- Rattle is five days old. Some of this will change, or stop, since it is not maintained.

## Sources

- My message of 22 December 2026, with a screenshot of the video "Anthropic Rattle in 6 Minutes"
- [anthropics/rattle](https://github.com/anthropics/rattle), commit 3237c1496, 17 December 2026, read on 22 December: the README, the [threat model](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md) and [its details](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL_DETAILS.md), [AnTT's overview](https://github.com/anthropics/rattle/blob/main/antt/docs/overview.md), the [verified zlib](https://github.com/anthropics/rattle/blob/main/rattle/examples/zlib/README.md) and the [Rattle skill](https://github.com/anthropics/rattle/blob/main/skills/rattle/SKILL.md)
- [Help Net Security](https://www.helpnetsecurity.com/2026/12/21/anthropic-rattle-language-available/), 21 December 2026; [Aleksei Aleinikov](https://dev.to/aleksei_aleinikov/anthropic-rattle-explained-what-is-proved-what-is-trusted-and-the-591-checker-errors-in-its-own-53b1), 19 December 2026; [the parser reports](https://dev.to/jimclydegm/developer-reports-three-bugs-in-anthropics-rattle-parser-41e3); [the Hacker News thread](https://news.ycombinator.com/item?id=50984035)
- Our two scripts, in this site's repository, under [admin/notes/2026-12-22__rattle](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/tree/dev/admin/notes/2026-12-22__rattle)
- Three illustrations were made with an image model, Nano Banana 3, from our own prompts; the diagrams and the chart are ours

Ours:

- [Two loops in this newsroom](two-loops-in-this-newsroom.md)
- [A check-in for every account](a-check-in-for-every-account.md)
- [Open Ontologies, reviewed](open-ontologies-reviewed.md)
- [Case law for agents](case-law-for-agents.md)
- [Workflows locked in code](workflows-locked-in-code.md)

## Threads

Site & engineeringAgents & policy[This article as a graph →](graphs.md#rattle-debriefed)

### Builds on

- [Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer](two-loops-in-this-newsroom.md) The checks a draft goes through here, six corrections that became rules, the one that broke in three days, and the gaps in our record.
- [Lock the workflow in code: a CRM for every cell on the file system, CRMs of CRMs, and why an agent should find no path to send an email outside the flow](workflows-locked-in-code.md) A CRM for every cell on the file system, CRMs of CRMs, and workflows locked in code, so an agent finds no path to send an email outside the flow.
- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [The conductors are conducting: how two of our agent teams moved from timers to messages on 2 December, the tree that keeps forty agents' context small, and a panel of five agents that decides the routine asks so that I decide less](the-conductors-are-conducting.md) How two of our agent teams moved from timers to messages, the tree that protects forty agents' context, and a panel that decides routine asks.
- [Open Ontologies, reviewed: a Terraform for knowledge graphs with a proof you can check without trusting it, where it meets our ideas, how to integrate, and what to learn](open-ontologies-reviewed.md) Open Ontologies brings plan, apply and rollback to ontologies, with proofs a separate checker verifies: where it meets our ideas, and how to integrate.
- [Case law for agents: principles from the top, precedent from the cases, and how a decision earns its way into code](case-law-for-agents.md) Nobody predicts every case. Borrow the shape of English case law: escalate what the policy does not settle, record it, follow it, then compile it.

### Continued by

- [A check-in for every account: how a GitHub issue per account per day could coordinate many accounts, each with many agents, with a board to see them on and a Licence to Operate on every card](a-check-in-for-every-account.md) One GitHub issue per account per day: check in, work in blocks, wrap up, hand over, on one board, with a licence on every card.
- [Two loops in this newsroom: the checks a draft goes through here, the corrections that became rules, the rule that was only written down and broke in three days, and what our own record would tell an insurer](two-loops-in-this-newsroom.md) The checks a draft goes through here, six corrections that became rules, the one that broke in three days, and the gaps in our record.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 737 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=737)

**Posting this article on LinkedIn?** The cover is [rattle-debriefed.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/rattle-debriefed.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (115 of 150 characters): Rattle, debriefed: ten ideas from Anthropic's language for proved code, and what happened when we tried two of them

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/rattle-debriefed.html)*
