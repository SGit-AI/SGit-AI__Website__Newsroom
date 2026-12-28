# Memo 04, 8 December 2026: licence views, connectors, blast radius, and a cousin agent

Dinis Cruz's voice memo to writer-15, 8 December 2026, summarised by the writer.

## Guidance for the agents: connectors and blast radius

- The behaviour policy and the licence should also list **every connector available** in an environment, what each allows, and what agents are not supposed to do with it: that is the attack surface.
- Introduce **blast radius**, and **nested blast radius**: what happens next, one, two, three levels out.
- **Connector settings matter**: a connector out of the box, "always allow", "allow once", and not allowed are different reaches; map them (we have researched this before). Also compare environments (Claude, ChatGPT, Mistral) and their connectors, and a raw connector such as GCP OAuth used directly from the browser.
- **A central catalogue of what is possible**, out of the box and per connector, maintained by us and as a community resource, known by one entity: the one that issues the licences.
- **Controls enforced outside the agent should not be in the licence.** If GitHub refuses force pushes, the licence need not say so (the agent may need to be aware, but cannot do it). Each real control makes the licence smaller; the size of the licence matters.
- **Evidence and activity**: every action is mapped. Example: an agent created a private repository in a session; how was that possible? The dance between what connectors add, what is configured on the other side (a GitHub repository's many settings), and what agents can do.

## Article: designs for the licence to operate

- Work with a designer; set the code aside and think about capturing the data.
- **Three views to start** (maybe up to five): (1) a fully explicit view: every property, setting, mapping and action, for agents ("if I want to do this, what do I need to know?"), including who enforces each item and where; (2) an abstraction layer; (3) a user-friendly view, like the current badge, giving the user assurance.
- Colour by level: red, lighter, then green, blue or purple.
- Down to a **simple badge**: a pragmatic risk rating, also a graph, backed by evidence.
- Centre of gravity: (a) what is possible out of the box in an environment; (b) what each added connector makes possible (Gmail, Suno, ElevenLabs and others), with its settings.

## Article: a debrief for the maestros and conductors, and a cousin agent

- The hand-over between the newsroom and the cells and maestros is not fully working; many briefs written here have not propagated.
- The newsroom needs a peer on the other side: not a twin, a **cousin**, or an ambassador: an agent that reads everything written here, propagates it, and checks whether ideas are being used, whether the newsroom still describes practice correctly, and whether proposed MVPs and proofs of concept were built. It works with the conductors and maestros. (Dinis asked the librarian and the ontologist for something like this.)

## Next topic, later

- Extending the licence to operate to the browser (OAuth from the browser), a large topic.
