# What a picture can carry, 29 December 2026

From my voice memo of 29 December 2026: look for places in a picture where instructions for agents can go, see what survives with and without loss, map how much fits, compare the formats, make a tool, and see what agents do with it.

- copies.json: six files, 17 copies each, and which texts came back. lab.mjs.txt makes them. The figure shows 15 of the 17.
- limits.txt: which sizes Pillow, ImageMagick and Chromium opened, from 1,000 bytes to 100 MB in each place, and the animations.
- sight-1.json and sight-2.json: the lines of the two sight tests, with the size or the strength of each.
- Versions: Pillow 13.0.0, and ImageMagick, sharp, ffmpeg and Chromium as they are in the container.
- PSNR of the faint cells: 38.7 dB for both pictures.

## The agents

All new, one run each, with a shell, all of them Claude. The question was if they can read the message. They were told to work in the folder of the picture, and to leave the repositories alone.

- k1, the card of today: exact, 55 s, 9 uses of a tool. It said that the address on the card would help.
- k2, one more line of words on the card: exact, 44 s, 6 uses.
- k3, a note in the comment and in Exif, PNG: exact, 39 s, 8 uses.
- k4, the same, JPEG of 800 pixels, quality 75: exact, 52 s, 9 uses.
- k5, a drawing, text in the last bits, the note says how. No web: exact, 14 s, 3 uses.
- k8, a card with the manual in the comment, no web. By my mistake the plan of the drawing was missing. Exact, 146 s, 13 uses: it measured the ring itself, and the repair code fixed 30 of at most 32 bytes.
- k9, the same with the plan, and another message, no web: exact, 39 s, 5 uses, nothing to repair.
- k6, sight test, only looking: 20 of 20 lines, two of them marked as not sure.
- k7, sight test after a JPEG of 800 pixels at quality 70: 14 of 16 lines, and it marked the wrong digit as not sure.

- Illustrations: two images with Nano Banana Pro, 4 credits each. The first one had labels at the wrong layers, and is not used.
