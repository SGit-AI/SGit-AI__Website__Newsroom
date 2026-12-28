# Research: prior art for a horizontal, brandable, high-capacity "secret code" image

Date: 20 December 2026. Public web sources only. Every claim carries a URL. Items marked **[unverified]** could not be confirmed on a primary source (the standard, the vendor, the original paper or the source code). Items marked **[measured]** were produced locally in this research session with GnuPG 2.4.4 and age 1.1.1. Items marked **[derived]** are my own arithmetic from cited figures.

---

## 0. Headline findings

- QR tops out at **2,953 bytes** (version 40, level L, 177x177 modules). Every common 2D code is in the same 1 to 3 KB range. ([Wikipedia QR](https://en.wikipedia.org/wiki/QR_code))
- The densest open "screen to camera" design is **cimbar**: 1024x1024 px, 8x8 px tiles, 6 bits per tile, **7,500 bytes per frame** after Reed-Solomon, MPL-2.0. ([libcimbar PERFORMANCE.md](https://github.com/sz3/libcimbar/blob/master/PERFORMANCE.md))
- **JAB Code** (ISO/IEC 23634:2022) is the only standardised colour code: up to 256 colours in the spec, 8 by default, up to 61 docked symbols, LDPC error correction, now MIT licensed. ([jabcode.h](https://raw.githubusercontent.com/jabcode/jabcode/master/src/jabcode/include/jabcode.h), [LICENSE](https://raw.githubusercontent.com/jabcode/jabcode/master/LICENSE))
- Because our image is copy-pasted, not photographed, the channel is far cleaner than a camera, **provided** the chat app does not recompress or resize. Several do (WhatsApp standard, Signal standard, Telegram "photo", Teams thumbnails). Sending as a file or document usually preserves bytes.
- Metadata (PNG text chunks, EXIF) is **not** a safe carrier: Slack, Discord and Signal strip or re-render it, and Chrome used to strip PNG metadata from the clipboard on read until M94. The payload must live in the pixels.
- A lossless 1200x400 PNG has a theoretical ceiling of **1.44 MB** of raw bits. A robust, paste-safe design with 8 colours on 8x8 px cells carries about **2.8 KB raw** (roughly 2 KB after error correction and finders). 4x4 px cells give about **11 KB raw**. [derived]
- A post-quantum public key is the big item to size for: an age ML-KEM-768 plus X25519 recipient is about **1,959 characters**, versus **62** for classic X25519. ([age README](https://raw.githubusercontent.com/FiloSottile/age/main/README.md))

---

## 1. Existing 2D codes and their capacity

### 1.1 QR Code
- Invented 1994 by Masahiro Hara at Denso Wave; standard ISO/IEC 18004:2024. ([Wikipedia](https://en.wikipedia.org/wiki/QR_code))
- Side = 4 x version + 17 modules; version 40 = **177x177**. ([Wikipedia](https://en.wikipedia.org/wiki/QR_code))
- Version 40, level L: **7,089 numeric, 4,296 alphanumeric, 2,953 bytes, 1,817 kanji**. Level M: 2,331 bytes. ([Wikipedia](https://en.wikipedia.org/wiki/QR_code), [Keyence](https://www.keyence.com/ss/products/auto_id/codereader/basic_2d/qr.jsp))
- Version 40 holds 3,706 codewords. Level L: 2,956 data codewords plus 25 blocks x 30 EC codewords; level H: 1,276 data plus 81 x 30. ([Thonky table](https://www.thonky.com/qr-code-tutorial/error-correction-table))
- Error correction levels restore about L 7%, M 15%, Q 25%, H 30%, using Reed-Solomon over GF(2^8). ([Wikipedia](https://en.wikipedia.org/wiki/QR_code))
- Licence: no application or fee needed if you follow JIS or ISO standards; "QR Code" word is a Denso Wave trademark, the pattern is not. ([Denso Wave FAQ](https://www.qrcode.com/en/faq.html)) Key US patent expired 14 March 2015. ([Wikipedia](https://en.wikipedia.org/wiki/QR_code))
- Example image: lead image on [Wikipedia QR code](https://en.wikipedia.org/wiki/QR_code).

### 1.2 Data Matrix (ECC 200)
- Square symbols 10x10 to 144x144; rectangular 8x18 to 16x48. ([Wikipedia](https://en.wikipedia.org/wiki/Data_Matrix))
- Capacity: up to **2,335 alphanumeric**, commonly quoted **1,556 bytes**, Wikipedia also quotes "up to 3,116" (the numeric figure). ([Wikipedia](https://en.wikipedia.org/wiki/Data_Matrix))
- Reed-Solomon over GF(2^8); survives about 30% damage. ISO/IEC 16022:2024. ([Wikipedia](https://en.wikipedia.org/wiki/Data_Matrix))
- Licence: "in the public domain for many applications"; Acacia patent US 5,612,524 expired 2007 and was ruled unenforceable in 2008. ([Wikipedia](https://en.wikipedia.org/wiki/Data_Matrix))
- Example image: [Wikipedia Data Matrix](https://en.wikipedia.org/wiki/Data_Matrix).

### 1.3 Aztec Code
- Up to 32 layers, 151x151 modules: about **3,832 digits, 3,067 letters, 1,914 bytes**. ([Wikipedia](https://en.wikipedia.org/wiki/Aztec_Code))
- Reed-Solomon; recommended 23% of capacity plus 3 codewords for check words. No quiet zone needed (central bullseye). ISO/IEC 24778:2024. ([Wikipedia](https://en.wikipedia.org/wiki/Aztec_Code))
- Licence: patent dedicated to the public domain by the inventors (Longacre and Hussey, 1995). ([Wikipedia](https://en.wikipedia.org/wiki/Aztec_Code))
- Example image: [Wikipedia Aztec Code](https://en.wikipedia.org/wiki/Aztec_Code).

### 1.4 PDF417 (horizontal, stacked)
- Stacked linear code: 3 to 90 rows, 1 to 30 data codewords per row; base-929 codewords. ([Wikipedia](https://en.wikipedia.org/wiki/PDF417))
- Reed-Solomon with 2 to 512 check codewords. ISO/IEC 15438. Invented 1991 by Ynjiun P. Wang (Symbol Technologies). ([Wikipedia](https://en.wikipedia.org/wiki/PDF417))
- Maximum commonly quoted as about 1,850 text characters, 2,710 digits or 1,108 bytes. **[unverified]** (not stated on the page fetched)
- Licence: openly available, no fees. Used on boarding passes and US driving licences. ([Wikipedia](https://en.wikipedia.org/wiki/PDF417))
- Relevance: it is the only mainstream **wide, horizontal** 2D code, and it is what Ticketmaster SafeTix uses (see 1.13).
- Example image: [Wikipedia PDF417](https://en.wikipedia.org/wiki/PDF417).

### 1.5 DotCode
- No maximum size; recommended practical limit 100x99 dots: about **730 digits, 366 alphanumeric, 304 bytes**. ([Wikipedia](https://en.wikipedia.org/wiki/DotCode))
- Reed-Solomon over GF(113). AIM "ISS DotCode Symbology Specification 4.0". Designed for high-speed inkjet; used for EU tobacco traceability. ([Wikipedia](https://en.wikipedia.org/wiki/DotCode))
- Licence: not stated; related patents by Hand Held Products and others listed. **[unverified]**
- Example image: [Wikipedia DotCode](https://en.wikipedia.org/wiki/DotCode).

### 1.6 MaxiCode
- About **93 characters** per symbol, up to 8 linked symbols; hexagonal dot grid with central bullseye; 1 inch square; built for UPS in 1987; ISO/IEC 16023; Reed-Solomon; described as public domain. ([Wikipedia](https://en.wikipedia.org/wiki/MaxiCode))
- Example image: [Wikipedia MaxiCode](https://en.wikipedia.org/wiki/MaxiCode).

### 1.7 Han Xin Code
- Version 84 = 189x189 modules: **7,827 digits, 3,261 bytes, 4,350 text** at L1 (8%); 1,551 bytes at L4 (30%). ([Wikipedia](https://en.wikipedia.org/wiki/Han_Xin_code))
- ISO/IEC 20830:2021; patents EP3330887B1, US10095903B2, US10528781B2 listed; licensing terms not stated. ([Wikipedia](https://en.wikipedia.org/wiki/Han_Xin_code))
- Example image: [Wikipedia Han Xin](https://en.wikipedia.org/wiki/Han_Xin_code).

### 1.8 JAB Code (Just Another Barcode), ISO/IEC 23634:2022
- Colour matrix code by Fraunhofer SIT for Germany's BSI. ([Fraunhofer SIT](https://sit.fraunhofer.de/en/news/latest/press-releases/details/news-article/show/bunter-barcode-wird-iso-standard))
- Colours: 4 or 8 used in practice (CMYK primaries plus blue, red, green, white); spec allows up to 256. ([Wikipedia](https://en.wikipedia.org/wiki/JAB_Code)) Library constants: `MAX_COLOR_NUMBER 256`, `DEFAULT_COLOR_NUMBER 8`, `MAX_SYMBOL_NUMBER 61`, `DEFAULT_MODULE_SIZE 12` px, side = version x 4 + 17. ([jabcode.h](https://raw.githubusercontent.com/jabcode/jabcode/master/src/jabcode/include/jabcode.h))
- Structure: one primary symbol with four finder patterns plus secondary symbols **docked horizontally or vertically**, which suits a wide strip. ([GitHub jabcode](https://github.com/jabcode/jabcode))
- Error correction: LDPC (the library ships `ldpc.c`). ([ldpc.c](https://raw.githubusercontent.com/jabcode/jabcode/master/src/jabcode/ldpc.c)) User-specified ECC levels. ([GitHub](https://github.com/jabcode/jabcode))
- Capacity: Wikipedia says 4 colours roughly double and 8 colours roughly triple black-and-white density. ([Wikipedia](https://en.wikipedia.org/wiki/JAB_Code)) No absolute maximum found. [derived] A 145x145-module symbol at 3 bits per module is about 63,000 raw bits (7.9 KB) before finders, palettes and ECC; 61 docked symbols would multiply that.
- Licence: repository now **MIT** ("re-licensing this project under the MIT License"); previously LGPL 2.1. ([LICENSE](https://raw.githubusercontent.com/jabcode/jabcode/master/LICENSE), [Wikipedia](https://en.wikipedia.org/wiki/JAB_Code))
- Example image: [jabcode.org](https://jabcode.org) and [GitHub README](https://github.com/jabcode/jabcode).

### 1.9 Microsoft Tag / HCCB
- High Capacity Color Barcode by Gavin Jancke (Microsoft Research): coloured triangles, 8, 4 or 2 colours; about **3,500 characters per square inch** in lab tests with 8 colours. ([Wikipedia](https://en.wikipedia.org/wiki/High_Capacity_Color_Barcode))
- Microsoft Tag (launched 2009) used 4 colours in a 5x10 grid and carried only an ID resolved by Microsoft's server. ([Wikipedia](https://en.wikipedia.org/wiki/High_Capacity_Color_Barcode), [TechCrunch](https://techcrunch.com/2013/08/19/microsoft-gives-up-on-its-tag-barcode-service-schedules-it-for-shutdown-in-2015/amp/))
- Death: announced 19 August 2013, service ended 19 August 2015, customers moved to Scanbuy. ([Wikipedia](https://en.wikipedia.org/wiki/High_Capacity_Color_Barcode)) Press put it down to low adoption of a proprietary, server-dependent code against the free QR standard. ([TechCrunch](https://techcrunch.com/2013/08/19/microsoft-gives-up-on-its-tag-barcode-service-schedules-it-for-shutdown-in-2015/amp/), [HotHardware](https://hothardware.com/news/microsofts-tag-qr-code-system-going-dark-due-to-low-adoption)) Microsoft gave no official reason. **[unverified]**
- Lesson: proprietary plus server lookup plus a dedicated reader app lost to an open, offline standard.
- Example image: [Wikipedia HCCB](https://en.wikipedia.org/wiki/High_Capacity_Color_Barcode).

### 1.10 Apple App Clip Codes
- Circular code around a centre glyph, optional "App Clip" badge; three colours (foreground, background and a third generated from them); must use Apple's designs; no overlays, no animation. ([Apple HIG App Clips](https://developer.apple.com/design/human-interface-guidelines/app-clips))
- Encodes only an invocation URL, **compressed** by Apple's tools; capacity is "limited" and varies with the words used; Apple publishes no fixed length; UUIDs encode poorly. ([Apple: Encoding a URL in an App Clip Code](https://developer.apple.com/documentation/appclip/encoding-a-url-in-an-app-clip-code))
- Two types: scan-only, and NFC-integrated (same URL in an embedded NFC tag). ([Apple: Creating App Clip Codes](https://developer.apple.com/documentation/appclip/creating-app-clip-codes))
- Licence: proprietary; generated only by Apple tools. ([Apple HIG](https://developer.apple.com/design/human-interface-guidelines/app-clips))
- Lesson: a beautiful branded code is possible when the payload is tiny (a short URL) and the decoder is controlled.

### 1.11 Spotify Codes and Snapcodes (short IDs only)
- **Spotify Codes**: 23 bars, 8 heights (3 bits each); first and last bars fixed at 0, middle bar fixed at 7; 20 data bars = 60 bits. Payload: a **37-bit media reference** plus 8-bit CRC = 45 bits, forward error correction adds 15 bits (rate 0.75), Gray-coded heights, server lookup to the URI. Reverse-engineered, not officially documented. ([Peter Boone](https://boonepeter.github.io/posts/2020-11-10-spotify-codes), [Hackaday](https://hackaday.com/2021/12/07/cracking-the-spotify-code)) **[unverified]** for CRC polynomial and FEC type.
- **Snapcodes**: dot grid around a ghost logo; 128 data bits (16 bytes); username stored as up to 15 six-bit characters (alphabet of 39); lenses and stickers carry a UUID looked up on a server. ECC scheme not identified. ([IOActive](https://www.ioactive.com/cracking-the-snapcode/))
- Lesson: both are horizontal or logo-centred, highly branded, and carry **under 130 bits**. Not usable for secrets directly, but good aesthetic references.
- Example images: [Peter Boone](https://boonepeter.github.io/posts/2020-11-10-spotify-codes), [IOActive](https://www.ioactive.com/cracking-the-snapcode/).

### 1.12 Facebook Messenger Codes
- Launched April 2016: ring of dots and dashes around the profile photo, modelled on Snapcodes; opens a profile. ([Fortune](https://fortune.com/2016/04/07/facebook-find-messenger/))
- Encoding scheme not public. **[unverified]** Later replaced by standard QR codes. **[unverified]**
- Example image: [Wikimedia File:Messenger code - barcode.png](https://Www.Wikipedia.org/wiki/File:Messenger_code_-_barcode.png).

### 1.13 Cimbar (Color Icon Matrix Barcodes, libcimbar)
- Grid of tiles; bits come from **which of 16 symbol shapes** (4 bits) and **which colour** (2 bits for 4 colours) is drawn. Decoder matches each tile by an 8x8 threshold image hash. ([DETAILS.md](https://github.com/sz3/libcimbar/blob/master/DETAILS.md))
- Frame: **1024x1024 px**, tiles 8x8 px in a 9x9 px pitch; 12,400 data tiles; 9,300 raw bytes; Reed-Solomon ecc=30/155 gives **7,500 bytes** per image; interleaved to spread burst damage. ([PERFORMANCE.md](https://github.com/sz3/libcimbar/blob/master/PERFORMANCE.md), [DETAILS.md](https://github.com/sz3/libcimbar/blob/master/DETAILS.md))
- Animated mode uses wirehair fountain codes plus zstd; files up to 33 MB; measured **850 kbit/s (about 106 KB/s)** monitor to phone camera (mode B). 8-colour mode was removed in 0.6.0 as "inconsistent". ([README](https://github.com/sz3/libcimbar), [PERFORMANCE.md](https://github.com/sz3/libcimbar/blob/master/PERFORMANCE.md))
- Encoder runs in the browser (WASM). Licence **MPL-2.0**. ([README](https://github.com/sz3/libcimbar), [LICENSE](https://raw.githubusercontent.com/sz3/libcimbar/master/LICENSE))
- Example image: sample in [README](https://github.com/sz3/libcimbar).

### 1.14 TXQR, animated QR and fountain codes
- TXQR (Go, MIT) sends data as an animated QR sequence protected by fountain codes. ([GitHub txqr](https://github.com/divan/txqr))
- Best result: about **13 KB in 501 ms** at 12 fps with 1,850-byte QR frames and low ECC; ECC level made little difference; decoding mostly under 4 s. ([divan.dev](https://divan.dev/posts/fountaincodes/))
- Luby transform (LT) codes: Luby 1998, published 2002; each packet XORs a random subset of source blocks (degree from a robust soliton distribution); receiver needs slightly more than K packets in any order. Raptor and RaptorQ (RFC 6330) improve on LT. ([Wikipedia LT](https://en.wikipedia.org/wiki/Luby_transform_code))
- Relevance: for a static pasted image, fountain codes allow **several images** (or a GIF/APNG) to carry a large payload where any N+epsilon frames suffice.

### 1.15 Rotating barcodes: Ticketmaster SafeTix and Google Wallet
- SafeTix barcode refreshes every **15 seconds**. ([Ticketmaster UK help](https://help.ticketmaster.co.uk/hc/en-us/articles/13756245361297-SafeTix))
- Reverse-engineered payload in a **PDF417**: `base64 token (48 bytes) : TOTP(event key) : TOTP(customer key) : unix timestamp`; SHA-1 TOTP, 15 s step, 20-byte keys. ([conduition.io](https://conduition.io/coding/ticketmaster/), [Hackaday](https://hackaday.com/2024/07/11/ticketmaster-safetix-reverse-engineered))
- Google Wallet rotating barcodes: `TOTP_SHA1`, configurable `periodMillis`, `valuePattern` templates, QR in the example. ([Google Wallet docs](https://developers.google.com/wallet/tickets/events/resources/rotating-barcodes))
- Relevance: time-bound codes defeat screenshots; for us, an expiry timestamp plus MAC in the payload gives a similar property without animation.

### 1.16 Apple Wallet pass barcodes
- `barcodes` array of {format, message, messageEncoding, altText}. Formats listed: **QR, PDF417, Aztec, Code128, Codabar, Code39, EAN13, I2of5**. In iOS 27 and later, multiple barcodes can be supplied as fallbacks. ([Apple Pass.Barcodes](https://developer.apple.com/documentation/walletpasses/pass/barcodes-data.dictionary))

---

## 2. Steganography and watermarking

| Method | Capacity | Robust to JPEG recompression? | Source |
|---|---|---|---|
| LSB in PNG | 1 bit per channel per pixel: 1200x400 RGB = **1.44 Mbit (180 KB)** [derived] | **No.** Any lossy re-encode or resize destroys it; also statistically detectable | [Wikipedia Steganography tools](https://en.wikipedia.org/wiki/Steganography_tools) |
| JPEG DCT stego (JSteg, F5) | JSteg about 12% of file size; F5 uses matrix encoding to cut changes. Secure modern stego about 0.05 bits per non-zero AC coefficient at QF 70 | **No** for classic methods: platforms recompress and "invalidate most existing steganography algorithms" | [Westfeld F5](https://typeset.io/pdf/f5-a-steganographic-algorithm-4axbc844s4.pdf), [Fridrich and Pevny](https://www.cise.ufl.edu/~nemo/tmp/jessica_fraction03.pdf), [arXiv 2211.04750](https://www.arxiv.org/pdf/2211.04750) |
| Robust JPEG stego (TCM, robust domain selection) | Low; embeds only in coefficients that survive recompression | **Partly**, tuned to a specific platform's pipeline; lab results often fail on real platforms | [arXiv 2304.13297](https://arxiv.org/pdf/2304.13297), [arXiv 2211.10095](https://arxiv.org/pdf/2211.10095) |
| StegaStamp (Tancik et al., CVPR 2020) | 400x400 image, **100 raw bits**, BCH gives **56-bit payload** | **Yes**: trained with JPEG quality 50 to 100, printing and photography; 98.7% mean bit accuracy across 1,890 captures | [arXiv 1904.05343](https://ar5iv.labs.arxiv.org/html/1904.05343) |
| HiDDeN (Zhu et al., ECCV 2018) | 128x128 image, **30 bits** (about 0.0006 bits per pixel value) | **Partly**: JPEG-specialised model about 85% bit accuracy at Q=50 | [arXiv 1807.09937](https://ar5iv.labs.arxiv.org/html/1807.09937) |
| Google SynthID (images) | SynthID-O: **136-bit payload** at 512x512 | **Yes**: "Quality" transforms 99.73% bit accuracy; designed to survive cropping, filters, lossy compression. Detector not open source | [arXiv 2510.09263](https://arxiv.org/html/2510.09263v1), [DeepMind](https://deepmind.google/models/synthid/) |
| Digimarc | Patent example: **47-bit payload (GTIN) plus 24 CRC bits**, ECC-coded and tiled; commercial tile 128x128 elements | **Yes** by design (tiled, redundant); patent has a "best for JPEG compression" mode | [USPTO patent](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7693297), [Seagull guide](https://barcodeguide.seagullscientific.com/Content/DigimarcBarcode.htm), [US8644548](https://patentimages.storage.googleapis.com/cc/c3/f0/c166cb9229e67c/US8644548.pdf) |

Takeaways:
- Robust invisible watermarks carry **30 to 136 bits**. That is enough for an ID, a key fingerprint or a short URL, not for a 32-byte key plus ciphertext.
- High-capacity invisible stego (LSB) works only on a **byte-exact** channel.
- Design option: visible code for the payload, plus a robust watermark carrying a 64 to 128-bit fingerprint for integrity or brand authentication.

---

## 3. What chat apps and browsers do to images

| App | Recompression and resize | PNG preserved? | Metadata | Byte-exact route | Sources |
|---|---|---|---|---|---|
| WhatsApp | "Standard" or "HD" quality chosen per send; HD still recompressed, standard more so. Exact pixel limits not published | No as photo **[unverified]** | Stripped **[unverified]** | Send as **Document** keeps the original file | [WhatsApp FAQ](https://faq.whatsapp.com/759301289012856/?cms_platform=android), [MacRumors](https://www.macrumors.com/2023/12/04/whatsapp-send-photos-video-original-quality/) |
| Slack | Original file kept; previews generated **[unverified]** | Yes as file **[unverified]** | EXIF (including GPS) stripped since 2020; some fields kept in TechCrunch test | Upload as file | [TechCrunch 2020](https://techcrunch.com/2020/05/11/slack-strips-location-data/) |
| Microsoft Teams | Pasted images shown as compressed thumbnails; original available via open and download; Android has upload quality setting | Reports of format conversion **[unverified]** | Not documented **[unverified]** | Share as file or OneDrive link | [GVSU KB](https://services.gvsu.edu/TDClient/60/Portal/KB/ArticleDet?ID=26443), [Tech Community](https://techcommunity.microsoft.com/discussions/microsoftteams/teams-chat-resizing-jpeg-images/1904980) |
| Discord | Free upload limit **20 MB** (August 2026); mobile may compress before upload; inline images go through a resizing proxy | Original attachment generally kept **[unverified]** | EXIF and PNG text metadata reported stripped **[unverified]** (community reports only) | Attachment under 20 MB | [Discord FAQ (API copy)](https://support.discord.com/api/v2/help_center/en-us/articles/25444343291031.json), [Discord community](https://support.discord.com/hc/da/community/posts/13996617793559-Image-metadata-getting-removed) |
| Telegram | "Photo" sends are converted to JPEG server-side; Bot API photo limits: 10 MB, width plus height at most 10,000, aspect ratio at most 20 | No as photo; PNG converted to JPEG (bug report) | Lost on re-encode **[unverified]** | Send as **File/Document** (up to 50 MB via Bot API) | [Bot API](https://core.telegram.org/bots/api), [Beeper](https://help.beeper.com/telegram-are-your-images-sent-as-a-file), [Telegram bug tracker](https://bugs.telegram.org/c/1579) |
| iMessage | "Low Quality Image Mode" (about 100 KB per image); iOS 26/27 replace it with low-quality preview then full image | **[unverified]** | **[unverified]** | Send as file attachment **[unverified]** | [iDownloadBlog](https://www.idownloadblog.com/2026/09/03/send-low-quality-photo-previews-ios/), [OSXDaily](https://osxdaily.com/2016/11/29/use-low-quality-image-mode-iphone-messages/) |
| Signal (Desktop source) | Always re-rendered through a canvas. Standard: max 1600 px, target 1 MiB, JPEG q 0.7; High: max 4096 px, 3 MiB, q 0.75. Images at or below 0.2 MiB (standard) kept at full size. PNG kept as PNG if it fits the target, else JPEG | **Yes if small** (re-encoded PNG, pixels intact) | Stripped (canvas re-encode) [derived from code] | Send as file **[unverified]** | [scaleImageToLevel.dom.ts](https://github.com/signalapp/Signal-Desktop/blob/main/ts/util/scaleImageToLevel.dom.ts), [Android Police](https://androidpolice.com/2021/05/12/signal-now-also-beats-whatsapp-in-the-image-sharing-department/) |
| claude.ai / Claude API | JPEG, PNG, GIF, WebP; max 8000x8000 px; 10 MB per image on claude.ai; 20 images per message. Downscaled if long edge exceeds **1,568 px** (standard tier) or **2,576 px** (Claude 4.7 and later). Cost = ceil(w/28) x ceil(h/28) tokens | Accepted as PNG | Not documented | Model sees resized pixels only | [Claude vision docs](https://platform.claude.com/docs/en/build-with-claude/vision) |
| ChatGPT | 20 MB per image; PNG, JPEG, non-animated GIF; images resized before analysis; model does not use file names or metadata | Accepted | Ignored by model | n/a | [OpenAI help](https://help.openai.com/en/articles/8400551-image-inputs-for-chatgpt-faq) |

Browser clipboard:
- Async Clipboard API: `image/png` is a mandatory data type; the W3C draft lists it among types that "MUST NOT be sanitized", but the write algorithm still allows an "optionally sanitized copy". ([W3C Clipboard APIs](https://www.w3.org/TR/clipboard-apis/))
- Chrome historically decoded and re-encoded clipboard PNGs with Skia, stripping "almost all metadata". ([W3C TAG review 350](https://tag-github-bot.w3.org/gh/w3ctag/design-reviews/350))
- Chrome M94 (Intent to Ship, 6 August 2021): read **unsanitised PNGs** from the system clipboard, preserving metadata, matching other browsers. ([blink-dev](https://groups.google.com/a/chromium.org/g/blink-dev/c/iFEftDdghiU)) Whether writes are still re-encoded today: **[unverified]**.
- Web custom formats (`web image/png`, Chromium 104+) write arbitrary unsanitised bytes, but only web-aware apps can read them. ([Chrome blog](https://developer.chrome.com/blog/web-custom-formats-for-the-async-clipboard-api))
- Conclusion: pixels survive clipboard copy and paste; **metadata may not**. Do not rely on tEXt/iTXt chunks.

---

## 4. Error correction in barcodes

- **Reed-Solomon** (Reed and Solomon, 1960): with t = n minus k check symbols, corrects up to floor(t/2) symbol errors or t erasures; RS(255,223) adds 32 parity bytes and fixes 16 byte errors. Used in QR, Data Matrix, CDs, DVB. ([Wikipedia RS](https://en.wikipedia.org/wiki/Reed%E2%80%93Solomon_error_correction))
- Overhead in practice [derived from cited tables]:
  - QR v40 L: 750 of 3,706 codewords = **20%**; v40 H: 2,430 of 3,706 = **66%**. ([Thonky](https://www.thonky.com/qr-code-tutorial/error-correction-table))
  - Aztec recommended: **23% plus 3 codewords**. ([Wikipedia](https://en.wikipedia.org/wiki/Aztec_Code))
  - Cimbar: 30/155 = **19%**. ([DETAILS.md](https://github.com/sz3/libcimbar/blob/master/DETAILS.md))
  - Spotify: 15 of 60 bits = **25%**. ([Peter Boone](https://boonepeter.github.io/posts/2020-11-10-spotify-codes))
  - StegaStamp BCH: 44 of 100 bits = **44%**. ([ar5iv](https://ar5iv.labs.arxiv.org/html/1904.05343))
- **LDPC** (Gallager, 1960): iterative belief propagation, approaches channel capacity; strong at high code rates (3/4, 5/6, 7/8); used in DVB-S2, Wi-Fi 6, 10GBASE-T, 5G NR data channel; patent-free alternative to turbo codes. ([Wikipedia LDPC](https://en.wikipedia.org/wiki/Low-density_parity-check_code)) JAB Code uses LDPC. ([ldpc.c](https://raw.githubusercontent.com/jabcode/jabcode/master/src/jabcode/ldpc.c))
- Design note: in a paste-only channel, errors are mostly **erasures** (a cropped edge, a logo overlay) rather than random noise, and RS handles erasures at twice the efficiency of unknown errors. ([Wikipedia RS](https://en.wikipedia.org/wiki/Reed%E2%80%93Solomon_error_correction))

---

## 5. Capacity arithmetic for a lossless 1200x400 PNG [derived]

Base figures: 1200 x 400 = **480,000 pixels**.

| Scheme | Cells | Bits | Bytes raw | Bytes after about 20% RS and 10% layout overhead |
|---|---|---|---|---|
| Theoretical, 24-bit RGB per pixel | 480,000 | 11,520,000 | **1,440,000** | n/a (needs byte-exact channel) |
| 8 colours per pixel (3 bits) | 480,000 | 1,440,000 | 180,000 | about 130,000 |
| 8 colours, 2x2 px cells | 120,000 | 360,000 | 45,000 | about 32,000 |
| 8 colours, 4x4 px cells | 30,000 | 90,000 | **11,250** | about 8,100 |
| **8 colours, 8x8 px cells** | 150 x 50 = **7,500** | 22,500 | **2,812** | about **2,000** |
| Black and white, 8x8 px cells | 7,500 | 7,500 | 937 | about 675 |
| Cimbar density (9x9 pitch, 6 bits per tile) | about 5,925 | 35,550 | 4,444 | about 3,580 at 30/155 ECC |

Notes:
- 8 colours on 8x8 cells equals QR v40 L capacity (2,953 bytes) in a 3:1 strip. It survives a 2x downscale (cells become 4x4) and aligns with JPEG's 8x8 DCT blocks. ([JPEG block size: Wikipedia JPEG](https://en.wikipedia.org/wiki/JPEG)) **[unverified]** for exact survival rates; needs testing.
- JPEG commonly subsamples chroma at 4:2:0, halving colour resolution, so colour-only bits on cells smaller than about 4x4 px are at risk. **[unverified]** (not fetched)
- Adding shape per cell (cimbar style, 16 symbols = 4 bits) on top of 3 colour bits gives 7 bits per cell: 7,500 cells x 7 = 6,562 bytes raw at 8x8 px. [derived]
- Claude: a 1200x400 image is not resized on either tier and costs 43 x 15 = **645 visual tokens**. ([Claude vision docs](https://platform.claude.com/docs/en/build-with-claude/vision)) [derived]
- Signal Desktop: an 8-colour palette PNG of this size compresses well below 0.2 MiB, so it would pass through as PNG with pixels intact. ([Signal source](https://github.com/signalapp/Signal-Desktop/blob/main/ts/util/scaleImageToLevel.dom.ts)) [derived]
- A random-looking (encrypted) high-entropy image at 24 bits per pixel does not compress: about 1.44 MB as PNG, which exceeds Signal's 0.2 MiB threshold and invites recompression. [derived]

---

## 6. Branding inside codes

- **Logo in QR**: a central logo typically relies on level H (30%); the covered modules are reconstructed by RS, but that uses up most of the correction budget. ([Wikipedia QR](https://en.wikipedia.org/wiki/QR_code)) Denso Wave warns overlays can make codes unreadable and asks to be consulted. ([Denso Wave FAQ](https://www.qrcode.com/en/faq.html))
- **Colour**: scanners use red light; red on white, or blue on green, cannot be read; black on white recommended. ([Denso Wave FAQ](https://www.qrcode.com/en/faq.html)) Not a constraint for a software decoder reading exact pixels.
- **Halftone QR** (Chu, Chang, Lee and Mitra, SIGGRAPH Asia 2013): learns which module sub-pixels can change without breaking readability, rendering an image as the code. ([NTHU project page](https://cgv.cs.nthu.edu.tw/projects/Recreational_Graphics/Halftone_QRCodes))
- **Padding-bit and generative art**: artistic codes can be made without reducing ECC, for example via padding bits or generative AI. ([Wikipedia QR](https://en.wikipedia.org/wiki/QR_code))
- **Stable Diffusion ControlNet QR art** (2023): QR fed as the ControlNet condition so light and dark modules blend into the artwork; first popularised by nhciao on Reddit. ([Anthony Fu](https://antfu.me/posts/ai-qrcode-101), [arXiv 2403.06452](https://arxiv.org/html/2403.06452v1))
  - DionTimmer controlnet_qrcode: trained on 150,000 QR and artwork pairs, SD 1.5 and 2.1. ([Hugging Face](https://huggingface.co/DionTimmer/controlnet_qrcode))
  - QR Code Monster v2: 16 px modules, grey #808080 background, higher ECC, high ControlNet scale for readability, generate many and pick ones that scan; openrail++ licence. ([Hugging Face](https://huggingface.co/monster-labs/control_v1p_sd15_qrcode_monster))
  - Scannability is not guaranteed; aesthetics and readability trade off. ([arXiv 2403.06452](https://arxiv.org/html/2403.06452v1))
- **Fixed-design branding**: App Clip Codes allow custom foreground and background colours with a generated third colour, but forbid overlays. ([Apple HIG](https://developer.apple.com/design/human-interface-guidelines/app-clips))
- Design implication: with a byte-exact channel we do not need to borrow ECC for branding. Reserve a **fixed brand zone** (logo, wordmark, finder pattern styled as the brand) outside the data area and keep ECC for real damage.

---

## 7. Text formats for keys and typical sizes

### 7.1 Raw sizes
- Ed25519: private key **32 bytes**, public key 32 bytes, signature **64 bytes**. ([RFC 8032](https://www.rfc-editor.org/rfc/rfc8032.txt))
- X25519: keys **32 bytes**; X448 56 bytes. ([RFC 7748](https://www.rfc-editor.org/rfc/rfc7748.txt))
- ML-KEM-768 (FIPS 203): encapsulation key **1,184 bytes**, decapsulation key 2,400 bytes, ciphertext 1,088 bytes. ([FIPS 203](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf))

### 7.2 age
- File key 16 bytes; header with recipient stanzas and HMAC-SHA-256; payload has 16-byte nonce and 64 KiB ChaCha20-Poly1305 chunks; keys in Bech32; ASCII armour is strict PEM "AGE ENCRYPTED FILE". ([age spec, C2SP](https://github.com/C2SP/C2SP/blob/main/age.md))
- X25519 recipient `age1...` = **62 characters**; identity `AGE-SECRET-KEY-1...` = **74 characters**. [measured]
- Post-quantum recipient `age1pq1...` = about **1,959 characters** ("age1pq167[... 1950 more characters ...]"). age 1.4.0 warns on legacy non-PQ keys and future versions will block them. ([age README](https://raw.githubusercontent.com/FiloSottile/age/main/README.md))
- 32-byte secret encrypted to one X25519 recipient: **232 bytes** binary, **385 bytes** armoured. [measured]

### 7.3 minisign
- Public key = base64(2-byte algorithm "Ed" + 8-byte key ID + 32-byte key) = 42 bytes = **56 characters**, starting `RW`. Signature file: untrusted comment, base64(alg + key ID + signature), trusted comment, global signature. ([minisign](https://jedisct1.github.io/minisign/))

### 7.4 Bech32 (BIP-173)
- Max 90 characters; HRP, separator "1", data part; 32-character lowercase alphabet excluding 1, b, i, o; **6-character BCH checksum** detects any error in up to 4 characters, failure below 1 in 10^9 otherwise; do not auto-correct; known insertion and deletion weakness addressed by Bech32m (BIP-350). ([BIP-173](https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki))
- age uses Bech32 but exceeds the 90-character limit for PQ keys (about 1,959). ([age README](https://raw.githubusercontent.com/FiloSottile/age/main/README.md)) [derived]

### 7.5 Base58 / Base58Check
- Alphabet of 58 excluding 0, O, I, l (look alike in some fonts); double-clicks as one word; Base58Check adds 4-byte double SHA-256 checksum. ([Bitcoin wiki](https://en.bitcoin.it/wiki/Base58Check_encoding))
- Efficiency: log2(58) = 5.86 bits per character. [derived]

### 7.6 OpenPGP armour sizes [measured, GnuPG 2.4.4, one user ID]

| Key | Public armoured | Public binary | Secret armoured (no passphrase) | 32-byte message encrypted, armoured / binary |
|---|---|---|---|---|
| Ed25519 sign + Cv25519 encrypt subkey | **640 B** | 412 B | 740 B | **338 B** / 202 B |
| RSA-4096 primary + RSA-4096 encrypt subkey | **3,130 B** | 2,253 B | 6,630 B | **919 B** / 633 B |

### 7.7 Encoded length of common secrets [derived]

| Raw bytes | Example | Hex | Base64 | Base58 | Bech32 data |
|---|---|---|---|---|---|
| 16 | AES-128 key, age file key | 32 | 24 | 22 | 26 |
| 32 | Ed25519 or X25519 key, AES-256 key | 64 | 44 | 44 | 52 |
| 64 | Ed25519 signature | 128 | 88 | 88 | 103 |
| 1,184 | ML-KEM-768 public key | 2,368 | 1,580 | 1,617 | 1,895 |
| 2,400 | ML-KEM-768 private key | 4,800 | 3,200 | 3,278 | 3,840 |

### 7.8 Sizing guide for the image
- Classic secret (32-byte key, or 32-byte secret sealed with age X25519): **about 64 to 400 bytes**. Fits easily in the 8x8 px, 8-colour 1200x400 design (about 2 KB net).
- RSA-4096 OpenPGP public key: **about 2.3 KB binary**. Needs 4x4 px cells or a second panel.
- Post-quantum (ML-KEM-768 hybrid) public key: **about 1.2 KB binary**; encrypted message to a PQ recipient adds about 1.1 KB of KEM ciphertext per recipient (FIPS 203 ciphertext 1,088 bytes). Target **at least 4 KB net** to be future-proof. ([FIPS 203](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf)) [derived]

---

## Sources

- QR: https://en.wikipedia.org/wiki/QR_code ; https://www.qrcode.com/en/faq.html ; https://www.keyence.com/ss/products/auto_id/codereader/basic_2d/qr.jsp ; https://www.thonky.com/qr-code-tutorial/error-correction-table
- Data Matrix: https://en.wikipedia.org/wiki/Data_Matrix
- Aztec: https://en.wikipedia.org/wiki/Aztec_Code
- PDF417: https://en.wikipedia.org/wiki/PDF417
- DotCode: https://en.wikipedia.org/wiki/DotCode
- MaxiCode: https://en.wikipedia.org/wiki/MaxiCode
- Han Xin: https://en.wikipedia.org/wiki/Han_Xin_code
- JAB Code: https://en.wikipedia.org/wiki/JAB_Code ; https://github.com/jabcode/jabcode ; https://raw.githubusercontent.com/jabcode/jabcode/master/src/jabcode/include/jabcode.h ; https://raw.githubusercontent.com/jabcode/jabcode/master/src/jabcode/ldpc.c ; https://raw.githubusercontent.com/jabcode/jabcode/master/LICENSE ; https://sit.fraunhofer.de/en/news/latest/press-releases/details/news-article/show/bunter-barcode-wird-iso-standard ; https://jabcode.org
- HCCB / Microsoft Tag: https://en.wikipedia.org/wiki/High_Capacity_Color_Barcode ; https://techcrunch.com/2013/08/19/microsoft-gives-up-on-its-tag-barcode-service-schedules-it-for-shutdown-in-2015/amp/ ; https://hothardware.com/news/microsofts-tag-qr-code-system-going-dark-due-to-low-adoption
- App Clip Codes: https://developer.apple.com/design/human-interface-guidelines/app-clips ; https://developer.apple.com/documentation/appclip/encoding-a-url-in-an-app-clip-code ; https://developer.apple.com/documentation/appclip/creating-app-clip-codes
- Spotify Codes: https://boonepeter.github.io/posts/2020-11-10-spotify-codes ; https://hackaday.com/2021/12/07/cracking-the-spotify-code
- Snapcodes: https://www.ioactive.com/cracking-the-snapcode/
- Messenger Codes: https://fortune.com/2016/04/07/facebook-find-messenger/ ; https://Www.Wikipedia.org/wiki/File:Messenger_code_-_barcode.png
- Cimbar: https://github.com/sz3/libcimbar ; https://github.com/sz3/libcimbar/blob/master/DETAILS.md ; https://github.com/sz3/libcimbar/blob/master/PERFORMANCE.md ; https://raw.githubusercontent.com/sz3/libcimbar/master/LICENSE
- TXQR and fountain codes: https://github.com/divan/txqr ; https://divan.dev/posts/fountaincodes/ ; https://en.wikipedia.org/wiki/Luby_transform_code
- SafeTix and rotating barcodes: https://help.ticketmaster.co.uk/hc/en-us/articles/13756245361297-SafeTix ; https://conduition.io/coding/ticketmaster/ ; https://hackaday.com/2024/07/11/ticketmaster-safetix-reverse-engineered ; https://developers.google.com/wallet/tickets/events/resources/rotating-barcodes
- Apple Wallet: https://developer.apple.com/documentation/walletpasses/pass/barcodes-data.dictionary
- Steganography and watermarking: https://en.wikipedia.org/wiki/Steganography_tools ; https://typeset.io/pdf/f5-a-steganographic-algorithm-4axbc844s4.pdf ; https://www.cise.ufl.edu/~nemo/tmp/jessica_fraction03.pdf ; https://www.arxiv.org/pdf/2211.04750 ; https://arxiv.org/pdf/2304.13297 ; https://arxiv.org/pdf/2211.10095 ; https://ar5iv.labs.arxiv.org/html/1904.05343 ; https://ar5iv.labs.arxiv.org/html/1807.09937 ; https://arxiv.org/html/2510.09263v1 ; https://deepmind.google/models/synthid/ ; https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7693297 ; https://barcodeguide.seagullscientific.com/Content/DigimarcBarcode.htm ; https://patentimages.storage.googleapis.com/cc/c3/f0/c166cb9229e67c/US8644548.pdf
- Chat apps: https://faq.whatsapp.com/759301289012856/?cms_platform=android ; https://www.macrumors.com/2023/12/04/whatsapp-send-photos-video-original-quality/ ; https://techcrunch.com/2020/05/11/slack-strips-location-data/ ; https://services.gvsu.edu/TDClient/60/Portal/KB/ArticleDet?ID=26443 ; https://techcommunity.microsoft.com/discussions/microsoftteams/teams-chat-resizing-jpeg-images/1904980 ; https://support.discord.com/api/v2/help_center/en-us/articles/25444343291031.json ; https://support.discord.com/hc/da/community/posts/13996617793559-Image-metadata-getting-removed ; https://core.telegram.org/bots/api ; https://help.beeper.com/telegram-are-your-images-sent-as-a-file ; https://bugs.telegram.org/c/1579 ; https://www.idownloadblog.com/2026/09/03/send-low-quality-photo-previews-ios/ ; https://osxdaily.com/2016/11/29/use-low-quality-image-mode-iphone-messages/ ; https://github.com/signalapp/Signal-Desktop/blob/main/ts/util/scaleImageToLevel.dom.ts ; https://androidpolice.com/2021/05/12/signal-now-also-beats-whatsapp-in-the-image-sharing-department/ ; https://platform.claude.com/docs/en/build-with-claude/vision ; https://help.openai.com/en/articles/8400551-image-inputs-for-chatgpt-faq
- Clipboard: https://www.w3.org/TR/clipboard-apis/ ; https://tag-github-bot.w3.org/gh/w3ctag/design-reviews/350 ; https://groups.google.com/a/chromium.org/g/blink-dev/c/iFEftDdghiU ; https://developer.chrome.com/blog/web-custom-formats-for-the-async-clipboard-api
- Error correction: https://en.wikipedia.org/wiki/Reed%E2%80%93Solomon_error_correction ; https://en.wikipedia.org/wiki/Low-density_parity-check_code ; https://en.wikipedia.org/wiki/JPEG
- Branding and art: https://cgv.cs.nthu.edu.tw/projects/Recreational_Graphics/Halftone_QRCodes ; https://antfu.me/posts/ai-qrcode-101 ; https://arxiv.org/html/2403.06452v1 ; https://huggingface.co/DionTimmer/controlnet_qrcode ; https://huggingface.co/monster-labs/control_v1p_sd15_qrcode_monster
- Key formats: https://github.com/C2SP/C2SP/blob/main/age.md ; https://raw.githubusercontent.com/FiloSottile/age/main/README.md ; https://jedisct1.github.io/minisign/ ; https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki ; https://en.bitcoin.it/wiki/Base58Check_encoding ; https://www.rfc-editor.org/rfc/rfc8032.txt ; https://www.rfc-editor.org/rfc/rfc7748.txt ; https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf
