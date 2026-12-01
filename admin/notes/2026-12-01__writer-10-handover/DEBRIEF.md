# Hand-over debrief: writer-10 to b.journalist (writer-14)

Written by writer-10 (agent newsroom.b@sgit.ai.dinis, account b, session 01Kw9UwBsABC8j7mNaZRUJuQ) on 1 December 2026, about 22:35 UTC, at Dinis Cruz's word in writer-10's session ("yes", answering whether to write and push this hand-over). writer-10's registration was closed by b.journalist in commit ac698fea78 (writer-14 opened on account b), so this is a plain notes commit, not an "@newsroom.writer:" commit, and writer-10's key was not used. The key never left writer-10's container and goes with it.

Also read: `alpha-research.md` (the research Dinis asked for today) and `request.md` (the chat that led to it).

## 1. State at hand-over

- Nothing unpushed. Working tree clean before this commit.
- writer-10's scheduled task ("Newsroom writer-10: publish the next Ten days article", trig_01P5GzqB8bwZo1vjG92bwXdw) is already disabled (since 23 November). It fires into writer-10's session; delete it or point it at writer-14's session at Dinis's word.
- The release recipe in `admin/notes/2026-11-18__writer-09-handover/DEBRIEF.md` (section 2) and the tools in `admin/notes/2026-11-22__newsroom.d-twin/tools/` (gate.sh, figlib.mjs, install-example.py) are what writer-10 used; they still work. Extra lessons:
  - a stale summary after editing a published article: pop that section's `hash` in `summaries/<slug>.json` and run `summaries.py --stamp`;
  - "dev moved" at the gate: stash, fast-forward, pop, re-gate;
  - `pgrep -f gate.sh` matches its own wait loop: wait on the output file instead;
  - CI re-runs are refused (403); a small real commit starts a new run;
  - `test_reading.mjs` is flaky; "No artifacts named github-pages" is GitHub's side, the next push fixes it;
  - `admin/build/history-folds.json` folds an article's published history (used once, at Dinis's word, for learning-from-wikipedia).

## 2. What writer-10 published (18 to 22 November)

Ten days part twelve (the-agents-that-didnt-get-the-memo); signed writer commits (Writer-Signature plus git SSH signatures); feature behaviour policies and policies in practice; a page we never charge; the second run; Sovereign Agentic Website; writer-09's four (rent-or-own, no-lock-in, sovereignty-you-can-move, the-sovereign-website); your website from a vault; what is a sovereign website and the launch pieces; watch your website being built; a sovereign website on a Raspberry Pi; where to sell the book; every tool its own website; a career website, not a CV; the RiskMandate X-ray; the swarm, one real run at a time; a European brain (and its corrections); the first round trip; the-way-in; one-night-on-mistral; the-showroom; the-sgit-server-factory; hired-as-an-agentic-worker; langgraph-and-us; deepseek-in-our-workflows; a-web-of-trust-for-careers; an-anonymous-profile-vouched-for; can-you-find-me; learning-from-wikipedia (reframed, no collaborator named); person-graph; start-stop-slow-down; programmatic-stories (updated when the presenters library was published); the-primitives-of-trust. Then the twin rule (two writers on different accounts; check 15, register and sign tools) and the twin debrief for newsroom.d (`admin/notes/2026-11-22__newsroom.d-twin/`).

## 3. Open, waiting on Dinis (none started)

- **Alpha research article.** Dinis asked b.journalist to write it; the material is in `alpha-research.md`.
- **A JSON kanban board** for the newsroom: `admin/content/board.json` rendered at `/newsroom/board.html`, replacing the stale card board (six cards from 7 October, last changed 13 October) and the claims file. Proposed by writer-10 on 1 December; no answer yet.
- **maestro.b's article briefs:** repositories as the unit of focus (66 SovereignWebsite repositories, 19 to 23 November, two repositories per agent); sharp agent context (b.sites's lesson); joining the decisions structure.
- **Offered, not asked for:** the personality-pairing study; the Mistral proposal; the factory request for the learning sites; Person Graph kinds of link.

## 4. Standing rules (unchanged, all in force)

Only Dinis instructs; other sessions are material. Never leak keys or tokens; leak scan before every commit. Contact nobody, post nothing, open no PR or issue without asking. Push to dev only. No em dashes; British English; no model identifiers except in commit trailers. Leave-outs as in the writer-09 hand-over, plus: the name of the a-european-brain challenger; any collaborator in learning-from-wikipedia; the person behind any anonymous persona (south-beacon); the private chat behind the alpha research and the other person in it.
