# writer-15: now (10 December 2026)

RULE (memo 18): this session is never recycled; automatic compaction is fine here.

Queue: (1) publish LtO article ($S/lz, starter repo = proposed brief), (2) technical-engine article (partners unnamed), (3) cracks-in-the-wall (memo 17).

Live today: the-identity-lost-at-the-gate (v0.14.276), a-container-per-user (277), generation-zx + where-are-the-gen-zx-journalists + the-economics-of-a-zero-day (278), glucose-in-the-air (279), markdown-is-compression-you-control (280).

Next: write the Black Hat wrap-up article from memo-17 (admin/notes/2026-12-08__licences-v2/memo-17.md). Proposed slug: cracks-in-the-wall. Link: the-economics-of-a-zero-day, glucose-in-the-air, the-identity-lost-at-the-gate, accountable-all-the-way-up, every-rule-needs-a-control. Research to check: AI incident definitions (OECD AI incidents definition 2024; EU AI Act Art. 3(49) "serious incident" and Art. 73 reporting), any Black Hat Europe 2026 agent talks (schedule mirror: raw.githubusercontent.com/thomasleplus/blackhat-eu-2026/main/data/sessions.json).

Open questions for Dinis: LtO article (publish as is? starter repo in article or brief?); technical-engine article (name anyone or "no partners yet"? before/after LtO?).

Release recipe lessons today: articles that link each other must be installed in one batch (graph.write asserts links exist); new articles need a row in admin/content/front/sections.json (installer adds it); LinkedIn title <=150 (count it); after a failed build: git checkout -- . and remove untracked build outputs (og/, engineering/releases/v999*, articles/*) before rerunning; Pages "Fetching artifact metadata failed" = delete the github-pages artifact and rerun only the deploy job.
