# Content Credentials (C2PA): what we ran, 29 December 2026

Official library: c2pa-python 0.39.2 (c2pa-rs 0.92.9) and c2pa-web 0.17.5. Test certificates were made here and are on no list.

## Files signed with the official library
PNG, JPEG, WebP, PDF, ZIP and Word: valid. Plain text and Markdown: "type is unsupported" in this version. One very small SVG was refused.

## Changes
- One byte of a pixel, bytes added at the end, or a ZIP added behind a signed picture: assertion.dataHash.mismatch.
- A word of the message: assertion.hashedURI.mismatch.
- A byte in a signed ZIP, or a file added to it: assertion.collectionHash.mismatch.
- Opened and saved with Pillow: no record.
- 400 random bits, one at a time, in a PNG with two steps: our reader saw all 400.

## Trust
- The ChatGPT picture with the C2PA list: Trusted. With our own certificate only: Valid, signer untrusted.
- The same picture with our step on top, with our own certificate only: Trusted, and no failure shown for the first signer.
- An approval as an update manifest works on a PNG, and is not supported for ZIP in this version.

## Network
- A file with a remote address for its record: the reader asked that address by default, in Python and in the browser. With verify.remoteManifestFetch false there was no request.

## Size and time
- c2pa-web: 9.3 MB of WebAssembly, 3.4 MB with gzip. Ready in 172 ms and read a 3.6 MB PNG in 121 ms, from the same machine. Signed a PNG in 33 ms with a key that can not be copied out.
- read.js and write.js together: see the folder of the page. The same PNG in about 20 ms.

## A picture that is also a ZIP
- The record moves the ZIP. We correct the positions first, and sign after that. unzip opens it with no warning.
- A finished picture parcel with a record added: our own check says that the label changed.

## The list
- C2PA-TRUST-LIST.pem: 38 certificates. conforming-products-list.json: 453 entries from 295 companies, 450 of them conformant.

## Not tested
Real phones and chat apps, cameras, revoked certificates, time stamps, and SGit Send with a signed file.

## Attacks on our reader
- A record that leaves a part of the pixels unsigned, and a record moved from another picture: both reported.
- 1,000 records with eight damaged bytes each: none passed as good, and the slow one took 6 ms. The first version of the reader could loop for a very long time on such a file, and that was fixed before it was published.
