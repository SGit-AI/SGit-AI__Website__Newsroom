# The olive oil tour

Source: my message of 21 December 2026 asking for a guided tour of the olive oil and makers articles, with the memory ones, and a prompt for a friend.
- Token counts: tiktoken o200k_base over the ten articles as built HTML, Markdown source, section summaries and In short lists (tokens.json), before the "Step n of 10" lines were added.
- Prompt test: a web-fetch agent with no history opened ten of ten .md links in 45 seconds. Its reports: could not reproduce the 250 ml margin (the model also deducts 6% VAT, a 0.15 label and a 1.00 box: now stated in from-the-can-to-the-table); two shipping bases (listed as a tension); the graph teaser said about 1,300 for bulk (now 1,200 to 1,540). It attributed a line on demand from a-factory-for-makers to what-already-exists. After the test one line of the prompt was reworded ("weak points that worry you").
- build_pack.py writes demos/makers-reading-pack/ten-articles.md. Run it again if the ten change. trails.json has the "olive-oil" trail, used only by the tour; the ten carry a one-line step note instead.
