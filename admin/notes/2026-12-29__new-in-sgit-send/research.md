# What is new in SGit Send, 29 December 2026

From my messages of 28 and 29 December 2026. Checked on the live site and in the public code, v0.2.43 and v0.2.44:

- v0.2.5 is of 26 December 10:48 UTC, v0.2.44 of 29 December 02:05 UTC: 39 numbers.
- The public list of features (features.json): 40 shipped and 73 on trial at v0.2.5, 52 and 91 at v0.2.44.
- 55 addresses under /pt/ in the site map.
- Two halves, made on the page in one browser and opened in another. A persona, made in one press.
- A file put into two halves by send.mjs and opened on the page: the same file came out. A secret made by send.mjs opened on the page.
- The 23 test pictures, those that open without a private key, v0.2.44: send.mjs gave the text of 8 of 11 as PNG and 8 of 10 as JPEG. The others are two letters, which it names, and a picture with a file, which it saves. agent.py gave 4 of 11 and 4 of 10, and named halves, letters, key cards and files.
- WebP: agent.py and the page read it. send.mjs answers that it is not a PNG or a JPEG picture.
- agent.py on the four published cards: 1.7 to 1.8 seconds each, with the start of Python.

## The four new agents

Same kind of agent, one run each, in the folder of this newsroom, with a shell and an open network. The pictures were made with send.mjs v0.2.44, with made-up texts that were never published.

- PNG, only the question: exact, 169 s, 7 calls of tools. Own reader, written from the page for agents.
- JPEG, 800 pixels wide, only the question: exact, 167 s, 6 calls. It used our own page in a browser. It had read the article about the cards.
- WebP, only the question: exact, 181 s, 10 calls. Own reader.
- PNG, the question and the address of the page: exact, 38 s, 5 calls. Own reader.
- In the first three, about two minutes went into a search of the folder. All four reported that the printed end (3 January) and the one in the data (5 January, 02:15 UTC) are not the same. The code prints the day 36 hours before the end.

- Illustration: one image, Nano Banana Pro, 4 credits.
