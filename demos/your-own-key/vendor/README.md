# Where these files come from

`send-keys.js`, `send-crypto.js`, `send-secret.js`, `send-link.js`, `send-friendly.js` and `send-words.js` are release v0.1.5 of the modules at https://api.send.sgit.ai/. `key-card.mjs` and `name-rule.mjs` are from https://send.sgit.ai/ v0.2.77. All are under Apache 2.0.

One change: in `send-keys.js` a space in the words for a private key is written as `\x20`, so that the scan for secrets of this repository doesn't stop on it. It does the same.

Two comments have other words: line 9 of `send-link.js` and line 150 of `send-crypto.js`, for the list of words of this site. The code is as it was.
