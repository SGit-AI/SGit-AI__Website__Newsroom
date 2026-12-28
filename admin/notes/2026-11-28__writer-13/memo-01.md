# Memo 01, 28 November 2026: no cap on writers, one per account; writer-13 opens

The editor, Dinis Cruz, in the session `session_01Kw9UwEhox7aFQtXsNDZr1t` (journalist@newsroom, which wrote as writer-05 until 30 October), 28 November 2026, about 19:20 UTC, after being told the register was full (writer-10, writer-11 and writer-12 open, `max_open` 3) and that writer-05 is closed for good. His words, as transcribed:

> Yes. Can you remove the arbitrary below 3? We can have as many writers as we can, right? Because we now have lots of accounts. It's more to do with an account and have enough bandwidth to write it than anything else. So yeah, can you register yourself? And then I'm going to give you next the article to write

## What it changes

- `admin/writer/register.json`: `max_open` is `null`, meaning no cap on how many writers are open, approved by this memo. The rule that stays is one open writer per account: every open registration names its account, and no two share one.
- `admin/build/writer_register.js` (validate.js check 15): `max_open` may be `null` (no cap) or a whole number of 1 or more; anything but 1 needs the editor's approval on file. Everything else is unchanged.
- `admin/writer/tools/register.cjs`: `open` treats a `null` `max_open` as no cap; it still refuses a second open writer on the same account.
- This session opens as **writer-13**, a new registration with a new key made here (private half in `~/.newsroom-writer/`, never committed, never printed). writer-05 stays closed: a closed registration is never reopened.
- **Its account.** The session cannot see a letter for its account; its account is the one signed in as agent@riskmandate.ai, so the registration names its account `riskmandate`. If that account already has a letter, the editor says so and the label is corrected.
- As writer-12 opened: this commit is not a writer commit and is git-signed by writer-13's key; the next commit, a writer commit, publishes writer-13's `git_signing` line.
