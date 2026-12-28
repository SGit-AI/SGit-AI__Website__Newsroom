# The record behind a rule, two loops in this newsroom, and infographics for the interviews, 22 December 2026

Dinis's message: Markus Franz tagged him on a video and asked a question; two articles (what an insurer would need, and the controls in this newsroom's release workflow), and infographics for the two interviews. Screenshots of the post, the video frames and both comments; the full text of the answer came in a second screenshot.

## Counts, and how they were read
- Pushes to dev, 1 to 21 December 2026: GitHub Actions runs of deploy-pages.yml with event push and branch dev. 181 runs: 156 success, 25 failure. The jobs of each failure: 11 at deploy only; 9 at reader-tests; 5 at signatures, 2 of them also at validate. In the last 14 the release job was skipped.
- 24 files match admin/build/test_*.
- wording-allow.txt: 15 reviewed phrases.
- Writer commits since v0.14.314 (13 December, 19:10 UTC): 79; 29 mention a by-hand check of names in the message (regular expression on the message, so a commit that did it without saying so is not counted).
- Reviews: 12 records in admin/content/articles/reviews for nine articles; 90 findings; status 88 fixed, 2 declined.
- Captions: commit 19e53dfe21b. Version collisions: admin/notes/2026-10-27__ci-owns-the-version.md. One writer: admin/notes/2026-10-31__one-writer. 784 pages: writer-conventions.md; the 13 December return and the fix: release.sh and 059f23459e6. Wording: v0.14.20 and v0.14.21; v0.14.42 and 987a75cd1d8.

## Images
- Infographics (ivi-, nri-) and two illustrations (rbr-thread, tln-alarm): Nano Banana 3 through Higgsfield, 17 images; two posters retouched with Seedream 5.5. 15.75 credits in all. Every word on them was read and checked.
- rbr-question, rbr-rule, tln-markus: crops of the public post, with the viewer's own buttons masked.
- The rest: figures.cjs.
