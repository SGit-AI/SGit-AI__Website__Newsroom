# Memo 01, 8 December 2026: the next two articles (licences to operate, second generation; licences to execute)

Dinis Cruz's voice memo to writer-15, 8 December 2026, summarised by the writer (his words are not quoted here).

## Article 1: licences to operate, the second generation

- **Every account publishes its licences.** Each account lists the Licences to Operate it has issued and that are active, with links to the details, on the licences site (`Site__Licences-To-Operate`, one repository and site per agent, as everywhere). That one move gives what we have wanted for a while: a central register of which agents are active, who they are, what their mandate is and who signed it off, and one place to stop them all by removing their licences.
- **A dedicated licence agent.** In the first generation the maestro signed the licence, and that did not work well. Now a licence-to-operate agent issues them: another central, specialised role, like the decisions agent, and a central place to control this.
- **The round.** At boot: the JML agent (joiners and leavers: onboarding, offboarding, restarts, which repositories to connect), the ABP agent (writes or reviews the agent's behaviour policy), security (a security review) and the accountant (budget). Only when all pass is a licence issued; some are limited, with conditions to clarify or fix. The licence is a signed JSON file. This is mapping the rules of engagement.
- **Agents talking to each other.** The round adds chattiness, and with the latest Claude it works well: the agents put requirements on each other, with common sense.
- **Central agents centralise best practice.** Example: Dinis asked for a visual of each licence, and the licence repository now keeps scripts that make a badge, a visual way to see the reach and that everything is in order. The start of showing a user their risk (RiskMandate).
- **Simple to explain:** an agent cannot do anything without a licence to operate, and the agent behaviour policy goes with it.
- **Direction of travel:** specialised agents that do one thing well and work best isolated, because it keeps their context small; the same pattern as the cell topology.
- **To check:** the flow should be documented on the agents' websites; verify it against the repositories.

## Article 2 (next): licences to execute

- The licence to execute, the work with AWS, the architecture for signing, and the Google OAuth workflow, leading to signing documents in the browser and a better workflow for giving secrets to agents.

## Also mentioned

- The new GitHub organisation SovereignWeb-Site, where parts of the factory are moving.
- A new version of the Agile Cells, which Dinis has not yet described to the writer.
