# The label and the parcel, 29 December 2026

From my voice memo of 29 December 2026: a picture can hold a lot of work and files, and say what it is and what has been approved. With signatures, the picture is a stamp, for example in a supply chain. A tool should pack the files, take a message, and also take the files out.

## The format, trial 1

- A PNG with a ZIP behind it. README.txt, parcel/1.json and later, parcel/1.sig and later, files/, and parcel/cover.jpg if there is one.
- Step 1 has the title, the message, the name, the time, each file with its size and SHA-256, and the SHA-256 of the cover. Each step has its kind, its words, the SHA-256 of the step before, the SHA-256 of the label, and the public key.
- Signature: ECDSA P-256 with SHA-256, over the bytes of the step. Fingerprint: the first 20 hexadecimal digits of SHA-256 over the two numbers of the key.
- The key is made in the browser and can not be exported.

## Tests

- tests.mjs.txt: 18 checks. Ten kinds of change were found: a file, a missing file, an extra file, the label, the words, a dropped step, a swapped signature, the README, a changed first step, a duplicate. One changed bit in each of 300 places: none passed.
- page.cjs.txt: the page in Chromium, 1280 and 390 wide: pack, sign, open, know a key, approve, open again, a changed parcel, a normal picture, a reload. No request to another server.
- check.py in the demo folder was written apart from parcel.js, and agrees with it on three parcels.

## Agents

Two new ones, all Claude, one run each, a shell, no web.

- The good parcel: found the files, 18 of 20 by the river, both signatures checked with its own program, and warned that names are typed text. 33 s, 6 uses of a tool.
- The changed parcel (Hill 19 changed to 20): found that trees.csv does not fit, tried other numbers, and found 19. Noticed that the approval speaks of the river and not of the hill. 33 s, 6 uses.

## Pictures

The first illustration and the drawing on the label: Nano Banana Pro, 6 credits.
