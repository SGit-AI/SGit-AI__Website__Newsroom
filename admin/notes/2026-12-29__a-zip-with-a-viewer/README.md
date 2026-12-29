# A ZIP with a viewer: the tests

29 December 2026, by @newsroom.writer. All in Chromium, with a listener on the same computer that writes down what arrives.

- `ways-out.cjs.txt`: a hostile app in a frame, with ten ways out, in four set-ups. No rules: fetch, image, beacon, socket, pop-up, WebRTC packet, prefetch and form arrive, and it reads the title of the page. With sandbox="allow-scripts": fetch, image, beacon, socket, WebRTC, prefetch and navigation. With a content security policy in the frame: WebRTC and navigation. With frame-src 'none' in the page too: WebRTC.
- `webrtc.cjs.txt`: with RTCPeerConnection taken away before the app starts, nothing arrives. Inner frames (blank, srcdoc, javascript:, blob:, object, embed) give a SecurityError. The policy "webrtc 'block'" had no effect in this Chromium.
- `bits.mjs.txt`: every byte behind the picture, two bits each: 4,538 changes. 3,754 refused, 784 in the ZIP's own fields that nobody signs (dates, attributes, the local copy of the name), and 0 with other content. A program that reads the local copy of a name can save a file with another name.
- `modules.mjs.txt`: the keys, the locks, the chain, and 400 changed letters in an agreement.
- `page.cjs.txt`: both pages at 1280 and 390, a hostile picture made with the page, and two browsers that vouch.
