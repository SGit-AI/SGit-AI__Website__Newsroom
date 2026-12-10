# Memo 20: licence to code, and licences to X (10 December 2026, late afternoon)

Voice note from Dinis, summarised for the writer. (Dinis also said a note from the Semgrep agent is coming; not received in this session yet.)

- The licence idea generalises: licence to X. First one: **licence to code**. Only agents holding it may push code to a repository.
- A licence to code can only be issued to an agent that already has a licence to operate.
- It comes with requirements: the Semgrep requirements first; others to be added later (other checks).
- We already do some of this unofficially; the licence makes it official.
- Publish the agents that hold a licence to code (and the agents authorised to do something).
- Flow: the code is signed by the agent, and the signature is underpinned by the licence to code. Before code is submitted it must have a clean bill of health from the tools.
- An agent per tool: the Semgrep agent (or a tools agent). Propose a couple of other security tools we could run. Not a linter: Dinis wants to do linting in a particular way, so no lint.
- CI should check, as it already does for writer commits, that the change was signed by the right licensed agent. Dinis wants to work on the CI side later.
- Further: proper restrictions on who can change what, by requiring signatures for every code change and for the type of change.
- Other licences later, one at a time.
- Research: what else is out there, who is doing this, what can we learn, which patterns can we connect to, and how it all connects.
- Dinis will review the day's open questions later: keep a list (open-questions.md in this folder).
