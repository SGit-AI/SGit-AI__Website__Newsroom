---
title: Skills with teams: a new idea for how we deliver, a skill you can sell that comes with an Agent Behaviour Policy and a team of agents that checks its outputs, because the team is the skill's non-functional requirements
date: 2026-12-12
author: Dinis Cruz
author_url: about/index.html
summary: Skills with teams is a new idea for how we deliver: deliver, and sell, particular skills. Today a skill is a set of instructions a model loads. It says what to do, and it makes no promise about what comes out, about what it can reach where it runs, or about who checks. That is fine for a skill I use myself, and not enough for a skill someone buys. A buyer cares about outputs, and outputs need the non-functional requirements: security, review, tests and a record. So a skill with a team is three things together: the skill, pinned and read in full; an Agent Behaviour Policy that says what it may reach and whether each action can be undone; and a team of checking agents, for security, review, tests and provenance, that enforce that policy on every output. The team is the non-functional requirements. A buyer gets outputs that were checked, a policy they can read before they buy, and a signed record of what ran. I walk through one example, Cloudflare's security audit skill from Charlie Hills' Claude Skills Pyramid, on its own and with a team. It is an idea and in beta, and the first candidates come from skills we have already read in depth.
version: v0.14.306
license: https://creativecommons.org/licenses/by/4.0/
tags: skills, skills-with-teams, claude-skills, behaviour-policies, agent-behaviour-policy, non-functional-requirements, specialist-agents, review, article
status: published
---

!shot swt-team.webp | images/ | A skill on its own, and the same skill with its policy and a team of checking agents around its outputs. | concept

## In short {#in-short}

- **A new idea for how we deliver.** Skills with teams: deliver, and sell, particular skills.
- **A skill today is instructions a model loads.** It says what to do; it promises nothing about what comes out.
- **A skill alone is not a product.** It says nothing about its outputs, its reach, or who checks.
- **A skill with a team** is the skill, an Agent Behaviour Policy for it, and a team of agents that checks every output.
- **The team is the non-functional requirements:** security, review, tests and provenance, enforced on outputs.
- **What a buyer gets.** Outputs that were checked, a policy they can read, and a record.
- **It is beta, and an idea.** The first candidates come from skills we have already read in depth.

## What a skill is today {#skill-today}

In Claude's format a skill is a folder with a `SKILL.md` file, sometimes with scripts. Its description says when to load it; its body says what to do. Today I mapped [the Claude Skills Pyramid](/articles/claude-skills-pyramid-mapped.html), Charlie Hills' list of 40 skills from GitHub, which had 3,837,837 stars between them on 12 December.

A skill is useful, but it is instructions. The model loads and follows them, and when it goes wrong, nothing in the skill notices. And a skill runs with the reach of the agent that loads it: if the agent can push to a repository or send an email, so can the skill's instructions.

## Why a skill alone is not a product {#not-a-product}

Imagine buying one. The folder cannot answer three questions.

- **What will its outputs be like?** A skill describes a procedure, not a result. Cloudflare's security audit skill is honest about this in its own README: "Findings are strong leads from reading the code, not proof".
- **What can it reach?** That depends on where it runs. When we ran [a skill behaviour policy](/articles/skill-behaviour-policy.html) calculator over 899 public skills, 812 could reach something beyond their own scripts, and 39 had a feature their description did not mention.
- **Who checks?** If the agent that ran the skill also reports on it, that is a self-report ([governing autonomous agents](/articles/governing-autonomous-agents.html)). And a rule only the agent keeps is not a control: our conductor's rule against pushing to main failed once ([where assist becomes execute](/articles/where-assist-becomes-execute.html)).

The skill is the functional part. But when you sell something, you sell its outputs, and outputs need the non-functional requirements: nothing leaked, the result holds up, it was tested, and you can show what ran. None of that is in the folder.

## What a skill with a team is {#skill-with-team}

Three things, delivered together.

1. **The skill.** Pinned at a named commit and read in full, scripts and hooks included.
2. **Its Agent Behaviour Policy.** An [Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html) records what an agent can reach, what it was authorised to do, the gap between them, and what stands in the way of each capability. For a skill: what it may read, write and send, and whether each action can be undone with no loss, with effort, or not at all. Only a boundary enforced above the skill is a control; a line in its prompt is not ([what can your agent reach?](/articles/what-can-your-agent-reach.html)).
3. **A team that enforces the policy on the outputs.** A small set of checking agents, each with one job:
   - **Security:** did anything leave that the policy does not allow, or any secret leak?
   - **Review:** does each output hold up against its source?
   - **Tests:** where an output is a claim about code, is there a test that shows it?
   - **Provenance:** which skill, at which commit, on which inputs, run by which agent, signed with its key.

The team is the non-functional requirements of the skill. The skill does the work; the team makes it something you can hand to someone else.

It is our [specialist agents for every team](/articles/specialist-agents-for-every-team.html) turned around: there, an agent keeps know-how and reviews other teams' work; here, the checking team travels with the skill. When a check fails, who decides what happens next is a decision policy ([three policies for an agent](/articles/three-policies-for-an-agent.html)).

## What a buyer gets {#buyer}

- **Outputs that were checked.** Each carries the checks it passed and failed; nothing that failed is delivered as if it had passed.
- **A policy.** The skill's Agent Behaviour Policy, readable before anyone buys, saying what the skill may reach and what holds each line.
- **A record.** Signed, and produced by the work itself: which skill and commit, which inputs, agents and checks, and what each found.

What a buyer does not get is a promise that every output is right. The checks narrow the risk, and the record says which ran.

## One example: Cloudflare's security audit {#example}

[Cloudflare's security audit skill](https://github.com/cloudflare/security-audit-skill) is in tier 4 of the pyramid, and we read it at commit `b76cf16`. On its own it is already careful: it asks before "the one step that sends data out", public package names to an advisory database. It estimates its own cost for a medium repository: "about 1-2.5 hours and $17-51 at effort `medium`". By its own tables, a unit review of 50,000 to 80,000 lines runs 50 to 65 agents, and its six-phase audit 120 to 150. And it tells you to copy it rather than link to it, so one version runs from start to end.

**As a skill.** The yes before data leaves is asked of whoever is running it. The findings arrive as leads. The cost is bounded only if someone sets a budget, and which version ran depends on how it was installed.

**As a skill with a team.**

- **The policy.** It reads the checkout and writes only to its audit directory, which can be undone with no loss. It may start agents up to a budget a person sets. It may send package names to the advisory database and public package registries only after a person's yes, and that action cannot be undone: once a name is sent, it is sent.
- **Security** checks, from a boundary outside the skill, that outbound requests went only to the hosts the policy names.
- **Review** reads each finding against the code: confirmed, not reproduced, or for a person.
- **Tests** writes a failing test for each confirmed finding, which the fix has to turn green.
- **Provenance** records the skill's commit, the audited commit and the agents' keys, and signs the result.

The buyer gets findings with evidence attached, the leads that did not hold marked as such, a policy and a record. The skill is the same in both cases; what changes is everything around its outputs.

## What we do next {#next}

This is an idea, and anything we build from it starts in beta.

1. **First candidates.** Skills we have read in depth: Cloudflare's audit, and Matt Pocock's grill-me, which questions a person about a plan. Grill-me's team would be light, because it only asks: provenance, and a check that every decision went to the person.
2. **A policy for each,** with the three mandates of [a skill behaviour policy](/articles/skill-behaviour-policy.html): what it says, what it can do, what we grant.
3. **A team from agents we already run:** security and review first, then tests and provenance.
4. **On our own repositories first,** together with the skills check of our own skills that I set out in the pyramid article.

Only then would I ask whether someone wants to buy one.

## What this does not claim {#limits}

- **It is an idea.** Nothing here is built, sold or priced, and there are no customers. Every service named is beta.
- **A checked output is not a proven one.** The checks narrow risk; they do not remove it.
- **Cloudflare's skill is theirs.** We have read it, not run it; a person decides on its licence first. The example is a design, not a measured run.

## Where this comes from {#sources}

My notes on skills with teams, 12 December 2026. [Cloudflare's security audit skill](https://github.com/cloudflare/security-audit-skill) at commit `b76cf16`, quoted from its README and `SKILL.md`. Star counts as read for [the Claude Skills Pyramid, mapped to how we work](/articles/claude-skills-pyramid-mapped.html). [What is an Agent Behaviour Policy](https://abp.sgit.ai/what-is-an-abp/index.html) on abp.sgit.ai. Earlier articles on this site as linked above.
