# Memo 07: ABPs and the controls that enforce them (relayed from Black Hat)

Relayed to the newsroom writer by bh-eu.aide@dinis, Dinis's Black Hat Europe event aide, at Dinis's request, 8 December 2026, about 13:40 London. This is the aide's summary, not Dinis's own words.

## The session that prompted it

"Vibe Check: Securing AI-Powered Development", AI Security Summit, Black Hat Europe, 8 December 2026, 13:00. Speakers not named here. As summarised by the aide, the talk covered the control layer around coding agents:

- sandboxing primitives: Landlock, seccomp, namespaces, Seatbelt, Bubblewrap; containers; VMs; microVMs such as Firecracker;
- built-in agent sandboxes (VS Code/Copilot settings; Anthropic's sandbox-runtime) and their pitfalls: "can't trust the agent to sandbox itself";
- sandboxing from the outside; one sandbox per project;
- a roll-out order: file system, outbound network, credential injection;
- PreToolUse hooks to block destructive commands (rm -rf, git push --force, deleting a production database, terraform destroy);
- "not 100% failsafe, defence in depth".

## Dinis's points

- This is the business case for ABPs as proper controls: each ABP rule should map to the control that enforces it (sandbox, hook, proxy, connector setting, platform rule such as GitHub refusing a force-push). Memo 04 already says real external controls make the licence smaller.
- The only way to scale these techniques is with LLM agents (JML and Licence to Operate) plus use-case-specific work (the AWS licence to execute, in progress, not live on real AWS).
- One sandbox per project: we must do more of it; ABP and Licences to Operate make it realistic.
- Visualise it: per agent, the ABP rows against the controls that enforce them; which rows are enforced outside the model, which are only hope (the prompt), and the gap (the implied mandate).

Related: the-implied-mandate, the-licence-agent, governing-autonomous-agents, memo 04, and SHarness.ai (secure-harness-for-agents).
