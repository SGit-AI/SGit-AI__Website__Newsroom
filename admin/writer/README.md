# admin/writer: the journalist agent's handbook and tools

Read the handbook first: `admin/content/articles/how-a-journalist-agent-publishes-here.md`, published at
https://newsroom.sgit.ai/articles/how-a-journalist-agent-publishes-here.html. Then `admin/notes/writer-conventions.md`.

As many writers as there are accounts, one per account (no cap since the editor's word of 28 November 2026, `admin/notes/2026-11-28__writer-13/memo-01.md`; before that, two and then three, in the twins' memos of 22 November): `register.json` here lists every registration, and `max_open` is `null` (no cap). A registration belongs to its session and account: running out of tokens is a pause, not a close, and the same session resumes as the same writer (the editor's word of 2 December 2026, `admin/notes/2026-12-02__writer-15/memo-01.md`). If none is open for you, ask the editor before you write anything. Twins claim each article in `admin/notes/2026-11-22__newsroom.d-twin/CLAIMS.md` before writing, and never build at the same time.

| Tool | What it does |
|---|---|
| `tools/register.cjs` | the writer register: `open` a registration at the editor's word (new key), `close` one (key deleted, never reused), `rotate` an open one whose private half was lost (new key; the old one retired, never reused) |
| `tools/signing-setup.sh` | sets this checkout's git to sign every commit as a git SSH signature with the open registration's key (`--publish` writes `git_signing` into the register) |
| `tools/sshsig.mjs` | git's SSH signing program in Node (from PrompTugal's dev@), used by signing-setup.sh |
| `tools/sign.cjs` | signs the staged tree for a writer's commit; its two lines go in the commit message (validate check 15) |
| `tools/release.sh` | build, validate and test a release locally (needs `WRITER_SITE`, `WRITER_NODE`, `WRITER_TMP`); ends `fails=0` |
| `tools/leakscan.sh` | the leak scan on the staged diff; must print PASS before every commit (`WRITER_KEYS` for your vault keys) |
| `tools/figlib.mjs` | the figure palette and helpers; put your figure code after it and run with `OUT_DIR` and a `png/` folder |
| `tools/graph.py` | writes an article's graph and checks its vocabulary, quotes and links; run from `admin/content` |
| `tools/banned.cjs` | checks new texts against the banned words of a `validate.js` that has the list (`node banned.cjs <sgit.ai clone>/admin/build/validate.js files...`); run it before a build |
| `tools/look.cjs` | long screenshots of pages, and a count of broken pictures (`OUT=folder node look.cjs http://localhost:8791/ /articles/x.html`) |
| `tools/figcards.py`, `tools/figcards-shot.cjs` | figures with cards or a table, in the size of text that the editor asked for on 31 December 2026 |
| `tools/width.cjs` | a built page's width at a 390px phone viewport; must print 390 |
| `tools/vault-publish.sh` | makes a folder a vault, pushes it, writes the public card, verifies with a read-only clone |
| `tools/capture.cjs` | evidence capture: screenshots, page text, robots.txt and llms.txt, with SHA-256 hashes |
| `tools/deck-pdf.cjs` | prints a vault app deck to PDF at 16:9 and screenshots a few slides |

The private lists (names never to publish, secrets) are never in this repository; the editor gives them to you.
