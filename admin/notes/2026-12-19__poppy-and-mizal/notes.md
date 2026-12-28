# poppy-and-mizal

Source: Dinis shared screenshots of a public LinkedIn post by Florent Daudens (Mizal) on Poppy and asked for a debrief of Poppy and Mizal and how we can work together. No contact made. Research saved in scratch pages13. Proposals only; publishing a poppy.json on the newsroom awaits Dinis's approval.

Update, 19 Dec 2026: Dinis approved publishing a poppy.json ("Yes, let's add a poppy JSON to our website... can we maintain it?"). admin/build/gen_poppy.py writes .well-known/poppy.json (protocol_version 1.0, organization, web {}; no auth, no apis: Poppy 1.0 knows only openapi and mcp API types); release_stamp.py runs it after every stamp; admin/build/test_poppy.mjs checks it. The article's "What we did first" section records it and corrects the earlier plan to list llms-full, the search index and the graph.
