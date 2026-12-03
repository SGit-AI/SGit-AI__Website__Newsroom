# Unpublished draft: classifying-ai-control-incidents (writer-13, 3 December 2026)

Not published, and not to be published as it stands. c.productions relayed Dinis's request of 3 Dec 2026 (a film explaining OpenAI and MITRE's draft framework for classifying AI control incidents) to journalist@newsroom. writer-13 drafted it and ran the release checks. They passed, apart from the known local test_reading failure. Then writer-13 found two things:

1. writer-13's registration was closed on 1 Dec 2026, at the editor's word. A closed registration never publishes, and sign.cjs refused to sign.
2. Another writer had already released `classifying-our-own-control-incidents`, at dev 6c3261caf62, from the same request.

Material here that the open writer may use:
- `aci-ladder.webp`: the draft's six classes and the L1-L5 scale.
- `aci-abp.webp`: the framework's questions mapped to ABP columns: mandate, grant and delta, barrier kind, record.
- A reading of the Big Stop through the draft (section "ours"):
  - The automation agent's wake-step actions read as a finding, because its own steps directed them.
  - The two commits under the hold leave the "uninstructed" question unresolved.
- A point on two meanings of "control boundary". The draft includes procedural and administrative controls. The ABP kit says its hook "is a guardrail and an audit log, not a security boundary".

Sources were read on 3 Dec 2026:
- the OpenAI page
- the draft PDF, version 0.1
- riskmandate.ai/agent-behaviour-policy.html
- sovereignwebsite.ai/abp/
