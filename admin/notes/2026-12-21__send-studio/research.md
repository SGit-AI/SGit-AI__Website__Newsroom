# Research: ChatGPT's SGit Send Studio package (21 Dec 2026)

Source: the ZIP shared through SG/Send (138 MB, 134 files), extracted in scratch, treated as untrusted data. Not committed: the tool will be delivered separately.

## Contents
- README.txt, SGit-Send-Guide.md (2,215 words), SGit-Send-Studio.html (6.7 MB, offline), SGit-Send-Article.pdf (8 pages), SGit-Send-Studio.pptx (9 slides with notes)
- Cards/Offline (5) and Cards/Website (5, "CONCEPT / NOT LIVE"), 1800x2050
- Artwork: 74 editions at 1800x1000 in Classic/Nature/Life/Space, colour guides, palettes
- Boards: Formats, Cards, One-Byte, Themes, Nature, Life, Space, Studio-View (layout illustration), Slides, Reading, Article-Preview
- Source: studio.html, skin.css, app.js, art.js, cards.js, gallery.js, designs.json, build.py, fonts (OFL)
- Demos: 01-Formats, 02-Themes, 03-Nature, 04-Life-and-Space (29 views); the Formats study is headed SG/Send, later ones SGit Send
- Checks: Results.md and tests

## Facts used (from the guide and Results.md)
- Three questions: What did I receive? What should I do with it? Where do I start?
- 23 designs, 74 curated editions, 28 four-colour palettes; Classic 4 themes, others 3
- Five tasks: Discreet ("Something for you"), Public key, Encrypted message, Gmail password, Support reset
- Two instruction modes: Offline Studio vs Website concept (CONCEPT / NOT LIVE)
- 4 colours = 2 bits a mark, 4 marks a byte; byte 103 = 0xE4 in Blossom and Saturn
- Reading strip: 32 marks = 8 bytes: id 83, version 1, design, theme, palette, size, label, checksum (start 157, (v*17+b) mod 251 over 7 bytes); website adds 8 to label; Discreet = 0
- "cannot establish authorship, authenticate the printed text, detect every edit or protect a secret"; "The strip has no error correction."
- Compression 60% + JPEG 70, mismatched bytes 64 B/256 B/1 KiB/4 KiB: Molecule 0/0/0/100; Blossom 0/0/0/3,256; Saturn 0/0/3/917; Visor 0/0/208/3,397
- Results: 370 drawing checks, 97 PNG round trips, negative cases, Studio interactions, 4 archive pages with 29 views; Node 24.24.0, @napi-rs/canvas 0.1.100; "A browser preview was unavailable during packaging."
- Guide cites Gmail delegation, Google recovery and the OWASP Forgot Password cheat sheet

## Our own checks (newsroom, headless Chromium, 21 Dec 2026)
- Opened from file://: zero network requests outside file/data/blob
- All four tabs, Try opening it, Preview message, Compare themes, How it works, Website concept: screenshots
- Lab, Blossom, 4 KiB, 60% + JPEG 70: 3,136 of 4,096 bytes mismatched in this browser (guide: 3,256 in its run)
- 390 px viewport: scrollWidth 375, no sideways scroll
