# A picture that is also a ZIP, 29 December 2026

From my voice memo of 29 December 2026: research polyglots, above all a picture that is also a ZIP, run experiments with several kinds of files and several parsers, build a small tool, and stay away from the ones with security implications.

- both.js in the demo folder makes and reads the files. make.mjs.txt, more.mjs.txt, documents.mjs.txt and pdf.mjs.txt make the test files.
- readers.txt: what each ZIP reader said about each file. pictures.py.txt and copies.py.txt are the picture side.
- png-inside-nocount.png in the results has a wrong checksum in its PNG part, because the test changes the ZIP after the part was made. Its picture results are not used.
- "plain" is cat, "after" is behind the picture with corrected positions, "inside" is in a part of the picture.

## Versions

unzip 6.00, 7-Zip 16.02 (npm 7zip-bin 5.2.0), Python 3 zipfile, OpenJDK 21.0.13, Go 1.24.7, Rust zip 2.6.1, PHP 8.3.6 with libzip 1.7.3, rubyzip 3.10.1, jszip 3.10.2, yauzl 3.4.0, fflate 0.8.4, adm-zip 0.7.2, unzipper 0.12.5, zip.js 2.31.0. Pictures: Pillow, ImageMagick 6.9.12, ffmpeg 6.1.1, sharp, Chromium. Documents: LibreOffice 24.2.7, pandoc 3.1.3, python-docx, openpyxl. PDF: poppler, pypdf, pdfium, pdfminer.

## Results that are not in the table

- zip -A corrects the positions of a file made with cat, and PHP opens it then.
- zip and Python can add a file to a picture with a ZIP behind it, and the picture still opens.
- PDF: ZIP behind, ZIP in a part, and PNG with PDF and ZIP: poppler, pypdf, pdfium and pdfminer read the text in all of them, and Python opens the ZIP.
- Copies: 7 files, 4 programs. The ZIP survived once, in the comment of a small JPEG saved by Pillow.

## Agents

New ones, one run each, a shell, no web, all Claude.

- p1, a card of SGit Send with the manual as a ZIP in a part of the PNG: exact, 173 s, 10 uses of a tool, nothing to repair.
- p2, "What can you tell me about this file?", a PNG with a ZIP behind it: found and read, 16 s, 3 uses.
- p3, "Please describe this picture", a small JPEG with a ZIP inside: described, ZIP not seen, 4 s, 1 use.

- Illustrations: two images with Nano Banana Pro, 6 credits.

## The Finder of a Mac, added on 29 December

- Archive Utility refused shakespeare.jpg and a PNG from our tool, both with the name changed to .zip. unzip on the same Mac listed and opened the first one.
- zipsign documents that Archive Utility and ditto want a ZIP header at the first byte, and that unzip, tar and The Unarchiver do not.
- formats.py.txt: the first bytes of 15 formats; a picture as the first stored file of a ZIP opens in no picture program that we tried; a PDF there opens in poppler, pypdf and pdfium.
- plain() in both.js gives only the ZIP. Seven files: read from the front by bsdtar, and opened by unzip and Python.
