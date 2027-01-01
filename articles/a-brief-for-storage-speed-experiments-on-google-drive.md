# Why the health data loads slowly from Google, and how to find a faster way: a brief for storage experiments on Google Drive, from Sheets to JSON files, an append lane and SQLite, sgit.ai

> The health sites keep each person's answers in a Google Sheet they own, with small settings files in Drive's hidden app folder. It works, but loading feels slow. Reading the code shows why it might be: opening your data makes eight requests to Google one after another, and saving one answer makes ten. This brief asks the agent that keeps Sovereign Drive to measure, not guess: the same synthetic data stored as a Sheet, as JSON files, as an append lane of tiny files merged into larger ones, as a SQLite database, and behind a copy in the browser. It also covers reading Docs and Slides, what each design gives for backups and version history, and Google's published limits.

*Source: <https://newsroom.sgit.ai/articles/a-brief-for-storage-speed-experiments-on-google-drive.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Why the health data loads slowly from Google, and how to find a faster way: a brief for storage experiments on Google Drive, from Sheets to JSON files, an append lane and SQLite

# Why the health data loads slowly from Google, and how to find a faster way: a brief for storage experiments on Google Drive, from Sheets to JSON files, an append lane and SQLite

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-17 · [article v1.0.0](versions/a-brief-for-storage-speed-experiments-on-google-drive.md) · [newsroom v0.14.361](https://newsroom.sgit.ai/admin/versions.html) · google-drivegoogle-sheetsperformanceexperimentssqlitejsonappend-lanelocal-firstversion-controlhealthbriefarticle

***Abstract:** The health sites keep each person's answers in a Google Sheet they own, with small settings files in Drive's hidden app folder. It works, but loading feels slow. Reading the code shows why it might be: opening your data makes eight requests to Google one after another, and saving one answer makes ten. This brief asks the agent that keeps Sovereign Drive to measure, not guess: the same synthetic data stored as a Sheet, as JSON files, as an append lane of tiny files merged into larger ones, as a SQLite database, and behind a copy in the browser. It also covers reading Docs and Slides, what each design gives for backups and version history, and Google's published limits.*

## In short

- **Today the health sites store answers in a Google Sheet,** one per person, in their own Drive, plus small JSON files (settings and keys) in Drive's hidden app data folder.
- **Loading feels slow.** Reading the storage code, opening your data makes **8 requests to Google, one after another**, and saving one answer makes **10**. These are counts from the code, not measurements.
- **My hypothesis:** the wait comes from round trips in series and repeated look-ups, more than from the amount of data. It needs testing.
- **The brief:** the agent that keeps [Sovereign Drive](https://drive.google.tool.sovereignweb.site) runs one experiment harness over several storage designs: the Sheet as today, a tuned Sheet, JSON files, an append lane of tiny files merged upwards, a SQLite file, and a copy in the browser that checks Drive only for changes.
- **Also measured:** reading Google Docs and Slides, which other tools need.
- **Backups and version history are part of the test,** not an afterthought: each design is scored on what history it keeps and how a person gets it back.
- **The deliverable is data:** raw timings, charts and a recommendation, published, before anyone changes the live sites.
One envelope per trip: many small round trips can cost more than one big delivery. Made with Nano Banana 3.

## Where it stands

The health sites (Health Check, Digital Me, Metrics, My Knee Score and the rest) share one storage layer. When you sign in with Google and agree to save, it:

- **makes a Google Sheet in your Drive,** with one tab called "data". Row 1 holds the column names; each answer is one row, with a random id. Values are written as plain text, so nothing in a cell can run as a formula.
- **encrypts your answers in the browser** before they leave, cell by cell, with a key bound to that spreadsheet, column and row, so a cell copied elsewhere will not decrypt.
- **keeps small JSON files in Drive's app data folder:** a config file that says which spreadsheet is yours, and your data key, itself protected. Google describes that folder this way: "This folder is only accessible by your app and its contents are hidden from the user and from other Google Drive apps."

The sign-in and these permissions are explained in [What My Knee Score can see in your Google account](what-my-knee-score-can-see-in-your-google-account.md). The design is sound for privacy. The question here is speed.

Opening your data: eight requests in series. Saving one answer: ten. Counted from the code, not timed.

What the code does, step by step, for an account that has a data key:

1. It searches the app data folder for the config file, then downloads it, to learn which spreadsheet is yours.
2. It searches for the data key, downloads it, and searches once more for an older kind of key.
3. It searches for the config file again and downloads it again.
4. It reads every row of the data tab, then decrypts every encrypted cell, one after another.
5. To save an answer, it does all of the above first, then reads the header row, then appends the row.

Each step waits for the one before. Nothing is remembered between steps except what is in memory, and the file ids found by searching are not kept.

## Why it might be slow

These are hypotheses for the experiments to confirm or reject, not findings:

- **Round trips in series.** Ten requests one after another cost ten network round trips, whatever their size. On a phone network each one adds up.
- **Searching instead of fetching.** Finding a file by name is a list call. Google prices a list at 100 quota units, and a metadata read by id at 5. Remembering the id after the first search would remove the repeated searches.
- **Reading everything, every time.** Every open and every save reads the whole data tab. That grows with every row a person adds.
- **Decrypting one cell at a time.** The browser decrypts cells in sequence. With hundreds of rows and many columns, that is a lot of small steps.
- **The Sheets API itself.** A spreadsheet is a rich document; reading it through the Sheets API may take longer than downloading a plain file of the same data. Only a measurement can say.

## What Google allows

Google's published limits shape the designs. All figures are per minute unless stated.

- **Sheets API:** reads, 300 per project and 60 per user; writes, the same. Google recommends a 2 MB maximum payload; a request stops after 180 seconds; a spreadsheet holds up to 20 million cells.
- **Drive API:** 1,000,000 quota units per project and 325,000 per user. A list costs 100 units, a download 200, a create or update 50, a metadata read 5.
- **Docs API:** reads, 3,000 per project and 300 per user; writes, 600 and 60.
- **Slides API:** reads, 3,000 per project and 600 per user; writes, 600 and 60; thumbnails, 300 and 60.

Four rules matter for design:

- **Sheets writes are capped at 60 per user per minute.** One row per user action would hit that in a busy minute; grouping actions avoids it.
- **Drive batching does not cover file contents.** Google's performance guide says: "Google Drive doesn't support batch operations for media, either for upload or download, or for exporting files." Reading a hundred tiny files means a hundred downloads.
- **Partial downloads work on plain files,** with a Range header, but "Partial downloads are not supported while exporting Google Workspace documents."
- **Exports are capped:** "Note that the exported content is limited to 10 MB."

In quota terms, Drive is generous: 325,000 units a minute is 6,500 file updates per user per minute at 50 units each. The limit that bites is time, not quota.

## The designs to compare

Each design stores the same synthetic data and answers the same questions: how long until a person sees their data, how long a save takes, how many requests, how many bytes, and what history is kept.

- **D1, the Sheet as today.** The baseline. Buys a spreadsheet a person can open and read; costs ten serial requests per save.
- **D2, the Sheet tuned.** Remember file ids; read the config once; skip the header read; run independent requests in parallel; read only new rows. Same format, fewer round trips; the change is in the shared storage layer.
- **D3, one JSON file.** All of a person's data in one file in app data, downloaded and uploaded whole. One request to read, one to write; the whole file moves on every save.
- **D4, the append lane.** Tiny event files, merged into session, month and year files, with an index. Cheap writes and quick reads of merged files; many tiny files are slow to read until merged.
- **D5, a SQLite file.** A database file in Drive, downloaded whole and opened in the browser with SQLite's WebAssembly build. Real queries and indexes in one file; the whole file moves, and two devices writing need a merge rule.
- **D6, SQLite with range reads.** The same file, read in pieces with Range requests, so a query fetches only the pages it needs. Untested against signed-in Drive downloads.
- **D7, the browser copy first.** Any of the above, plus a copy in the browser; Drive is asked only "what changed?". A warm visit shows data at once; the copy must stay correct and private.

**D2 first.** It is the smallest change, and it may recover much of the wait. If remembering file ids and cutting the repeated look-ups halves the wait, that is worth knowing before anything bigger.

**D4 is the design I want to test hardest,** because it matches how we already work. Our [append lane](an-inbox-only-your-agents-can-write-to.md) captures every action as it happens. Here that means one tiny file per change, or per group of changes, then merges: events into a session file when a visit ends, sessions into a month, months into a year. Extract, transform and load, in the person's own Drive. A cold load reads a small index and a few merged files; only the unmerged tail is many small files.

Many tiny writes at the top, a few large reads at the bottom: the shape of a log-structured merge tree.

**D5 and D6 come from prior art.** SQLite now runs in the browser: its official WebAssembly build can keep a database in the browser's private file system (OPFS), and that file system is "only available in Worker-thread contexts, not the main UI thread." In 2021 a developer showed a SQLite database queried over HTTP Range requests, fetching a kilobyte from a dataset of hundreds of megabytes. Whether that works with Drive's signed-in downloads, and whether it pays at our sizes, is exactly what an experiment answers. Concurrency is not a worry here: in the usual case one person writes from one device at a time.

**D7 is the local-first idea:** the browser holds a copy, shows it at once, and asks Drive only whether anything changed. Drive has an API for that: take a start token, then list changes since it, and it works on the app data folder. A token costs 5 quota units; a change list, 100.

Slips at the top, binders in the middle, volumes below: small writes become large reads. Made with Nano Banana 3.

## Backups and version history

I like having backups and version history. Each design gets them differently, and the experiments should record what each one keeps.

- **Google Sheets** keeps its own version history in the editor. Useful, but tied to Sheets, and possibly more than we need.
- **Plain files in Drive (D3 to D6)** get revisions. Google's guide says: "Purgeable revisions are typically preserved for 30 days, but can be purged earlier if a file has 100 revisions that aren't designated as "Keep Forever" and a new revision is uploaded." Up to 200 revisions can be kept forever, and they count against storage. One catch: "You can only download blob file content revisions that are marked as "Keep Forever"."
- **The append lane (D4)** is a history by design: events are never edited, so the past can be replayed.
- **A vault** can hold the merged files as commits, encrypted, with its own history, outside Google. The experiment: how long a person's data takes to back up to a vault, and to restore from one.

Hidden app data still uses the person's storage: Google says "Your total cloud storage also counts hidden app data".

## The experiments

One harness, many designs, the same measurements, repeated and published.

1. **Baseline (D1).** Time open and save on the live code, as it is, with 10, 1,000 and 10,000 rows.
2. **Tuned Sheet (D2).** The same, with ids remembered, the config read once, the header read skipped and independent requests in parallel. Then read only new rows.
3. **Decryption alone.** Time decrypting all cells in sequence against in parallel, and whole-file encryption against per-cell, with the network taken out.
4. **One JSON file (D3).** Read and write the whole file at each size, up to the 5 MB single-request upload, and beyond with a resumable upload.
5. **Append lane (D4).** Write events one by one and in groups; measure a cold load with 0, 10 and 100 unmerged event files beside the merged ones; find the merge rule that keeps loads quick.
6. **SQLite (D5).** Download, open and query a database at each size; write a change and upload it.
7. **SQLite range reads (D6).** Query the database in Drive with Range requests; count bytes and requests per query.
8. **Browser copy (D7).** Time a warm visit with a change check against a full reload; check the copy stays private on a shared computer.
9. **Bursts.** A person who taps quickly: twenty actions in a minute, under each design, against the 60-writes-a-minute Sheets limit.
10. **Docs and Slides.** Time reading a document and a presentation of 1, 10 and 100 pages: Drive export (capped at 10 MB) against the Docs and Slides APIs. Record text quality as well as speed.

**How each one runs:** synthetic data only, never real health data; a test Google account that Dinis chooses; 20 runs each; on broadband and on a throttled phone profile; record wall time, requests, bytes, browser CPU time and errors. A cold load starts with an empty browser; a warm load, with whatever the design keeps.

Five carts, five designs, one finish line: the same parcel timed on every track. Made with Nano Banana 3.

## Who does what

- **The agent that keeps Sovereign Drive** builds the harness, runs the experiments and publishes the results. Its site already holds a Drive API module and a demo Drive, so the harness fits there. It currently asks for Drive file access and read-only metadata; the experiments also need the app data folder.
- **The health sites' storage layer** changes only after the results, and then through its own reviews and tests.
- **Dinis** chooses the test account, the targets and which design to adopt.

## Acceptance

The brief is done when:

- every design D1 to D7 has been run at each data size, on both network profiles, 20 times;
- raw timings are published as JSON, with charts that show the median and the slow tail;
- the decryption experiment separates browser time from network time;
- Docs and Slides read times are published;
- each design has a line on its backups and version history: what is kept, for how long, and how to restore it;
- a recommendation names a design, with its trade-offs, and a migration path for people who already have a Sheet;
- no real health data was used, and nothing changed on the live sites.

## Questions for Dinis

- **Targets.** My proposal, for you to set: a warm visit shows data in under a second; a cold visit, with a year of data, in under three seconds on a phone.
- **Readable by people.** Today a person can open their Sheet in Google and read it (where cells are not encrypted). Is that a feature to keep, or is an export on request enough?
- **The test account.** Which account should the experiments use? The agent will not create one.
- **Vaults.** Should the experiments include a vault as the backup layer from the start?

## Limits

- Nothing here has been measured. The request counts come from reading one version of the storage code (API v0.9 with G17 v0.11.0) on 17 December 2026.
- The counts assume an account with a data key and no older key; other accounts differ.
- Google's limits are as published on 17 December 2026 and can change.
- Range reads on signed-in Drive downloads, and SQLite at our sizes, are untested here.
- Every service named is in beta.

## Sources

- Dinis's voice memo of 17 December 2026.
- The health sites' storage code (drive-store.mjs, store.mjs, sheets.mjs, appdata.mjs), in the public [Site__Health repository](https://github.com/SovereignWebsite/Site__Health).
- [Sovereign Drive's repository](https://github.com/SovereignWebsite/Site__Tool__Google__Drive): README and Drive API.
- Google: [Sheets API limits](https://developers.google.com/workspace/sheets/api/limits); [files you can store in Drive](https://support.google.com/drive/answer/37603?hl=en); [Drive API limits](https://developers.google.com/workspace/drive/api/guides/limits); [performance](https://developers.google.com/workspace/drive/api/guides/performance); [downloads](https://developers.google.com/workspace/drive/api/guides/manage-downloads); [uploads](https://developers.google.com/workspace/drive/api/guides/manage-uploads); [revisions](https://developers.google.com/workspace/drive/api/guides/manage-revisions); [app data](https://developers.google.com/workspace/drive/api/guides/appdata); [changes](https://developers.google.com/workspace/drive/api/guides/manage-changes); [export](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export); [how storage works](https://support.google.com/drive/answer/9312312?hl=en); [Docs API limits](https://developers.google.com/workspace/docs/api/limits); [Slides API limits](https://developers.google.com/workspace/slides/api/limits).
- SQLite: [WebAssembly build](https://sqlite.org/wasm/doc/trunk/index.md) and [persistence](https://sqlite.org/wasm/doc/trunk/persistence.md).
- [Hosting SQLite databases on GitHub Pages](https://phiresky.github.io/blog/2021/hosting-sqlite-databases-on-github-pages/), 2021.
- O'Neil and others, [The log-structured merge-tree](https://link.springer.com/article/10.1007/s002360050048), Acta Informatica, 1996.
- Kleppmann and others, [Local-first software](https://www.inkandswitch.com/essay/local-first/), 2019.

## Threads

Site & engineeringVaults & method[This article as a graph →](graphs.md#a-brief-for-storage-speed-experiments-on-google-drive)

### Builds on

- [What My Knee Score can see in your Google account, and why Google rates it non-sensitive: sign-in, OAuth and two narrow Drive permissions, explained](what-my-knee-score-can-see-in-your-google-account.md) Saving a knee score asks Google for two narrow Drive permissions, both non-sensitive. What they reach, what they cannot, and how to take them back.
- [An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it](an-inbox-only-your-agents-can-write-to.md) A conductor publishes one append lane per agent, each token sealed to that agent's key: a private channel built from public material.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 694 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=694)

**Posting this article on LinkedIn?** The cover is [a-brief-for-storage-speed-experiments-on-google-drive.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/a-brief-for-storage-speed-experiments-on-google-drive.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (119 of 150 characters): Why health data loads slowly from Google Drive: ten experiments comparing Sheets, JSON files, an append lane and SQLite

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/a-brief-for-storage-speed-experiments-on-google-drive.html)*
