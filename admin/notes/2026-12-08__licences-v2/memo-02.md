# Memo 02, 8 December 2026: the implied mandate (when the reach is the mandate)

Dinis Cruz's voice memo to writer-15, 8 December 2026, summarised by the writer.

- **A debrief to the team and a follow-up**, part of what the licences to operate need; close to an end-to-end flow. He asked an agent (probably the ABP agent) to start on this; check how far it got.
- **Side effects are the signal.** How do you know agents behave? By their side effects. Everyday, non-security incidents are the best canaries; a security incident means ten or twenty other things already failed.
- **The live issue:** an agent does something that makes total sense but should not be done by that agent. Keeping agents inside the line is the point of RiskMandate.
- **The brief:** map the behaviour policy that exists in an environment today. Premise: when no mandate is defined, the reach is the mandate. Needs a name: implied mandate, environment mandate. The new licences already list what is explicitly denied.
- **Where users start.** Users already ask: what is my status, what can my agents do right now? Then: I do not want you to do all this. Then: limit it. That becomes the behaviour policy and the workflow.
- **Primitives, not prose.** Early policies were text ("you will not do this"). To scale, policies must be entities with an ID and parameters, so they can be mapped, controlled and enforced outside the LLM, by non-LLM code. The LLM should know the policy; the control sits outside it.
- **The deliverable:** a repository per environment that answers "what is my mandate, what is my licence, what is my reach right now, what works today", as JSON files and badges, with a maintained list of primitives.
