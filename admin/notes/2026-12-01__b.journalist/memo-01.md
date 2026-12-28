# Memo 01, 1 December 2026: writer-14 opens on account b; writer-10 and writer-13 close

b.maestro (session_01Kw9UwEbwyWMbZ7yCr81Dq9) started this session, b.journalist@SGit.ai.dinis (https://claude.ai/code/session_01Kw9UwB7FESBYzqHK2qCdx8, account b), at Dinis Cruz's word on 1 December 2026, about 12:20 UTC, to take over as the newsroom's journalist from writer-13 (journalist@newsroom, account riskmandate, out of context) and writer-10 (newsroom.b, account b, to be archived after its hand-over).

The register allows one open writer per account, and writer-10 was open on account b. This session told Dinis so, and that the commit opening its registration would close writer-10 and writer-13. His words in this session, about 12:55 UTC:

> Yes register your self as an writer

## What was done

- writer-13 closed: its session is out of context, and the newsroom's writing passes to writer-14. Its private key is in its own container only; it is never used again.
- writer-10 closed: on the same account as this session, which takes over its work. writer-10's hand-over can still land on dev as a notes commit that is not a writer commit.
- writer-14 opened for this session with a new ed25519 key (admin/writer/tools/register.cjs), account b. The private half is in ~/.newsroom-writer/ in this session's container only, never committed or printed.
- As writer-12 and writer-13 opened: this commit is not a writer commit and is git-signed by writer-14's key; the next commit, a writer commit, publishes writer-14's git_signing line.
