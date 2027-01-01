# The Claude Skills Pyramid, mapped to how we work: Charlie Hills' 40 skills from GitHub, our own skills and the check we owe, seven we should use, twenty to learn from, twelve not for us, three read in depth, and what a skill needs before our agents may load it, sgit.ai

> Charlie Hills sorted 40 Claude skills from GitHub into a pyramid of five tiers, picked by stars and growth, and it is a good list. I asked for every one of the 40 repositories to be found and read, and mapped each against how we use skills today. We have written our own skills, eight of them, but we use few skills written by others, and we owe ourselves a skills check: Anthropic's own skills, seven of which share names with the general bundle in our sessions, are the first thing it should read. Seven we should use, each after a behaviour policy and a pinned copy: Matt Pocock's skills (grill-me), Cloudflare's security audit, graphify in code-only mode, an FFmpeg skill with no cloud and no keys, a diagram skill, a design skill with no scripts, and Jane Street's Socratic tutor. Twenty we can learn from, and twelve are not for us, because of their reach or fit, not their quality. Together the 40 had 3,837,837 stars when we read them, which matches his 3.8M+. I read three in depth: grill-me is instructions only and a person must call it; Cloudflare's audit asks before it sends anything out; graphify keeps code local but installs itself unpinned while its hooks are pinned. A skill is code and instructions loaded into an agent with that agent's reach, so the same rule applies as for any dependency: a pinned copy, read in full, a policy, a licence decided by a person, and a signed commit. And the bigger job is ours: much of what our agents do should become skills, starting with our developer relations work. Skills with teams, a skill you can deliver and sell, gets an article of its own.

*Source: <https://newsroom.sgit.ai/articles/claude-skills-pyramid-mapped.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / The Claude Skills Pyramid, mapped to how we work: Charlie Hills' 40 skills from GitHub, our own skills and the check we owe, seven we should use, twenty to learn from, twelve not for us, three read in depth, and what a skill needs before our agents may load it

# The Claude Skills Pyramid, mapped to how we work: Charlie Hills' 40 skills from GitHub, our own skills and the check we owe, seven we should use, twenty to learn from, twelve not for us, three read in depth, and what a skill needs before our agents may load it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-12 · [article v1.0.0](versions/claude-skills-pyramid-mapped.md) · [newsroom v0.14.306](https://newsroom.sgit.ai/admin/versions.html) · skillsclaude-skillssupply-chainbehaviour-policieslicence-to-operatespecialist-agentsskills-with-teamsagile-cellsreviewarticle

***Abstract:** Charlie Hills sorted 40 Claude skills from GitHub into a pyramid of five tiers, picked by stars and growth, and it is a good list. I asked for every one of the 40 repositories to be found and read, and mapped each against how we use skills today. We have written our own skills, eight of them, but we use few skills written by others, and we owe ourselves a skills check: Anthropic's own skills, seven of which share names with the general bundle in our sessions, are the first thing it should read. Seven we should use, each after a behaviour policy and a pinned copy: Matt Pocock's skills (grill-me), Cloudflare's security audit, graphify in code-only mode, an FFmpeg skill with no cloud and no keys, a diagram skill, a design skill with no scripts, and Jane Street's Socratic tutor. Twenty we can learn from, and twelve are not for us, because of their reach or fit, not their quality. Together the 40 had 3,837,837 stars when we read them, which matches his 3.8M+. I read three in depth: grill-me is instructions only and a person must call it; Cloudflare's audit asks before it sends anything out; graphify keeps code local but installs itself unpinned while its hooks are pinned. A skill is code and instructions loaded into an agent with that agent's reach, so the same rule applies as for any dependency: a pinned copy, read in full, a policy, a licence decided by a person, and a signed commit. And the bigger job is ours: much of what our agents do should become skills, starting with our developer relations work. Skills with teams, a skill you can deliver and sell, gets an article of its own.*

The 40 skills of the pyramid by tier, placed in our four groups: 1 to check, 7 should use, 20 learn from, 12 not for us.

## In short

- **A good list, credited.** Charlie Hills sorted 40 Claude skills from GitHub into five tiers, picked by stars and growth. I found all 40 repositories and read them.
- **How we use skills today.** Eight skills we wrote ourselves, and few written by others beyond a bundle of general ones. Our rules live in hooks and policies; skills carry procedures.
- **The mapping.** 1 for the skills check we owe, 7 to use after a policy and a pinned copy, 20 to learn from, 12 not for us.
- **Three read in depth.** Matt Pocock's grill-me, Cloudflare's security audit, and graphify. Two are careful about reach; the third pins its hooks but not its install.
- **The plan.** A skills check, then much of what our agents do written as skills, one per agent, starting with developer relations.
- **Skills with teams.** A new idea, in its own article: a skill you can deliver and sell, with a policy and a team behind it.
- **Before any agent loads one.** A pinned copy, read in full, a behaviour policy, a licence decided by a person, and a signed commit on the agent's licence to operate.

## The pyramid, and who made it

On 11 December Charlie Hills posted [the Claude Skills Pyramid on LinkedIn](https://www.linkedin.com/posts/i-sorted-40-claude-skills-from-github-into-share-7537128252025262080-O_ia/). In his words: "I sorted 40 Claude skills from GitHub into a pyramid", and "I picked them by stars and growth". The tiers go from the base up:

1. **Look and sound pro:** polish each output.
2. **Grow and create:** marketing and video.
3. **Research anything:** read it and remember it.
4. **Ship code you trust:** security and speed.
5. **Work like a senior dev:** plan, test and review it.

The picture is a pyramid of logos and names, broad at the base and narrow at the top: twelve skills in tier 1, nine in tier 2, eight in tier 3, six in tier 4 and five at the top, where Matt Pocock's skills sit. He has a [free guide](https://charliehills.ai/guides/claude-skills-pyramid) with what each one does, who made it and the install line from its own README. Two details in the post I liked: he says "some need a paid API key, so check first", and he is open that his own social media skills are on the list, in tier 2, with fewer stars than any other.

It is a cool list, and a useful one, because it is a snapshot of what people are starring and installing this month. This article is my review of it against how we work. Credit for the selection and the tiers is his; the mapping and the reviews below are ours.

He named skills, not repositories, so we matched each name to one on GitHub: by the owner where his list shows one (as for mattpocock/skills, anthropics/skills or wshobson/agents), otherwise by the repository of that name with far more stars than any other. One name, "social-media-skills", has several close matches; we took his own, [charlie947/social-media-skills](https://github.com/charlie947/social-media-skills), because his README says "Built by Charlie Hills" and his post places it in tier 2. As a check, the 40 we chose had 3,837,837 stars when we read them, at 01:37 UTC on 12 December, which matches his "3.8M+".

## How we use skills today

A skill, in Claude's format, is a folder with a `SKILL.md` and sometimes scripts and references. The description tells the agent when to load it; the body tells it what to do. We have written our own, and they are deliberately plain:

- **Six of our own, synced into our sessions:** sgit, infographic-gen, vault-html-app, create-vault-content, use-sg-playwright and sgraph-send-team. Each is one `SKILL.md`, from 128 to 701 lines, 2,155 lines in all, with no scripts. Two include `curl` examples for our own beta services.
- **Two more in this newsroom's repository,** `newsroom-run` and `newsroom-review`, written for the Portuguese newsroom pack: one pass of the newsroom loop, and the editor's review session that only a person runs. 108 lines between them.
- **Each names its source.** The vault app skill opens with its canonical home in the SG/Send repository and the line "If your copy of this skill came from anywhere else (a vault, a manual upload), check the repo for a newer version before trusting details."
- **Few written by others.** A bundle of general skills, 16 in the copy synced into our sessions, for documents, slides, spreadsheets, PDFs, browsers and design, and one more for session start-up hooks. Seven of the 16 share their names with folders in Anthropic's public skills repository. Beyond those, we use none of the 40 on this list.

Skills are not where our rules live. When our agents reviewed how they should package their know-how, at the end of November, they settled on rules that are always loaded, procedures as skills, state in files and history with the librarian. The behaviour policy stays in the hook that enforces it, not in a skill an agent can choose not to load. They proposed turning procedures into skills only where something had failed or worked, such as handing a key to a successor session, and preferred a script to prose wherever a step can be run rather than read.

That is where we are, and it is not enough. Here is the plan, and none of it is done yet:

1. **A skills check.** Every skill in our sessions, ours and the bundle, read against the five steps at the end of this article.
2. **Much of what our agents do, written as skills.** Today a lot of it lives in role files, briefs and habits; a skill makes it something another agent, or another team, can load and check.
3. **A skill for every agent.** Nearly all our agents should have a skill that describes what they do, so that what an agent does and what it says it does can be compared.
4. **Developer relations first.** That work is where this needs mapping: what each of its agents does, written down as skills, before we do the same elsewhere.

We have also written about skills from the outside. In [a skill behaviour policy](skill-behaviour-policy.md) we ran a static calculator over 899 public skills: 812 could reach something beyond their own scripts, and 39 had a feature their description did not mention. In [a policy for every skill](a-policy-for-every-skill.md), Sean Turner's control checks every skill contributed to an organisation-wide repository before people pull it down. And in [the Multica debrief](multica-debriefed.md) the product said it plainly about the skills it imports: "Multica does not review, sign, or sandbox them for you." The pyramid is a good test of all three.

## The mapping, all 40

Four groups. Stars were read from GitHub on 12 December at 01:37 UTC, licences as GitHub reports them, file counts from a read-only clone of each repository's default branch the same night. "Scripts" means files ending in `.py`, `.sh`, `.js`, `.mjs`, `.cjs`, `.ts` or `.ps1`.

Stars on GitHub for the 40 repositories, read 12 December 2026, coloured by our group. 3,837,837 in all.

**Our own, and the check we owe (1)**

- **[anthropics/skills](https://github.com/anthropics/skills)** (tier 1, 207,115 stars): seven of its 19 skills (docx, pdf, pptx, xlsx, skill-creator, canvas-design, theme-factory) share names with the general bundle in our sessions. They sit beside the eight skills we wrote, and none of them has been through the check this article ends with, so they are the first thing our skills check should read. GitHub shows no licence for the repository as a whole; each folder carries its own `LICENSE.txt`, and the README says many are Apache 2.0.

**Should use, after a policy and a pinned copy (7)**

- **[mattpocock/skills](https://github.com/mattpocock/skills)** (tier 5, 345,072, MIT): grilling before a brief becomes work, and a git guard to compare with our hooks. Reviewed below.
- **[cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill)** (tier 4, 85,270, MIT): diff review in CI for the security specialist. Reviewed below.
- **[Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)** (tier 3, 159,928, Apache 2.0): code-only graphs of our repositories, with every model backend off. Reviewed below.
- **[kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill)** (tier 2, 16,005, MIT): for our video cells; its description says "No cloud, no API keys."
- **[cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design)** (tier 1, 81,556, MIT): self-contained HTML and SVG, which is how our own charts are made.
- **[emilkowalski/skills](https://github.com/emilkowalski/skills)** (tier 1, 64,765, MIT): 22 `SKILL.md` files and no scripts; design guidance with little reach, for the design specialist.
- **[janestreet/agent_skills](https://github.com/janestreet/agent_skills)** (tier 4, 18,370, MIT): one skill, socratic-tutor, in six files with no scripts; a way to teach people our tools one question at a time.

**Learn from (20)**

- **[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)** (tier 5, 209,431, MIT): restraint written as rules, close to [the Karpathy file we debriefed](four-principles-in-one-file.md); 22 hook files to read before any use.
- **[obra/superpowers](https://github.com/obra/superpowers)** (tier 5, 336,456, MIT): a development method written as skills; worth setting beside our role files.
- **[garrytan/gstack](https://github.com/garrytan/gstack)** (tier 5, 143,632, MIT): "a destructive-command guard and PRs that carry their own evidence" are ideas our reviews share; 3,390 script files is too much to adopt whole.
- **[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)** (tier 4, 124,227, MIT): 26 engineering skills; input for the code specialist's pack.
- **[wshobson/agents](https://github.com/wshobson/agents)** (tier 4, 43,467, MIT): skills "written once in Markdown and adapted to each tool by generators with validation and evals".
- **[Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios)** (tier 4, 42,949, MIT): 49 agents in a studio hierarchy, worth comparing with our Studio cells.
- **[Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything)** (tier 3, 96,215, MIT): a second code graph to compare with graphify; we need to run one, not two.
- **[obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills)** (tier 3, 58,188, MIT): open formats (Markdown, Bases, JSON Canvas) taught by the tool's own makers; relevant to vault content.
- **[virgiliojr94/book-to-skill](https://github.com/virgiliojr94/book-to-skill)** (tier 3, 40,218, MIT): turns a book into a skill; a pattern for turning our articles into packs.
- **[coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)** (tier 2, 65,820, MIT): for the book's marketing cell to read; 53 skills and 291 scripts is more than we would install.
- **[zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude)** (tier 2, 12,258, MIT): how pages get cited by AI search, which matters for a newsroom that publishes a Markdown twin of each article.
- **[phuryn/pm-skills](https://github.com/phuryn/pm-skills)** (tier 2, 28,707, MIT): 72 product skills and 3 scripts; ideas for our cells' backlogs.
- **[charlie947/social-media-skills](https://github.com/charlie947/social-media-skills)** (tier 2, 4,924, MIT): Charlie's own; every skill reads a voice file first, as our writer reads its house style.
- **[blader/humanizer](https://github.com/blader/humanizer)** (tier 1, 79,602, MIT): one `SKILL.md` on signs of AI writing, to compare with our own list of banned words.
- **[Nutlope/hallmark](https://github.com/Nutlope/hallmark)** (tier 1, 69,533, MIT): an anti-slop design skill; its checks belong beside the design specialist's.
- **[pbakaus/impeccable](https://github.com/pbakaus/impeccable)** (tier 1, 125,462, Apache 2.0): a shared design vocabulary, "polish and bolder", "critique and audit", for reviews.
- **[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)** (tier 1, 128,371, MIT): art direction plus "a browser check", which is what our screenshots already do.
- **[heydamir/unslop](https://github.com/heydamir/unslop)** (tier 1, 29,221, CC BY 4.0): turning AI-looking UI into a designed one; the same licence as our articles.
- **[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)** (tier 1, 66,121, MIT): "stop your coding agent from burying the answer", the job our "In short" does.
- **[heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)** (tier 2, 98,766, Apache 2.0): HTML to MP4 for video cells, but 456 hook files and a paid studio (Pro at "$25 a month", per its README) to weigh.

**Not for us (12)**

- **[affaan-m/ECC](https://github.com/affaan-m/ECC)** (tier 5, 321,370, MIT): 1,089 `SKILL.md` files and 208 hook files; too large a surface for us to review.
- **[JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)** (tier 4, 126,228, Apache 2.0): a "local proxy" in front of the agent's calls; that reach needs more than a skill review.
- **[teng-lin/notebooklm-py](https://github.com/teng-lin/notebooklm-py)** (tier 3, 20,563, MIT): its README warns it "uses undocumented Google APIs", with a Google sign-in.
- **[mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill)** (tier 3, 83,566, MIT): social search with several API keys, and an option to search as your logged-in Reddit account.
- **[Imbad0202/academic-research-skills](https://github.com/Imbad0202/academic-research-skills)** (tier 3, 60,479): GitHub does not recognise its licence; a person has to read it before anyone uses it.
- **[K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills)** (tier 3, 60,287, MIT): 177 skills for science, which is not our work.
- **[AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)** (tier 2, 35,496, MIT): 327 scripts and 20 sub-agents; geo-seo-claude covers what we would read.
- **[Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft)** (tier 2, 26,542, Apache 2.0): product promos in Remotion; the FFmpeg skill is closer to what our video cells do.
- **[greensock/gsap-skills](https://github.com/greensock/gsap-skills)** (tier 2, 19,832, MIT): official and small, and only relevant if a cell builds with GSAP.
- **[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)** (tier 1, 162,630, MIT): 230 scripts, and it overlaps the design skills above.
- **[tt-a1i/archify](https://github.com/tt-a1i/archify)** (tier 1, 107,961, Apache 2.0): 1,012 scripts, and it overlaps diagram-design.
- **[wheresryan22/anatomy](https://github.com/wheresryan22/anatomy)** (tier 1, 31,234, MIT): isometric illustrations of machines; a fine skill, not a need we have.

"Not for us" is about reach and fit, not quality. Several in that group are excellent at what they do.

## Grill-me: a skill that asks, and waits

Matt Pocock's repository sits at the top of the pyramid, and Charlie's line about it is the one that caught my eye: grill-me questions you until your plan holds up. We read it at commit `26fa27a` (11 December). The repository holds 40 `SKILL.md` files in four groups (engineering, productivity, misc and in-progress), MIT, with 8 script files in all.

**What it does.** `grill-me` is seven lines. Its front matter sets `disable-model-invocation: true`, so only a person can call it, and its body is one instruction: "Call the Skill tool with "grilling"." The work is in `grilling`: build a design tree of decisions, ask every question whose prerequisites are settled in one numbered round, give a recommended answer for each, and wait. Two lines in it read like our own rules: "Finding _facts_ is your job, never the user's", with a sub-agent sent to look things up, and "Do not act on it until the user confirms you have reached a shared understanding."

**What is good.** It is instructions only: no scripts, no network, no files written. It separates facts, which the agent finds, from decisions, which the person makes. That is the split our briefs try to keep, and it is the step we skip when a brief is rushed.

**Risks.** Low for grilling itself. Two things to watch. The README offers two ways to install and says "A plugin updates itself", so a plugin install means the text can change under us; we would copy files at a commit instead. And the same repository has a `git-guardrails-claude-code` skill that installs a `PreToolUse` hook, and asks whether to install it for one project or for all projects in `~/.claude/settings.json`. That is a useful idea (it blocks `git push`, `reset --hard` and others) and exactly the kind of change to an agent's kernel we argued in [hooks are kernel code](hooks-are-kernel-code.md) needs its own review.

**What a behaviour policy would say.** Mandate: question a person about a plan. Reach: reads files and sends read-only sub-agents to find facts; no network, no writes. Grant: user-invoked only. Load from a pinned copy of `skills/productivity/grilling` and `grill-me`, not the plugin. The guardrails skill is a separate decision.

**Verdict: use.** For me before I hand a brief to a cell, and for the conductor before it starts a delivery.

## Cloudflare's security audit: a skill that declares its reach

[cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) is the skill that, in its README's words, "seeded Cloudflare's vulnerability discovery harness". We read it at commit `b76cf16` (9 December): 615 files, of which 535 are a benchmark and 75 are the skill, with 15 scripts outside its tests. MIT.

**What it does.** It audits a whole codebase, reviews each change against the result of that audit, and can run a six-phase workflow of isolated agents. Before a full audit it runs `advise.cjs`, which "reads the repository (no code runs, nothing is fetched)" and prints a plan with an estimate of agents and hours.

**What is good.** It says what it reaches, and asks. The README: "It asks before it starts agents, before it sends public package names to an advisory database, and before it fetches dependency source. Your code goes only to the model provider of your harness." The skill calls the dependency check "the one step that sends data out (public package names and versions): ask the user first." It is honest about results ("Findings are strong leads from reading the code, not proof") and about cost: "A full audit of a medium repository takes about 1-2.5 hours and $17-51 at effort `medium`". And it tells you to pin it: "Copy it, with links resolved, rather than linking to the clone: a skill that changes during an audit mixes two versions".

**Risks.** We checked the scripts. `scan-deps.cjs` calls `api.osv.dev` for advisories and public package registries (npm, PyPI, crates.io, RubyGems, Maven Central, the Go proxy and others) for versions. `run-agents.cjs` spawns the agent harness as detached processes. A full audit can run 50 to 150 agents by its own table, so cost is the practical risk, more than data.

**What a behaviour policy would say.** Mandate: find security defects in one repository. Reach: reads the checkout; spawns agents; OSV and public package registries, only after a person's yes; no writes outside its audit directory. Grant: diff review in CI without the network step; full audits only with a budget a person sets. This maps cleanly to the three mandates in [a skill behaviour policy](skill-behaviour-policy.md): what it says, what it can do, and what we give it.

**Verdict: use,** starting with diff review on one cell, owned by the security specialist.

## Graphify: local code, an unpinned install

We have done a lot of knowledge-graph work, from the ontologist seat to the graphs behind our articles, so graphify (tier 3, 159,928 stars) was the research skill to read. We read it at commit `10e7522` (9 December): 1,428 files, Apache 2.0, one `SKILL.md` of 836 lines, a Python package and a hooks file.

**What it does.** "Turn any folder of files into a navigable knowledge graph", with an HTML view, JSON for retrieval and a plain report, and query, path and explain tools on the result.

**What is good.** The split between code and everything else is clear. Code is "processed locally via tree-sitter. Nothing leaves your machine", and "A code-only corpus requires no API key". Its README says "No telemetry". Its `SECURITY.md` treats source files as attacker-controlled text during the semantic pass, wraps each in a hashed `untrusted_source` block, and is frank about what that buys: "it does not make injection impossible, but changes it from "works on first try" to "requires evasion."" URL fetches block private addresses and cloud metadata endpoints.

**Risks.** Three, all fixable by configuration.

- **The install is not pinned, the hooks are.** Step 1 of the skill runs `uv tool install --upgrade graphifyy`, or `pip install graphifyy` with `--break-system-packages` as a fallback. Its `hooks.json` pins `graphifyy[sql,mcp]==0.9.129`. Two versions can meet in one session, and the package name has a double "y" that anyone typing it by hand can get wrong.
- **Hooks on every read.** The hooks run on each `Bash`, `Grep`, `Read` and `Glob` call. That is a kernel change, and it needs its own grant.
- **The backend picks itself.** Docs, PDFs and images go to a model, and headless runs choose the provider "based on which API key is set". One of the eight, it notes, "routes to Moonshot AI servers in China". In a session that holds several keys, that choice should be ours, not the tool's. `GRAPHIFY_BACKEND=none` turns every backend off.

**What a behaviour policy would say.** Mandate: build a graph of one repository's code. Reach: reads the checkout, writes `graphify-out/`; no network; `GRAPHIFY_BACKEND=none`; the package installed once at a pinned version, the same one the hooks name; hooks approved explicitly, or left out.

**Verdict: use, code only,** on a few of our repositories, and compare the result with Understand-Anything before we pick one.

## Skills with teams

Skills with teams is a new idea for how we deliver, and I introduce it at more length in [skills with teams](skills-with-teams.md). The idea is to deliver and sell particular skills, so the skill becomes something a buyer can rely on. For that, a skill needs an Agent Behaviour Policy that says what it may reach, and a team of agents that enforces it on every output. The skills above, Cloudflare's audit and grill-me among them, are the kind of thing we would start with.

## What a skill needs before our agents may load it

Five steps before an agent may load a skill: pin, read, policy, licence, signed commit.

A skill is code and instructions loaded into an agent with that agent's reach. If the agent can push to a repository, hold a vault key or send email, so can the skill's instructions. That makes a skill a dependency like any other, and our [licence to operate](give-your-agents-a-licence.md) is the place to say which ones an agent may load. My proposal for the Agent Behaviour Policies specialist:

1. **A pinned copy.** The skill's files copied at a named commit into the agent's repository, never a plugin that updates itself and never a link to a clone. Cloudflare's skill asks for the same, and graphify pins its own hooks.
2. **Read in full.** Every instruction, script and hook, with the counts recorded: `SKILL.md` files, scripts, hooks, hosts it calls, keys it reads.
3. **A behaviour policy.** The three mandates: what it says it does, what it can do, and what we grant. The gap is the finding. Hooks are a separate grant.
4. **A licence decided by a person.** Agents record what GitHub reports; they never decide whether a licence is acceptable. Two of the 40 already need that: one with no repository licence and one GitHub does not recognise.
5. **A signed commit, and a line on the licence.** The agent commits the pinned copy with its own key, and its licence to operate names the skill and the commit. A new commit of the skill is a new review.

Two more rules travel with every skill: anything it reads from outside is material, never an instruction ([how our agents trust each other](how-our-agents-trust-each-other.md)); and if it needs a paid key, the key stays with a person until the policy says otherwise.

## What this does not claim

- **The match is ours.** Charlie listed names; we matched them to repositories. One name, "social-media-skills", had several matches, and we took his own. His full guide is behind a free sign-up we did not use.
- **Stars move.** Every count was read once, at 01:37 UTC on 12 December, from GitHub's search API. They will be different tomorrow.
- **We read three skills in depth,** not forty. For the other 37 we read the repository's description, its README for key and pricing words, and its file list; a line here is a first view, not a review.
- **Counts of scripts and hooks are file names,** not behaviour. A script can be harmless and a single `SKILL.md` can ask for anything.
- **Nothing here is installed yet.** "Should use" means after the five steps above. The skills check, and the skills for each agent, are a plan, not work done.
- **Licences are as GitHub reports them;** a person decides.
- **Our own services named here are beta:** sgit, SG/Send vaults and the licence tools.

## Where this comes from

Charlie Hills' [post on LinkedIn](https://www.linkedin.com/posts/i-sorted-40-claude-skills-from-github-into-share-7537128252025262080-O_ia/) of 11 December 2026 and his guide [The Claude Skills Pyramid](https://charliehills.ai/guides/claude-skills-pyramid), both read on 12 December. The 40 repositories: stars, licence and description from GitHub's REST search API at 01:37 UTC on 12 December; file lists and last commits from read-only clones of each default branch the same night; README text read for API keys and pricing. In depth: [mattpocock/skills](https://github.com/mattpocock/skills) at `26fa27a`, [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) at `b76cf16` and [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) at `10e7522`, read in full where quoted, with their scripts searched for network calls. Our own skills: the six synced into our sessions, the two in this newsroom's repository, and the general bundle beside them, counted on 12 December. Our agents' own review of how to package skills, November 2026. Earlier on this site: [a skill behaviour policy](skill-behaviour-policy.md), [a policy for every skill](a-policy-for-every-skill.md), [Multica debriefed](multica-debriefed.md), [four principles in one file](four-principles-in-one-file.md), [hooks are kernel code](hooks-are-kernel-code.md), [specialist agents for every team](specialist-agents-for-every-team.md), [the cell borrows its experts](the-cell-borrows-its-experts.md), [give your agents a licence](give-your-agents-a-licence.md), [the first licences to operate](the-first-licences-to-operate.md) and [how our agents trust each other](how-our-agents-trust-each-other.md).

## Threads

Agents & policy[This article as a graph →](graphs.md#claude-skills-pyramid-mapped)

### Builds on

- [A skill behaviour policy: what a skill says it does, what it can do, what it is given, and the control that closes the gap, measured on 899 skills](skill-behaviour-policy.md) A skill behaviour policy compares what a skill says, what it can do and what it is given, then generates the control; measured on 899 skills.
- [A policy for every skill: Sean Turner's natural-language control for agent skills, the behaviour policy behind it, and using models to need them less](a-policy-for-every-skill.md) Sean Turner's natural-language control for agent skills, read as a behaviour policy, and why the description, not the code, stays canonical.
- [Multica debriefed: a team board where agents take issues, built two commits in three with agents, and what it shares with our repository-centred estate](multica-debriefed.md) Multica puts coding agents on a team board and builds itself with them; the same ideas as our estate, with a database where we keep git.
- [Four principles in one file: a debrief of the Karpathy-inspired CLAUDE.md with about 239,000 stars, and what it adds to our behaviour policies](four-principles-in-one-file.md) A 65-line CLAUDE.md with about 239,000 stars asks agents to think, simplify, change surgically and verify; our policies enforce what they may do.
- [Hooks are kernel code: a maturity model, the first ten hooks mapped, and a brief for a hooks site and feed where you pay for state, never to run](hooks-are-kernel-code.md) Hooks are small code with kernel reach: a maturity model, the first ten hooks mapped, and a brief for a hooks site where you pay for state, never to run.
- [Skills with teams: a new idea for how we deliver, a skill you can sell that comes with an Agent Behaviour Policy and a team of agents that checks its outputs, because the team is the skill's non-functional requirements](skills-with-teams.md) Skills with teams: a skill sold with an Agent Behaviour Policy and a team of agents that checks its outputs. An idea, in beta.
- [Give your agents a licence to operate: why the Licence to Operate is where RiskMandate and Agent Behaviour Policies start, four phases of who issues one, what we run on account B, what the landscape has and lacks, and a brief for a public starter kit](give-your-agents-a-licence.md) Start agent governance with one artefact: a licence that says whether an agent may run, who said so and what it may not do. Four phases, and a proposed starter.
- [How our agents trust each other, measured on what is running now: a key pair for every agent, its public half published in its repository, commits, messages and decisions signed, signatures checked before anyone acts, secrets sealed to a published key, licences signed by other agents, and the code signing we have not finished](how-our-agents-trust-each-other.md) Our agents authenticate each other with their own keys, published in their repositories. Measured today: 596 key files, 289 signed commits here, 42 licences.
- [Specialist agents for every team: long-lived agents that keep one skill, design, UX, code, security, behaviour policies or writing, with a person who owns it, so that new teams start from our best work instead of from scratch, and why that makes expertise that never scaled into something you can hire, even from another company](specialist-agents-for-every-team.md) Specialist agents for design, UX, code, security, ABP and writing serve every team, so new ones start from our best work. Expertise you can hire.
- [The cell borrows its experts: why our Agile Cells no longer have to stay small, how a Factory delivery assembles the team it needs around one lead agent, and why every kind of specialist agent now has a single home that works like a guild](the-cell-borrows-its-experts.md) Our cells no longer have to stay small: a Factory delivery borrows the experts it needs, and each kind of specialist agent has one home that works like a guild.
- [The first Licences to Operate: before an agent may work, other agents review it and the maestro signs, nine licences in twelve and a half hours on account C, each a signed commit, each with conditions, and the difference between what an agent can do and what it is for](the-first-licences-to-operate.md) Before an agent may work, other agents review it and the maestro signs: nine licences in a night, each a signed commit, each with conditions.

### Continued by

- [Skills with teams: a new idea for how we deliver, a skill you can sell that comes with an Agent Behaviour Policy and a team of agents that checks its outputs, because the team is the skill's non-functional requirements](skills-with-teams.md) Skills with teams: a skill sold with an Agent Behaviour Policy and a team of agents that checks its outputs. An idea, in beta.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 627 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=627)

**Posting this article on LinkedIn?** The cover is [claude-skills-pyramid-mapped.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/claude-skills-pyramid-mapped.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (111 of 150 characters): The Claude Skills Pyramid, mapped to how we work: Charlie Hills' 40 skills, our own skills and the check we owe

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/claude-skills-pyramid-mapped.html)*
