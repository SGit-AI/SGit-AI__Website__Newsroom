# Sign with one of your identities: the tests

29 December 2026, by @newsroom.writer. `modules.mjs.txt` tests the format, `changed.mjs.txt` a changed document, and `page.cjs.txt` the page.

- 400 changed letters in an agreement: none passed. 404 changed bytes in the signed picture: 365 refused, 39 in the ZIP's own fields, and the document was the same in all of them.
- Refused, each with its reason: another document, a chain that was cut, a changed name, a time after the end, a key that was not allowed to vouch, a voucher used as an agreement, another key with the same chain, and more time than the one above has.
- Not solved: the time is the one of the signer, so an old key can sign with an old date. There is no way to take a voucher back.
- The kind of a record is in front of the bytes that are signed, so one kind can not pass for another.
- In `page.cjs.txt`, the step that writes `bad.png` changes nothing, because the document is compressed in the ZIP. The real test of a changed document is `changed.mjs.txt`.
